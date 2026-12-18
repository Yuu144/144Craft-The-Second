package com.craft144.claudebridge;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import net.neoforged.fml.ModList;
import net.neoforged.fml.loading.FMLPaths;
import net.neoforged.neoforgespi.language.IModFileInfo;
import net.neoforged.neoforgespi.language.IModInfo;
import org.objectweb.asm.ClassReader;
import org.objectweb.asm.ClassVisitor;
import org.objectweb.asm.FieldVisitor;
import org.objectweb.asm.MethodVisitor;
import org.objectweb.asm.Opcodes;

/** Read-only knowledge tools: mods, mod jar contents, progression and pack files. */
final class PackTools {
    private static final Set<String> TEXT_EXT = Set.of("json", "json5", "toml", "txt", "md", "mcmeta", "snbt", "nbt.txt",
        "js", "ts", "cfg", "properties", "lang", "yml", "yaml", "xml", "csv", "mcfunction", "accesswidener", "canvas");

    static void addTo(JsonArray a) {
        a.add(Tools.tool("progression",
            "The modpack's progression chart (PROGRESSION.canvas): sections, item cards with how to make them "
                + "(MAKE WITH, NEEDS, POWER) and the arrows between them. Use for 'what next' and 'how do I progress' questions.",
            Tools.schema(Tools.prop("query", "string", "Only cards/sections containing this text"))));
        a.add(Tools.tool("list_mods",
            "Installed mods with ID, name, version, jar file and description.",
            Tools.schema(Tools.prop("query", "string", "Filter by ID, name or description"))));
        a.add(Tools.tool("mod_jar",
            "Look inside a mod's jar. Without path: list entries (filter with pattern, e.g. 'lang/en_us', 'patchouli', 'recipe'). "
                + "With path: read a text file (lang, guide book pages, recipes, configs, docs), "
                + "or get a .class summary (fields, methods, string constants). Use grep to search all text files in the jar.",
            Tools.schema(
                Tools.prop("mod", "string", "Mod ID, e.g. modern_industrialization"),
                Tools.prop("path", "string", "Entry path inside the jar"),
                Tools.prop("pattern", "string", "Filter entry names (substring)"),
                Tools.prop("grep", "string", "Search text inside the jar's text files"),
                Tools.prop("offset", "integer", "Character offset for long files")),
            "mod"));
        a.add(Tools.tool("pack_file",
            "Read modpack files (read-only, only allowed paths: " + String.join(", ", BridgeConfig.PACK_PATHS.get())
                + "). A directory lists its files. Use grep to search file contents, e.g. FTB quests or KubeJS scripts.",
            Tools.schema(
                Tools.prop("path", "string", "Path relative to the server folder"),
                Tools.prop("grep", "string", "Search text in the file or directory"),
                Tools.prop("offset", "integer", "Character offset for long files")),
            "path"));
    }

    static String call(String name, JsonObject a) throws Exception {
        return switch (name) {
            case "progression" -> progression(Tools.str(a, "query"));
            case "list_mods" -> listMods(Tools.lower(Tools.str(a, "query")));
            case "mod_jar" -> modJar(a);
            case "pack_file" -> packFile(a);
            default -> null;
        };
    }

    // --- progression ---

    private static String progression(String query) throws IOException {
        Path f = FMLPaths.GAMEDIR.get().resolve("PROGRESSION.canvas");
        if (!Files.isRegularFile(f)) return "No PROGRESSION.canvas in the server folder.";
        JsonObject canvas = JsonParser.parseString(Files.readString(f, StandardCharsets.UTF_8)).getAsJsonObject();
        record Node(String id, String text, int x, int y, int w, int h) {}
        List<Node> groups = new ArrayList<>(), cards = new ArrayList<>();
        Map<String, Node> byId = new HashMap<>();
        for (JsonElement e : canvas.getAsJsonArray("nodes")) {
            JsonObject o = e.getAsJsonObject();
            String type = o.get("type").getAsString();
            String text = type.equals("group") ? (o.has("label") ? o.get("label").getAsString() : "")
                : o.has("text") ? o.get("text").getAsString() : o.has("file") ? o.get("file").getAsString() : "";
            Node n = new Node(o.get("id").getAsString(), text.replace("**", "").strip(),
                o.get("x").getAsInt(), o.get("y").getAsInt(), o.get("width").getAsInt(), o.get("height").getAsInt());
            byId.put(n.id(), n);
            (type.equals("group") ? groups : cards).add(n);
        }
        groups.sort(Comparator.comparingInt(Node::y).thenComparingInt(Node::x));
        cards.sort(Comparator.comparingInt(Node::y).thenComparingInt(Node::x));
        Map<String, List<String>> next = new HashMap<>();
        if (canvas.has("edges")) for (JsonElement e : canvas.getAsJsonArray("edges")) {
            JsonObject o = e.getAsJsonObject();
            Node to = byId.get(o.get("toNode").getAsString());
            if (to == null) continue;
            String label = o.has("label") ? " (" + o.get("label").getAsString() + ")" : "";
            next.computeIfAbsent(o.get("fromNode").getAsString(), k -> new ArrayList<>()).add(firstLine(to.text()) + label);
        }
        String q = query == null ? null : query.toLowerCase(Locale.ROOT);
        StringBuilder sb = new StringBuilder("Progression (top to bottom = earlier to later; arrows = leads to)\n");
        Set<String> placed = new LinkedHashSet<>();
        for (Node g : groups) {
            StringBuilder part = new StringBuilder();
            boolean groupHit = q == null || g.text().toLowerCase(Locale.ROOT).contains(q);
            for (Node c : cards) {
                if (c.x() < g.x() || c.y() < g.y() || c.x() > g.x() + g.w() || c.y() > g.y() + g.h()) continue;
                placed.add(c.id());
                if (!groupHit && !c.text().toLowerCase(Locale.ROOT).contains(q)) continue;
                part.append(card(c.text(), next.get(c.id())));
            }
            if (groupHit || !part.isEmpty()) sb.append("\n## ").append(g.text()).append('\n').append(part);
        }
        StringBuilder rest = new StringBuilder();
        for (Node c : cards) {
            if (placed.contains(c.id())) continue;
            if (q != null && !c.text().toLowerCase(Locale.ROOT).contains(q)) continue;
            rest.append(card(c.text(), next.get(c.id())));
        }
        if (!rest.isEmpty()) sb.append("\n## (other)\n").append(rest);
        return sb.toString();
    }

    private static String card(String text, List<String> next) {
        StringBuilder sb = new StringBuilder("- ").append(text.replace("\n", " | "));
        if (next != null) sb.append("  -> ").append(String.join("; ", next));
        return sb.append('\n').toString();
    }

    private static String firstLine(String s) {
        int i = s.indexOf('\n');
        return i < 0 ? s : s.substring(0, i);
    }

    // --- mods ---

    private static String listMods(String q) {
        List<IModInfo> mods = new ArrayList<>(ModList.get().getMods());
        mods.sort(Comparator.comparing(IModInfo::getModId));
        StringBuilder sb = new StringBuilder();
        int n = 0;
        for (IModInfo m : mods) {
            String desc = m.getDescription() == null ? "" : m.getDescription().strip().replaceAll("\\s+", " ");
            if (q != null && !(m.getModId() + " " + m.getDisplayName() + " " + desc).toLowerCase(Locale.ROOT).contains(q)) continue;
            n++;
            sb.append(m.getModId()).append(" | ").append(m.getDisplayName()).append(" | ").append(m.getVersion());
            if (q != null) {
                sb.append(" | ").append(m.getOwningFile().getFile().getFileName());
                if (!desc.isEmpty()) sb.append(" | ").append(desc.length() > 200 ? desc.substring(0, 200) + "..." : desc);
            }
            sb.append('\n');
        }
        return n + " mods" + (q == null ? " (use query for details)" : "") + "\n" + sb;
    }

    private static String modJar(JsonObject a) throws IOException {
        String mod = Tools.str(a, "mod");
        IModFileInfo info = ModList.get().getModFileById(mod);
        if (info == null) {
            String like = ModList.get().getMods().stream().map(IModInfo::getModId)
                .filter(id -> id.contains(mod.toLowerCase(Locale.ROOT))).limit(20).collect(Collectors.joining(", "));
            return "Unknown mod ID " + mod + (like.isEmpty() ? "" : ". Similar: " + like);
        }
        Path root = info.getFile().getSecureJar().getRootPath();
        String path = Tools.str(a, "path");
        String grep = Tools.lower(Tools.str(a, "grep"));
        String pattern = Tools.lower(Tools.str(a, "pattern"));
        if (path != null) {
            Path p = root.resolve(path.startsWith("/") ? path.substring(1) : path);
            if (!Files.exists(p)) return "Not found in " + info.getFile().getFileName() + ": " + path;
            if (Files.isDirectory(p)) return listTree(root, p, pattern);
            byte[] bytes = Files.readAllBytes(p);
            if (path.endsWith(".class")) return classSummary(bytes);
            if (!isText(path, bytes)) return "Binary file, " + bytes.length + " bytes.";
            return page(new String(bytes, StandardCharsets.UTF_8), grep, Tools.integer(a, "offset", 0));
        }
        if (grep != null) return grepTree(root, root, grep, pattern);
        return info.getFile().getFileName() + "\n" + listTree(root, root, pattern);
    }

    // --- pack files ---

    private static String packFile(JsonObject a) throws IOException {
        Path game = FMLPaths.GAMEDIR.get().toAbsolutePath().normalize();
        String rel = Tools.str(a, "path").replace('\\', '/');
        while (rel.startsWith("/") || rel.startsWith("./")) rel = rel.substring(rel.startsWith("/") ? 1 : 2);
        Path p = game.resolve(rel).normalize();
        if (!p.startsWith(game)) throw new SecurityException("Path outside the server folder.");
        String norm = game.relativize(p).toString().replace('\\', '/');
        boolean ok = BridgeConfig.PACK_PATHS.get().stream().map(s -> s.replace('\\', '/').replaceAll("/+$", ""))
            .anyMatch(s -> norm.equals(s) || norm.startsWith(s + "/") || s.startsWith(norm + "/") || norm.isEmpty());
        if (!ok) throw new SecurityException("Not an allowed pack path. Allowed: " + String.join(", ", BridgeConfig.PACK_PATHS.get()));
        if (!Files.exists(p)) return "Not found: " + norm;
        String grep = Tools.lower(Tools.str(a, "grep"));
        if (Files.isDirectory(p)) {
            if (norm.isEmpty() || BridgeConfig.PACK_PATHS.get().stream().anyMatch(s -> s.startsWith(norm + "/")))
                return "Allowed paths: " + String.join(", ", BridgeConfig.PACK_PATHS.get());
            return grep != null ? grepTree(game, p, grep, null) : listTree(game, p, null);
        }
        byte[] bytes = Files.readAllBytes(p);
        if (!isText(norm, bytes)) return "Binary file, " + bytes.length + " bytes.";
        return page(new String(bytes, StandardCharsets.UTF_8), grep, Tools.integer(a, "offset", 0));
    }

    // --- helpers ---

    private static String listTree(Path root, Path dir, String pattern) throws IOException {
        try (Stream<Path> s = Files.walk(dir)) {
            List<Path> files = s.filter(Files::isRegularFile)
                .filter(f -> pattern == null || root.relativize(f).toString().toLowerCase(Locale.ROOT).contains(pattern))
                .sorted().toList();
            StringBuilder sb = new StringBuilder(files.size() + " files\n");
            for (Path f : files.subList(0, Math.min(400, files.size())))
                sb.append(root.relativize(f).toString().replace('\\', '/')).append("  ").append(Files.size(f)).append('\n');
            if (files.size() > 400) sb.append("... use pattern to narrow down\n");
            return sb.toString();
        }
    }

    private static String grepTree(Path root, Path dir, String grep, String pattern) throws IOException {
        StringBuilder sb = new StringBuilder();
        int hits = 0;
        try (Stream<Path> s = Files.walk(dir)) {
            for (Path f : (Iterable<Path>) s.filter(Files::isRegularFile).sorted()::iterator) {
                String rel = root.relativize(f).toString().replace('\\', '/');
                if (pattern != null && !rel.toLowerCase(Locale.ROOT).contains(pattern)) continue;
                if (Files.size(f) > 4_000_000) continue;
                byte[] b = Files.readAllBytes(f);
                if (!isText(rel, b)) continue;
                String[] lines = new String(b, StandardCharsets.UTF_8).split("\n");
                for (int i = 0; i < lines.length; i++) {
                    if (!lines[i].toLowerCase(Locale.ROOT).contains(grep)) continue;
                    String l = lines[i].strip();
                    sb.append(rel).append(':').append(i + 1).append(": ").append(l.length() > 200 ? l.substring(0, 200) + "..." : l).append('\n');
                    if (++hits >= 150) return sb.append("... more hits, narrow the search\n").toString();
                }
            }
        }
        return hits == 0 ? "No matches." : sb.toString();
    }

    private static String page(String text, String grep, int offset) {
        if (grep != null) {
            StringBuilder sb = new StringBuilder();
            String[] lines = text.split("\n");
            int hits = 0;
            for (int i = 0; i < lines.length && hits < 150; i++)
                if (lines[i].toLowerCase(Locale.ROOT).contains(grep)) { sb.append(i + 1).append(": ").append(lines[i].strip()).append('\n'); hits++; }
            return hits == 0 ? "No matches." : sb.toString();
        }
        int len = 30_000;
        offset = Math.max(0, Math.min(offset, text.length()));
        String part = text.substring(offset, Math.min(text.length(), offset + len));
        if (offset + len < text.length()) part += "\n... (" + text.length() + " chars total, continue with offset " + (offset + len) + ")";
        return part;
    }

    private static boolean isText(String name, byte[] b) {
        String n = name.toLowerCase(Locale.ROOT);
        int dot = n.lastIndexOf('.');
        if (dot >= 0 && TEXT_EXT.contains(n.substring(dot + 1))) return true;
        for (int i = 0; i < Math.min(b.length, 2000); i++) if (b[i] == 0) return false;
        return dot < 0;
    }

    static String classSummary(byte[] bytes) {
        StringBuilder head = new StringBuilder();
        List<String> fields = new ArrayList<>(), methods = new ArrayList<>();
        Set<String> strings = new LinkedHashSet<>();
        new ClassReader(bytes).accept(new ClassVisitor(Opcodes.ASM9) {
            @Override
            public void visit(int v, int access, String name, String sig, String sup, String[] itf) {
                head.append("class ").append(name.replace('/', '.')).append(" extends ").append(sup == null ? "-" : sup.replace('/', '.'));
                if (itf != null && itf.length > 0) head.append(" implements ").append(String.join(", ", itf).replace('/', '.'));
                head.append('\n');
            }

            @Override
            public FieldVisitor visitField(int access, String name, String desc, String sig, Object value) {
                fields.add(name + " : " + desc + (value != null ? " = " + value : ""));
                return null;
            }

            @Override
            public MethodVisitor visitMethod(int access, String name, String desc, String sig, String[] ex) {
                methods.add(name + desc);
                return new MethodVisitor(Opcodes.ASM9) {
                    @Override
                    public void visitLdcInsn(Object value) {
                        if (value instanceof String s && strings.size() < 300) strings.add(s);
                    }
                };
            }
        }, ClassReader.SKIP_FRAMES);
        StringBuilder sb = new StringBuilder(head);
        sb.append("fields:\n");
        fields.forEach(f -> sb.append("  ").append(f).append('\n'));
        sb.append("methods:\n");
        methods.forEach(m -> sb.append("  ").append(m).append('\n'));
        if (!strings.isEmpty()) {
            sb.append("string constants:\n");
            strings.forEach(s -> sb.append("  \"").append(s.length() > 200 ? s.substring(0, 200) + "..." : s).append("\"\n"));
        }
        return sb.toString();
    }
}
