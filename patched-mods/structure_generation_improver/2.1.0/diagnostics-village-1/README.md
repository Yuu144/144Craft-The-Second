# SGI 2.1.0 village diagnostics - DO NOT UPDATE

Instrumented SGI 2.1.0 NeoForge JAR for diagnosing floating village houses. The original
and patched JAR are archived outside mods; SHA256SUMS records their hashes. The patch
only adds observation hooks and a logging helper; it does not intentionally change
terrain or structure generation. Logging can add overhead and change timing.

PatchSgi.java and SgiDiagnostics.java contain the exact code changes. lib/ contains
the ASM build dependencies. build.py verifies the original hash, builds the JAR,
checks modified classes and runs ASM BasicVerifier. Requires Java 21 and Python 3:

    python build.py
    python install.py install

Run install.py restore to restore the original JAR. The installer checks hashes,
keeps installed-before.jar, preserves enabled/disabled state, and replaces atomically.
Restart Minecraft or the server to load the installed version. Keep earlier backups.

Logging is written to logs/sgi-village-diagnostics.log and rotations .1, .2 and .3.
It covers SGI structure plans, site and piece selection, floorY, adjusted boxes,
foundation blacklist decisions, clustering and sampled shaping columns.
Default focus: X=10694, Z=3522, within a 128-block radius. On the Java command line
the focus can be changed with -Dsgi.village.x=... -Dsgi.village.z=... and
-Dsgi.village.radius=... (0..2048). Disable with -Dsgi.diagnostics.disabled=true.
This logger does not generate or modify chunks. Existing generated terrain does not
rerun worldgen. Use the same seed and coordinates in a fresh test world or change the
focus to a new unexplored area before restarting and generating it. Preserve all log
rotations after reproduction. The logger does not cover later changes by other mods.

VillageDiagnosticTest.java checks focus filtering and records. Compile it against
build/classes and run it from a disposable empty directory after build.py.
