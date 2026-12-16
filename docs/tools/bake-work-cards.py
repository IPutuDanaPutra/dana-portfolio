#!/usr/bin/env python3
"""Bakes the pictures of a work project (the "Selected work" cards and the /work tiles).

  python3 docs/tools/bake-work-cards.py <folder with the exports> <stem> [<stem> ...]

For each <stem> it reads, from the folder, `<stem>-cover-16x9.<ext>` (1920x1080, the home cards and the wide tiles) and
`<stem>-cover-16x10.<ext>` (1200x750, the half tiles; both exported on purpose, never cropped one from the other; a
file may be webp, png or jpg, and a stem with only the 16:9 one is fine for a project that is never a half tile).
It writes to public/assets/work/:
  <stem>-cover-16x9-{480,960,1920}.{avif,webp}   <stem>-cover-16x10-{480,960,1200}.{avif,webp}
  <stem>-frost-16x9.{avif,webp}                  <stem>-frost-16x10.{avif,webp}
The frost is the card's frosted, noisy band (the same grain as the Mentoring stories and the deck cards): the cover's
lower edge carried straight down, noise over it, and a white tint that goes from none at the top to full white at the
bottom, so the cover flows into the white of the card's text. It is 960x96 and shown at its own 10:1, so its height
follows the card's width (69px under the wide home card). Needs Pillow with AVIF support. Run `python3`
without -I (Pillow lives in the user site).
"""
import importlib.util
import sys
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("stories", root / "docs/tools/bake-story-cards.py")
stories = importlib.util.module_from_spec(spec)
spec.loader.exec_module(stories)

OUT = root / "public/assets/work"
WIDTHS = {"16x9": (480, 960, 1920), "16x10": (480, 960, 1200)}  # keep in step with COVER_WIDTHS in lib/work.ts
FROST = (960, 96)
GRAIN = 22  # levels of 255 at the middle of the band


def find(folder: Path, name: str):
    for ext in ("webp", "png", "jpg", "jpeg"):
        if (folder / f"{name}.{ext}").exists():
            return folder / f"{name}.{ext}"
    return None


def smooth(t):
    return t * t * (3 - 2 * t)


def frost(cover: Image.Image) -> Image.Image:
    w, h = FROST
    base = cover.resize((w, round(cover.height * w / cover.width)), Image.LANCZOS)
    edge = base.crop((0, base.height - 6, w, base.height)).resize((w, 1), Image.BOX)
    edge = edge.resize((w // 24, 1), Image.BOX).resize((w, 1), Image.BICUBIC)  # smooth sideways
    img = edge.resize((w, h))
    tile = Image.open(root / "public/assets/noise.webp").convert("RGBA").resize((128, 128))
    px, tp = img.load(), tile.load()
    for y in range(h):
        t = (y + 0.5) / h
        fade = min(1, t / 0.3) * min(1, (1 - t) / 0.3)  # grain is full in the middle, gone at both ends
        tint = smooth(t)  # none at the seam, white at the bottom
        for x in range(w):
            ns = tp[x % tile.width, y % tile.height]
            grain = (ns[0] - 128) / 127 * GRAIN * fade * ns[3] / 255  # luminance grain, added (soft-light is too faint on a band this thin)
            c = tuple(max(0, min(255, round(v + grain))) for v in px[x, y])
            px[x, y] = tuple(round(v * (1 - tint) + 255 * tint) for v in c)
    return img


def save(img: Image.Image, stem: str, quality=(82, 55)):
    img.save(OUT / f"{stem}.webp", quality=quality[0], method=6)
    img.save(OUT / f"{stem}.avif", quality=quality[1])


def bake(folder: Path, stem: str):
    OUT.mkdir(parents=True, exist_ok=True)
    for ratio, widths in WIDTHS.items():
        src = find(folder, f"{stem}-cover-{ratio}")
        if not src:
            print("skipped", stem, ratio, "(no export)")
            continue
        cover = Image.open(src).convert("RGB")
        for width in widths:
            if width > cover.width:
                print(f"  note: {src.name} is {cover.width}px wide, {width}px is upscaled")
            save(cover.resize((width, round(cover.height * width / cover.width)), Image.LANCZOS), f"{stem}-cover-{ratio}-{width}")
        save(frost(cover), f"{stem}-frost-{ratio}", (92, 88))  # the grain must survive, and the file is a few KB
        print("baked", stem, ratio)


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    for stem in sys.argv[2:]:
        bake(folder, stem)
