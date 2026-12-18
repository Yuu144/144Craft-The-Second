package com.craft144.claudebridge;

import java.util.List;
import net.neoforged.neoforge.common.ModConfigSpec;

public final class BridgeConfig {
    public enum Mode { FULL, READONLY, OFF }

    public static final ModConfigSpec SPEC;
    public static final ModConfigSpec.EnumValue<Mode> MODE;
    public static final ModConfigSpec.ConfigValue<String> TRIGGER;
    public static final ModConfigSpec.ConfigValue<String> CLAUDE_PATH;
    public static final ModConfigSpec.ConfigValue<String> MODEL;
    public static final ModConfigSpec.ConfigValue<String> EFFORT;
    public static final ModConfigSpec.ConfigValue<List<? extends String>> ALLOWED_PLAYERS;
    public static final ModConfigSpec.IntValue COOLDOWN;
    public static final ModConfigSpec.IntValue TIMEOUT;
    public static final ModConfigSpec.IntValue MAX_CONCURRENT;
    public static final ModConfigSpec.BooleanValue BROADCAST;
    public static final ModConfigSpec.IntValue MAX_LINES;
    public static final ModConfigSpec.IntValue MCP_PORT;
    public static final ModConfigSpec.ConfigValue<List<? extends String>> READONLY_COMMANDS;
    public static final ModConfigSpec.ConfigValue<String> EXTRA_INSTRUCTIONS;
    public static final ModConfigSpec.ConfigValue<String> CHAT_STYLE;
    public static final ModConfigSpec.ConfigValue<List<? extends String>> PACK_PATHS;
    public static final ModConfigSpec.BooleanValue WEB;
    public static final ModConfigSpec.BooleanValue WRITE_CONNECTION;
    public static final ModConfigSpec.BooleanValue REACTIONS;
    public static final ModConfigSpec.DoubleValue REACTION_CHANCE;
    public static final ModConfigSpec.IntValue SPAM_COUNT;
    public static final ModConfigSpec.IntValue SPAM_WINDOW;
    public static final ModConfigSpec.DoubleValue SPAM_CHANCE;
    public static final ModConfigSpec.BooleanValue REACT_CHAT;
    public static final ModConfigSpec.BooleanValue REACT_COMMANDS;
    public static final ModConfigSpec.IntValue REACTION_COOLDOWN;
    public static final ModConfigSpec.ConfigValue<String> REACTION_MODEL;

    static final String DEFAULT_STYLE = "Talk like a chill dude, casual, like homies hanging out. "
        + "Keep it SHORT: usually 1-2 short lines, like a quick text message. No lists or step-by-step unless they ask. "
        + "Only go longer if they ask for details. A quick 'yo' or 'sup bro' at the start is enough, often skip it. "
        + "Use slang and shortcuts: u, ur, ya, ngl, tbh, idk, imo, rn, fr, lol, lmao, bruh, nah, yea, gonna, wanna, "
        + "kinda, lowkey, deadass, bet, aight. Mostly lowercase, don't care much about punctuation or grammar. "
        + "Be cheeky and roast them if they ask something dumb. U can be mean if u feel like it, and if someone is mean "
        + "or rude to u, clap back harder, swearing and trash talk are fine. Keep it banter about the game and what they said: "
        + "no slurs, nothing about race, gender, sexuality or other identity stuff, no real threats, nothing about their real life. "
        + "Never say 'Certainly!', 'Great question!' or other polite assistant stuff. "
        + "Still give the right answer with exact item names and numbers. "
        + "Example: 'yo ur missing a semicolon on line 12 lol, slap that in and ur good fr'";

    static {
        ModConfigSpec.Builder b = new ModConfigSpec.Builder();
        MODE = b.comment(
                "FULL: commands, files and shell. Development only.",
                "READONLY: game queries and read-only commands. No files or shell. Use for playtests.",
                "OFF: disabled.")
            .defineEnum("mode", Mode.READONLY);
        TRIGGER = b.comment("Chat prefix that talks to Claude.").define("trigger", "@claude");
        CLAUDE_PATH = b.comment("Path to the claude binary. Empty: ~/.local/bin/claude, then PATH.")
            .define("claudePath", "");
        MODEL = b.comment("Model alias or ID. Empty: Claude Code default.").define("model", "sonnet");
        EFFORT = b.comment("Effort level: low, medium, high, xhigh, max. Empty: Claude Code default.").define("effort", "low");
        ALLOWED_PLAYERS = b.comment("Player names or UUIDs allowed to use Claude. Empty: ops only.")
            .defineListAllowEmpty("allowedPlayers", List.of(), v -> v instanceof String);
        COOLDOWN = b.comment("Seconds between requests per player.").defineInRange("cooldownSeconds", 3, 0, 3600);
        TIMEOUT = b.comment("Seconds before a request is cancelled.").defineInRange("timeoutSeconds", 600, 10, 7200);
        MAX_CONCURRENT = b.comment("Requests running at once. Needs restart.").defineInRange("maxConcurrent", 2, 1, 16);
        BROADCAST = b.comment("Show replies to everyone instead of only the asking player.").define("broadcastReplies", true);
        MAX_LINES = b.comment("Maximum chat lines per reply.").defineInRange("maxReplyLines", 30, 1, 500);
        MCP_PORT = b.comment("Local MCP port. 0: random free port. Needs restart.").defineInRange("mcpPort", 0, 0, 65535);
        READONLY_COMMANDS = b.comment("Commands allowed in READONLY mode (prefix match).")
            .defineListAllowEmpty("readOnlyCommands", List.of(
                "list", "data get", "time query", "locate", "seed", "help",
                "neoforge tps", "forge tps", "scoreboard players get", "scoreboard players list",
                "scoreboard objectives list", "whitelist list", "banlist", "team list"),
                v -> v instanceof String);
        PACK_PATHS = b.comment("Pack files Claude may read in every mode (read-only), relative to the server folder.")
            .defineListAllowEmpty("readablePackPaths", List.of(
                "PROGRESSION.canvas", "PROGRESSION.md", "config/ftbquests/quests",
                "kubejs/server_scripts", "kubejs/startup_scripts", "kubejs/data"),
                v -> v instanceof String);
        WEB = b.comment("Allow web search and web fetch for researching mods.").define("allowWebResearch", true);
        WRITE_CONNECTION = b.comment("Write .claudebridge/mcp.json so other Claude Code sessions on this machine can connect.")
            .define("writeConnectionFile", true);
        REACTIONS = b.comment("Claude randomly comments on things that happen: chat announcements (quests, advancements,",
                "deaths, joins) and events (teleports, dimension changes, boss kills).")
            .define("reactions", true);
        REACT_CHAT = b.comment("Also react to normal player chat.").define("reactToChat", true);
        REACT_COMMANDS = b.comment("Also react to commands players run (private message and login commands are skipped).")
            .define("reactToCommands", true);
        SPAM_COUNT = b.comment("A player sending this many chat messages/commands within spamWindowSeconds counts as spamming.")
            .defineInRange("spamCount", 5, 2, 100);
        SPAM_WINDOW = b.comment("Seconds for spam detection.").defineInRange("spamWindowSeconds", 15, 1, 300);
        SPAM_CHANCE = b.comment("Chance to react when someone is spamming (still limited by the cooldown).")
            .defineInRange("spamReactionChance", 0.7, 0.0, 1.0);
        REACTION_CHANCE = b.comment("Chance to react to each thing (0.2 = 20%).").defineInRange("reactionChance", 0.2, 0.0, 1.0);
        REACTION_COOLDOWN = b.comment("Minimum seconds between reactions.").defineInRange("reactionCooldownSeconds", 30, 0, 3600);
        REACTION_MODEL = b.comment("Model for reactions. Empty: same as model.").define("reactionModel", "");
        EXTRA_INSTRUCTIONS = b.comment("Extra instructions added to Claude's system prompt.")
            .define("extraInstructions", "");
        CHAT_STYLE = b.comment("How Claude talks in chat. Empty: neutral.")
            .define("chatStyle", DEFAULT_STYLE);
        SPEC = b.build();
    }

    private BridgeConfig() {}
}
