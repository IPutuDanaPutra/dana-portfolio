#!/usr/bin/env python3
"""Bakes the frosted foot of a home-page story card into its picture, so the page needs no backdrop-filter.

Why: the foot used to be six masked backdrop-filter layers (blur 2, 4, 8, 12, 18, 24 px) plus a white tint and a
noise layer per card; 18 of them on the page made the first scroll through the stories drop frames. This script
reproduces that recipe (same order: noise, six blurs each masked to a band, then the white tint) once, in the file.

  python3 docs/tools/bake-story-cards.py <clean-picture-480.webp> <name> [top]

  <clean-picture-480.webp>  the card's picture (480x664 is what we keep), no foot; it is cropped to the 480x720 of the card
  [top]                     for the hover pictures: the photo keeps its full width and starts [top] px down its own height
                            (0 to show it from the top); what the foot hides anyway is filled with its reflection
  <name>                    writes public/assets/stories/<name>-cover-{240,480}.{webp,avif}

Needs Pillow (pip install pillow, with AVIF support). Keep the clean `-480.webp` of every story: the JSON-LD
ImageObject points at it (a picture without the white foot), and this script reads it again when the recipe changes.
Foot height 152 css px: a solid part (72% of it = 109px) holds the text block (title with the round arrow button beside it, then the
text), and a soft smoothstep fade of 43px lets the photo come through, so the picture keeps most of the card. The six blur
bands are those of the old `.story-frost` CSS (see git history of app/globals.css before "bake the frosted foot").
"""
import math
import sys
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

K = 2  # the picture is 2x of the css card
CARD = (240 * K, 360 * K)  # the css card, 240x360 (90 * 4px); the clean picture is cropped to fit it
FOOT = 152 * K  # css px of the foot (38 * 4px): title, button and text sit in its solid part (the lower 72%)
BLURS = [2, 4, 8, 12, 18, 24]  # css px, in paint order
SOLID = 0.72  # the foot is solid up to this t (from its bottom), then fades out to the top
TINT = 0.94  # alpha of the white in the solid part: text stays above 9:1 on any picture
NOISE_OPACITY = 0.1


def tint_at(t):
    """White tint at t (0 bottom of the foot, 1 top): solid, then a smoothstep fade (no visible knee)."""
    u = max(0, min(1, (t - SOLID) / (1 - SOLID)))
    return TINT * (1 - u * u * (3 - 2 * u))


def column_mask(width, height, foot, alpha_at):
    """An 'L' mask: 0 above the foot, alpha_at(t) inside it."""
    col = Image.new("L", (1, height), 0)
    for y in range(height - foot, height):
        t = (height - (y + 0.5)) / foot
        col.putpixel((0, y), round(255 * max(0, min(1, alpha_at(t)))))
    return col.resize((width, height))


def soft_light(cb, cs):
    cb, cs = cb / 255, cs / 255
    if cs <= 0.5:
        out = cb - (1 - 2 * cs) * cb * (1 - cb)
    else:
        d = ((16 * cb - 12) * cb + 4) * cb if cb <= 0.25 else math.sqrt(cb)
        out = cb + (2 * cs - 1) * (d - cb)
    return round(255 * out)


def whole(img, top):
    """The photo at its full width from `top` down, continued by its reflection to the height of the card."""
    height = round(img.height * CARD[0] / img.width)
    img = img.resize((CARD[0], height), Image.LANCZOS).crop((0, top, CARD[0], height))
    card = Image.new("RGB", CARD)
    card.paste(img, (0, 0))
    card.paste(ImageOps.flip(img), (0, img.height))
    return card


def bake(src: Path, noise: Path, name: str, out: Path, top=None):
    img = Image.open(src).convert("RGB")
    img = ImageOps.fit(img, CARD, Image.LANCZOS) if top is None else whole(img, top)
    w, h = img.size
    # 1. noise, soft-light, under a mask that is full for the bottom 40% of the foot and fades out upward
    tile = Image.open(noise).convert("RGBA").resize((64 * K, 64 * K))
    foot_box = (0, h - FOOT, w, h)
    region = img.crop(foot_box)
    px, tp = region.load(), tile.load()
    for y in range(FOOT):
        t = (FOOT - (y + 0.5)) / FOOT
        fade = 1 if t <= 0.4 else max(0, 1 - (t - 0.4) / 0.6)
        for x in range(w):
            ns = tp[x % tile.width, y % tile.height]
            a = NOISE_OPACITY * fade * ns[3] / 255
            if a:
                r, g, b = px[x, y]
                px[x, y] = tuple(round(c * (1 - a) + soft_light(c, ns[i]) * a) for i, c in enumerate((r, g, b)))
    img.paste(region, foot_box[:2])
    # 2. six blurs, each masked to a shorter band (full up to end - 1/6 of the foot, fading to end)
    for i, blur in enumerate(BLURS):
        end = (6 - i) / 6
        mask = column_mask(w, h, FOOT, lambda t, end=end: 1 if t <= end - 1 / 6 else max(0, (end - t) / (1 / 6)))
        img = Image.composite(img.filter(ImageFilter.GaussianBlur(blur * K)), img, mask)
    # 3. the white tint, easing out upward
    mask = column_mask(w, h, FOOT, tint_at)
    img = Image.composite(Image.new("RGB", (w, h), "white"), img, mask)
    for width in (480, 240):
        r = img if width == w else img.resize((width, round(h * width / w)), Image.LANCZOS)
        r.save(out / f"{name}-cover-{width}.webp", quality=78, method=6)
        r.save(out / f"{name}-cover-{width}.avif", quality=52)


if __name__ == "__main__":
    src, name = Path(sys.argv[1]), sys.argv[2]
    root = Path(__file__).resolve().parents[2]
    bake(src, root / "public/assets/noise.webp", name, root / "public/assets/stories",
         int(sys.argv[3]) if len(sys.argv) > 3 else None)
