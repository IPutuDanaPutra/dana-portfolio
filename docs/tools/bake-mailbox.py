#!/usr/bin/env python3
"""The mailbox's pictures, no larger than they show (the biggest is the envelope: 630px, twice that on a sharp screen).

    python3 docs/tools/bake-mailbox.py <folder of originals> public/assets/mailbox

The originals are the owner's (Dana-Mailbox-Paradev.zip, mailbox/assets) plus wax.png (480px) and clasp.png (280x290):
the D seal as the prototype drew it on a canvas. Baked, because drawing it takes the main thread and Safari has no
canvas filter, so its relief came out flat there. Names are cached for a week: change one with its picture.
"""
import random
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

src, out = Path(sys.argv[1]), Path(sys.argv[2])
JOBS = [  # original, size, quality, name
    ("wax.png", (384, 384), 88, "wax-seal"),
    ("clasp.png", (140, 145), 90, "roof-seal"),
    ("bali.webp", (448, 560), 82, "stamp-bali"),
    ("cotton.webp", (1280, 853), 62, "paper-cotton"),
    ("laid.webp", (1152, 768), 80, "paper-laid"),
    ("alloy.webp", None, None, "box-plain"),
    ("alpine.webp", None, None, "box-snow"),
    ("ruby.webp", None, None, "bauble-ruby"),
    ("gold.webp", None, None, "bauble-gold"),
    ("star.webp", None, None, "bauble-star"),
]
for name, size, quality, to in JOBS:
    file = out / f"{to}.webp"
    if size is None:
        file.write_bytes((src / name).read_bytes())
    else:
        im = Image.open(src / name)
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB").resize(size, Image.LANCZOS)
        im.save(file, quality=quality, method=6)
    print(f"{file.name:22} {(src / name).stat().st_size // 1024:5} KB -> {file.stat().st_size // 1024:4} KB")


# The mound the post stands in on narrow pages: a patch of the roof's own snow, cut to a low dome, shaded toward its foot.
W, H = 456, 104
snow = Image.open(src / "alpine.webp").convert("RGBA").crop((345, 75, 800, 180)).convert("RGB").resize((W, H), Image.LANCZOS)
random.seed(4)
dome, k = Image.new("L", (W * 2, H * 2), 0), 2 * (H - 14)
crown = [(i, 10 + k * (1 - max(0, 1 - abs(i / W - 1) ** 2) ** 1.3) + random.uniform(-3, 3)) for i in range(12, W * 2 - 11, 6)]
foot = [(i, 10 + k + 8 * (1 - abs(i / W - 1) ** 2) + random.uniform(-2, 2)) for i in range(W * 2 - 12, 11, -6)]
ImageDraw.Draw(dome).polygon(crown + foot, fill=255)
dome = dome.filter(ImageFilter.GaussianBlur(4)).resize((W, H), Image.LANCZOS)
shade = Image.new("L", (W, H))
shade.putdata([int(84 * max(0, (y / H - 0.4) / 0.6) ** 1.5 + 34 * max(0, (x / W - 0.6) / 0.4) ** 2) for y in range(H) for x in range(W)])
mound = Image.composite(Image.new("RGB", (W, H), (158, 171, 199)), snow, shade)
mound.putalpha(dome)
mound.save(out / "snow-mound.webp", quality=84, method=6)
