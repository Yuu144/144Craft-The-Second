"""Patch Voxy SeedGen 0.3.0 so WWEE does not make it stand aside.

WorldgenCompat.NOT_DRAWN maps the biome namespace "wythers" to WWOO.
WWEE uses the same namespace, so SeedGen stops in every WWEE world.
This renames that key to "!wythrs" (same length, never a valid namespace).

Usage: python patch.py <original.jar> <patched.jar>
"""
import shutil
import sys
import zipfile

CLASS = "mobius/voxyseedgen/compat/WorldgenCompat.class"
OLD = b"\x00\x07wythers"
NEW = b"\x00\x07!wythrs"


def main(src, dst):
    shutil.copyfile(src, dst)
    with zipfile.ZipFile(src) as zin:
        data = zin.read(CLASS)
    assert data.count(OLD) == 1, "expected one 'wythers' constant"
    patched = data.replace(OLD, NEW)

    tmp = dst + ".tmp"
    with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            body = patched if item.filename == CLASS else zin.read(item.filename)
            zout.writestr(item, body)
    shutil.move(tmp, dst)

    with zipfile.ZipFile(dst) as z:
        check = z.read(CLASS)
    assert check.count(NEW) == 1 and OLD not in check
    print("patched", dst)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
