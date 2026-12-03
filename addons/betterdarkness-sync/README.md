# Better Darkness Sync

NeoForge 1.21.1 companion for Better Darkness 1.0.0. Install on the client and server.

- The server sends the player's dimension's darknessLevel gamerule every second.
  While a world is open, the client uses that gamerule and always forces useGamerule on.
- A client mixin makes the darkness apply to caves only. Light level ignores time of day and
  weather, and dimensions without sky light (Nether, End) are never darkened.
- Players cannot turn it off: the mod is required on both sides, and the client config is overridden.
  Operators change the strength with `/gamerule darknessLevel <0-100>`.

The mixin targets the private method `computeEffectiveLightFraction` of Better Darkness 1.0.0.
Recheck it before updating Better Darkness.

Build with Java 21 and Gradle 9.4.1 using `gradle build` with Better Darkness 1.0.0
installed in `../../mods`. The output is `build/libs/betterdarkness-sync-1.1.0.jar`.
