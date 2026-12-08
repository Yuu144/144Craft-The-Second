# Voxy SeedGen 0.3.0 patch

**Why:** SeedGen stands aside in any overworld with biomes in the `wythers` namespace,
because it takes them for William Wythers' Overhauled Overworld (WWOO). WWEE (Expanded
Ecosphere) uses the same namespace, so SeedGen never ran with WWEE.

**Change 1:** `mobius/voxyseedgen/compat/WorldgenCompat.class`, static `NOT_DRAWN` map key
`"wythers"` renamed to `"!wythrs"` (same length, not a valid namespace).

**Change 2:** `mobius/voxyseedgen/net/SeedSharing.class`, `computePrint`: the `noise_settings` part of
the worldgen fingerprint hashes the density functions instead (two `getstatic` indices swapped,
`#344 -> #350`, `#522 -> #532`). TerraBlender and similar mods add surface rules on the server at
startup, so `noise_settings` never matched and the server refused to share its seed. Needed on
client and server.

**Side effects:** SeedGen no longer detects real WWOO either. WWEE trees may not look right
in the LODs (the reason SeedGen's author added the check). Ground blocks of modded biomes may be
wrong in distant LODs, since the client lacks the server's injected surface rules.

## Files

- `original-Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar`: untouched download
- `patched-Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar`: installed in `mods/` as `Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar`
- `patch.py`: the patch
- `SHA256SUMS`: hashes of both jars

## Build

```
python patch.py "original-Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar" "patched-Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar"
```

Then copy the patched jar to `mods/Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar`.

## Restore

Copy the original jar back to `mods/Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar`.

## Updating

Run `patch.py` on the new jar. It stops if a patched pattern is not found exactly once;
then check `WorldgenCompat` and `SeedSharing.computePrint` by hand.
