# SGI 2.1.0 diagnostics-2 — DO NOT UPDATE

Extends diagnostics-1 with before/after block snapshots for the actual chunk-status
pipeline: noise, surface, carvers, features. No terrain math or block writes added.
The old diagnostics-1 archive is retained.

## Logs and focus

- Original trace: logs/sgi-diagnostics.log and rotations .1, .2, .3.
- New snapshots: logs/sgi-stages.log and rotations .1, .2, .3 (32 MiB per file).
- Default focus: overworld chunk 76,432, radius 3 chunks. Covers the reported cutoff
  chunks 76,431, 76,432 and 76,433 and neighboring chunks.
- Each snapshot samples all 60 border columns plus the center column.
- Records world/dimension, stage, before/after, thread, generator, absolute coordinates,
  highest non-air block, highest solid block excluding logs/leaves/fluids, highest recognized
  vanilla terrain material, and a hash of the complete vertical block-state column.
- Terrain-material detection is a diagnostic whitelist, not a claim of original surface height.
  Decoration can add blocks that match it; compare the other heights and column hash too.

The mixin targets ChunkStatusTasks, not a particular generator implementation, so it also
observes completion of asynchronous noise filling. A dependent completion callback ensures
the AFTER sample runs before that stage future is published to the next dependent stage.
It preserves exceptional completion. Snapshot errors are caught and reported without
failing generation. BEFORE/AFTER records do not guarantee that neighboring decoration tasks
cannot write across borders concurrently.

No neighboring chunk requests, heightmap updates, config changes or world modifications.
Reading and logging have overhead and can perturb generation timing.

Optional JVM arguments (restart required):

```text
-Dsgi.stages.chunkX=76
-Dsgi.stages.chunkZ=432
-Dsgi.stages.radius=3
-Dsgi.stages.dimension=minecraft:overworld
```

Radius is clamped to 0..16. Disable just snapshots with -Dsgi.stages.disabled=true.
Disable all diagnostics with -Dsgi.diagnostics.disabled=true.

## Reproduction

Restart with this patch, then reproduce at the same seed/location in a disposable fresh
world. Existing generated chunks do not rerun these stages.
Capture normal latest.log, all sgi-stages.log rotations and all sgi-diagnostics.log rotations.
Keep the current WGA and SGI configs with the evidence.

Compare the first stage where affected columns diverge:

1. AFTER generateNoise: problem already present during density/block filling.
2. AFTER generateSurface: surface pass altered correct noise-stage blocks.
3. AFTER generateCarvers: carving removed the blocks.
4. AFTER generateFeatures: structure/decoration or cross-border writes changed the blocks.

WGA's fill-to-ground warnings are relevant: they report its reduced vertical filling range
may have clipped terrain and its runtime fallback then disables that optimization for the
world. The settings have not been changed by this patch. Correlate warning coordinates and
times with the stage snapshots; warnings from another location do not prove this seam's cause.

## Build, install and rollback

Java 21 JDK and Python 3:

```text
python build.py
python install.py install
```

The scripts work on Windows and Linux. lib/ includes hashed ASM and Sponge Mixin
compile-time dependencies and their licenses. Those libraries are not added to the installed JAR.
Original SGI remains ../original.jar. Versioned output is patched.jar outside mods.
SgiDiagnostics.java and PatchSgi.java retain the original 12 tracing hooks.
StageDiagnosticsMixin.java and StageTrace.java contain the new stage instrumentation.
CHANGED_CLASSES.txt and SHA256SUMS record the modified entries and original/patch/dependency hashes.
No decompiled SGI source is included; original SGI is All Rights Reserved.

install.py accepts the original, diagnostics-1 or this version, refuses unknown installed
hashes, preserves enabled/disabled state and saves installed-before.jar before replacement.
Stop the game/server before file replacement and restart to load the patch.
The scripts do not themselves stop/restart the game/server.

To restore upstream: python install.py restore.
To return to diagnostics-1: stop, copy the retained diagnostics-1/patched.jar into the current
active/disabled SGI location, then restart.

## Validation

- Original SHA-256 verified; 12 original hooks and six original classes instrumented.
- One mixin registration added; five helper/mixin classes added.
- Isolated Java 21 / NeoForge 21.1.264 dedicated server reached Done and stopped normally.
- Nine test chunks each produced all eight BEFORE/AFTER stage snapshots.
- No stage-snapshot reflection failures or mixin errors appeared in the successful test.
- Development test used focus chunk 0,0 radius 1 in a disposable world; those test overrides
  are not the installed defaults.
- Full modpack reproduction remains pending after restart.
