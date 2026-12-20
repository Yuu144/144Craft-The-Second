# WGA 0.70.5 — SGI compatibility patch 1 — DO NOT UPDATE

Target: Worldgen Accelerator 0.70.5+mc1.21.1, NeoForge 1.21.1, SGI 2.1.0.

## Behavior

Recognizes com.vivideru.sgi.worldgen.TerrainShaper$Function at WGA's existing ModTerrain hooks:

- top: returns Integer.MAX_VALUE, WGA's existing request for full-height noise settings.
- shapes: returns true, causing WGA's GPU noise prepare path to discard look-ahead work and
  use CPU filling for that affected chunk.

This is per wrapper/chunk, not a global toggle. SGI's wrapper includes its blend-area chunks.
Other wrappers, ordinary vanilla chunks, null inputs, existing No Man's Land/RoadWeaver hooks,
WGA's configs and all other JAR resources remain unchanged.

fillToGround and other optimizations stay configured as before. This intentionally gives up
vertical trimming and GPU noise filling where SGI shapes terrain. It does not disable every
GPU feature or claim equivalent performance there.

Detection uses the exact SGI 2.1.0 wrapper class name with no SGI dependency/linkage.
If SGI changes that wrapper in a future version, this patch must be checked/reapplied.
The patch cannot compensate for an SGI wrapper that was never installed.

The first detection at each hook prints a WGA-SGI-COMPAT message to latest.log.
Existing clipped chunks are not repaired. Restart and reproduce in a fresh test world.
No terrain fix is claimed verified until the affected hut reproduction passes.

## Archive and build

- ../original.jar: original WGA.
- patched.jar: versioned patched backup, outside mods before installation.
- installed-before.jar: input retained by install.py before first replacement.
- PatchWga.java: exact ASM patch source. Only ModTerrain.class changes.
- SgiTerrainCompat.java: small runtime helper added to the JAR.
- TestCompat.java: offline JVM fixture tests using the real patched ModTerrain class.
- ProbeTest.java: development-only NeoForge probe using the real SGI wrapper class;
  not included in the installed JAR.
- build.py: Java 21/Python 3 build, original-hash check, bytecode verification,
  regression tests, changed-entry checks and SHA256SUMS.
- lib/: hashed ASM 9.10.1 build dependencies and license; not packaged in the installed JAR.

From this directory, Windows or Linux:

```text
python build.py
python install.py install
```

No Python packages required. Stop the game/server before replacement. The install script uses
an atomic file replacement, refuses unknown JAR hashes, saves the previous installed JAR and
preserves enabled/disabled state. A locked Windows JAR is left unchanged; close the game and retry.

Rollback:

```text
python install.py restore
```

Restart afterward. No script edits configs or world files.

## Validation

- Original SHA256 checked before building.
- ASM BasicVerifier passed; JVM -Xverify:all passed.
- Fixture tests: SGI selects both fallbacks; vanilla, unrelated wrapper and null retain baseline behavior.
- JAR comparison: one original class modified, one helper class added; all resources unchanged.
- Isolated Java 21 / NeoForge 21.1.264 dedicated server started and stopped normally with patched
  WGA and SGI diagnostics-2. A development probe verified the real SGI wrapper returns
  shapes=true and top=Integer.MAX_VALUE, and the vanilla baseline stays unchanged.
- That isolated test did not include FreeTerraForged or a live GPU backend. Full-pack cutoff
  reproduction and ordinary-chunk acceleration measurements remain pending.
- Test log: C:/Users/Yuu14/AppData/Local/Temp/opencode/sgi-diagnostics-smoke/launch-wga-compat.log.

## Hashes

- Original: d1cad121843252ad3ee777d50e1aea849fbcadb2942a0af26321c555238e7816
- Patched: 969b4d5a5c7e14aa20efef7d6fd3a05d743ec789d14b1d4f89343fc5170746b0

DO NOT UPDATE WGA or assume compatibility with a replacement SGI version until checked/reapplied.
