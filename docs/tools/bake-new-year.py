#!/usr/bin/env python3
"""The New Year's pictures, no larger than they show.

    python3 docs/tools/bake-new-year.py <new-year folder of the package> public/assets/new-year

The originals are the owner's (Dana-New-Year-2027-Paradev-v8.1.zip). The hand is drawn into a canvas of 650px at most, the
hat at 270px, the pompom at 83px and the fur is read at 536x362 (components/new-year). The other two are used as they are.
"""
import sys
from pathlib import Path
from PIL import Image

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
JOBS = [  # original, size, quality, name
    ("roman0", (650, 650), 88, "roman-candle"),
    ("spill", (650, 650), 82, "roman-candle-sky-light"),
    ("flare", (650, 650), 82, "roman-candle-flash"),
    ("cap", (288, 288), 90, "party-hat"),
    ("pom", (96, 96), 90, "party-hat-pompom"),
    ("pelt", (536, 362), 90, "cat-coat"),
    ("paws", None, None, "cat-paws"),
    ("features", None, None, "cat-features"),
]
for name, size, quality, to in JOBS:
    file, original = out / f"{to}.webp", src / f"{name}.webp"
    if size is None:
        file.write_bytes(original.read_bytes())
    else:
        Image.open(original).resize(size, Image.LANCZOS).save(file, quality=quality, method=6)
    print(f"{file.name:28} {original.stat().st_size // 1024:4} KB -> {file.stat().st_size // 1024:4} KB")
