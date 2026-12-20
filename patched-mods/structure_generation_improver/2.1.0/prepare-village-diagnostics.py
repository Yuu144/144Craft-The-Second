from pathlib import Path
import shutil

base = Path('patched-mods/structure_generation_improver/2.1.0')
source = base / 'diagnostics-1'
target = base / 'diagnostics-village-1'
target.mkdir(exist_ok=True)
for name in ['PatchSgi.java', 'SgiDiagnostics.java', 'build.py', 'install.py']:
    shutil.copy2(source / name, target / name)
shutil.copytree(source / 'lib', target / 'lib', dirs_exist_ok=True)

p = target / 'PatchSgi.java'
s = p.read_text(encoding='utf8')
start = s.index('    static final Map<String, Set<String>> TARGETS = Map.of(')
end = s.index('    public static void main(', start)
s = s[:start] + '''    static final Map<String, Set<String>> TARGETS = Map.of(
        "com/vivideru/sgi/worldgen/TerrainConformUtil", Set.of("shaperForImpl"),
        "com/vivideru/sgi/worldgen/StructureFilter", Set.of("plan", "evaluate", "site", "floorAdjustedBox", "isFoundationBlacklisted", "outlineGroups"),
        "com/vivideru/sgi/worldgen/PieceFloor", Set.of("floorY"),
        "com/vivideru/sgi/worldgen/TerrainShaper$Function", Set.of("fillColumn")
    );
''' + s[end:]
p.write_text(s, encoding='utf8')

p = target / 'build.py'
s = p.read_text(encoding='utf8').replace('assert len(modified) == 6, modified', 'assert len(modified) == 4, modified')
p.write_text(s, encoding='utf8')

p = target / 'SgiDiagnostics.java'
s = p.read_text(encoding='utf8').replace('sgi-diagnostics.log', 'sgi-village-diagnostics.log')
s = s.replace('[SGI-DIAG] diagnostics-1 logging to ', '[SGI-VILLAGE] logging to ')
needle = '        try {\n            boolean sample = method.endsWith(".fillColumn");'
replacement = '''        try {
            if (phase.equals("ENTER") || !relevant(method, args)) return;
            boolean sample = method.endsWith(".fillColumn");'''
assert needle in s
s = s.replace(needle, replacement)
needle = '        if (name.endsWith(".StructureStart")) {'
replacement = '''        if (hasMethod(o, "getBoundingBox") && !name.endsWith(".StructureStart")) {
            Object element = call(o, "getElement");
            return briefIdentity(o) + "{box=" + call(o, "getBoundingBox")
                + ",groundDelta=" + call(o, "getGroundLevelDelta")
                + ",element=" + brief(element) + ",projection=" + call(element, "getProjection") + "}";
        }
        if (name.endsWith(".StructureStart")) {'''
assert needle in s
s = s.replace(needle, replacement)
needle = '    private static boolean hasMethod(Object o, String name) {'
replacement = '''    private static final int FOCUS_X = Integer.getInteger("sgi.village.x", 10694);
    private static final int FOCUS_Z = Integer.getInteger("sgi.village.z", 3522);
    private static final int FOCUS_RADIUS = Math.max(0, Math.min(2048, Integer.getInteger("sgi.village.radius", 128)));

    private static boolean inRange(int x0, int z0, int x1, int z1) {
        return x0 <= FOCUS_X + FOCUS_RADIUS && x1 >= FOCUS_X - FOCUS_RADIUS
            && z0 <= FOCUS_Z + FOCUS_RADIUS && z1 >= FOCUS_Z - FOCUS_RADIUS;
    }
    private static boolean relevant(String method, Object[] args) {
        if (method.endsWith(".fillColumn") && args.length >= 3
            && args[1] instanceof Integer x && args[2] instanceof Integer z)
            return inRange(x, z, x, z);
        for (Object arg : args) if (near(arg)) return true;
        return false;
    }
    private static boolean near(Object obj) {
        if (obj == null) return false;
        if (obj instanceof Collection<?> values) {
            for (Object value : values) if (near(value)) return true;
            return false;
        }
        Object x0 = call(obj, "x0"), z0 = call(obj, "z0"), x1 = call(obj, "x1"), z1 = call(obj, "z1");
        if (x0 instanceof Number a && z0 instanceof Number b && x1 instanceof Number c && z1 instanceof Number d)
            return inRange(a.intValue(), b.intValue(), c.intValue(), d.intValue());
        if (hasMethod(obj, "getBoundingBox")) {
            Object box = call(obj, "getBoundingBox");
            Object a = call(box, "minX"), b = call(box, "minZ"), c = call(box, "maxX"), d = call(box, "maxZ");
            if (a instanceof Number aa && b instanceof Number bb && c instanceof Number cc && d instanceof Number dd)
                return inRange(aa.intValue(), bb.intValue(), cc.intValue(), dd.intValue());
        }
        if (hasMethod(obj, "getPos")) {
            Object pos = call(obj, "getPos"), x = field(pos, "x"), z = field(pos, "z");
            if (x instanceof Number a && z instanceof Number b)
                return inRange(a.intValue() * 16, b.intValue() * 16, a.intValue() * 16 + 15, b.intValue() * 16 + 15);
        }
        return false;
    }

    private static boolean hasMethod(Object o, String name) {'''
assert needle in s
s = s.replace(needle, replacement)
s = s.replace('    private static Object call(Object o, String method) {\n        try {', '    private static Object call(Object o, String method) {\n        if (o == null) return null;\n        try {')
s = s.replace('    private static Object field(Object o, String name) {\n        for ', '    private static Object field(Object o, String name) {\n        if (o == null) return null;\n        for ')
p.write_text(s, encoding='utf8')

p = target / 'install.py'
s = p.read_text(encoding='utf8').replace('import hashlib\n', 'import hashlib\nimport os\nimport tempfile\n')
s = s.replace('shutil.copy2(source, target)\nassert sha(target) == sha(source)', '''fd, temporary = tempfile.mkstemp(prefix=".sgi-village-", suffix=".jar", dir=target.parent)
os.close(fd)
try:
    shutil.copy2(source, temporary)
    os.replace(temporary, target)
finally:
    if os.path.exists(temporary):
        os.unlink(temporary)
assert sha(target) == sha(source)''')
p.write_text(s, encoding='utf8')

(target / 'VillageDiagnosticTest.java').write_text('''import java.nio.file.*;
import com.vivideru.sgi.diagnostics.SgiDiagnostics;

public class VillageDiagnosticTest {
    public record Box(int minX, int minZ, int maxX, int maxZ) {}
    public static class Piece {
        private final Box box;
        Piece(Box box) { this.box = box; }
        public Box getBoundingBox() { return box; }
        public int getGroundLevelDelta() { return 1; }
        public Object getElement() { return null; }
    }
    public static void main(String[] args) throws Exception {
        Path log = Path.of("logs", "sgi-village-diagnostics.log");
        SgiDiagnostics.eventResult(253, "EXIT", "PieceFloor.floorY", null,
            new Object[]{new Piece(new Box(0, 0, 10, 10))});
        if (Files.exists(log)) throw new AssertionError("out-of-range piece logged");
        Piece near = new Piece(new Box(10690, 3518, 10700, 3525));
        SgiDiagnostics.eventResult(253, "EXIT", "PieceFloor.floorY", null, new Object[]{near});
        SgiDiagnostics.eventResult(false, "EXIT", "StructureFilter.isFoundationBlacklisted", null, new Object[]{near});
        SgiDiagnostics.eventResult(1.0, "EXIT", "TerrainShaper$Function.fillColumn", null, new Object[]{136, 10694, 3522});
        String text = Files.readString(log);
        for (String expected : new String[]{"PieceFloor.floorY", "isFoundationBlacklisted", "fillColumn", "10690", "253"})
            if (!text.contains(expected)) throw new AssertionError("missing " + expected);
        System.out.println("Focused diagnostic logging passed");
    }
}
''', encoding='utf8')

(target / 'README.md').write_text('''# SGI 2.1.0 village diagnostics - DO NOT UPDATE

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
''', encoding='utf8')
print('Prepared', target)
