"""Evaluate remaining candidates: after rembg, how much real subject is there?"""
from __future__ import annotations

import os

import numpy as np
from PIL import Image
from rembg import new_session, remove
from skimage.measure import label, regionprops

SRC = os.path.join("assets-src", "burgers")
CANDIDATES = [
    "Bicky_Burger.png",
    "Burger_home_made_08.04.20.png",
    "A_living_burger.png",
    "Cheeseburger.png",
    "Hamburguesa_completa_tradicional_argentina_con_carne_vacuna_.png",
    "Burger_VC99.png",
]

session = new_session("u2net")

for name in CANDIDATES:
    path = os.path.join(SRC, name)
    if not os.path.exists(path):
        print("MISSING", name)
        continue
    image = Image.open(path)
    image.load()
    cut = remove(image, session=session, alpha_matting=True, post_process_mask=True).convert("RGBA")
    alpha = cut.getchannel("A")
    mask = np.array(alpha) > 128
    labels = label(mask)
    regions = regionprops(labels)
    if not regions:
        print(name, "EMPTY")
        continue
    biggest = max(r.area for r in regions)
    allowed = [r.label for r in regions if r.area >= biggest * 0.02]
    cleaned = np.isin(labels, allowed)
    ys, xs = np.where(cleaned)
    width = xs.max() - xs.min() + 1
    height = ys.max() - ys.min() + 1
    fill = cleaned.sum() / (width * height)
    # coverage if normalised to 90% canvas width
    norm_area = cleaned.sum() * (0.9 / (width / image.width)) ** 0  # placeholder
    print(
        f"{name[:48]:50s} bbox {width}x{height} aspect {width / height:.2f} "
        f"fill {fill:.2f} comps {len(allowed)} src {image.width}x{image.height}"
    )
