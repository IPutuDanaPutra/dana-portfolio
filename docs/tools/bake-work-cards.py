#!/usr/bin/env python3
"""Bakes the pictures of a work project (the "Selected work" cards and the /work tiles).

  python3 docs/tools/bake-work-cards.py [--frost-only] [--no-upscale] [--out <dir>] [--over <rows>] <folder> <stem> [<stem> ...]

For each <stem> it reads, from the folder, `<stem>-cover-16x9.<ext>` (1920x1080, the home cards and the wide tiles) and
`<stem>-cover-16x10.<ext>` (1200x750, the half tiles; both exported on purpose, never cropped one from the other; a
file may be webp, png or jpg, and a stem with only the 16:9 one is fine for a project that is never a half tile).
It writes to public/assets/work/:
  <stem>-cover-16x9-{480,960,1920}.{avif,webp}   <stem>-cover-16x10-{480,960,1200}.{avif,webp}
  <stem>-frost-fluid-16x9.{avif,webp}            <stem>-frost-fluid-16x10.{avif,webp}
`--out` writes somewhere else (the slide decks' folders), `--over 0` keeps the melt under the picture (a slide or a
screenshot must stay readable to its last row), `--no-upscale` skips widths the export is too small for.
`--frost-only` writes only the frosts (point the folder at the cover files the site serves, so the frost's first row
is exactly the cover's row, and the covers are not re-encoded).
The frost is the card's frosted, noisy melt (the same grain as the Mentoring stories and the deck cards): the cover's
own last 88 rows blurred more and more, continued below the cover by their mirror, and lost in white along a gently
wavy line, with grain only where the glass is half white. It needs no mask and has no straight seam. It is 960x160
and shown at its own 6:1 with its first 88/960 of the card's width over the cover (`.work-frost` in globals.css), so
its height follows the card's width (107px under the wide home card). A changed frost needs a new name (public/assets
is cached for a week): the previous design was `<stem>-frost-<ratio>`. Needs Pillow with AVIF support. Run `python3`
without -I (Pillow lives in the user site).
"""
import importlib.util
import math
import random
import sys
from pathlib import Path

from PIL import Image, ImageFilter

root = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("stories", root / "docs/tools/bake-story-cards.py")
stories = importlib.util.module_from_spec(spec)
spec.loader.exec_module(stories)

OUT = root / "public/assets/work"
WIDTHS = {"16x9": (480, 640, 960, 1920), "16x10": (480, 960, 1200)}  # keep in step with COVER_WIDTHS in lib/work.ts
FROST = (960, 160)  # 6:1; its first OVER rows lie over the cover, the rest below it (keep in step with .work-frost)
OVER = 88
GRAIN = 22  # levels of 255 where the glass is half white


def find(folder: Path, name: str):
    for ext in ("webp", "png", "jpg", "jpeg"):
        if (folder / f"{name}.{ext}").exists():
            return folder / f"{name}.{ext}"
    return None


def smooth(t):
    t = min(1, max(0, t))
    return t * t * (3 - 2 * t)


def ramp(h: int, a: int, b: int) -> Image.Image:
    """A vertical 0..255 ramp, smooth between rows a and b."""
    m = Image.new("L", (1, h))
    m.putdata([round(255 * smooth((y - a) / (b - a))) for y in range(h)])
    return m.resize((FROST[0], h))


def calm(canvas: Image.Image) -> Image.Image:
    """The canvas's own background, without objects: each row is read at low resolution and every column far from the
    row's median (a phone's dark bezel crossing the cover's lower edge) is painted over with it, a little wider than
    the object, so the melt below the cover never carries a dark blot."""
    w, h = canvas.size
    sw, sh = 60, 16
    small = canvas.resize((sw, sh), Image.BOX)
    px = small.load()
    out = Image.new("RGB", (sw, sh))
    op = out.load()
    for y in range(sh):
        row = [px[x, y] for x in range(sw)]
        med = tuple(sorted(p[c] for p in row)[sw // 2] for c in range(3))
        far = [max(abs(p[c] - med[c]) for c in range(3)) for p in row]
        mask = [smooth((d - 24) / 48) for d in far]
        grown = [max(mask[max(0, x - 3) : x + 4]) for x in range(sw)]
        for x in range(sw):
            op[x, y] = tuple(round(row[x][c] * (1 - grown[x]) + med[c] * grown[x]) for c in range(3))
    return out.resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(14))


def frost(cover: Image.Image, over: int = OVER) -> Image.Image:
    """The cover dissolves into the card's white. The band is the cover's own last OVER rows, blurred more and more
    (like the Mentoring stories' photos), continued below the cover by a mirror of them, then lost in a white that
    arrives along a gently wavy line (never a straight seam), with grain only where the glass is frosted. Its first
    row is the cover's row, so it needs no mask. `over` is how many of the cover's last rows it lies over (0 for a
    picture that must stay readable to its last row, a screenshot or a slide: the melt then starts under it and
    carries its lower edge straight down)."""
    w, h = FROST
    base = cover.resize((w, round(cover.height * w / cover.width)), Image.LANCZOS)
    canvas = Image.new("RGB", (w, h))
    if over:
        canvas.paste(base.crop((0, base.height - over, w, base.height)), (0, 0))
        below = base.crop((0, base.height - (h - over), w, base.height)).transpose(Image.FLIP_TOP_BOTTOM)
        canvas.paste(below, (0, over))
    else:
        # nothing is lent from the picture's content (a mirror would show its last line of text, reversed): its
        # last rows, averaged, are carried straight down, and `calm()` and the blurs below make it a soft field
        edge = base.crop((0, base.height - 6, w, base.height)).resize((w, 1), Image.BOX)
        canvas = edge.resize((w, h), Image.NEAREST)
    img = canvas
    for blurred, a, b in (
        (canvas.filter(ImageFilter.GaussianBlur(5)), 4, 56),
        (canvas.filter(ImageFilter.GaussianBlur(14)), 36, 104),
        (calm(canvas), 76, 144),
    ):
        img = Image.composite(blurred, img, ramp(h, a, b))
    rnd = random.Random(7)  # the same melt every time the tool runs
    waves = [(rnd.uniform(0, 6.28), f, a) for f, a in ((1.3, 5), (2.7, 3), (4.9, 1.5))]
    tile = Image.open(root / "public/assets/noise.webp").convert("RGBA").resize((128, 128))
    ox, oy = rnd.randrange(128), rnd.randrange(128)
    px, tp = img.load(), tile.load()
    for x in range(w):
        edge = 44 + sum(a * math.sin(6.2832 * f * x / w + ph) for ph, f, a in waves)
        for y in range(h):
            t = smooth((y - edge) / 76)  # none above the wave, white 76 rows under it (row 130 at the latest)
            ns = tp[(x + ox) % tile.width, (y + oy) % tile.height]
            grain = (ns[0] - 128) / 127 * GRAIN * 4 * t * (1 - t) * ns[3] / 255  # only where it is frosted
            px[x, y] = tuple(max(0, min(255, round((v + grain) * (1 - t) + 255 * t))) for v in px[x, y])
    return img


def save(img: Image.Image, stem: str, quality=(82, 55), out: Path = OUT):
    img.save(out / f"{stem}.webp", quality=quality[0], method=6)
    img.save(out / f"{stem}.avif", quality=quality[1])


def bake(folder: Path, stem: str, frost_only=False, out: Path = OUT, over: int = OVER, no_upscale=False):
    out.mkdir(parents=True, exist_ok=True)
    for ratio, widths in WIDTHS.items():
        src = find(folder, f"{stem}-cover-{ratio}")
        if not src:
            print("skipped", stem, ratio, "(no export)")
            continue
        cover = Image.open(src).convert("RGB")
        for width in () if frost_only else widths:
            if width > cover.width:
                if no_upscale:
                    continue
                print(f"  note: {src.name} is {cover.width}px wide, {width}px is upscaled")
            small = cover.resize((width, round(cover.height * width / cover.width)), Image.LANCZOS)
            save(small, f"{stem}-cover-{ratio}-{width}", out=out)
        save(frost(cover, over), f"{stem}-frost-fluid-{ratio}", (92, 88), out)  # the grain must survive; a few KB
        print("baked", stem, ratio)


if __name__ == "__main__":
    argv = sys.argv[1:]
    opts = {"--out": None, "--over": None}
    for name in opts:
        if name in argv:
            i = argv.index(name)
            opts[name] = argv[i + 1]
            del argv[i : i + 2]
    flags = {f for f in argv if f.startswith("--")}
    args = [a for a in argv if not a.startswith("--")]
    folder = Path(args[0])
    for stem in args[1:]:
        bake(
            folder,
            stem,
            frost_only="--frost-only" in flags,
            out=Path(opts["--out"]) if opts["--out"] else OUT,
            over=int(opts["--over"]) if opts["--over"] is not None else OVER,
            no_upscale="--no-upscale" in flags,
        )
