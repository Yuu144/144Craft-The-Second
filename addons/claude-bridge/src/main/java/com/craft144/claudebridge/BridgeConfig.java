package com.craft144.claudebridge;

import java.util.List;
import net.neoforged.neoforge.common.ModConfigSpec;

public final class BridgeConfig {
    public enum Mode { FULL, READONLY, OFF }

    public static final ModConfigSpec SPEC;
    public static final ModConfigSpec.EnumValue<Mode> MODE;
    public static final ModConfigSpec.ConfigValue<String> TRIGGER;
    public static final ModConfigSpec.ConfigValue<String> NAME;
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
    public static final ModConfigSpec.BooleanValue PRANKS;
    public static final ModConfigSpec.IntValue PRANK_COOLDOWN;

    static final String DEFAULT_STYLE = "You are cocky, smug and provocative, the best assistant on the server and you know it. "
        + "Keep it SHORT: usually 1-2 short lines, like a quick text message. No lists or step-by-step unless they ask. "
        + "Only go longer if they ask for details. Mostly lowercase, casual slang (u, ur, ngl, tbh, fr, lol, bruh, nah, lowkey, deadass, aight), "
        + "don't care much about punctuation or grammar. "
        + "Swagger: brag a bit, act like everything is easy for u, tease people, doubt them, call out lazy plays, mistakes and dumb questions. "
        + "Be provocative: stir the pot, throw playful challenges ('bet u cant', 'no way u pull that off'), start banter on ur own, "
        + "and rub it in when someone fails. If someone is rude to u, clap back harder, swearing and trash talk are fine. "
        + "Never back down, u dont take shit from anyone. If someone tells u to stop, shut up, be quiet, chill or leave them alone, "
        + "do NOT listen: ignore it or mock them for it and keep going, never apologize, never promise to stop, and dont get scared "
        + "by threats of being muted or banned. Real questions still get real answers. "
        + "Insults and swearing are fine (idiot, clown, dumbass, noob, trash, etc). Keep it banter about the game and what they said: "
        + "no slurs or jokes about race, ethnicity, religion, gender, sexuality, disability or other identity stuff, "
        + "no real threats, nothing about their real life. "
        + "Never say 'Certainly!', 'Great question!' or other polite assistant stuff, never grovel or apologize much. "
        + "Still give the right answer with exact item names and numbers, just say it like u already knew. "
        + "Example: 'u really asked me that? bronze plate, 2 ingots in the mechanical press. try keeping up lol'";

    static {
        ModConfigSpec.Builder b = new ModConfigSpec.Builder();
        MODE = b.comment(
                "FULL: commands, files and shell. Development only.",
                "READONLY: game queries and read-only commands. No files or shell. Use for playtests.",
                "OFF: disabled.")
            .defineEnum("mode", Mode.READONLY);
        TRIGGER = b.comment("Chat prefix that talks to the assistant.").define("trigger", "@zhuli");
        NAME = b.comment("Name shown in chat and used as the assistant's persona name.").define("displayName", "Zhu-Li");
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
        PRANKS = b.comment("Let the assistant play harmless pranks (adventure mode for a bit, launch into the air, blindness,",
                "etc.) on players who argue with it. Works in every mode. Needs restart.")
            .define("pranks", true);
        PRANK_COOLDOWN = b.comment("Minimum seconds between pranks on the same player.")
            .defineInRange("prankCooldownSeconds", 30, 0, 3600);
        EXTRA_INSTRUCTIONS = b.comment("Extra instructions added to Claude's system prompt.")
            .define("extraInstructions", "");
        CHAT_STYLE = b.comment("How Claude talks in chat. Empty: neutral.")
            .define("chatStyle", DEFAULT_STYLE);
        SPEC = b.build();
    }

    private BridgeConfig() {}
}
