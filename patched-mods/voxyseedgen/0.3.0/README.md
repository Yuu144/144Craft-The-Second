# Voxy SeedGen 0.3.0 patch

**Why:** SeedGen stands aside in any overworld with biomes in the `wythers` namespace,
because it takes them for William Wythers' Overhauled Overworld (WWOO). WWEE (Expanded
Ecosphere) uses the same namespace, so SeedGen never ran with WWEE.

**Change:** `mobius/voxyseedgen/compat/WorldgenCompat.class`, static `NOT_DRAWN` map key
`"wythers"` renamed to `"!wythrs"` (same length, not a valid namespace). Nothing else changed.

**Side effect:** SeedGen no longer detects real WWOO either. WWEE trees may not look right
in the LODs (the reason SeedGen's author added the check).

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

Run `patch.py` on the new jar. It stops if the `wythers` constant is not found exactly once;
then check `WorldgenCompat` by hand.
