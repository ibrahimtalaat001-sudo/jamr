"""Download & analyse candidate burger photos from Wikimedia Commons.

Writes originals into assets-src/burgers/ and prints a JSON report so we can
choose the shots that work best for the orbit. Nothing here ships to the site.
"""
from __future__ import annotations

import json
import os
import urllib.parse
import urllib.request
from io import BytesIO

from PIL import Image

UA = "JAMR-dev/1.0 (local frontend build; contact: none)"
OUT = os.path.join("assets-src", "burgers")
os.makedirs(OUT, exist_ok=True)

TITLES = [
    "File:Cheeseburger.png",
    "File:Cheeseburger side view.png",
    "File:Cheeseburger top.png",
    "File:The Kuma burger.png",
    "File:The Kuma burger (cropped).png",
    "File:Hamburguesa de carne con queso gratinado.png",
    "File:Stephz florida classic 100% beef burger.png",
    "File:Burger home made 08.04.20.png",
    "File:Juicy Lucy.png",
    "File:Bicky Burger.png",
    "File:Burger c minor cafe.png",
    "File:Argentine Hamburger with Lettuce and Tomato.png",
    "File:Hamburguesa Friar con mozzarella, tomate y lechuga en pan mignón.png",
    "File:Hamburguesa casera argentina con queso cheddar y papas fritas rústicas.png",
]


def api(params: dict) -> dict:
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as response:
        return json.loads(response.read().decode("utf-8"))


report = []

for title in TITLES:
    data = api(
        {
            "action": "query",
            "titles": title,
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": "1800",
            "format": "json",
        }
    )
    pages = data.get("query", {}).get("pages", {})
    page = next(iter(pages.values()))
    if "imageinfo" not in page:
        report.append({"title": title, "error": "missing"})
        continue
    info = page["imageinfo"][0]
    meta = info.get("extmetadata", {})
    src = info.get("thumburl") or info["url"]

    safe = title.replace("File:", "").replace(" ", "_")
    safe = "".join(c for c in safe if c.isalnum() or c in "._-")[:60]
    if not safe.lower().endswith(".png"):
        safe += ".png"
    dest = os.path.join(OUT, safe)

    try:
        req = urllib.request.Request(src, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=120) as response:
            raw = response.read()
        with open(dest, "wb") as handle:
            handle.write(raw)

        image = Image.open(BytesIO(raw))
        image.load()
        rgba = image.convert("RGBA")
        alpha = rgba.getchannel("A")
        alpha_min, alpha_max = alpha.getextrema()
        transparent = sum(1 for value in alpha.getdata() if value < 12) / (
            rgba.width * rgba.height
        )
        bbox = rgba.getbbox()

        # Corner alpha tells us whether a cutout has a real transparent edge.
        corners = [
            rgba.getpixel((0, 0))[3],
            rgba.getpixel((rgba.width - 1, 0))[3],
            rgba.getpixel((0, rgba.height - 1))[3],
            rgba.getpixel((rgba.width - 1, rgba.height - 1))[3],
        ]

        report.append(
            {
                "title": title,
                "file": dest,
                "size": f"{image.width}x{image.height}",
                "mode": image.mode,
                "alpha_range": [alpha_min, alpha_max],
                "transparent_ratio": round(transparent, 3),
                "cutout": bool(alpha_min < 12 and transparent > 0.05),
                "corners_alpha": corners,
                "bbox": bbox,
                "artist": meta.get("Artist", {}).get("value", "")
                .replace("<", " ")
                .replace(">", " ")
                .strip()[:120],
                "license": meta.get("LicenseShortName", {}).get("value", ""),
                "page": info.get("descriptionurl", ""),
                "bytes": len(raw),
            }
        )
        print("ok", title, report[-1]["size"], "cutout:", report[-1]["cutout"])
    except Exception as error:  # noqa: BLE001 - report and continue
        report.append({"title": title, "error": str(error)})
        print("fail", title, error)

with open(os.path.join(OUT, "_report.json"), "w", encoding="utf-8") as handle:
    json.dump(report, handle, ensure_ascii=False, indent=2)

print(json.dumps(report, ensure_ascii=False, indent=2))
