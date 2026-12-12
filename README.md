# JAMR — جمر

A cinematic burger-restaurant frontend. Arabic-first (RTL) with a full English (LTR) counterpart.

> **Status: frontend demo complete** — garage-door intro, elliptical burger orbit, signature/menu/story/contact sections, product customizer and a local order drawer.
> This repository contains **frontend only** — no backend, no database, no authentication, no payment, and the WhatsApp action is disabled until a real number is provided.

---

## Stack

| Layer | Choice | Version |
| --- | --- | --- |
| Build tool | Vite | 8.4 |
| UI | React + TypeScript | 19.3 / 7.0 |
| Styling | Tailwind CSS (Vite plugin) | 4.3 |
| Animation | GSAP + ScrollTrigger (intro, orbit and section entrances) | 3.15 |
| Package manager | npm (single `package-lock.json`) | 11.17 |

Nothing else was added. Icons are hand-written SVGs, i18n is a small typed context — no extra libraries.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview
```

Fonts are committed under `public/assets/fonts`. To re-download them:

```bash
npm run fonts
```

## Project structure

```
public/
  assets/fonts/            self-hosted Cairo, Anton, Sora (woff2)
  favicon.svg              placeholder mark (not the final logo)
docs/
  reference/reference.jpeg provided design reference
  ASSETS.md                asset sources, licences and missing-asset list
scripts/fetch-fonts.mjs    Google Fonts downloader
src/
  components/
    intro/                 GarageDoorIntro (plays on every page load)
    orbit/                 BurgerOrbit + OrbitBurger (elliptical drag carousel)
    layout/                Navbar, MobileNav, LanguageSwitcher, Footer
    sections/              Hero, Signature, Menu, Story, Ingredients, Final CTA, Marquee
    product/               ProductDetails (customizer + add to order)
    order/                 OrderDrawer (local cart, demo WhatsApp gate)
    ui/                    Brand, icons, MediaPlaceholder
  config/navigation.ts     nav items + section ids
  data/                    products, categories, extras, restaurant config
  hooks/                   useScrolled, useActiveSection
  i18n/                    typed dictionaries + LanguageProvider
  styles/fonts.css         generated @font-face rules
  index.css                design tokens + base styles
  types/menu.ts            shared types
```

## Language & direction

- Arabic is the default (`<html lang="ar" dir="rtl">`), English switches to `lang="en" dir="ltr"`.
- The switcher persists the choice in `localStorage` (`jamr.locale`).
- Typography switches with the language:
  - Arabic: **Cairo** (display + body)
  - English: **Anton** (display) + **Sora** (body)
- Every string lives in `src/i18n/translations.ts`; menu content carries both languages in its data file.

## Replacing the demo data

All menu content is temporary sample data (`isDemo: true`) and is **not** the real JAMR menu.
Prices are demo values in EGP.

| File | Contents |
| --- | --- |
| `src/data/products.ts` | 8 demo burgers |
| `src/data/categories.ts` | menu categories |
| `src/data/extras.ts` | add-ons for the customizer |
| `src/data/restaurant.ts` | name, currency, WhatsApp, phone, address, hours, socials |

`restaurant.ts` is intentionally empty for contact fields. The WhatsApp action is disabled and labelled as a demo until a real number is provided. `demoMode: true` must be switched off deliberately.

Swapping the data files for a real API later does not require touching components.

## Design tokens

Defined in `src/index.css` with Tailwind v4 `@theme`:

- background `#080808` / surface `#151515`
- accent `#FF8A00` / `#FFB347`
- text `#FFFFFF` / `#B8B8B8`, muted `#949494`
- borders `rgba(255,255,255,0.15)`
- display / body font vars that change with `html[lang]`

## Accessibility & testing (current build)

- Lighthouse (desktop, this build): Accessibility **100**, Best Practices **100**, SEO **100**.
- Skip link, semantic landmarks, labelled controls, visible focus rings.
- Mobile menu locks scroll, closes on `Escape`, restores focus, and is `inert` when closed.
- `prefers-reduced-motion` disables smooth scrolling, transitions and the marquee/spin animations.
- Checked at 390 / 768 / 1440 widths in both Arabic and English: no horizontal overflow, nav switches to the mobile menu below 1024px.
- No console errors.

## Open items

1. The five supplied burger PNGs are byte-identical copies of one image, so the five orbit slots temporarily share the same artwork. Replace the five WebPs in `public/assets/burgers/` with distinct shots — no code change needed. See `docs/ASSETS.md`.
2. Section photography (story, ingredients) is still required; the pages use styled placeholders until it arrives.
3. Real logo, brand story, menu, prices, contact details and WhatsApp number are pending from the client.
