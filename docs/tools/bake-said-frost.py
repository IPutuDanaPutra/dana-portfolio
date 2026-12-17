#!/usr/bin/env python3
"""Bakes the frosted foot of a testimonial card (the "What people said" panel): the screenshot's lower edge carried
down, grain over it, fading to white, the same band as the work cards (`bake-work-cards.py`), at the size it is shown
(twice the CSS size, so the grain stays fine). Run after the three screenshots are baked (`<file>-full.webp`):

  python3 docs/tools/bake-said-frost.py

Writes public/assets/work/<file>-frost.{avif,webp}. The widths are the card widths of the 644px column at 2x (the
two portrait cards share a row in the ratio 0.68 : 0.79, the wide one runs under them); the height is the 80px band at 2x.
Needs Pillow with AVIF support. Run `python3` without -I.
"""
import importlib.util
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("work", root / "docs/tools/bake-work-cards.py")
work = importlib.util.module_from_spec(spec)
spec.loader.exec_module(work)

CARDS = {  # file: band width in px (2x)
    "testimonial-the-autonomous-blueprint-instagram-story": 532,
    "testimonial-underdogs-indonesia-live-chat": 620,
    "testimonial-underdogs-indonesia-linkedin-message": 1188,
}
for file, width in CARDS.items():
    work.FROST = (width, 160)
    image = Image.open(root / f"public/assets/work/{file}-full.webp").convert("RGB")
    work.save(work.frost(image), f"{file}-frost", (92, 88))
    print("baked", file, width)
