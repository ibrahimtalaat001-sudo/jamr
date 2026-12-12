"""Print Commons descriptions + licences for every downloaded candidate."""
from __future__ import annotations

import json
import re
import urllib.parse
import urllib.request

UA = "JAMR-dev/1.0 (local frontend build)"

TITLES = [
    "File:Cheeseburger.png",
    "File:Hamburguesa de carne con queso gratinado.png",
    "File:The Kuma burger (cropped).png",
    "File:The Kuma burger.png",
    "File:Stephz florida classic 100% beef burger.png",
    "File:Bicky Burger.png",
    "File:Burger c minor cafe.png",
    "File:Argentine Hamburger with Lettuce and Tomato.png",
    "File:Hamburguesa Friar con mozzarella, tomate y lechuga en pan mignón.png",
    "File:Burger VC99.png",
    "File:Hamburguesa completa tradicional argentina con carne vacuna, jamón, queso, huevo frito, lechuga, tomate y mayonesa.png",
    "File:A living burger.png",
    "File:Burger végétarien réalisé avec un steak végétal.png",
    "File:Juicy Lucy.png",
    "File:Burger home made 08.04.20.png",
]


def clean(value: str) -> str:
    value = re.sub(r"<[^>]+>", " ", value)
    return re.sub(r"\s+", " ", value).strip()[:220]


def api(params: dict) -> dict:
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as response:
        return json.loads(response.read().decode("utf-8"))


for title in TITLES:
    data = api(
        {
            "action": "query",
            "titles": title,
            "prop": "imageinfo",
            "iiprop": "extmetadata|url&iiurlwidth=1",
            "format": "json",
        }
    )
    page = next(iter(data["query"]["pages"].values()))
    if "imageinfo" not in page:
        print("MISSING", title)
        continue
    meta = page["imageinfo"][0]["extmetadata"]
    print("•", title)
    print("   license:", meta.get("LicenseShortName", {}).get("value", "?"))
    print("   artist :", clean(meta.get("Artist", {}).get("value", "")))
    print("   desc   :", clean(meta.get("ImageDescription", {}).get("value", "")))
    print("   page   :", page["imageinfo"][0]["descriptionurl"])
