package com.wgaccel.compat;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

/** No linkage to SGI; ordinary chunks retain WGA's original decisions. */
public final class SgiTerrainCompat {
    private static final Set<String> REPORTED = ConcurrentHashMap.newKeySet();

    public static boolean detect(Object beardifier, String path) {
        boolean sgi = beardifier != null && beardifier.getClass().getName()
            .equals("com.vivideru.sgi.worldgen.TerrainShaper$Function");
        if (sgi && REPORTED.add(path)) {
            System.out.println("[WGA-SGI-COMPAT] sgi-compat-1: SGI wrapper detected at " + path
                + "; affected chunks use full-height CPU noise filling.");
        }
        return sgi;
    }
}
