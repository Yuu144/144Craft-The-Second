import java.nio.file.*;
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
