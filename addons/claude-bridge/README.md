# 144Craft Claude Bridge

Server-side NeoForge 1.21.1 mod (0.1.0, built against NeoForge 21.1.264, Java 21).
Talk to Zhu-Li (Claude) from chat; the running server is exposed to Claude as an MCP server.
Clients do not need it.

## Use

- Chat: `@zhuli <message>`, `@zhuli reset` (new conversation), `@zhuli stop`.
- Command: `/zhuli <message>` (or `/claude`), `/zhuli status|reset|stop`. Also works from the server console / RCON.
- Each player has their own conversation. Replies go to chat (`broadcastReplies`).

## Reactions

Claude randomly comments (`reactionChance`, default 20%, `reactionCooldownSeconds` 30) on:

- Chat announcements that mention an online player: quests, advancements, deaths, joins.
- Events: teleports (`/tp`, ender pearls, chorus fruit), dimension changes, boss kills.
- Player chat (`reactToChat`, not `@zhuli` messages) and player commands (`reactToCommands`;
  private message and login commands are skipped).

Each reaction includes the last ~3 minutes of activity as context. A player sending `spamCount` (5)
messages/commands within `spamWindowSeconds` (15) counts as spamming: the event is flagged and the
chance becomes `spamReactionChance` (70%, still limited by the cooldown).

Reactions get only the mod's game tools, no session. Test: `/claude react <text>` (ops/console).

## Pranks

When a player argues with Zhu-Li, insults him or tells him to shut up, he can use the `prank` tool
(all modes, also in reactions). Fixed menu, harmless, self-reverting: `adventure` (30s, survival
players only), `launch` (up to 10 blocks up, needs room and health), `blind`, `dizzy`, `slow`,
`glow`, `spin`, `scare`, `zap` (visual lightning), `hotbar`, `title`. Config: `pranks`,
`prankCooldownSeconds` (per player). Adventure mode is restored on timeout, login and server stop
(pending reverts are kept in `.claudebridge/pranks.txt`).

## How it works

- `claude -p` (Claude Code CLI) runs per request with the subscription login of the server user.
  Binary: `claudePath`, else `~/.local/bin/claude`, else `claude` on PATH.
- The mod starts an MCP server on `127.0.0.1` (random port, random bearer token) and passes it via
  `--strict-mcp-config`. Connection file for other local Claude Code sessions: `.claudebridge/mcp.json`.
- stderr of the CLI goes to `logs/claudebridge.log`.

## Tools

| Tool | What |
| --- | --- |
| `server_info` | TPS, players, dimensions, time, weather |
| `search_recipes` | Live recipes (incl. KubeJS) by output, input, type, text |
| `search_items` | Items by ID/name, tag contents |
| `find_entities` | Entities by type, name, dimension, radius |
| `get_player` | Position, health, effects, inventory, ender chest |
| `get_block` | Block state, block entity NBT, items/energy/fluids, or what a player looks at |
| `run_command` | Commands with output (READONLY: only `readOnlyCommands`) |
| `progression` | `PROGRESSION.canvas` as sections, cards and arrows |
| `list_mods`, `mod_jar` | Mod list; files inside mod jars, `.class` summaries |
| `prank` | Harmless pranks on players who argue with him |
| `pack_file` | Read-only pack files from `readablePackPaths` |

## Modes (`config/claudebridge-common.toml`)

- `FULL`: development. All tools, any command, plus Claude Code's own file/shell tools in the server folder.
- `READONLY`: playtests. No built-in file/shell tools (`--tools` limited to WebSearch/WebFetch),
  only read-only commands, pack files limited to `readablePackPaths`.
- `OFF`: disabled.

Other options: `allowedPlayers` (empty = ops only), `cooldownSeconds`, `timeoutSeconds`, `model` (default `sonnet`),
`effort` (default `low`),
`chatStyle`, `extraInstructions`, `allowWebResearch`, `writeConnectionFile`.

## Build

```
./gradlew build
```

Output: `build/libs/claude-bridge-0.1.0.jar`. Dev test: `./gradlew runServer`.
