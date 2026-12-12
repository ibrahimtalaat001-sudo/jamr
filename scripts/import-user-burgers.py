"""Import the user-supplied burger art into the five orbit slots.

The five PNGs in the project root are byte-identical duplicates of one
transparent 1024x1024 burger. This script:

  1. normalises that artwork onto the same 1100x1100 canvas, 90% subject
     width, 94% baseline as the other cutouts (so a future replacement keeps
     the same optical size);
  2. writes five WebP copies, one per orbit product;
  3. backs up the previous cutouts to assets-src/previous-cutouts/.

It never touches the original PNGs and does not call rembg — the supplied art
already has an alpha channel.

Run:  python scripts/import-user-burgers.py
"""
from __future__ import annotations

import os
import shutil

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "img 1.png")
OUT = os.path.join(ROOT, "public", "assets", "burgers")
BACKUP = os.path.join(ROOT, "assets-src", "previous-cutouts")

CANVAS = 1100
SUBJECT_WIDTH = 0.9
BASELINE = 0.94

# file 1 -> jamr-classic, 2 -> double-smoke, ... documented in docs/ASSETS.md
SLOTS = [
    "jamr-classic",
    "double-smoke",
    "spicy-jamr",
    "cheese-overload",
    "argentine",
]


def load_cutout() -> Image.Image:
    image = Image.open(SRC).convert("RGBA")
    alpha = image.getchannel("A")

    # Kill the faint 1-3 alpha haze at the canvas edges, keep the soft rim.
    alpha = alpha.point(lambda value: 0 if value < 6 else value)
    image.putalpha(alpha)

    # Trim on a threshold instead of getbbox(), which also catches the haze.
    mask = np.array(alpha) > 6
    ys, xs = np.where(mask)
    box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    return image.crop(box)


def normalise(cut: Image.Image) -> Image.Image:
    scale = (CANVAS * SUBJECT_WIDTH) / cut.width
    if cut.height * scale > CANVAS * 0.94:
        scale = (CANVAS * 0.94) / cut.height

    size = (max(1, round(cut.width * scale)), max(1, round(cut.height * scale)))
    cut = cut.resize(size, Image.LANCZOS)

    canvas = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
    x = (CANVAS - cut.width) // 2
    y = min(CANVAS - cut.height, round(CANVAS * BASELINE) - cut.height)
    canvas.alpha_composite(cut, (x, y))
    return canvas


def main() -> None:
    if not os.path.exists(SRC):
        raise SystemExit(f"missing source: {SRC}")

    os.makedirs(OUT, exist_ok=True)
    os.makedirs(BACKUP, exist_ok=True)

    cut = load_cutout()
    print(f"source cut {cut.width}x{cut.height} aspect {cut.width / cut.height:.2f}")

    canvas = normalise(cut)

    for slot in SLOTS:
        target = os.path.join(OUT, f"{slot}.webp")
        if os.path.exists(target):
            backup = os.path.join(BACKUP, f"{slot}.webp")
            if not os.path.exists(backup):
                shutil.copy2(target, backup)

        canvas.save(target, "WEBP", quality=88, method=6, alpha_quality=95)
        print(
            f"saved {slot}.webp {round(os.path.getsize(target) / 1024)} KB "
            f"({canvas.width}x{canvas.height})"
        )

    print("done. originals untouched.")


if __name__ == "__main__":
    main()
