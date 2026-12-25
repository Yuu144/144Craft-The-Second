package com.craft144.claudebridge;

import com.google.gson.JsonObject;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import net.minecraft.core.BlockPos;
import net.minecraft.network.chat.Component;
import net.minecraft.network.protocol.game.ClientboundSetCarriedItemPacket;
import net.minecraft.network.protocol.game.ClientboundSetTitleTextPacket;
import net.minecraft.network.protocol.game.ClientboundSetTitlesAnimationPacket;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerLevel;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.sounds.SoundEvents;
import net.minecraft.sounds.SoundSource;
import net.minecraft.world.effect.MobEffectInstance;
import net.minecraft.world.effect.MobEffects;
import net.minecraft.world.entity.EntityType;
import net.minecraft.world.entity.LightningBolt;
import net.minecraft.world.level.GameType;
import net.minecraft.world.phys.Vec3;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.loading.FMLPaths;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.event.entity.player.PlayerEvent;
import net.neoforged.neoforge.event.tick.ServerTickEvent;

/**
 * Harmless pranks the assistant can play on players who argue with it.
 * Fixed menu only: nothing damaging, everything short and self-reverting.
 */
final class Pranks {
    static final String HELP = String.join("\n",
        "adventure: adventure mode for 'seconds' (default 30, max 60), survival players only; they cannot break or place blocks until it reverts",
        "launch: teleport them up to 10 blocks into the air (survival/adventure, needs room above and decent health)",
        "blind: blindness for 5s",
        "dizzy: nausea for 10s",
        "slow: slowness for 10s",
        "glow: glowing outline for 30s",
        "spin: turn them around 180 degrees",
        "scare: creeper hiss right next to them",
        "zap: harmless fake lightning on them",
        "hotbar: switch their selected hotbar slot to a random one",
        "title: big on-screen text ('text', max 40 chars)");

    private record Pending(GameType original, int until) {}

    private final MinecraftServer server;
    private final Map<UUID, Pending> pending = new HashMap<>(); // server thread only
    private final Map<UUID, Long> lastPrank = new ConcurrentHashMap<>();

    Pranks(MinecraftServer server) {
        this.server = server;
        load();
        NeoForge.EVENT_BUS.register(this);
    }

    void stop() {
        NeoForge.EVENT_BUS.unregister(this);
        Runnable r = () -> {
            for (var it = pending.entrySet().iterator(); it.hasNext(); ) {
                var e = it.next();
                ServerPlayer p = server.getPlayerList().getPlayer(e.getKey());
                if (p != null) { revert(p, e.getValue().original()); it.remove(); }
            }
            save();
        };
        if (server.isSameThread()) r.run(); else server.execute(r);
    }

    // --- tool ---

    String run(JsonObject args) {
        String name = Tools.str(args, "player");
        String kind = Tools.lower(Tools.str(args, "prank"));
        if (name == null || kind == null) return "Refused: need player and prank.";
        ServerPlayer p = server.getPlayerList().getPlayerByName(name);
        if (p == null) return "Refused: " + name + " is not online.";
        long now = System.currentTimeMillis();
        long wait = BridgeConfig.PRANK_COOLDOWN.get() * 1000L - (now - lastPrank.getOrDefault(p.getUUID(), 0L));
        if (wait > 0) return "Refused: " + p.getGameProfile().getName() + " was pranked a moment ago, wait " + (wait / 1000 + 1) + "s.";
        String res = switch (kind) {
            case "adventure" -> adventure(p, Tools.integer(args, "seconds", 30));
            case "launch" -> launch(p);
            case "blind" -> effect(p, new MobEffectInstance(MobEffects.BLINDNESS, 100, 0), "blindness for 5s");
            case "dizzy" -> effect(p, new MobEffectInstance(MobEffects.CONFUSION, 200, 0), "nausea for 10s");
            case "slow" -> effect(p, new MobEffectInstance(MobEffects.MOVEMENT_SLOWDOWN, 200, 1), "slowness for 10s");
            case "glow" -> effect(p, new MobEffectInstance(MobEffects.GLOWING, 600, 0), "glowing for 30s");
            case "spin" -> spin(p);
            case "scare" -> scare(p);
            case "zap" -> zap(p);
            case "hotbar" -> hotbar(p);
            case "title" -> title(p, Tools.str(args, "text"));
            default -> "Refused: unknown prank '" + kind + "'. Available:\n" + HELP;
        };
        if (res.startsWith("Done")) {
            lastPrank.put(p.getUUID(), now);
            ClaudeBridge.LOG.info("[Claude] prank {} on {}", kind, p.getGameProfile().getName());
        }
        return res;
    }

    // --- pranks ---

    private String adventure(ServerPlayer p, int seconds) {
        if (pending.containsKey(p.getUUID())) return "Refused: already in adventure mode from a prank.";
        GameType cur = p.gameMode.getGameModeForPlayer();
        if (cur != GameType.SURVIVAL) return "Refused: " + who(p) + " is in " + cur.getName() + " mode, only survival players.";
        int s = Math.max(5, Math.min(60, seconds));
        p.setGameMode(GameType.ADVENTURE);
        pending.put(p.getUUID(), new Pending(cur, server.getTickCount() + s * 20));
        save();
        p.sendSystemMessage(Component.literal("You are in adventure mode for " + s + "s."));
        return "Done: " + who(p) + " is in adventure mode for " + s + "s (cannot break or place blocks), then back to survival.";
    }

    private String launch(ServerPlayer p) {
        GameType cur = p.gameMode.getGameModeForPlayer();
        if (cur != GameType.SURVIVAL && cur != GameType.ADVENTURE) return "Refused: " + who(p) + " is in " + cur.getName() + " mode.";
        if (p.getHealth() < 10) return "Refused: " + who(p) + " is on low health, not safe.";
        if (p.isFallFlying() || p.isInWater() || p.isInLava() || p.getAbilities().flying) return "Refused: " + who(p) + " is not on the ground.";
        ServerLevel level = p.serverLevel();
        BlockPos base = p.blockPosition();
        int h = 0;
        for (int i = 1; i <= 10; i++) {
            BlockPos head = base.above(i + 1);
            if (!level.getBlockState(head).getCollisionShape(level, head).isEmpty() || !level.getFluidState(head).isEmpty()) break;
            h = i;
        }
        if (h < 4) return "Refused: not enough room above " + who(p) + ".";
        p.connection.teleport(p.getX(), p.getY() + h, p.getZ(), p.getYRot(), p.getXRot());
        p.fallDistance = 0;
        return "Done: " + who(p) + " was thrown " + h + " blocks into the air.";
    }

    private String effect(ServerPlayer p, MobEffectInstance e, String what) {
        p.addEffect(e);
        return "Done: " + who(p) + " got " + what + ".";
    }

    private String spin(ServerPlayer p) {
        p.connection.teleport(p.getX(), p.getY(), p.getZ(), p.getYRot() + 180f, p.getXRot());
        return "Done: " + who(p) + " was spun around.";
    }

    private String scare(ServerPlayer p) {
        p.serverLevel().playSound(null, p.blockPosition(), SoundEvents.CREEPER_PRIMED, SoundSource.HOSTILE, 1.0f, 1.0f);
        return "Done: creeper hiss played next to " + who(p) + ".";
    }

    private String zap(ServerPlayer p) {
        ServerLevel level = p.serverLevel();
        LightningBolt bolt = EntityType.LIGHTNING_BOLT.create(level);
        if (bolt == null) return "Refused: could not create effect.";
        Vec3 v = p.position();
        bolt.moveTo(v.x, v.y, v.z);
        bolt.setVisualOnly(true);
        level.addFreshEntity(bolt);
        return "Done: harmless lightning flash on " + who(p) + ".";
    }

    private String hotbar(ServerPlayer p) {
        int cur = p.getInventory().selected;
        int n = p.getRandom().nextInt(8);
        if (n >= cur) n++;
        p.getInventory().selected = n;
        p.connection.send(new ClientboundSetCarriedItemPacket(n));
        return "Done: " + who(p) + " got a random hotbar slot.";
    }

    private String title(ServerPlayer p, String text) {
        if (text == null) return "Refused: title needs 'text'.";
        String t = text.replaceAll("[\\p{Cntrl}§]", "").strip();
        if (t.isEmpty()) return "Refused: title text is empty.";
        if (t.length() > 40) t = t.substring(0, 40);
        p.connection.send(new ClientboundSetTitlesAnimationPacket(5, 50, 15));
        p.connection.send(new ClientboundSetTitleTextPacket(Component.literal(t)));
        return "Done: showed the title '" + t + "' to " + who(p) + ".";
    }

    private static String who(ServerPlayer p) { return p.getGameProfile().getName(); }

    // --- adventure revert (also after logout, restart or crash) ---

    private static void revert(ServerPlayer p, GameType original) {
        if (p.gameMode.getGameModeForPlayer() == GameType.ADVENTURE) {
            p.setGameMode(original);
            p.sendSystemMessage(Component.literal("Back to " + original.getName() + " mode."));
        }
    }

    @SubscribeEvent
    public void onTick(ServerTickEvent.Post e) {
        if (pending.isEmpty()) return;
        int now = server.getTickCount();
        boolean changed = false;
        for (var it = pending.entrySet().iterator(); it.hasNext(); ) {
            var en = it.next();
            if (en.getValue().until() > now) continue;
            ServerPlayer p = server.getPlayerList().getPlayer(en.getKey());
            if (p == null) continue; // offline: reverted when they log in
            revert(p, en.getValue().original());
            it.remove();
            changed = true;
        }
        if (changed) save();
    }

    @SubscribeEvent
    public void onLogin(PlayerEvent.PlayerLoggedInEvent e) {
        if (!(e.getEntity() instanceof ServerPlayer p)) return;
        Pending pe = pending.remove(p.getUUID());
        if (pe == null) return;
        revert(p, pe.original());
        save();
    }

    private static Path file() {
        return FMLPaths.GAMEDIR.get().resolve(".claudebridge").resolve("pranks.txt");
    }

    private void load() {
        try {
            Path f = file();
            if (!Files.exists(f)) return;
            for (String line : Files.readAllLines(f)) {
                String[] a = line.split("=");
                if (a.length != 2) continue;
                GameType g = GameType.byName(a[1].toLowerCase(Locale.ROOT), null);
                if (g != null) pending.put(UUID.fromString(a[0]), new Pending(g, 0));
            }
        } catch (Exception ex) {
            ClaudeBridge.LOG.warn("Could not read pranks.txt", ex);
        }
    }

    private void save() {
        try {
            Path f = file();
            if (pending.isEmpty()) { Files.deleteIfExists(f); return; }
            Files.createDirectories(f.getParent());
            List<String> lines = new ArrayList<>();
            pending.forEach((id, pe) -> lines.add(id + "=" + pe.original().getName()));
            Files.write(f, lines);
        } catch (IOException ex) {
            ClaudeBridge.LOG.warn("Could not write pranks.txt", ex);
        }
    }
}
