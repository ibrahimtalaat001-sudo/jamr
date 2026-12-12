# Assets & licences

## Reference

| File | Source | Notes |
| --- | --- | --- |
| `docs/reference/reference.jpeg` | supplied by the client (WhatsApp) | Visual reference for the design direction. Not a site asset. |

## Webfonts (self-hosted)

Downloaded from Google Fonts with `scripts/fetch-fonts.mjs` (`npm run fonts`).
All three families are licensed under the **SIL Open Font License 1.1**, which allows commercial use and self-hosting.

| Family | Role | Weights | Files | Licence |
| --- | --- | --- | --- | --- |
| Cairo | Arabic display + body (and Latin fallback) | variable 200–1000 | `public/assets/fonts/cairo-{arabic,latin,latin-ext}-*.woff2` | OFL 1.1 — https://fonts.google.com/specimen/Cairo |
| Anton | English display / editorial headlines | 400 | `public/assets/fonts/anton-latin*.woff2` | OFL 1.1 — https://fonts.google.com/specimen/Anton |
| Sora | English body + UI | variable 100–800 | `public/assets/fonts/sora-latin*.woff2` | OFL 1.1 — https://fonts.google.com/specimen/Sora |

No paid fonts or subscriptions were used.

## Photography

**No photography has been added yet.** No random or low-quality stock was used to fill the layout.
Section and product slots render a clearly marked placeholder instead.

Planned directories:

```
public/assets/burgers/       transparent product shots (orbit + cards)
public/assets/sections/      story / ingredients imagery
public/assets/backgrounds/   cinematic section backgrounds
```

Requirements for the orbit shots (Phase 3):

- Transparent PNG/WebP, ideally ≥ 1600 px on the longest side.
- Consistent camera angle (3/4 top-down or straight-on), consistent lighting.
- One unique shot per product — no repeats, no watermarks, no visible background.
- Delivered as WebP for the final build; keep originals for future re-crops.

Every downloaded or generated image must be recorded here with its source and licence before it is committed.

## Supplied burger art (temporary, not final)

Five PNG files were supplied in the project root (not a `Menu/` folder):

| File | Size | SHA-256 (first 16) | Notes |
| --- | --- | --- | --- |
| `img 1.png` | 2,111,499 B | `b5e17a2d3801d793` | 1024×1024 RGBA |
| `‏‏img 2.png` | 2,111,499 B | `b5e17a2d3801d793` | identical copy |
| `‏‏‏‏img 3.png` | 2,111,499 B | `b5e17a2d3801d793` | identical copy |
| `‏‏‏‏img 4.png` | 2,111,499 B | `b5e17a2d3801d793` | identical copy |
| `img5.png` | 2,111,499 B | `b5e17a2d3801d793` | identical copy |

All five files are **byte-identical**, so they represent one burger, not five
different products. They were supplied by the client and are treated as
client-owned artwork; no third-party licence or attribution is recorded for them. Per the client's instruction they are used temporarily for
the five orbit slots:

| Orbit slot | Imported from |
| --- | --- |
| `jamr-classic` | `img 1.png` |
| `double-smoke` | `‏‏img 2.png` |
| `spicy-jamr` | `‏‏‏‏img 3.png` |
| `cheese-overload` | `‏‏‏‏img 4.png` |
| `argentine` | `img5.png` |

Processing (`scripts/import-user-burgers.py`):

- No rembg and no colour grade — the supplied art already has an alpha channel.
- Alpha haze below 6 is cleared, then the subject is trimmed on an alpha
  threshold (805×748, one connected component, no edge clipping).
- Normalised onto a 1100×1100 transparent canvas: subject width 90%, baseline
  94% — the same optical scale as the other cutouts.
- Exported as WebP q88 (`public/assets/burgers/{slot}.webp`).
- The original PNGs are untouched. The previous WebP cutouts are backed up in
  `assets-src/previous-cutouts/` (not shipped).

**Replace these five WebPs with distinct, licensed shots when they arrive.**
The orbit picks them up automatically; no code change is needed.

The older Commons cutouts used by the three remaining menu items still need
their full author/page attribution recorded in `public/credits.html` before a
public launch.
