# Better Darkness Sync

NeoForge 1.21.1 companion for Better Darkness 1.0.0. Install on the client and server.
The server sends the player's dimension's darknessLevel gamerule every second.
While a world is open, the client uses that gamerule instead of its config value.

Build with Java 21 and Gradle using `gradle build` with Better Darkness 1.0.0
installed in `../../mods`. The output is
`build/libs/betterdarkness-sync-1.0.0.jar`.
