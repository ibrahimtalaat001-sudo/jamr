"""Second batch of Commons candidates + metadata probe (rate-limit friendly)."""
from __future__ import annotations

import json
import os
import time
import urllib.parse
import urllib.request
from io import BytesIO

from PIL import Image

UA = "JAMR-dev/1.0 (local frontend build)"
OUT = os.path.join("assets-src", "burgers")
os.makedirs(OUT, exist_ok=True)

TITLES = [
    "File:Bicky Burger.png",
    "File:Burger c minor cafe.png",
    "File:Argentine Hamburger with Lettuce and Tomato.png",
    "File:Hamburguesa Friar con mozzarella, tomate y lechuga en pan mignón.png",
    "File:Burger VC99.png",
    "File:Hamburguesa completa tradicional argentina con carne vacuna, jamón, queso, huevo frito, lechuga, tomate y mayonesa.png",
    "File:A living burger.png",
    "File:Burger végétarien réalisé avec un steak végétal.png",
]


def api(params: dict) -> dict:
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=60) as response:
                return json.loads(response.read().decode("utf-8"))
        except Exception:
            if attempt == 3:
                raise
            time.sleep(3 * (attempt + 1))
    return {}


for title in TITLES:
    try:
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
        page = next(iter(data["query"]["pages"].values()))
        if "imageinfo" not in page:
            print("missing", title)
            continue
        info = page["imageinfo"][0]
        meta = info.get("extmetadata", {})
        src = info.get("thumburl") or info["url"]
        safe = "".join(c for c in title.replace("File:", "").replace(" ", "_") if c.isalnum() or c in "._-")[:60]
        if not safe.lower().endswith(".png"):
            safe += ".png"
        dest = os.path.join(OUT, safe)

        req = urllib.request.Request(src, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=120) as response:
            raw = response.read()
        with open(dest, "wb") as handle:
            handle.write(raw)

        image = Image.open(BytesIO(raw))
        image.load()
        rgba = image.convert("RGBA")
        alpha = rgba.getchannel("A")
        lo, hi = alpha.getextrema()
        print(
            "ok",
            title,
            f"{image.width}x{image.height}",
            "cutout" if lo < 12 else "photo",
            "|",
            meta.get("LicenseShortName", {}).get("value", ""),
        )
        time.sleep(1.2)
    except Exception as error:  # noqa: BLE001
        print("fail", title, error)

print("\n--- metadata of the Cheeseburger set ---")
for title in ["File:Cheeseburger.png", "File:Cheeseburger side view.png", "File:Cheeseburger top.png"]:
    data = api(
        {
            "action": "query",
            "titles": title,
            "prop": "imageinfo",
            "iiprop": "extmetadata|size",
            "format": "json",
        }
    )
    page = next(iter(data["query"]["pages"].values()))
    meta = page["imageinfo"][0]["extmetadata"]
    desc = meta.get("ImageDescription", {}).get("value", "").replace("\n", " ")[:180]
    print(title, "|", meta.get("LicenseShortName", {}).get("value", ""), "|", desc)
