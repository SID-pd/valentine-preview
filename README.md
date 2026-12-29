# Pixovo · Valentine's Photobook

A complete, standalone, zero-dependency interactive prototype of the **unified Valentine's Photobook** — built with Pixovo's real curved 3D `PageTurnEngine`, harmonized rosewood-and-cream design system, approved spreads, Canva Valentine assets, sticker restraint rules, and bundled main-source reference modules for developer handoff.

- **Live Vercel Preview:** https://valentine-preview.vercel.app
- **Full Rules, Conditions & Algorithm Spec:** [RULES_AND_SPEC.md](./RULES_AND_SPEC.md)
- **Saved Assets Inventory:** [assets/ASSETS.md](./assets/ASSETS.md)

## Quick Start

```bash
npm start
# or open index.html directly in any modern browser
```

## Book Structure (12 Pages · 7 Spreads)

1. **`1 / 7` — Main Cover:** *Valentine's Photobook — Our Little World* (exact cherry-blossom illustration)
2. **`2 / 7` — Opening:** Opening Note (`P2`) + *Better TOGETHER* (`P3`)
3. **`3 / 7`:** Golden Hour Hero (`P4` + blended Canva *Happy Valentine* sticker) + First vs Now (`P5`)
4. **`4 / 7`:** 11-Photo Heart Mosaic *My only love* (`P6`) + Calm Photo Duo (`P7`)
5. **`5 / 7`:** Timeless Monochrome Portrait (`P8`) + Little Things 4-Grid (`P9` + Canva Valentine sticker)
6. **`6 / 7` — Closing:** Polaroids (`P10`, non-overlapping captions) + *To many more Valentine's together* (`P11`)
7. **`7 / 7` — Back Cover:** *You & Me* blush watercolor & gold-confetti cream image

## Repository Structure

```text
valentine-experiment/
├── index.html                  # App shell (Preview + Upload Photos)
├── RULES_AND_SPEC.md           # Every rule, condition, hex code & algorithm spec
├── styles/
│   ├── base.css                # Minimal nav, Upload view, tabletop & chrome
│   └── flipbook.css            # Curved 3D engine, spreads, heart mosaic & stickers
├── js/
│   ├── app.js                  # Unified 1-theme state & flow controller
│   ├── book-renderer.js        # Spread/page DOM renderer + cover/back/heart mosaic
│   ├── page-turn-engine.js     # Vanilla JS port of Pixovo's 24-strip PageTurnEngine
│   ├── romance-particles.js    # Subtle floating petals (off by default)
│   ├── smart-planner.js        # Unified 12-page plan & photo slot helper
│   └── valentine-data.js       # Harmonized palette, SVG props & editorial stickers
├── assets/
│   ├── ASSETS.md
│   ├── main-cover-valentines-photobook.jpg
│   ├── back-cover-you-and-me.jpg
│   ├── canva-happy-valentine-preview.png
│   └── canva-valentine-sticker-set-preview.png
└── reference-from-pixovo/      # Original TS/CSS modules from Pixovo_Front
    ├── PageTurnEngine.ts
    ├── preview-book.css
    ├── frame-fit.ts
    ├── spread-layouts.ts
    ├── crafted-layouts.ts
    ├── auto-layout.ts
    ├── romance.ts
    ├── palettes.ts
    ├── fonts.ts
    └── art.ts
```

## Color System Summary

- **Page Paper:** `#FBF4EE` · **Photo Mat:** `#FFFFFF`
- **Primary Ink:** `#3A2628` · **Secondary Ink:** `#6E5457`
- **Signature Accent:** `#9E3245` · **Soft Border:** `#E3C5C6`
- **Binding Edge:** `#7A2D3C` · **App BG:** `#F6EEE8`
- **Tabletop:** `radial-gradient(circle at 35% 30%, #E4C5BC 0%, #D8B5AA 60%, #C9A296 100%)`
