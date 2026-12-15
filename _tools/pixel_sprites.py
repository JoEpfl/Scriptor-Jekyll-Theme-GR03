"""Pixel-art sprites for the data story, drawn as ASCII grids.

Each letter is one pixel, coloured with PAL; "." is transparent.
Run from the repository root to rewrite the SVG files:

    python3 _tools/pixel_sprites.py

The SVGs land in assets/img/pixel/ and are used by the story layout and CSS.
"""
from pathlib import Path

PAL = {
    "K": "#1a0f08",  # outline
    "B": "#7a4a26",  # fur
    "b": "#5a3418",  # fur shadow
    "L": "#e8b98a",  # face / hands
    "E": "#0b0f0c",  # eye
    "W": "#eef0e6",  # shirt
    "w": "#c9cfc0",  # shirt shadow
    "T": "#ffd23f",  # tie (banana yellow)
    "t": "#c99a12",  # tie shadow
    "M": "#c8d0c8",  # metal
    "R": "#ff5a52",  # red flight
    "D": "#d9b36a",  # dart shaft
    "Y": "#ffd23f",  # banana
    "y": "#c99a12",  # banana shade
    "N": "#3a2a10",  # banana tip
    "G": "#2f8f4e",  # leaf
    "g": "#7fd28f",  # leaf vein
    "H": "#1d5c32",  # leaf dark
    "U": "#3dff7a",  # LED green
    "V": "#ff5a52",  # LED red
}

MONKEY = """
...........................M
..........................M.
........KKKKKK...........D..
......KKBBBBBBKK........D...
.....KBBBBBBBBBBK....RRD....
..KKKBBLLLBBLLLBBKKK.RDR....
.KBBKBLLLLLLLLLLBKBBKLLR....
.KBLKBLLELLLLELLBKLBKLLLK...
.KBBKBLLELLLLELLBKBBKBBK....
..KKKBLLLLLLLLLLBKKKKBBK....
.....KLLLLKKLLLLK..KBBK.....
.....KLLLLLLLLLLK..KBBK.....
......KLLKKKKLLK..KBBK......
.......KKLLLLKK...KBBK......
........KKKKKK...KBBK.......
......KKKWWTTWWKKBBK........
.....KBBKWWTTWWwKBK.........
....KBBKWWWTTWWwKK..........
....KBBKWWWTtWWwK...........
....KLLKWWWTtWWwK...........
.....KK.KWWTTWWK............
........KWwWWwWK.....KK.....
........KBBBBBBK....KBK.....
........KBBKKBBK...KBK......
.......KBBK..KBBKKKBK.......
......KLLLK..KLLLKKK........
......KKKK....KKKK..........
"""

BANANA = """
..........N.
.........KyK
........KYyK
.......KYYyK
......KYYYyK
....KKYYYYK.
..KKYYYYYyK.
.KYYYYYYyK..
KYYYYYyyK...
KKyyyyKK....
.KKKKK......
"""

LEAF = """
....H.....
...HGH....
..HGgGH...
..HGgGGH..
.HGGgGGH..
.HGGgGGGH.
HGGGgGGGH.
HGGGGgGGH.
.HGGGgGGH.
.HGGGgGH..
..HGGgGH..
...HGgH...
....Hg....
.....g....
"""

RIGHT = """
Y....
YYY..
YYYYY
YYY..
Y....
"""

UP = """
..U..
.UUU.
UUUUU
"""

DOWN = """
VVVVV
.VVV.
..V..
"""

SPRITES = {"monkey": MONKEY, "banana": BANANA, "leaf": LEAF, "up": UP, "down": DOWN, "right": RIGHT}


def rows(grid):
    return [r for r in grid.strip("\n").split("\n")]


def to_svg(grid, title):
    rs = rows(grid)
    w = max(len(r) for r in rs)
    h = len(rs)
    rects = []
    for y, r in enumerate(rs):
        x = 0
        while x < len(r):
            c = r[x]
            if c == ".":
                x += 1
                continue
            run = 1
            while x + run < len(r) and r[x + run] == c:
                run += 1
            rects.append(f'<rect x="{x}" y="{y}" width="{run}" height="1" fill="{PAL[c]}"/>')
            x += run
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'shape-rendering="crispEdges" aria-hidden="true">'
            + "".join(rects) + "</svg>")


if __name__ == "__main__":
    out = Path(__file__).resolve().parent.parent / "assets" / "img" / "pixel"
    out.mkdir(parents=True, exist_ok=True)
    for name, grid in SPRITES.items():
        (out / f"{name}.svg").write_text(to_svg(grid, name) + "\n")
        print("wrote", out / f"{name}.svg")
