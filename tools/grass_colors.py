"""Pull overworld grass colours towards plains green.

Usage: python tools/grass_colors.py [strength]
strength: 0 = original colours, 1 = every biome identical (default 0.6).
Rewrites the grass folders in kubejs/data/144craft2. Rerun after biome mod updates.
"""
import glob, json, os, shutil, struct, sys, zipfile, zlib

STRENGTH = float(sys.argv[1]) if len(sys.argv) > 1 else 0.6
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = os.path.join(ROOT, "..", "..", "Install", "libraries", "net", "minecraft", "client",
                    "1.21.1-20240808.144430", "client-1.21.1-20240808.144430-extra.jar")
DATA = os.path.join(ROOT, "kubejs", "data", "144craft2")
TAGS = os.path.join(DATA, "tags", "worldgen", "biome", "grass")
MODIFIERS = os.path.join(DATA, "lithostitched", "worldgen_modifier", "grass")
NAMESPACES = ("minecraft", "wythers", "biomeswevegone")
NOT_OVERWORLD = {"nether_wastes", "soul_sand_valley", "crimson_forest", "warped_forest", "basalt_deltas",
                 "the_end", "end_highlands", "end_midlands", "small_end_islands", "end_barrens", "the_void"}


def read_png(data):
    """8-bit RGB/RGBA, non-interlaced PNG -> rows of (r, g, b)."""
    pos, idat = 8, b""
    while pos < len(data):
        size, kind = struct.unpack(">I4s", data[pos:pos + 8])
        body = data[pos + 8:pos + 8 + size]
        pos += 12 + size
        if kind == b"IHDR":
            width, height, depth, colour, _, _, interlace = struct.unpack(">IIBBBBB", body)
        elif kind == b"IDAT":
            idat += body
    assert depth == 8 and interlace == 0 and colour in (2, 6)
    step = 3 if colour == 2 else 4
    stride = width * step
    raw, prev, rows = zlib.decompress(idat), bytearray(stride), []
    for y in range(height):
        start = y * (stride + 1)
        mode, line = raw[start], bytearray(raw[start + 1:start + 1 + stride])
        for i in range(stride):
            a = line[i - step] if i >= step else 0
            b = prev[i]
            c = prev[i - step] if i >= step else 0
            if mode == 1:
                line[i] = (line[i] + a) & 255
            elif mode == 2:
                line[i] = (line[i] + b) & 255
            elif mode == 3:
                line[i] = (line[i] + (a + b) // 2) & 255
            elif mode == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[i] = (line[i] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        prev = line
        rows.append([tuple(line[i:i + 3]) for i in range(0, stride, step)])
    return rows


def load_biomes(game):
    """Effective biome files: game, then mods, then kubejs overrides."""
    biomes = {}
    for jar in [game] + [zipfile.ZipFile(p) for p in sorted(glob.glob(os.path.join(ROOT, "mods", "*.jar")))]:
        for name in jar.namelist():
            parts = name.split("/", 4)
            if len(parts) == 5 and parts[0] == "data" and parts[2:4] == ["worldgen", "biome"] and name.endswith(".json"):
                biomes[f"{parts[1]}:{parts[4][:-5]}"] = json.loads(jar.read(name))
    for path in glob.glob(os.path.join(ROOT, "kubejs", "data", "*", "worldgen", "biome", "**", "*.json"), recursive=True):
        parts = os.path.relpath(path, os.path.join(ROOT, "kubejs", "data")).replace("\\", "/").split("/", 3)
        with open(path, encoding="utf-8") as f:
            biomes[f"{parts[0]}:{parts[3][:-5]}"] = json.load(f)
    return biomes


def rgb(value):
    return (value >> 16) & 255, (value >> 8) & 255, value & 255


def grass_colour(biome, colormap):
    """The colour the game currently draws."""
    effects = biome["effects"]
    modifier = effects.get("grass_color_modifier", "none")
    if modifier == "swamp":
        return rgb(0x6A7039)
    if "grass_color" in effects:
        colour = rgb(effects["grass_color"])
    else:
        temperature = min(max(biome["temperature"], 0), 1)
        downfall = min(max(biome.get("downfall", 0), 0), 1) * temperature
        colour = colormap[int((1 - downfall) * 255)][int((1 - temperature) * 255)]
    if modifier == "dark_forest":
        colour = tuple(((c & 0xFE) + d) >> 1 for c, d in zip(colour, rgb(0x28340A)))
    return colour


def write_json(path, value):
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        json.dump(value, f, indent=2)
        f.write("\n")


def main():
    game = zipfile.ZipFile(GAME)
    colormap = read_png(game.read("assets/minecraft/textures/colormap/grass.png"))
    biomes = load_biomes(game)
    target = grass_colour(biomes["minecraft:plains"], colormap)
    groups = {}
    for biome_id, biome in sorted(biomes.items()):
        namespace, path = biome_id.split(":", 1)
        if namespace not in NAMESPACES or path in NOT_OVERWORLD:
            continue
        old = grass_colour(biome, colormap)
        new = tuple(round(o + (t - o) * STRENGTH) for o, t in zip(old, target))
        groups.setdefault("%02x%02x%02x" % new, []).append(biome_id)

    for folder in (TAGS, MODIFIERS):
        shutil.rmtree(folder, ignore_errors=True)
        os.makedirs(folder)
    for colour, members in groups.items():
        write_json(os.path.join(TAGS, colour + ".json"),
                   {"values": [{"id": m, "required": False} for m in members]})
        write_json(os.path.join(MODIFIERS, colour + ".json"), {
            "type": "lithostitched:replace_effects",
            "biomes": "#144craft2:grass/" + colour,
            "effects": {"grass_color": int(colour, 16), "grass_color_modifier": "none"},
        })
    print(f"strength {STRENGTH}: {sum(map(len, groups.values()))} biomes in {len(groups)} colour groups")


if __name__ == "__main__":
    main()
