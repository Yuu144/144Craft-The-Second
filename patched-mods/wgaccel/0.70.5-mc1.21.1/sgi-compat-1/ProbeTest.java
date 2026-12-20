package com.wgaccel.compatprobe;

import java.lang.reflect.*;
import java.util.List;
import net.minecraft.world.level.ChunkPos;
import net.minecraft.world.level.levelgen.Beardifier;
import net.minecraft.world.level.levelgen.DensityFunctions.BeardifierOrMarker;
import net.neoforged.fml.common.Mod;
import net.neoforged.neoforge.common.NeoForge;
import net.neoforged.neoforge.event.server.ServerStartedEvent;

/** Development-only server probe; never included in the patched WGA JAR. */
@Mod("wga_sgi_probe")
public final class ProbeTest {
    public ProbeTest() { NeoForge.EVENT_BUS.addListener(ProbeTest::started); }

    private static void started(ServerStartedEvent event) {
        try {
            var level = event.getServer().overworld();
            var generator = level.getChunkSource().getGenerator();
            var random = level.getChunkSource().randomState();
            Class<?> settings = Class.forName("com.vivideru.sgi.config.StructureConfigManager");
            Object config = settings.getMethod("settings").invoke(null);
            Class<?> shaperClass = Class.forName("com.vivideru.sgi.worldgen.TerrainShaper");
            Constructor<?> constructor = shaperClass.getConstructors()[0];
            Object shaper = constructor.newInstance(List.of(), config, generator, random, level, 0, 0);
            Object vanilla = Beardifier.forStructuresInChunk(level.structureManager(), new ChunkPos(0, 0));
            Object sgi = shaperClass.getMethod("wrapping", BeardifierOrMarker.class).invoke(shaper, vanilla);
            Class<?> modTerrain = Class.forName("com.wgaccel.gen.ModTerrain");
            Method shapes = modTerrain.getMethod("shapes", BeardifierOrMarker.class);
            Method top = modTerrain.getMethod("top", BeardifierOrMarker.class);
            if (!Boolean.TRUE.equals(shapes.invoke(null, sgi))
                || !Integer.valueOf(Integer.MAX_VALUE).equals(top.invoke(null, sgi)))
                throw new AssertionError("Real SGI wrapper not recognized");
            if (!Boolean.FALSE.equals(shapes.invoke(null, vanilla))
                || !Integer.valueOf(Integer.MIN_VALUE).equals(top.invoke(null, vanilla)))
                throw new AssertionError("Vanilla baseline changed");
            System.out.println("[WGA-SGI-TEST] PASS: real SGI wrapper selects full height and CPU; vanilla unchanged.");
        } catch (ReflectiveOperationException failure) {
            throw new RuntimeException("WGA/SGI probe failed", failure);
        }
    }
}
