#!/usr/bin/env python3
"""The mailbox's pictures, no larger than they show (the biggest is the envelope: 630px, twice that on a sharp screen).

    python3 docs/tools/bake-mailbox.py <folder of originals> public/assets/mailbox

The originals are the owner's (Dana-Mailbox-Paradev.zip, mailbox/assets) plus what the prototype drew on canvases:
wax.png (480px) and clasp.png (280x290), the D seal; ice, drift and rime.png, the winter on the wall bracket. Baked, because drawing it takes the main thread and Safari has no
canvas filter, so its relief came out flat there. Names are cached for a week: change one with its picture.
"""
import sys
from pathlib import Path
from PIL import Image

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
    ("ice.png", (600, 97), 86, "bracket-ice"),
    ("drift.png", (108, 103), 86, "bracket-drift"),
    ("rime.png", (360, 28), 86, "bracket-rime"),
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

