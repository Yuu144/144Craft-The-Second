# Better Darkness 1.0.0 + betterdarkness-sync 1.1.0

The Better Darkness jar is unmodified. All changes are in the separate addon `betterdarkness-sync`
(source: `addons/betterdarkness-sync/`).

- `original.jar`: Better Darkness 1.0.0 as installed in `mods/`.
- `betterdarkness-sync-1.1.0.jar`: built addon installed in `mods/`.
- `SHA256SUMS`: hashes of both jars.

Build: Java 21, Gradle 9.4.1, `gradle build` inside `addons/betterdarkness-sync` with the Better Darkness
jar in `mods/`. Restore: copy `original.jar` to `mods/betterdarkness-1.21.1-neoforge-1.0.0.jar` and
`betterdarkness-sync-1.1.0.jar` to `mods/`. Never install Better Darkness without the addon.
