package com.craft144.claudebridge;

import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;
import java.util.concurrent.atomic.AtomicLong;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerPlayer;
import net.neoforged.bus.api.EventPriority;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.common.Tags;
import net.neoforged.neoforge.event.entity.EntityTeleportEvent;
import net.neoforged.neoforge.event.entity.living.LivingDeathEvent;
import net.neoforged.neoforge.event.entity.player.PlayerEvent;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.core.LogEvent;
import org.apache.logging.log4j.core.Logger;
import org.apache.logging.log4j.core.appender.AbstractAppender;
import org.apache.logging.log4j.core.config.Property;

/** Random unprompted comments on chat announcements and game events. */
final class Reactions {
    private final MinecraftServer server;
    private final ClaudeRunner runner;
    private final AtomicLong last = new AtomicLong();
    private final AbstractAppender appender;

    Reactions(MinecraftServer server, ClaudeRunner runner) {
        this.server = server;
        this.runner = runner;
        this.appender = new AbstractAppender("ClaudeBridgeReactions", null, null, true, Property.EMPTY_ARRAY) {
            @Override
            public void append(LogEvent e) {
                if (!e.getLoggerName().endsWith("MinecraftServer")) return;
                if (e.getLevel().intLevel() != org.apache.logging.log4j.Level.INFO.intLevel()) return;
                onChatLine(e.getMessage().getFormattedMessage());
            }
        };
    }

    void start() {
        appender.start();
        ((Logger) LogManager.getRootLogger()).addAppender(appender);
        NeoForge.EVENT_BUS.register(this);
    }

    void stop() {
        NeoForge.EVENT_BUS.unregister(this);
        ((Logger) LogManager.getRootLogger()).removeAppender(appender);
        appender.stop();
    }

    // --- chat announcements (quests, advancements, deaths, joins) ---

    private void onChatLine(String line) {
        if (line == null) return;
        line = line.strip();
        // skip player chat, command feedback and our own replies
        if (line.isEmpty() || line.startsWith("<") || line.startsWith("[")) return;
        String l = line;
        boolean aboutPlayer = false;
        for (String n : server.getPlayerNames()) if (l.contains(n)) { aboutPlayer = true; break; }
        if (aboutPlayer) offer("Chat announcement: " + line);
    }

    // --- events that don't show up in chat ---

    @SubscribeEvent(priority = EventPriority.LOWEST)
    public void onTeleport(EntityTeleportEvent e) {
        if (e.isCanceled() || !(e.getEntity() instanceof ServerPlayer p)) return;
        String how = switch (e.getClass().getSimpleName()) {
            case "TeleportCommand" -> "got teleported with /tp";
            case "SpreadPlayersCommand" -> "got spread with /spreadplayers";
            case "EnderPearl" -> "threw an ender pearl";
            case "ChorusFruit" -> "ate a chorus fruit and teleported";
            default -> "teleported";
        };
        double dist = Math.sqrt(Math.pow(e.getTargetX() - e.getPrevX(), 2) + Math.pow(e.getTargetZ() - e.getPrevZ(), 2));
        if (how.startsWith("threw") && dist < 15) return;
        offer(String.format(Locale.ROOT, "%s %s in %s, %.0f blocks from %.0f %.0f %.0f to %.0f %.0f %.0f",
            name(p), how, p.level().dimension().location(), dist,
            e.getPrevX(), e.getPrevY(), e.getPrevZ(), e.getTargetX(), e.getTargetY(), e.getTargetZ()));
    }

    @SubscribeEvent
    public void onDimension(PlayerEvent.PlayerChangedDimensionEvent e) {
        if (!(e.getEntity() instanceof ServerPlayer p)) return;
        offer(name(p) + " went from " + e.getFrom().location() + " to " + e.getTo().location());
    }

    @SubscribeEvent
    public void onBossKill(LivingDeathEvent e) {
        if (!e.getEntity().getType().is(Tags.EntityTypes.BOSSES)) return;
        if (!(e.getSource().getEntity() instanceof ServerPlayer p)) return;
        offer(name(p) + " killed the boss " + e.getEntity().getName().getString()
            + " (" + BuiltInRegistries.ENTITY_TYPE.getKey(e.getEntity().getType()) + ")");
    }

    private static final java.util.Set<String> PRIVATE_COMMANDS = java.util.Set.of(
        "msg", "tell", "w", "whisper", "teammsg", "tm", "r", "reply", "dm", "pm", "mail",
        "login", "register", "l", "reg", "changepassword", "claude", "zhuli");

    @SubscribeEvent(priority = EventPriority.LOWEST)
    public void onChat(net.neoforged.neoforge.event.ServerChatEvent e) {
        if (e.isCanceled() || !BridgeConfig.REACT_CHAT.get()) return;
        String msg = e.getRawText();
        if (msg == null || msg.isBlank()) return;
        if (msg.strip().toLowerCase(Locale.ROOT).startsWith(BridgeConfig.TRIGGER.get().toLowerCase(Locale.ROOT))) return;
        offer(name(e.getPlayer()) + " said in chat: " + msg.strip(), name(e.getPlayer()));
    }

    @SubscribeEvent(priority = EventPriority.LOWEST)
    public void onCommand(net.neoforged.neoforge.event.CommandEvent e) {
        if (e.isCanceled() || !BridgeConfig.REACT_COMMANDS.get()) return;
        ServerPlayer p = e.getParseResults().getContext().getSource().getPlayer();
        if (p == null) return;
        String cmd = e.getParseResults().getReader().getString().strip();
        if (cmd.startsWith("/")) cmd = cmd.substring(1);
        String root = cmd.split("\\s+", 2)[0].toLowerCase(Locale.ROOT);
        if (root.contains(":")) root = root.substring(root.indexOf(':') + 1);
        if (root.isEmpty() || PRIVATE_COMMANDS.contains(root)) return;
        offer(name(p) + " ran the command /" + (cmd.length() > 200 ? cmd.substring(0, 200) + "..." : cmd), name(p));
    }

    // ---

    private record Entry(long time, String text) {}

    private final java.util.ArrayDeque<Entry> history = new java.util.ArrayDeque<>();
    private final java.util.Map<String, java.util.ArrayDeque<Long>> bursts = new java.util.HashMap<>();

    private void offer(String event) { offer(event, null); }

    /** @param spammer player name for chat/commands (spam is counted per player), else null */
    private void offer(String event, String spammer) {
        if (!BridgeConfig.REACTIONS.get() || ClaudeBridge.mode() == BridgeConfig.Mode.OFF) return;
        long now = System.currentTimeMillis();
        int count = spammer == null ? 0 : countBurst(spammer, now);
        boolean spam = count >= BridgeConfig.SPAM_COUNT.get();
        if (spam) event += "  [" + spammer + " sent " + count + " messages/commands in the last "
            + BridgeConfig.SPAM_WINDOW.get() + " seconds: that is spam]";
        String context = recent(now);
        record(now, event);
        if (server.getPlayerCount() == 0) return;
        long prev = last.get();
        if (now - prev < BridgeConfig.REACTION_COOLDOWN.get() * 1000L) return;
        double chance = spam ? BridgeConfig.SPAM_CHANCE.get() : BridgeConfig.REACTION_CHANCE.get();
        if (ThreadLocalRandom.current().nextDouble() >= chance) return;
        if (!last.compareAndSet(prev, now)) return;
        if (!runner.react(event, context)) last.set(prev);
    }

    private synchronized int countBurst(String player, long now) {
        var q = bursts.computeIfAbsent(player, k -> new java.util.ArrayDeque<>());
        q.addLast(now);
        long cutoff = now - BridgeConfig.SPAM_WINDOW.get() * 1000L;
        while (!q.isEmpty() && q.peekFirst() < cutoff) q.removeFirst();
        if (bursts.size() > 200) bursts.values().removeIf(d -> d.isEmpty() || d.peekLast() < cutoff);
        return q.size();
    }

    private synchronized void record(long now, String text) {
        history.addLast(new Entry(now, text.length() > 300 ? text.substring(0, 300) + "..." : text));
        while (history.size() > 30) history.removeFirst();
    }

    private synchronized String recent(long now) {
        StringBuilder sb = new StringBuilder();
        for (Entry e : history) {
            long age = (now - e.time()) / 1000;
            if (age > 180) continue;
            sb.append("- ").append(age).append("s ago: ").append(e.text()).append('\n');
        }
        return sb.toString();
    }

    private static String name(ServerPlayer p) { return p.getGameProfile().getName(); }
}
