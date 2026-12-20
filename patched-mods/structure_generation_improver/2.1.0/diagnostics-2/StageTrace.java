package com.vivideru.sgi.diagnostics;

import java.io.*;
import java.lang.reflect.*;
import java.nio.file.*;
import java.time.Instant;
import java.util.*;

/** Samples only the existing chunk; no neighboring reads or heightmap updates. */
public final class StageTrace {
    private static final int CENTER_X = Integer.getInteger("sgi.stages.chunkX", 76);
    private static final int CENTER_Z = Integer.getInteger("sgi.stages.chunkZ", 432);
    private static final int RADIUS = Math.max(0, Math.min(16, Integer.getInteger("sgi.stages.radius", 3)));
    private static final String DIMENSION = System.getProperty("sgi.stages.dimension", "minecraft:overworld");
    private static final Path FILE = Path.of("logs", "sgi-stages.log");
    private static final long LIMIT = 32L * 1024 * 1024;
    private static final Set<String> NATURAL = Set.of(
        "stone", "dirt", "grass_block", "granite", "diorite", "andesite", "tuff", "calcite",
        "gravel", "sand", "red_sand", "clay", "mud", "coarse_dirt", "rooted_dirt", "podzol",
        "snow_block", "terracotta", "deepslate", "dripstone_block", "moss_block");
    private static BufferedWriter writer;
    private static long bytes;
    private static boolean warned;
    private static final Map<Class<?>, Access> ACCESS = new HashMap<>();

    private record Access(Method pos, Method block, Method min, Method max,
                          Constructor<?> mutable, Method set) {}
    private record State(boolean air, boolean solid, boolean terrain, int hash, String name) {}

    private static synchronized Access access(Object chunk) throws Exception {
        Access known = ACCESS.get(chunk.getClass());
        if (known != null) return known;
        ClassLoader loader = StageTrace.class.getClassLoader();
        Class<?> pos = Class.forName("net.minecraft.core.BlockPos", false, loader);
        Class<?> mutable = Class.forName("net.minecraft.core.BlockPos$MutableBlockPos", false, loader);
        Access value = new Access(chunk.getClass().getMethod("getPos"),
            chunk.getClass().getMethod("getBlockState", pos),
            chunk.getClass().getMethod("getMinBuildHeight"), chunk.getClass().getMethod("getMaxBuildHeight"),
            mutable.getConstructor(), mutable.getMethod("set", int.class, int.class, int.class));
        ACCESS.put(chunk.getClass(), value);
        return value;
    }

    public static boolean focus(Object chunk) {
        if (Boolean.getBoolean("sgi.diagnostics.disabled") || Boolean.getBoolean("sgi.stages.disabled")) return false;
        try {
            Object pos = access(chunk).pos.invoke(chunk);
            return Math.abs(pos.getClass().getField("x").getInt(pos) - CENTER_X) <= RADIUS
                && Math.abs(pos.getClass().getField("z").getInt(pos) - CENTER_Z) <= RADIUS;
        } catch (Throwable failure) { warn(failure); return false; }
    }

    public static void capture(String phase, String stage, Object context, Object chunk, Throwable error) {
        if (!focus(chunk)) return;
        try {
            Object level = call(context, "level");
            String dimension = String.valueOf(call(call(level, "dimension"), "location"));
            if (!DIMENSION.equals(dimension)) return;
            Access a = access(chunk);
            Object pos = a.pos.invoke(chunk);
            int cx = pos.getClass().getField("x").getInt(pos);
            int cz = pos.getClass().getField("z").getInt(pos);
            int min = (Integer) a.min.invoke(chunk), max = (Integer) a.max.invoke(chunk);
            String prefix = Instant.now() + " pid=" + ProcessHandle.current().pid()
                + " thread=" + Thread.currentThread().getName() + " dimension=" + dimension
                + " chunk=" + cx + "," + cz + " phase=" + phase + " stage=" + stage;
            StringBuilder out = new StringBuilder(prefix).append(" generator=")
                .append(call(context, "generator").getClass().getName())
                .append(" range=").append(min).append("..").append(max - 1)
                .append(" error=").append(error == null ? "none" : error).append('\n');
            Map<Object, State> palette = new IdentityHashMap<>();
            Object mutable = a.mutable.newInstance();
            for (int z = 0; z < 16; z++) for (int x = 0; x < 16; x++) {
                if (x != 0 && x != 15 && z != 0 && z != 15 && !(x == 8 && z == 8)) continue;
                int wx = cx * 16 + x, wz = cz * 16 + z;
                int top = min - 1, solid = min - 1, terrain = min - 1;
                String topName = "-", solidName = "-", terrainName = "-";
                long hash = 0xcbf29ce484222325L;
                for (int y = max - 1; y >= min; y--) {
                    a.set.invoke(mutable, wx, y, wz);
                    Object block = a.block.invoke(chunk, mutable);
                    State s = palette.get(block);
                    if (s == null) {
                        String text = block.toString();
                        int start = text.indexOf("Block{");
                        int end = start < 0 ? -1 : text.indexOf('}', start);
                        String name = end < 0 ? text : text.substring(start + 6, end);
                        boolean air = (Boolean) call(block, "isAir");
                        boolean motion = (Boolean) call(block, "blocksMotion");
                        boolean fluid = !(Boolean) call(call(block, "getFluidState"), "isEmpty");
                        s = new State(air, motion && !fluid && !name.contains("leaves") && !name.endsWith("_log"),
                            name.startsWith("minecraft:") && NATURAL.contains(name.substring(10)), text.hashCode(), name);
                        palette.put(block, s);
                    }
                    hash = (hash ^ Integer.toUnsignedLong(s.hash)) * 0x100000001b3L;
                    if (top < min && !s.air) { top = y; topName = s.name; }
                    if (solid < min && s.solid) { solid = y; solidName = s.name; }
                    if (terrain < min && s.terrain) { terrain = y; terrainName = s.name; }
                }
                out.append(prefix).append(" x=").append(wx).append(" z=").append(wz)
                    .append(" top=").append(top).append(':').append(topName)
                    .append(" solid=").append(solid).append(':').append(solidName)
                    .append(" terrain=").append(terrain).append(':').append(terrainName)
                    .append(" columnHash=").append(Long.toUnsignedString(hash, 16)).append('\n');
            }
            write(out.toString());
        } catch (Throwable failure) { warn(failure); }
    }

    private static Object call(Object o, String name) throws Exception {
        return o.getClass().getMethod(name).invoke(o);
    }
    private static synchronized void warn(Throwable failure) {
        if (!warned) {
            warned = true;
            System.err.println("[SGI-STAGES] Snapshot failed (generation continues): " + failure);
            failure.printStackTrace();
        }
    }
    private static synchronized void write(String text) throws IOException {
        if (writer == null || bytes + text.length() > LIMIT) {
            boolean rotate = writer != null || (Files.exists(FILE) && Files.size(FILE) >= LIMIT);
            if (writer != null) writer.close();
            Files.createDirectories(FILE.getParent());
            if (rotate) for (int i = 3; i >= 1; i--) {
                Path from = i == 1 ? FILE : FILE.resolveSibling(FILE.getFileName() + "." + (i - 1));
                if (Files.exists(from)) Files.move(from, FILE.resolveSibling(FILE.getFileName() + "." + i),
                    StandardCopyOption.REPLACE_EXISTING);
            }
            writer = Files.newBufferedWriter(FILE, java.nio.charset.StandardCharsets.UTF_8,
                StandardOpenOption.CREATE, StandardOpenOption.APPEND);
            bytes = Files.size(FILE);
            System.out.println("[SGI-STAGES] diagnostics-2 snapshots to " + FILE.toAbsolutePath());
        }
        writer.write(text); writer.flush();
        bytes += text.getBytes(java.nio.charset.StandardCharsets.UTF_8).length;
    }
}
