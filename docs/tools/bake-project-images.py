#!/usr/bin/env python3
"""Bakes the figures of a project page (Farmacare OCR, the Design System, the framework page).

  python3 docs/tools/bake-project-images.py [--widths 960,1920] [--alpha] [--no-full] [--ext png] <source folder> <out folder> <source stem>=<new name> [...]

For each pair it reads `<source stem>.jpg` (the 2x export, 2880px wide or the page's own 2400px) and writes to <out folder>:
  <new name>-960.{avif,webp}    <new name>-1920.{avif,webp}    the figure on the page (960 css px wide, at 1x and 2x)
  <new name>-full.webp                                          what the image viewer opens (the export's own size)
Names say what the picture shows (they are what search engines and screen readers see). Public pictures go to
public/assets/work/; the pictures of the password-protected page go to private/work/, which is NOT served: the
route app/work/farmacare-design-system/open/img/[file] sends them only to a visitor with the access cookie.
`--widths` bakes other widths (a hero background, a phone mockup), `--alpha` keeps the transparency (PNG source, AVIF and WebP
with alpha), `--no-full` skips the viewer file, `--ext` is the source's extension (default jpg).
A changed file needs a new name (public/assets is cached for a week). Needs Pillow with AVIF support; run `python3`
without -I (Pillow lives in the user site).
"""
import sys
from pathlib import Path

from PIL import Image

WIDTHS = (960, 1920)  # keep in step with the srcset in components/project/figure.tsx

args = sys.argv[1:]
widths, alpha, full, ext = WIDTHS, False, True, "jpg"
while args and args[0].startswith("--"):
    flag = args.pop(0)
    if flag == "--widths":
        widths = tuple(int(w) for w in args.pop(0).split(","))
    elif flag == "--alpha":
        alpha = True
    elif flag == "--no-full":
        full = False
    elif flag == "--ext":
        ext = args.pop(0)
src, out, *pairs = args
src, out = Path(src), Path(out)
out.mkdir(parents=True, exist_ok=True)
for pair in pairs:
    stem, name = pair.split("=")
    img = Image.open(src / f"{stem}.{ext}").convert("RGBA" if alpha else "RGB")
    for w in (w for w in widths if w <= img.width):  # never upscale (a screenshot is smaller than 960)
        small = img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
        small.save(out / f"{name}-{w}.webp", quality=82, method=6)
        small.save(out / f"{name}-{w}.avif", quality=58)
    if full:
        img.save(out / f"{name}-full.webp", quality=84, method=6)
    print(name, img.size)
