"""Patch Voxy SeedGen 0.3.0 for 144Craft.

1. WorldgenCompat: NOT_DRAWN maps the biome namespace "wythers" to WWOO.
   WWEE uses the same namespace, so SeedGen stops in every WWEE world.
   The key is renamed to "!wythrs" (same length, never a valid namespace).

2. SeedSharing.computePrint: the noise_settings part of the worldgen
   fingerprint hashes DENSITY_FUNCTION with DensityFunction.DIRECT_CODEC
   instead of NOISE_SETTINGS with NoiseGeneratorSettings.DIRECT_CODEC.
   TerraBlender/Biolith add surface rules on the server at startup, so
   noise_settings never matched and the server refused to share its seed.
   Swaps two getstatic constant pool indices: #344 -> #350, #522 -> #532.

Usage: python patch.py <original.jar> <patched.jar>
"""
import shutil
import sys
import zipfile

EDITS = {
    "mobius/voxyseedgen/compat/WorldgenCompat.class": [
        (b"\x00\x07wythers", b"\x00\x07!wythrs"),
    ],
    "mobius/voxyseedgen/net/SeedSharing.class": [
        # aload 7, aload_3, aload_0, getstatic, getstatic, invokestatic hashValues
        (b"\x19\x07\x2d\x2a\xb2\x01\x58\xb2\x02\x0a\xb8\x02\x10",
         b"\x19\x07\x2d\x2a\xb2\x01\x5e\xb2\x02\x14\xb8\x02\x10"),
    ],
}


def main(src, dst):
    patched = {}
    before = {}
    with zipfile.ZipFile(src) as zin:
        for name, edits in EDITS.items():
            data = zin.read(name)
            for old, new in edits:
                before[old] = data.count(new)
                assert data.count(old) == 1, (name, "pattern not found exactly once")
                data = data.replace(old, new)
            patched[name] = data

    tmp = dst + ".tmp"
    with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            zout.writestr(item, patched.get(item.filename) or zin.read(item.filename))
    shutil.move(tmp, dst)

    with zipfile.ZipFile(dst) as z:
        for name, edits in EDITS.items():
            check = z.read(name)
            for old, new in edits:
                assert check.count(new) == before[old] + 1 and old not in check, name
    print("patched", dst)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
