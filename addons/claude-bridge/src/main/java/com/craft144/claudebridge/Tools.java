package com.craft144.claudebridge;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.mojang.serialization.JsonOps;
import java.lang.ref.WeakReference;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import java.util.function.Supplier;
import java.util.stream.Collectors;
import net.minecraft.commands.CommandSource;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.core.BlockPos;
import net.minecraft.core.Direction;
import net.minecraft.core.HolderSet;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.network.chat.Component;
import net.minecraft.resources.ResourceKey;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.tags.TagKey;
import net.minecraft.world.effect.MobEffectInstance;
import net.minecraft.world.entity.Entity;
import net.minecraft.world.entity.LivingEntity;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.crafting.Ingredient;
import net.minecraft.world.item.crafting.Recipe;
import net.minecraft.world.item.crafting.RecipeHolder;
import net.minecraft.world.item.crafting.RecipeManager;
import net.minecraft.world.level.Level;
import net.minecraft.world.level.block.entity.BlockEntity;
import net.minecraft.world.level.block.state.BlockState;
import net.minecraft.world.phys.BlockHitResult;
import net.minecraft.world.phys.HitResult;
import net.minecraft.world.phys.Vec2;
import net.minecraft.world.phys.Vec3;
import net.neoforged.neoforge.capabilities.Capabilities;
import net.neoforged.neoforge.energy.IEnergyStorage;
import net.neoforged.neoforge.fluids.FluidStack;
import net.neoforged.neoforge.fluids.capability.IFluidHandler;
import net.neoforged.neoforge.items.IItemHandler;
import net.neoforged.neoforge.server.ServerLifecycleHooks;

/** MCP tools backed by the running server. */
final class Tools {
    private static final int MAX_OUT = 40_000;

    private WeakReference<RecipeManager> cachedManager = new WeakReference<>(null);
    private final Map<ResourceLocation, String> recipeJson = new ConcurrentHashMap<>();

    // --- tool list ---

    JsonArray list() {
        boolean ro = ClaudeBridge.mode() != BridgeConfig.Mode.FULL;
        JsonArray a = new JsonArray();
        a.add(tool("server_info", "Server status: mode, TPS/MSPT, online players, dimensions, time, weather, mod count.", schema()));
        a.add(tool("search_recipes",
            "Search the live recipes loaded in the running game (includes KubeJS and datapack changes). "
                + "Filter by output item, input item, recipe type and/or free text. Returns recipe JSON.",
            schema(
                prop("output", "string", "Item ID that the recipe produces, e.g. modern_industrialization:motor"),
                prop("input", "string", "Item ID used as an ingredient"),
                prop("type", "string", "Recipe type ID or part of it, e.g. minecraft:crafting_shaped or modern_industrialization"),
                prop("query", "string", "Free text matched against recipe ID and JSON"),
                prop("limit", "integer", "Max results (default 10, max 50)"))));
        a.add(tool("search_items",
            "Search registered items by ID or display name, or list the items in a tag. Shows tags.",
            schema(
                prop("query", "string", "Text matched against item ID and display name"),
                prop("tag", "string", "Item tag ID to list, e.g. c:ingots/bronze"),
                prop("limit", "integer", "Max results (default 25, max 200)"))));
        a.add(tool("find_entities",
            "Find entities in loaded chunks. Filter by type, name, dimension and distance from a player or position.",
            schema(
                prop("type", "string", "Entity type ID or part of it, e.g. minecraft:zombie or villager"),
                prop("name", "string", "Part of the entity's name"),
                prop("dimension", "string", "Dimension ID, e.g. minecraft:overworld"),
                prop("near_player", "string", "Player name to search around"),
                prop("x", "number", "Center X"), prop("y", "number", "Center Y"), prop("z", "number", "Center Z"),
                prop("radius", "number", "Radius in blocks around the center"),
                prop("living_only", "boolean", "Only living entities (default true)"),
                prop("limit", "integer", "Max results (default 25, max 200)"))));
        a.add(tool("get_player",
            "Player details: position, dimension, health, food, XP, effects, held item, armor and inventory. "
                + "Without a name, lists online players.",
            schema(
                prop("name", "string", "Player name"),
                prop("ender_chest", "boolean", "Also include the ender chest"))));
        a.add(tool("get_block",
            "Block state, block entity NBT and item/energy/fluid contents at a position, "
                + "or the block a player is looking at.",
            schema(
                prop("looking_at_player", "string", "Player name: use the block this player is looking at"),
                prop("dimension", "string", "Dimension ID (default overworld)"),
                prop("x", "integer", "X"), prop("y", "integer", "Y"), prop("z", "integer", "Z"))));
        a.add(tool("run_command",
            ro ? "Run a read-only server command (READONLY mode: only allowed query commands) and return its output."
               : "Run any server command with op level 4 and return its output. Optionally as a player.",
            schema(
                prop("command", "string", "Command without the leading slash"),
                prop("as_player", "string", "Run as this player (their position and dimension)")),
            "command"));
        if (ClaudeBridge.pranks() != null) {
            a.add(tool("prank",
                "Play a harmless, self-reverting prank on a player who is arguing with you, insulting you or telling you "
                    + "to shut up. One prank per message, never on someone who just asks a normal question. Returns 'Done: ...' "
                    + "or 'Refused: ...'. Pranks:\n" + Pranks.HELP,
                schema(
                    prop("player", "string", "Exact name of the online player to prank"),
                    prop("prank", "string", "adventure, launch, blind, dizzy, slow, glow, spin, scare, zap, hotbar or title"),
                    prop("seconds", "integer", "adventure only: duration in seconds (default 30, max 60)"),
                    prop("text", "string", "title only: the text to show (max 40 chars)")),
                "player", "prank"));
        }
        PackTools.addTo(a);
        return a;
    }

    // --- dispatch ---

    String call(String name, JsonObject args) throws Exception {
        MinecraftServer s = ServerLifecycleHooks.getCurrentServer();
        if (s == null) throw new IllegalStateException("Server is not running");
        if (ClaudeBridge.mode() == BridgeConfig.Mode.OFF) throw new IllegalStateException("Claude Bridge is OFF");
        String out = switch (name) {
            case "server_info" -> onServer(s, () -> serverInfo(s));
            case "search_recipes" -> searchRecipes(s, args);
            case "search_items" -> onServer(s, () -> searchItems(args));
            case "find_entities" -> onServer(s, () -> findEntities(s, args));
            case "get_player" -> onServer(s, () -> getPlayer(s, args));
            case "get_block" -> onServer(s, () -> getBlock(s, args));
            case "run_command" -> runCommand(s, args);
            case "prank" -> {
                Pranks pr = ClaudeBridge.pranks();
                if (pr == null) throw new IllegalStateException("Pranks are disabled");
                yield onServer(s, () -> pr.run(args));
            }
            default -> {
                String r = PackTools.call(name, args);
                if (r == null) throw new IllegalArgumentException("Unknown tool: " + name);
                yield r;
            }
        };
        return out.length() > MAX_OUT ? out.substring(0, MAX_OUT) + "\n... (truncated)" : out;
    }

    // --- tools ---

    private String serverInfo(MinecraftServer s) {
        StringBuilder sb = new StringBuilder();
        double mspt = s.getAverageTickTimeNanos() / 1_000_000.0;
        sb.append("mode: ").append(ClaudeBridge.mode()).append('\n');
        sb.append("minecraft: ").append(s.getServerVersion()).append(", mods: ")
            .append(net.neoforged.fml.ModList.get().size()).append('\n');
        sb.append(String.format(Locale.ROOT, "mspt: %.1f, tps: %.1f%n", mspt, Math.min(20.0, 1000.0 / Math.max(mspt, 0.001))));
        sb.append("players: ").append(s.getPlayerList().getPlayers().stream()
            .map(p -> p.getGameProfile().getName()).collect(Collectors.joining(", "))).append('\n');
        ServerLevel ow = s.overworld();
        sb.append("day: ").append(ow.getDayTime() / 24000).append(", time: ").append(ow.getDayTime() % 24000)
            .append(", weather: ").append(ow.isThundering() ? "thunder" : ow.isRaining() ? "rain" : "clear").append('\n');
        sb.append("dimensions:\n");
        for (ServerLevel l : s.getAllLevels()) {
            int count = 0;
            for (Entity ignored : l.getAllEntities()) count++;
            sb.append("  ").append(l.dimension().location()).append(" entities=").append(count)
                .append(" players=").append(l.players().size()).append('\n');
        }
        return sb.toString();
    }

    private String searchRecipes(MinecraftServer s, JsonObject args) throws Exception {
        String output = str(args, "output");
        String input = str(args, "input");
        String type = lower(str(args, "type"));
        String query = lower(str(args, "query"));
        int limit = clamp(integer(args, "limit", 10), 1, 50);
        if (output == null && input == null && type == null && query == null)
            return "Give at least one of output, input, type or query.";

        List<RecipeHolder<?>> all = onServer(s, () -> {
            RecipeManager rm = s.getRecipeManager();
            if (cachedManager.get() != rm) {
                cachedManager = new WeakReference<>(rm);
                recipeJson.clear();
            }
            return new ArrayList<>(rm.getRecipes());
        });
        Item outItem = output == null ? null : item(output);
        Item inItem = input == null ? null : item(input);
        String outId = outItem == null ? output : BuiltInRegistries.ITEM.getKey(outItem).toString();
        String inId = inItem == null ? input : BuiltInRegistries.ITEM.getKey(inItem).toString();

        StringBuilder sb = new StringBuilder();
        int found = 0, total = 0;
        for (RecipeHolder<?> h : all) {
            Recipe<?> r = h.value();
            String typeId = String.valueOf(BuiltInRegistries.RECIPE_TYPE.getKey(r.getType()));
            if (type != null && !typeId.toLowerCase(Locale.ROOT).contains(type)) continue;
            ItemStack result = result(s, r);
            String json = null;
            if (outId != null) {
                boolean hit = !result.isEmpty() && BuiltInRegistries.ITEM.getKey(result.getItem()).toString().equals(outId);
                if (!hit) {
                    json = json(s, h);
                    hit = inOutputSection(json, "\"" + outId + "\"");
                }
                if (!hit) continue;
            }
            if (inId != null) {
                boolean hit = inItem != null && r.getIngredients().stream().anyMatch(i -> test(i, inItem));
                if (!hit) {
                    if (json == null) json = json(s, h);
                    hit = json.contains("\"" + inId + "\"");
                }
                if (!hit) continue;
            }
            if (query != null) {
                if (json == null) json = json(s, h);
                if (!h.id().toString().contains(query) && !json.toLowerCase(Locale.ROOT).contains(query)) continue;
            }
            total++;
            if (found >= limit) continue;
            found++;
            if (json == null) json = json(s, h);
            sb.append("== ").append(h.id()).append("  [").append(typeId).append("]");
            if (!result.isEmpty()) sb.append("  -> ").append(stack(result));
            sb.append('\n').append(json.length() > 3000 ? json.substring(0, 3000) + "...(cut)" : json).append("\n\n");
        }
        if (total == 0) return "No recipes found." + (output != null && outItem == null ? " (unknown item " + output + ")" : "");
        return "Showing " + found + " of " + total + " recipes.\n\n" + sb;
    }

    private static final java.util.regex.Pattern ROLE_KEY = java.util.regex.Pattern.compile(
        "\"([A-Za-z_]*(?:result|output|input|ingredient|key|base|addition|template|catalyst)[A-Za-z_]*)\"\\s*:",
        java.util.regex.Pattern.CASE_INSENSITIVE);

    /** True if the item appears under an output/result key rather than an input key. */
    private static boolean inOutputSection(String json, String needle) {
        int at = json.indexOf(needle);
        while (at >= 0) {
            String role = null;
            var m = ROLE_KEY.matcher(json);
            while (m.find() && m.start() < at) role = m.group(1).toLowerCase(Locale.ROOT);
            if (role != null && (role.contains("result") || role.contains("output"))) return true;
            at = json.indexOf(needle, at + 1);
        }
        return false;
    }

    private String searchItems(JsonObject args) {
        String query = lower(str(args, "query"));
        String tag = str(args, "tag");
        int limit = clamp(integer(args, "limit", 25), 1, 200);
        StringBuilder sb = new StringBuilder();
        if (tag != null) {
            ResourceLocation rl = ResourceLocation.tryParse(tag.startsWith("#") ? tag.substring(1) : tag);
            if (rl == null) return "Bad tag ID.";
            Optional<HolderSet.Named<Item>> set = BuiltInRegistries.ITEM.getTag(TagKey.create(Registries.ITEM, rl));
            if (set.isEmpty()) return "Tag #" + rl + " not found or empty.";
            sb.append("#").append(rl).append(" (").append(set.get().size()).append(" items):\n");
            set.get().stream().limit(limit).forEach(h -> sb.append("  ").append(h.getRegisteredName())
                .append("  \"").append(new ItemStack(h).getHoverName().getString()).append("\"\n"));
            return sb.toString();
        }
        if (query == null) return "Give query or tag.";
        int n = 0;
        for (ResourceLocation id : BuiltInRegistries.ITEM.keySet()) {
            Item it = BuiltInRegistries.ITEM.get(id);
            String display = new ItemStack(it).getHoverName().getString();
            if (!id.toString().contains(query) && !display.toLowerCase(Locale.ROOT).contains(query)) continue;
            if (++n > limit) continue;
            String tags = it.builtInRegistryHolder().tags().map(t -> "#" + t.location()).limit(12)
                .collect(Collectors.joining(" "));
            sb.append(id).append("  \"").append(display).append("\"  ").append(tags).append('\n');
        }
        if (n == 0) return "No items found.";
        return (n > limit ? "Showing " + limit + " of " + n + "\n" : "") + sb;
    }

    private String findEntities(MinecraftServer s, JsonObject args) {
        String type = lower(str(args, "type"));
        String name = lower(str(args, "name"));
        String dim = str(args, "dimension");
        String near = str(args, "near_player");
        boolean living = bool(args, "living_only", true);
        int limit = clamp(integer(args, "limit", 25), 1, 200);
        Double radius = num(args, "radius");

        Vec3 center = null;
        ResourceKey<Level> centerDim = null;
        if (near != null) {
            ServerPlayer p = s.getPlayerList().getPlayerByName(near);
            if (p == null) return "Player " + near + " is not online.";
            center = p.position();
            centerDim = p.level().dimension();
        } else if (num(args, "x") != null && num(args, "z") != null) {
            center = new Vec3(num(args, "x"), num(args, "y") == null ? 64 : num(args, "y"), num(args, "z"));
        }
        if (dim != null) {
            ServerLevel l = level(s, dim);
            if (l == null) return "Unknown dimension " + dim;
            centerDim = l.dimension();
        }

        record Hit(Entity e, double dist) {}
        List<Hit> hits = new ArrayList<>();
        for (ServerLevel l : s.getAllLevels()) {
            if (centerDim != null && l.dimension() != centerDim) continue;
            for (Entity e : l.getAllEntities()) {
                if (living && !(e instanceof LivingEntity)) continue;
                String typeId = BuiltInRegistries.ENTITY_TYPE.getKey(e.getType()).toString();
                if (type != null && !typeId.contains(type)) continue;
                if (name != null && !e.getName().getString().toLowerCase(Locale.ROOT).contains(name)) continue;
                double d = center == null ? -1 : e.position().distanceTo(center);
                if (radius != null && center != null && d > radius) continue;
                hits.add(new Hit(e, d));
            }
        }
        if (center != null) hits.sort(Comparator.comparingDouble(Hit::dist));
        StringBuilder sb = new StringBuilder("Found " + hits.size() + " entities.\n");
        for (Hit h : hits.subList(0, Math.min(limit, hits.size()))) {
            Entity e = h.e();
            sb.append(BuiltInRegistries.ENTITY_TYPE.getKey(e.getType()));
            if (e.hasCustomName() || e instanceof ServerPlayer) sb.append(" \"").append(e.getName().getString()).append('"');
            sb.append(" @ ").append(e.level().dimension().location()).append(' ').append(pos(e.position()));
            if (h.dist() >= 0) sb.append(String.format(Locale.ROOT, " dist=%.1f", h.dist()));
            if (e instanceof LivingEntity le)
                sb.append(String.format(Locale.ROOT, " hp=%.1f/%.1f", le.getHealth(), le.getMaxHealth()));
            sb.append(" uuid=").append(e.getStringUUID()).append('\n');
        }
        return sb.toString();
    }

    private String getPlayer(MinecraftServer s, JsonObject args) {
        String name = str(args, "name");
        if (name == null) {
            return "Online: " + s.getPlayerList().getPlayers().stream()
                .map(p -> p.getGameProfile().getName() + " (" + p.level().dimension().location() + " " + pos(p.position()) + ")")
                .collect(Collectors.joining(", "));
        }
        ServerPlayer p = s.getPlayerList().getPlayerByName(name);
        if (p == null) return "Player " + name + " is not online.";
        StringBuilder sb = new StringBuilder();
        sb.append(p.getGameProfile().getName()).append(" uuid=").append(p.getStringUUID()).append('\n');
        sb.append("dimension: ").append(p.level().dimension().location()).append(" pos: ").append(pos(p.position()))
            .append(String.format(Locale.ROOT, " yaw=%.0f pitch=%.0f%n", p.getYRot(), p.getXRot()));
        sb.append("gamemode: ").append(p.gameMode.getGameModeForPlayer().getName())
            .append(String.format(Locale.ROOT, " health: %.1f/%.1f", p.getHealth(), p.getMaxHealth()))
            .append(" food: ").append(p.getFoodData().getFoodLevel())
            .append(" xp level: ").append(p.experienceLevel).append('\n');
        if (!p.getActiveEffects().isEmpty()) {
            sb.append("effects: ");
            for (MobEffectInstance m : p.getActiveEffects())
                sb.append(m.getEffect().getRegisteredName()).append(" ").append(m.getAmplifier() + 1)
                    .append(" (").append(m.getDuration() / 20).append("s) ");
            sb.append('\n');
        }
        sb.append("main hand: ").append(stack(p.getMainHandItem())).append('\n');
        sb.append("off hand: ").append(stack(p.getOffhandItem())).append('\n');
        sb.append("armor: ");
        for (ItemStack a : p.getInventory().armor) if (!a.isEmpty()) sb.append(stack(a)).append("; ");
        sb.append("\ninventory:\n");
        List<ItemStack> items = p.getInventory().items;
        for (int i = 0; i < items.size(); i++)
            if (!items.get(i).isEmpty()) sb.append("  [").append(i).append("] ").append(stack(items.get(i))).append('\n');
        if (bool(args, "ender_chest", false)) {
            sb.append("ender chest:\n");
            var ec = p.getEnderChestInventory();
            for (int i = 0; i < ec.getContainerSize(); i++)
                if (!ec.getItem(i).isEmpty()) sb.append("  [").append(i).append("] ").append(stack(ec.getItem(i))).append('\n');
        }
        return sb.toString();
    }

    private String getBlock(MinecraftServer s, JsonObject args) {
        ServerLevel level;
        BlockPos bp;
        String looker = str(args, "looking_at_player");
        if (looker != null) {
            ServerPlayer p = s.getPlayerList().getPlayerByName(looker);
            if (p == null) return "Player " + looker + " is not online.";
            HitResult hit = p.pick(20.0, 1.0f, false);
            if (!(hit instanceof BlockHitResult bh) || hit.getType() == HitResult.Type.MISS)
                return looker + " is not looking at a block within 20 blocks.";
            level = p.serverLevel();
            bp = bh.getBlockPos();
        } else {
            Double x = num(args, "x"), y = num(args, "y"), z = num(args, "z");
            if (x == null || y == null || z == null) return "Give x, y, z or looking_at_player.";
            String dim = str(args, "dimension");
            level = dim == null ? s.overworld() : level(s, dim);
            if (level == null) return "Unknown dimension " + dim;
            bp = BlockPos.containing(x, y, z);
        }
        if (!level.isLoaded(bp)) return "Chunk at " + bp.toShortString() + " is not loaded.";
        BlockState state = level.getBlockState(bp);
        StringBuilder sb = new StringBuilder();
        sb.append(level.dimension().location()).append(' ').append(bp.toShortString()).append(": ").append(state).append('\n');
        BlockEntity be = level.getBlockEntity(bp);
        if (be != null) {
            String nbt = be.saveWithFullMetadata(s.registryAccess()).toString();
            sb.append("block entity: ").append(nbt.length() > 8000 ? nbt.substring(0, 8000) + "...(cut)" : nbt).append('\n');
        }
        IItemHandler items = level.getCapability(Capabilities.ItemHandler.BLOCK, bp, (Direction) null);
        if (items != null) {
            sb.append("items (").append(items.getSlots()).append(" slots):\n");
            for (int i = 0; i < items.getSlots(); i++)
                if (!items.getStackInSlot(i).isEmpty()) sb.append("  [").append(i).append("] ").append(stack(items.getStackInSlot(i))).append('\n');
        }
        IEnergyStorage energy = level.getCapability(Capabilities.EnergyStorage.BLOCK, bp, (Direction) null);
        if (energy != null) sb.append("energy: ").append(energy.getEnergyStored()).append('/').append(energy.getMaxEnergyStored()).append(" FE\n");
        IFluidHandler fluids = level.getCapability(Capabilities.FluidHandler.BLOCK, bp, (Direction) null);
        if (fluids != null) {
            for (int i = 0; i < fluids.getTanks(); i++) {
                FluidStack f = fluids.getFluidInTank(i);
                sb.append("tank ").append(i).append(": ")
                    .append(f.isEmpty() ? "empty" : BuiltInRegistries.FLUID.getKey(f.getFluid()) + " " + f.getAmount() + "mB")
                    .append(" / ").append(fluids.getTankCapacity(i)).append("mB\n");
            }
        }
        return sb.toString();
    }

    private String runCommand(MinecraftServer s, JsonObject args) throws Exception {
        String cmd = str(args, "command");
        if (cmd == null) return "Missing command.";
        cmd = cmd.strip();
        if (cmd.startsWith("/")) cmd = cmd.substring(1);
        if (ClaudeBridge.mode() != BridgeConfig.Mode.FULL && !readOnlyAllowed(cmd))
            throw new SecurityException("READONLY mode: '" + cmd + "' is not an allowed read-only command. Allowed: "
                + String.join(", ", BridgeConfig.READONLY_COMMANDS.get()));
        String asPlayer = str(args, "as_player");
        final String command = cmd;
        return onServer(s, () -> {
            StringBuilder out = new StringBuilder();
            CommandSource src = new CommandSource() {
                @Override public void sendSystemMessage(Component c) { out.append(c.getString()).append('\n'); }
                @Override public boolean acceptsSuccess() { return true; }
                @Override public boolean acceptsFailure() { return true; }
                @Override public boolean shouldInformAdmins() { return false; }
            };
            CommandSourceStack stack;
            if (asPlayer != null) {
                ServerPlayer p = s.getPlayerList().getPlayerByName(asPlayer);
                if (p == null) return "Player " + asPlayer + " is not online.";
                stack = p.createCommandSourceStack().withSource(src).withPermission(4);
            } else {
                ServerLevel ow = s.overworld();
                stack = new CommandSourceStack(src, Vec3.atBottomCenterOf(ow.getSharedSpawnPos()), Vec2.ZERO, ow, 4,
                    "Claude", Component.literal("Claude"), s, null);
            }
            ClaudeBridge.LOG.info("[Claude] /{}", command);
            s.getCommands().performPrefixedCommand(stack, command);
            return out.isEmpty() ? "(command ran, no output)" : out.toString();
        });
    }

    static boolean readOnlyAllowed(String cmd) {
        String c = cmd.toLowerCase(Locale.ROOT).replaceAll("\\s+", " ").strip();
        for (String p : BridgeConfig.READONLY_COMMANDS.get()) {
            String q = p.toLowerCase(Locale.ROOT).strip();
            if (c.equals(q) || c.startsWith(q + " ")) return true;
        }
        return false;
    }

    // --- helpers ---

    static <T> T onServer(MinecraftServer s, Supplier<T> f) throws Exception {
        if (s.isSameThread()) return f.get();
        return s.submit(f).get(30, TimeUnit.SECONDS);
    }

    private String json(MinecraftServer s, RecipeHolder<?> h) {
        return recipeJson.computeIfAbsent(h.id(), id -> {
            try {
                return Recipe.CODEC.encodeStart(s.registryAccess().createSerializationContext(JsonOps.INSTANCE), h.value())
                    .result().map(JsonElement::toString).orElse("{}");
            } catch (Throwable t) {
                return "{\"error\":\"cannot serialize\"}";
            }
        });
    }

    private static ItemStack result(MinecraftServer s, Recipe<?> r) {
        try {
            ItemStack st = r.getResultItem(s.registryAccess());
            return st == null ? ItemStack.EMPTY : st;
        } catch (Throwable t) {
            return ItemStack.EMPTY;
        }
    }

    private static boolean test(Ingredient i, Item item) {
        try {
            return i.test(new ItemStack(item));
        } catch (Throwable t) {
            return false;
        }
    }

    private static Item item(String id) {
        ResourceLocation rl = ResourceLocation.tryParse(id);
        if (rl == null || !BuiltInRegistries.ITEM.containsKey(rl)) return null;
        return BuiltInRegistries.ITEM.get(rl);
    }

    private static ServerLevel level(MinecraftServer s, String dim) {
        ResourceLocation rl = ResourceLocation.tryParse(dim);
        return rl == null ? null : s.getLevel(ResourceKey.create(Registries.DIMENSION, rl));
    }

    static String stack(ItemStack st) {
        if (st.isEmpty()) return "empty";
        String s = st.getCount() + "x " + BuiltInRegistries.ITEM.getKey(st.getItem()) + " \"" + st.getHoverName().getString() + "\"";
        if (!st.getComponentsPatch().isEmpty()) {
            String c = st.getComponentsPatch().toString();
            s += " " + (c.length() > 300 ? c.substring(0, 300) + "..." : c);
        }
        return s;
    }

    private static String pos(Vec3 v) {
        return String.format(Locale.ROOT, "%.1f %.1f %.1f", v.x, v.y, v.z);
    }

    static JsonObject tool(String name, String desc, JsonObject schema, String... required) {
        JsonObject t = new JsonObject();
        t.addProperty("name", name);
        t.addProperty("description", desc);
        if (required.length > 0) {
            JsonArray r = new JsonArray();
            for (String q : required) r.add(q);
            schema.add("required", r);
        }
        t.add("inputSchema", schema);
        return t;
    }

    static JsonObject schema(JsonObject... props) {
        JsonObject s = new JsonObject();
        s.addProperty("type", "object");
        JsonObject p = new JsonObject();
        for (JsonObject o : props) {
            String n = o.remove("__name").getAsString();
            p.add(n, o);
        }
        s.add("properties", p);
        return s;
    }

    static JsonObject prop(String name, String type, String desc) {
        JsonObject o = new JsonObject();
        o.addProperty("__name", name);
        o.addProperty("type", type);
        o.addProperty("description", desc);
        return o;
    }

    static String str(JsonObject a, String k) {
        if (a == null || !a.has(k) || a.get(k).isJsonNull()) return null;
        String v = a.get(k).getAsString().strip();
        return v.isEmpty() ? null : v;
    }

    static String lower(String s) { return s == null ? null : s.toLowerCase(Locale.ROOT); }

    private static Double num(JsonObject a, String k) {
        try { return a != null && a.has(k) && !a.get(k).isJsonNull() ? a.get(k).getAsDouble() : null; }
        catch (Exception e) { return null; }
    }

    static int integer(JsonObject a, String k, int def) {
        Double d = num(a, k);
        return d == null ? def : d.intValue();
    }

    private static boolean bool(JsonObject a, String k, boolean def) {
        try { return a != null && a.has(k) && !a.get(k).isJsonNull() ? a.get(k).getAsBoolean() : def; }
        catch (Exception e) { return def; }
    }

    private static int clamp(int v, int lo, int hi) { return Math.max(lo, Math.min(hi, v)); }
}
