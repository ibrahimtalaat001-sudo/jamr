"""Build the final burger cutouts for the orbit.

Pipeline per product:
  1. remove / refine the background with rembg (u2net + alpha matting)
  2. trim to the subject
  3. normalise onto a square canvas with a consistent subject scale + baseline
  4. gentle shared grade so the mixed sources sit together
  5. export WebP with alpha

Source photos live in assets-src/burgers/ (not shipped).
Run:  python scripts/prepare-images.py
"""
from __future__ import annotations

import glob
import os
import sys

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
from rembg import new_session, remove
from skimage.measure import label, regionprops

SRC = os.path.join("assets-src", "burgers")
OUT = os.path.join("public", "assets", "burgers")
os.makedirs(OUT, exist_ok=True)

CANVAS = 1100
SUBJECT_WIDTH = 0.9  # of canvas
BASELINE = 0.94  # bottom of the subject sits here

MAPPING = {
    "jamr-classic": "Hamburguesa_de_carne_con_queso_gratinado.png",
    "double-smoke": "The_Kuma_burger_cropped.png",
    "spicy-jamr": "Hamburguesa_completa_tradicional_argentina_con_carne_vacuna_.png",
    "cheese-overload": "Hamburguesa_Friar_con_mozzarella_tomate_y_lechuga_en_pan_mig.png",
    "argentine": "Argentine_Hamburger_with_Lettuce_and_Tomato.png",
    "mushroom-swiss": "Juicy_Lucy.png",
    "bbq-brisket": "Burger_c_minor_cafe.png",
    "plant-jamr": "*g*tarien*",
}


def resolve(pattern: str) -> str | None:
    if "*" not in pattern:
        return pattern if os.path.exists(os.path.join(SRC, pattern)) else None
    matches = glob.glob(os.path.join(SRC, pattern))
    return os.path.basename(matches[0]) if matches else None


def grade(image: Image.Image) -> Image.Image:
    rgb = image.convert("RGB")
    rgb = ImageEnhance.Color(rgb).enhance(1.05)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.04)
    rgb = ImageEnhance.Brightness(rgb).enhance(1.01)

    channels = list(rgb.split())
    channels[0] = channels[0].point(lambda value: min(255, int(value * 1.035 + 2)))
    channels[2] = channels[2].point(lambda value: max(0, int(value * 0.972)))
    graded = Image.merge("RGB", channels)
    graded = graded.filter(ImageFilter.UnsharpMask(radius=1.2, percent=55, threshold=3))
    graded.putalpha(image.getchannel("A"))
    return graded


def main() -> None:
    session = new_session("u2net")
    manifest = []

    wanted = set(sys.argv[1:])

    for slug, pattern in MAPPING.items():
        if wanted and slug not in wanted:
            continue
        filename = resolve(pattern)
        if not filename:
            print("MISSING", pattern)
            continue
        path = os.path.join(SRC, filename)

        source = Image.open(path)
        source.load()
        print(f"→ {slug}: {source.width}x{source.height}")

        cut = remove(source, session=session, alpha_matting=True, post_process_mask=True)
        cut = cut.convert("RGBA")

        # Clean stray alpha noise, then trim.
        alpha = cut.getchannel("A").point(lambda v: 0 if v < 18 else (255 if v > 240 else v))
        cut.putalpha(alpha)

        # Keep only meaningful connected regions (drops specks / stray background).
        mask = np.array(alpha) > 128
        labels = label(mask)
        regions = regionprops(labels)
        if regions:
            biggest = max(region.area for region in regions)
            allowed = [r.label for r in regions if r.area >= biggest * 0.02]
            cleaned = np.isin(labels, allowed)
            alpha = Image.fromarray((cleaned * 255).astype("uint8"))
            # restore soft edges from the original alpha where we kept the shape
            alpha = Image.composite(cut.getchannel("A"), alpha, alpha)
            cut.putalpha(alpha)

        cut = cut.crop(cut.getbbox())
        print(
            f"   cut {cut.width}x{cut.height} aspect {cut.width / max(1, cut.height):.2f}"
        )

        # Normalise scale: subject should span roughly 90% of the canvas width.
        scale = (CANVAS * SUBJECT_WIDTH) / cut.width
        if cut.height * scale > CANVAS * 0.94:
            scale = (CANVAS * 0.94) / cut.height
        size = (max(1, round(cut.width * scale)), max(1, round(cut.height * scale)))
        cut = cut.resize(size, Image.LANCZOS)

        canvas = Image.new("RGBA", (CANVAS, CANVAS), (0, 0, 0, 0))
        x = (CANVAS - cut.width) // 2
        y = min(CANVAS - cut.height, round(CANVAS * BASELINE) - cut.height)
        canvas.alpha_composite(cut, (x, y))

        canvas = grade(canvas)

        target = os.path.join(OUT, f"{slug}.webp")
        canvas.save(target, "WEBP", quality=86, method=6, alpha_quality=90)

        arr = np.array(canvas.getchannel("A"))
        coverage = float((arr > 200).mean())
        entry = {
            "slug": slug,
            "file": target.replace("\\", "/"),
            "bytes": os.path.getsize(target),
            "coverage": round(coverage, 3),
            "source": filename,
        }
        manifest.append(entry)
        print(
            f"   saved {target} {round(entry['bytes'] / 1024)} KB "
            f"subject coverage {coverage:.0%}"
        )

    print("\nMANIFEST")
    for item in manifest:
        print(item)


if __name__ == "__main__":
    main()
