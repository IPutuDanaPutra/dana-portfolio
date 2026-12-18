#!/usr/bin/env python3
"""Bakes the frosted, noisy melt under each testimonial screenshot (the "Wall of testimonials" on the home page and the
"What people said" panel on the framework page): the same fluid melt as the work cards (`bake-work-cards.py`) with
`over=0`, so it starts under the screenshot, never over it (a screenshot's last lines stay readable). 960x160, shown at
the card's width at its own 6:1. Needs Pillow with AVIF support. Run `python3` without -I.

  python3 docs/tools/bake-said-frost.py

Writes `<file>-frost-fluid.{avif,webp}` next to each screenshot. To add a testimonial, add its screenshot to SHOTS.
"""
import importlib.util
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("work", root / "docs/tools/bake-work-cards.py")
work = importlib.util.module_from_spec(spec)
spec.loader.exec_module(work)

W, M = root / "public/assets/work", root / "public/assets/mentoring"
SHOTS = [  # (the screenshot as served, its folder, the stem of the melt)
    (W / "testimonial-the-autonomous-blueprint-instagram-story-full.webp", W, "testimonial-the-autonomous-blueprint-instagram-story"),
    (W / "testimonial-underdogs-indonesia-live-chat-full.webp", W, "testimonial-underdogs-indonesia-live-chat"),
    (W / "testimonial-underdogs-indonesia-linkedin-message-full.webp", W, "testimonial-underdogs-indonesia-linkedin-message"),
    (M / "samsung-solve-for-tomorrow-cubots-team-thank-you-instagram-message-848.webp", M, "samsung-solve-for-tomorrow-cubots-team-thank-you-instagram-message"),
    (M / "gemastik-team-thank-you-whatsapp-notifications-640.webp", M, "gemastik-team-thank-you-whatsapp-notifications"),
]
for src, out, stem in SHOTS:
    work.save(work.frost(Image.open(src).convert("RGB"), over=0), f"{stem}-frost-fluid", (92, 88), out)
    print("baked", stem)
