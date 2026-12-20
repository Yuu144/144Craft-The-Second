# Patched mods

Check this file before updating or reinstalling patched mods. Keep all retained patch archives.

| Mod | Original version | Installed filename | Location | Status |
| --- | --- | --- | --- | --- |
| Voxy Server Side (VSS) | 0.3.5-neoforge-1.21.1 | `mods/vss-0.3.5-neoforge-1.21.1.jar` | Remote server; removed 2026-11-21 | **DO NOT UPDATE** if reinstalling until checked or reapplied |
| Better Darkness (with betterdarkness-sync addon) | 1.0.0 | `mods/betterdarkness-1.21.1-neoforge-1.0.0.jar`, `mods/betterdarkness-sync-1.1.0.jar` | Client and server | **DO NOT UPDATE** until checked |
| ForgeEndertech + AdChimneys + AdPother | 12.1.5.0 / 11.1.14.0 / 9.1.14.0 | `mods/ForgeEndertech-1.21.1-12.1.5.0-NeoForge-build.1295.jar`, `mods/AdChimneys-1.21.1-11.1.14.0-NeoForge-build.1236.jar`, `mods/AdPother-1.21.1-9.1.14.0-NeoForge-build.1260.jar` | Client and server | **DO NOT UPDATE** (pinned, lag fix) |
| Voxy SeedGen | 0.3.0 (1.21.1 NeoForge) | `mods/Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar` | Client and server; removed 2026-12-08 | **DO NOT UPDATE** if reinstalling until checked or reapplied |

## VSS patch-1

- Patch purpose: prevent shadow passes from clearing the main view's Voxy coverage; skip visibility frame work when prediction is inactive, with cleanup when disabling it. Server LOD transfer and ingestion were unchanged.
- Server archive: `patched-mods/vss/0.3.5-neoforge-1.21.1/`.
- Original JAR: `original.jar`. Installed server JAR copy: `patch-1/server-installed.jar`; it matches `patch-1/patched.jar`.
- Source diff, patched source, patch/build scripts, and restore instructions are retained under `patch-1/`.
- Original SHA-256: `6abc84e84cc40030d49f974f3e40055020b5121bcc1a72193cef7a69677a7559`.
- Patched SHA-256: `4fa98a2ce28ccb90b3fee8660e4affc6b926ff33ae5fe80c64c2acfcc1cf055f`.
- The VSS server config removed with the JAR is retained at `patched-mods/vss/0.3.5-neoforge-1.21.1/removed-config/vss-server-config.json`.


## SGI diagnostics-1 - DO NOT UPDATE

- Mod: Structure Generation Improver 2.1.0 NeoForge 1.21.1.
- Installed: mods/structure_generation_improver-2.1.0-neoforge-1.21.1.jar. Enabled at user request; restart required to load the diagnostics.
- Purpose: diagnostic-only logging of references, filter decisions, shaper setup, cached noise state, wrapper installation and edge profiles. Not a terrain fix.
- Server archive: patched-mods/structure_generation_improver/2.1.0/. Original: original.jar; patched backup: diagnostics-1/patched.jar.
- Source and reproducible build/restore: diagnostics-1/README.md, PatchSgi.java, SgiDiagnostics.java, build.py, install.py and lib/.
- Original SHA256: 344dade71609f73dcb68ce06c535b82b54055019cfa9df877c052b276b0fab1a.
- Patched SHA256: 13ebd3f24d1219c2c1251f69de974303a2bd29127f5809d037545e77e9279dab.
- Rebuilt on server using Java 21; hash matches client. Full-pack runtime verification pending.
- Logs: logs/sgi-diagnostics.log and rotations .1, .2, .3.
- DO NOT UPDATE until diagnostics have been checked or reapplied. Retain backups.


## SGI diagnostics-2 - DO NOT UPDATE

- Supersedes diagnostics-1; old backup retained. Original SGI 2.1.0 NeoForge 1.21.1.
- Installed filename: mods/structure_generation_improver-2.1.0-neoforge-1.21.1.jar. Enabled/disabled state preserved. Restart required; no restart performed.
- Purpose: before/after block snapshots at noise, surface, carvers and features stages. Diagnostic only; no terrain changes.
- Server backup/source/build/restore: patched-mods/structure_generation_improver/2.1.0/diagnostics-2/. See README.md, build.py, install.py, PatchSgi.java, SgiDiagnostics.java, StageTrace.java and StageDiagnosticsMixin.java.
- Versioned patched backup: diagnostics-2/patched.jar; original: patched-mods/structure_generation_improver/2.1.0/original.jar. Hashes: diagnostics-2/SHA256SUMS.
- Original SHA256: 344dade71609f73dcb68ce06c535b82b54055019cfa9df877c052b276b0fab1a.
- Patched SHA256: 2f10f31a0b4bae0187eeccf4b8d192655c9b2a0e8deba4d8eaed805e8997a356. Rebuilt directly on server; matches client build.
- Default focus: overworld chunk 76,432 radius 3; logs/sgi-stages.log plus rotations .1, .2, .3.
- Isolated server stage test passed; full-pack reproduction pending. WGA settings unchanged.
- DO NOT UPDATE until checked or reapplied.


## WGA sgi-compat-1 - DO NOT UPDATE

- Worldgen Accelerator 0.70.5+mc1.21.1 NeoForge. Installed: mods/wgaccel-neoforge-0.70.5+mc1.21.1.jar. Restart required; not restarted.
- Purpose: detect SGI 2.1.0 TerrainShaper wrappers in ModTerrain.top/shapes. Only affected chunks use full-height CPU noise filling; ordinary behavior/config unchanged.
- Server archive: patched-mods/wgaccel/0.70.5-mc1.21.1/. Original: original.jar; versioned patch: sgi-compat-1/patched.jar; installation input: sgi-compat-1/installed-before.jar.
- Source, exact ASM transform, dependencies, tests, hashes and build/restore: sgi-compat-1/README.md, PatchWga.java, SgiTerrainCompat.java, TestCompat.java, ProbeTest.java, build.py, install.py, lib/, SHA256SUMS.
- Original SHA256: d1cad121843252ad3ee777d50e1aea849fbcadb2942a0af26321c555238e7816.
- Patched SHA256: 969b4d5a5c7e14aa20efef7d6fd3a05d743ec789d14b1d4f89343fc5170746b0. Rebuilt and tested directly on server; matches client build.
- Isolated real-SGI-wrapper test passed; full FreeTerraForged/GPU cutoff reproduction pending.
- DO NOT UPDATE until checked/reapplied; recheck when updating SGI too.


## WGA sgi-compat-2 - quiet - DO NOT UPDATE

- Supersedes WGA sgi-compat-1. Worldgen Accelerator 0.70.5+mc1.21.1; installed mods/wgaccel-neoforge-0.70.5+mc1.21.1.jar.
- Same SGI-only full-height CPU fallback, with added runtime messages/tracking removed. Original mod logging unchanged.
- Server source/backup/build/restore: patched-mods/wgaccel/0.70.5-mc1.21.1/sgi-compat-2/; see README.md, patched.jar, SHA256SUMS and scripts. Original remains ../original.jar; old patches retained.
- Original SHA256: d1cad121843252ad3ee777d50e1aea849fbcadb2942a0af26321c555238e7816.
- Quiet patched SHA256: 760f8837f6c9126086160313060ee9c6641143112b12b7294ab4d3f022aab9f9. Rebuilt on server; regression tests passed; matches client build.
- SGI diagnostic patches are now archived only: original SGI 2.1.0 restored to mods/structure_generation_improver-2.1.0-neoforge-1.21.1.jar. Its SHA256 is 344dade71609f73dcb68ce06c535b82b54055019cfa9df877c052b276b0fab1a.
- Restart required to stop the running diagnostics. No restart performed. Logs, configs and worlds unchanged.
- DO NOT UPDATE WGA until checked/reapplied; recheck when updating SGI.


## SGI village diagnostics-1 - DO NOT UPDATE

- Structure Generation Improver 2.1.0 NeoForge 1.21.1; server installed JAR: mods/structure_generation_improver-2.1.0-neoforge-1.21.1.jar.
- Purpose: focused read-only logging of village piece selection, floors, foundation decisions and terrain shaping around X 10694, Z 3522. No intentional terrain behavior change.
- Original backup: patched-mods/structure_generation_improver/2.1.0/original.jar; versioned patched backup and inspectable patch source/build/restore scripts: patched-mods/structure_generation_improver/2.1.0/diagnostics-village-1/. See README.md and SHA256SUMS.
- Original SHA-256: 344dade71609f73dcb68ce06c535b82b54055019cfa9df877c052b276b0fab1a.
- Patched SHA-256: 69a376559b7439bdad4c664816475398cadb4e38fbedd617134a4be60eede5d5.
- Logs: logs/sgi-village-diagnostics.log and rotations; restart required. Earlier SGI installation notes above are historical.
- DO NOT UPDATE until checked or reapplied.

## Better Darkness + betterdarkness-sync 1.1.0 - DO NOT UPDATE

- Better Darkness 1.0.0 NeoForge 1.21.1 is unmodified. The changes are in the separate addon `betterdarkness-sync` 1.1.0, which is required on client and server.
- Installed: `mods/betterdarkness-1.21.1-neoforge-1.0.0.jar` and `mods/betterdarkness-sync-1.1.0.jar`. Restart required; no restart performed.
- Purpose: client follows the server `darknessLevel` gamerule and cannot turn it off. A client mixin makes darkness apply to caves only (no time of day or weather, no Nether or End).
- The mixin targets the private method `computeEffectiveLightFraction` of Better Darkness 1.0.0. Recheck it before updating Better Darkness.
- Backup, build and restore: `patched-mods/betterdarkness/1.0.0/` (`original.jar`, `betterdarkness-sync-1.1.0.jar`, `SHA256SUMS`, `README.md`). Addon source: `addons/betterdarkness-sync/`.
- Original SHA-256: `fe2ea7737a0bcc62fff3967e96bd1186b2d3ac54f44bd3ead437a1ac6e1c580b`.
- Addon SHA-256: `236b5c08844e134bbfbe80462a0b7bff6e35fe7dc3cbf253c263cdeff104b81c`. Built on the client with Java 21 and Gradle 9.4.1; the same JAR is on the server.
- DO NOT UPDATE Better Darkness until checked or reapplied. Retain backups.

## Endertech rollback - DO NOT UPDATE

- Pinned, not patched. Client and server.
- Installed: `mods/ForgeEndertech-1.21.1-12.1.5.0-NeoForge-build.1295.jar`, `mods/AdChimneys-1.21.1-11.1.14.0-NeoForge-build.1236.jar`, `mods/AdPother-1.21.1-9.1.14.0-NeoForge-build.1260.jar`.
- Reason: ForgeEndertech 12.1.6.0 and AdChimneys 11.1.15.0 check loaded chunks with `GameWorld.isBlockLoaded`. AdChimneys smoke ticks then load unfinished chunks on the server thread, so the server waits on worldgen and light. Only AdChimneys 11.1.14.0 with ForgeEndertech 12.1.5.0 uses vanilla `hasChunkAt`.
- AdPother 9.1.17.0 needs ForgeEndertech 12.1.6.0 or newer, so AdPother stays on 9.1.14.0.
- Removed newer JARs: server `/root/144craft-backups/endertech-rollback-20261206/`.
- SHA-256: ForgeEndertech `970d6ffcbfc46368251ca0678da78f7e245d0a2b7d73f60cb6e61510a94df608`, AdChimneys `f0696e673c3629956c5b2e8a773d0f4eb9bbce0e1718b4f233d750ac3a1ca1af`, AdPother `a1440d4d2f9fc2fe71fd1076f4fd18757ef35ea41105426072776bd5537d2a43`.
- DO NOT UPDATE until a newer AdChimneys checks chunks with vanilla `hasChunkAt` again.

## Voxy SeedGen wwee-1 - DO NOT UPDATE

- Mod: Voxy SeedGen 0.3.0, 1.21.1 NeoForge.
- Removed 2026-12-08: it shared only seed and noise settings, so clients drew FTF worlds as vanilla (all ocean). Patch archive kept; its config is in `patched-mods/voxyseedgen/0.3.0/removed-config/`.
- Was installed: `mods/Voxy SeedGen 0.3.0 1.21.1 NeoForge.jar`.
- Purpose: SeedGen stood aside in any world with `wythers` biomes, taking WWEE for WWOO. The `NOT_DRAWN` key `wythers` in `WorldgenCompat` is renamed to `!wythrs`. `SeedSharing.computePrint` skips `noise_settings` (hashes density functions instead), so the server shares its seed despite TerraBlender's injected surface rules.
- Server archive: `patched-mods/voxyseedgen/0.3.0/` (original and patched JAR, `patch.py`, `SHA256SUMS`, `README.md` with build and restore steps).
- Original SHA-256: `190dc1842104aa1519f796d088fec2a000c62a5a08ebf9b9b1062a8b75d4b0f6`.
- Patched SHA-256: `490add9c1a55be2769fd114657802df621ac6364a39ba77b907b30106a335bda`.


## Ad Astra tier-rockets-1 - REVERTED 2026-12-20

- Mod: Ad Astra 1.21.1-1.16.26 NeoForge. Patch reverted on client and server: the original JAR is installed again (SHA256 b8d1441e284db2e1e8ce5ffe739452633c90725312e476db8d8a0a4b64126856). Reason: too many small bugs. Archive kept for reference only. Not a patched mod anymore, may be updated normally.
- Purpose: per-tier rocket tank and launch cost for Tier 1-4 (T1 5000/4000, T2 5000/5000, T3 6000/6000, T4 7000/7000 mB; cryo cost half). Tier 5+ (Adastraplanets) unchanged by the patch; their values are set by KubeJS datapack files. Item form tank (VehicleItem) patched too.
- Archive: patched-mods/adastra/1.21.1-1.16.26-neoforge/. Original: original.jar; patched: tier-rockets-1/patched.jar.
- Source, build and restore: tier-rockets-1/README.md, PatchAdAstra.java, build.ps1, install.ps1, lib/, SHA256SUMS.
- Original SHA256: b8d1441e284db2e1e8ce5ffe739452633c90725312e476db8d8a0a4b64126856.
- Patched SHA256: c25af8c4cf5b35c4d65226ecc453114a1b7e2a744b300670427192e3475fd69f.
- Server restore (done): copy patched-mods/adastra/1.21.1-1.16.26-neoforge/original.jar over the installed JAR.

