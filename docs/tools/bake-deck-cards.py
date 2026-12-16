#!/usr/bin/env python3
"""Bakes a slide deck's home card (the same frosted, noisy foot as the Mentoring stories) into one picture.

  python3 docs/tools/bake-deck-cards.py <slug> [<slug> ...]

Reads public/assets/slides/<slug>/<slug>-cover-960.webp (the first slide, 16:9, clean) and writes
<slug>-card-{320,640}.{webp,avif} next to it. The card is 320x336 css px: the whole slide on top (never cropped, its
title sits at the top left), and below it the slide's lower edge carried down, so the picture goes on and can be frosted. The foot is
then made exactly as the story cards' (`bake-story-cards.py`: noise, six blur bands, a white tint with a smoothstep
fade, here fully white); it starts 10px above the slide's lower edge and is solid white in its lower 68% (113px), which holds the
event, title, round arrow and sentence. Needs Pillow with AVIF support. Run `python3` without -I (Pillow lives in
the user site).
"""
import importlib.util
import sys
from pathlib import Path

from PIL import Image, ImageFilter

root = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("stories", root / "docs/tools/bake-story-cards.py")
stories = importlib.util.module_from_spec(spec)
spec.loader.exec_module(stories)

K = 2
CARD = (320 * K, 336 * K)  # css 320x336 (80 x 84 units of 4px)
FOOT = 166 * K  # starts 10 css px above the slide's lower edge (slide is 180 tall)
SOLID = 0.68  # solid white in the lower 68% (113px); the fade above it is 53px, long enough for a black slide
# The tint is fully white here (the story cards use .94): over a black slide .94 leaves a gray foot, and the two
# cards must end in the same white as the page.


def tint_at(t):
    u = max(0, min(1, (t - SOLID) / (1 - SOLID)))
    return 1 - u * u * (3 - 2 * u)


def bake(slug: str):
    folder = root / "public/assets/slides" / slug
    slide = Image.open(folder / f"{slug}-cover-960.webp").convert("RGB").resize((CARD[0], CARD[0] * 9 // 16), Image.LANCZOS)
    w, h = CARD
    img = Image.new("RGB", CARD, "white")
    img.paste(slide, (0, 0))
    # below the slide: its lower edge carried straight down (the last few rows averaged, smoothed sideways), so the
    # frost has the slide's own color to work on and no ghost of its text
    edge = slide.crop((0, slide.height - 6, w, slide.height)).resize((w, 1), Image.BOX)
    edge = edge.resize((w // 24, 1), Image.BOX).resize((w, 1), Image.BICUBIC)
    img.paste(edge.resize((w, h - slide.height)), (0, slide.height))
    # 1. noise, soft-light, full for the lower 40% of the foot, fading out upward
    tile = Image.open(root / "public/assets/noise.webp").convert("RGBA").resize((64 * K, 64 * K))
    box = (0, h - FOOT, w, h)
    region = img.crop(box)
    px, tp = region.load(), tile.load()
    for y in range(FOOT):
        t = (FOOT - (y + 0.5)) / FOOT
        fade = 1 if t <= 0.4 else max(0, 1 - (t - 0.4) / 0.6)
        for x in range(w):
            ns = tp[x % tile.width, y % tile.height]
            a = stories.NOISE_OPACITY * fade * ns[3] / 255
            if a:
                px[x, y] = tuple(round(c * (1 - a) + stories.soft_light(c, ns[i]) * a) for i, c in enumerate(px[x, y]))
    img.paste(region, box[:2])
    # 2. six blur bands, each masked to a shorter band
    for i, blur in enumerate(stories.BLURS):
        end = (6 - i) / 6
        mask = stories.column_mask(w, h, FOOT, lambda t, end=end: 1 if t <= end - 1 / 6 else max(0, (end - t) / (1 / 6)))
        img = Image.composite(img.filter(ImageFilter.GaussianBlur(blur * K)), img, mask)
    # 3. the white tint, easing out upward
    img = Image.composite(Image.new("RGB", (w, h), "white"), img, stories.column_mask(w, h, FOOT, tint_at))
    for width in (640, 320):
        r = img if width == w else img.resize((width, round(h * width / w)), Image.LANCZOS)
        r.save(folder / f"{slug}-card-{width}.webp", quality=78, method=6)
        r.save(folder / f"{slug}-card-{width}.avif", quality=52)
    print("baked", slug)


if __name__ == "__main__":
    for slug in sys.argv[1:]:
        bake(slug)
