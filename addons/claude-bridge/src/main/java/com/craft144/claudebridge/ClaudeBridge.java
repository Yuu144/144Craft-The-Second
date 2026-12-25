package com.craft144.claudebridge;

import com.mojang.brigadier.arguments.StringArgumentType;
import com.mojang.logging.LogUtils;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import net.neoforged.fml.loading.FMLPaths;
import net.minecraft.ChatFormatting;
import net.minecraft.commands.CommandSourceStack;
import net.minecraft.commands.Commands;
import net.minecraft.network.chat.Component;
import net.minecraft.server.MinecraftServer;
import net.minecraft.server.level.ServerPlayer;
import net.neoforged.bus.api.SubscribeEvent;
import net.neoforged.fml.ModContainer;
import net.neoforged.fml.common.Mod;
import net.neoforged.fml.config.ModConfig;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.event.RegisterCommandsEvent;
import net.neoforged.neoforge.event.ServerChatEvent;
import net.neoforged.neoforge.event.server.ServerStartedEvent;
import net.neoforged.neoforge.event.server.ServerStoppingEvent;
import org.slf4j.Logger;

@Mod(ClaudeBridge.ID)
public final class ClaudeBridge {
    public static final String ID = "claudebridge";
    public static final Logger LOG = LogUtils.getLogger();

    private static McpServer mcp;
    private static ClaudeRunner runner;
    private static Reactions reactions;
    private static Pranks pranks;

    static Pranks pranks() { return pranks; }

    public ClaudeBridge(ModContainer container) {
        container.registerConfig(ModConfig.Type.COMMON, BridgeConfig.SPEC);
        NeoForge.EVENT_BUS.register(this);
    }

    static BridgeConfig.Mode mode() {
        try {
            return BridgeConfig.MODE.get();
        } catch (IllegalStateException e) {
            return BridgeConfig.Mode.OFF;
        }
    }

    @SubscribeEvent
    public void onStarted(ServerStartedEvent e) {
        if (mode() == BridgeConfig.Mode.OFF) {
            LOG.info("Claude Bridge is OFF.");
            return;
        }
        try {
            if (BridgeConfig.PRANKS.get()) pranks = new Pranks(e.getServer());
            mcp = new McpServer(BridgeConfig.MCP_PORT.get(), new Tools());
            runner = new ClaudeRunner(e.getServer(), mcp);
            reactions = new Reactions(e.getServer(), runner);
            reactions.start();
            LOG.info("Claude Bridge ready: mode={}, mcp={}, claude={}", mode(), mcp.url(), ClaudeRunner.claudeBinary());
            if (BridgeConfig.WRITE_CONNECTION.get()) {
                Path f = connectionFile();
                Files.createDirectories(f.getParent());
                Files.writeString(f, mcp.configJson());
                LOG.info("Claude Bridge MCP config written to {}", f);
            }
        } catch (Exception ex) {
            LOG.error("Claude Bridge failed to start", ex);
        }
    }

    @SubscribeEvent
    public void onStopping(ServerStoppingEvent e) {
        if (reactions != null) reactions.stop();
        reactions = null;
        if (pranks != null) pranks.stop();
        pranks = null;
        if (runner != null) runner.shutdown();
        if (mcp != null) mcp.close();
        runner = null;
        mcp = null;
        try { Files.deleteIfExists(connectionFile()); } catch (Exception ignored) {}
    }

    private static Path connectionFile() {
        return FMLPaths.GAMEDIR.get().resolve(".claudebridge").resolve("mcp.json");
    }

    @SubscribeEvent
    public void onChat(ServerChatEvent e) {
        String trigger = BridgeConfig.TRIGGER.get();
        String raw = e.getRawText();
        if (raw == null || !raw.toLowerCase(Locale.ROOT).startsWith(trigger.toLowerCase(Locale.ROOT))) return;
        if (raw.length() > trigger.length() && Character.isLetterOrDigit(raw.charAt(trigger.length()))) return;
        String msg = raw.substring(trigger.length()).strip();
        handle(e.getPlayer(), msg);
    }

    @SubscribeEvent
    public void onCommands(RegisterCommandsEvent e) {
        for (String name : new String[] {"zhuli", "claude"}) e.getDispatcher().register(command(name));
    }

    private static com.mojang.brigadier.builder.LiteralArgumentBuilder<CommandSourceStack> command(String name) {
        return Commands.literal(name)
            .then(Commands.literal("status").executes(c -> {
                c.getSource().sendSystemMessage(ClaudeRunner.prefix().append(
                    runner == null ? "not running (mode " + mode() + ")" : runner.status()));
                return 1;
            }))
            .then(Commands.literal("react").requires(s -> s.hasPermission(2))
                .then(Commands.argument("event", StringArgumentType.greedyString()).executes(c -> {
                    boolean ok = runner != null && runner.react(StringArgumentType.getString(c, "event"));
                    c.getSource().sendSystemMessage(ClaudeRunner.prefix().append(ok ? "reacting..." : "busy or off."));
                    return ok ? 1 : 0;
                })))
            .then(Commands.literal("reset").executes(c -> run(c.getSource(), "reset")))
            .then(Commands.literal("stop").executes(c -> run(c.getSource(), "stop")))
            .then(Commands.argument("message", StringArgumentType.greedyString())
                .executes(c -> run(c.getSource(), StringArgumentType.getString(c, "message"))));
    }

    private static int run(CommandSourceStack src, String msg) {
        ServerPlayer p = src.getPlayer();
        if (p != null) {
            handle(p, msg);
            return 1;
        }
        if (src.getEntity() != null || !src.hasPermission(4)) {
            src.sendFailure(Component.literal("Only players and the server console can talk to Claude."));
            return 0;
        }
        if (mode() == BridgeConfig.Mode.OFF || runner == null) {
            src.sendFailure(Component.literal("Claude Bridge is off."));
            return 0;
        }
        switch (msg.toLowerCase(Locale.ROOT)) {
            case "reset", "new" -> runner.reset(ClaudeRunner.CONSOLE);
            case "stop", "cancel" -> runner.stop(ClaudeRunner.CONSOLE);
            default -> runner.askConsole(msg, c -> src.sendSystemMessage(c));
        }
        return 1;
    }

    private static void handle(ServerPlayer p, String msg) {
        if (mode() == BridgeConfig.Mode.OFF || runner == null) {
            p.sendSystemMessage(ClaudeRunner.prefix().append(Component.literal("off.").withStyle(ChatFormatting.GRAY)));
            return;
        }
        if (!allowed(p)) {
            p.sendSystemMessage(ClaudeRunner.prefix().append(Component.literal("you are not allowed to use Claude.").withStyle(ChatFormatting.RED)));
            return;
        }
        String trigger = BridgeConfig.TRIGGER.get();
        switch (msg.toLowerCase(Locale.ROOT)) {
            case "" -> p.sendSystemMessage(ClaudeRunner.prefix().append(Component.literal(
                trigger + " <message> | " + trigger + " reset | " + trigger + " stop  (mode " + mode() + ")").withStyle(ChatFormatting.GRAY)));
            case "reset", "new" -> {
                runner.reset(p.getUUID());
                p.sendSystemMessage(ClaudeRunner.prefix().append(Component.literal("new conversation.").withStyle(ChatFormatting.GRAY)));
            }
            case "stop", "cancel" -> p.sendSystemMessage(ClaudeRunner.prefix().append(Component.literal(
                runner.stop(p.getUUID()) ? "stopped." : "nothing running.").withStyle(ChatFormatting.GRAY)));
            default -> runner.ask(p, msg);
        }
    }

    static boolean allowed(ServerPlayer p) {
        var list = BridgeConfig.ALLOWED_PLAYERS.get();
        if (list.isEmpty()) {
            MinecraftServer s = p.getServer();
            return p.hasPermissions(2) || (s != null && s.isSingleplayerOwner(p.getGameProfile()));
        }
        String name = p.getGameProfile().getName();
        String uuid = p.getStringUUID();
        return list.stream().anyMatch(v -> v.equalsIgnoreCase(name) || v.equalsIgnoreCase(uuid));
    }
}
