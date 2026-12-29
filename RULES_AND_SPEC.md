# Pixovo · Valentine's Photobook — Rules, Conditions & Complete Specification

This document consolidates **every design rule, aesthetic direction, product constraint, page architecture, color system, sticker policy, algorithm method, and source reference** established for the Pixovo Valentine's Photobook prototype so the actual developer can rebuild the exact same experience cleanly inside the main Pixovo application.

- **Live Preview:** https://valentine-preview.vercel.app
- **Source Prototype:** `./index.html`, `./styles/`, `./js/`, `./assets/`
- **Bundled Main Source References:** `./reference-from-pixovo/`

---

## 1. Core Product Vision & UX Rules

1. **One Unified Theme — Zero Catalog Clutter**
   - Ship **1 cohesive Valentine's Photobook theme** combining the best visual elements across editorial romance, linen heirloom, monochrome contrast, and handmade scrapbook warmth.
   - **No** multi-theme card walls, **no** category filter rows, **no** sort/grid-list toolbars, and **no** unrelated occasions (`Wedding`, `Birthday`, `Christmas`, `Travel`) in primary chrome.

2. **Ultra-Minimal Navigation & Flow**
   - Primary navigation has **only 2 items**: **`Preview`** and **`Upload Photos`** (plus brand link `Pixovo`).
   - Hide developer/debug specs (`Developer spec` / JSON export) behind a quiet footer link — never in primary navigation.
   - App opens directly onto the **full-viewport interactive 3D flipbook Preview (`1 / 7`)**.
   - On **`Upload Photos`**, uploading local photos **replaces** the sample placeholders immediately so the user's real photos populate every single photo slot across the entire book when they click **`See My Complete Book →`**.

3. **Zero Dummy / Filler Prompt Pages**
   - **Do NOT include** generic filler prompt cards (`Dictionary of Us`, `Bucket List`, `Soundtrack & Q&A`, `Reasons I Love You`, etc.).
   - Every inner page must either be a **signature approved spread** or a **clean, photo-driven editorial spread** designed around the user's actual photos.

4. **Floating Petals Policy**
   - Subtle floating petals/sparkles are **OFF by default** for calm reading.
   - Expose a single quiet **`Subtle floating petals` (`On / Off`)** toggle inside `Upload Photos`.
   - Always respect `prefers-reduced-motion: reduce`.

---

## 2. Exact Book Architecture (12 Pages · 7 Spreads)

| Spread | Left Page | Right Page | Lock Status | Content & Layout Rule |
|---|---|---|---|---|
| **`1 / 7`** | — | **Main Cover (`P1`)** | **LOCKED (Exact Image)** | Full-bleed `./assets/main-cover-valentines-photobook.jpg` (*Valentine's Photobook — Our Little World*, cherry blossom illustration). Zero badges or text overlays. |
| **`2 / 7`** | **Opening Note (`P2`)** | **Better TOGETHER (`P3`)** | **LOCKED (Signature Anchor)** | **Left:** Clean white stationery card with `OPENING NOTE · PAGE 2`, cursive editable dedication, tiny envelope stamp. **Right:** Asymmetrical editorial split — 3 stacked candid horizontal moments (left col) + 1 tall portrait framed in `#9E3245` + `"Better"` (`Dancing Script`) / `"TOGETHER"` (`Oswald` caps) + red heart scroll doodle. |
| **`3 / 7`** | **Golden Hour Hero (`P4`)** | **First vs Now (`P5`)** | **Simple (Sticker-Enhanced)** | **Left:** Calm breathing-room hero photo + blended Canva `"Happy Valentine"` script & coral heart above frame + paper-airplane heart trail. **Right:** Two balanced milestone cards (`sepia` vintage *Then* vs crisp *Now*) + `FEB 14` postmark stamp, wax seal & pressed botanical sprig. |
| **`4 / 7`** | **11-Photo Heart Mosaic (`P6`)** | **Calm Photo Duo (`P7`)** | **LOCKED (`P6`) / Simple (`P7`)** | **Left:** Exact 5-row **`2–3–3–2–1`** heart silhouette combining 11 photos (`My only love` header, flourish SVG, tiny bow doodle, bottom-left quote). **Right:** Quiet 2-photo vertical pair (`dense ↔ calm` spread balance!) + stitched `You & Me ♡` patch, `ADMIT TWO · Always Us` ticket stub & dainty bow. |
| **`5 / 7`** | **Timeless Monochrome (`P8`)** | **Little Things 4-Grid (`P9`)** | **Simple (Sticker-Enhanced)** | **Left:** Grayscale (`grayscale(1) contrast(1.08)`) breathing-room portrait + `LOVE MAIL · 14¢` postage stamp, pressed botanical sprig & sparkles. **Right:** 4-photo slightly tilted grid + antique-rose washi tape strips + saved Canva Valentine squirrel/cupcake sticker card + dainty bow & sparkles. |
| **`6 / 7`** | **Polaroids (`P10`)** | **Closing Collage (`P11`)** | **LOCKED (Approved Closing)** | **Left:** Two staggered Polaroids (`width: 50%`, top-left `-4deg` & bottom-right `+5deg`) ensuring **both** captions (`Chasing sunsets` and `Date night magic`) are 100% readable with **zero overlap**. **Right:** 2-photo mini-collage + `"To many more Valentine's together"` + heart scroll doodle. |
| **`7 / 7`** | **Back Cover (`P12`)** | — | **LOCKED (Exact Image)** | Full-bleed `./assets/back-cover-you-and-me.jpg` (`You & Me` blush watercolor brush swipe & gold confetti on warm cream). Zero dark hardware, zero extra clutter. |

---

## 3. Unified Harmonized Color Palette

**Rule:** Never too sugary/candy-pink, never too dark, and zero jarring hue jumps between spreads. Every color bridges the **Front Cover** (warm rosewood berry + blush parchment) and **Back Cover** (warm cream + charcoal ink + muted blush).

| Role | Token / Usage | Hex / Gradient |
|---|---|---|
| **Page Paper** | All inner pages | `#FBF4EE` (warm editorial cream-ivory) |
| **Photo Mat / Cards** | Frames, Polaroids, Opening Note | `#FFFFFF` |
| **Primary Ink** | Headings, body, primary buttons | `#3A2628` (warm espresso-plum) |
| **Secondary Ink** | Captions, subtle metadata | `#6E5457` (muted mauve-taupe) |
| **Signature Accent** | Portrait frame, doodles, heart scroll, wax seal, stamps | `#9E3245` (velvet rosewood — NOT neon `#D6323E`) |
| **Soft Border / Hairline** | Page edge frames, secondary borders, washi tape | `#E3C5C6` (muted antique rose) |
| **Hardcover Edge / Board** | Book boards, spine thickness, button hover | `#7A2D3C` (deep muted wine) |
| **Heart Mosaic Glow** | Soft radial center on `P6` | `radial-gradient(circle at 50% 48%, #F4E0E0 0%, #F9EFEA 50%, #FBF4EE 82%)` |
| **Tabletop Stage** | Grounded matte studio paper behind book | `radial-gradient(circle at 35% 30%, #E4C5BC 0%, #D8B5AA 60%, #C9A296 100%)` |
| **App Chrome Background** | Nav & Upload view background | `#F6EEE8` |
| **Warm Shadows** | Photo & card shadows (never harsh pure black) | `rgba(58, 38, 40, 0.14–0.28)` |

---

## 4. Typography System

- **Display Script (Cover notes, Polaroid captions, dedication letter):** `Dancing Script` / `Allura` (`weight: 400–700`)
- **Tall Condensed Caps (Paired lockups like `TOGETHER`):** `Oswald` (`weight: 300–400`, uppercase, `letter-spacing: 0.12em`)
- **Editorial Serif (Titles, `My only love`, quiet UI headlines):** `Playfair Display` (`weight: 500–700`)
- **Reading Serif (Subtitles, quotes, body):** `Lora` (`weight: 400–500`, italic accents)
- **Micro / Stamp / Label Text:** `Courier Prime` (`letter-spacing: 0.14–0.22em`, uppercase)
- **UI Chrome:** `Poppins` / `Open Sans`

---

## 5. Flat-Lay Stage & Grounding Rules

1. **Matte Studio Paper:** Warm blush-clay radial gradient (`#E4C5BC → #D8B5AA → #C9A296`) with a **2–3% lightweight CSS dot-grain pattern** (`opacity: 0.03`).
   - **Performance Rule:** Never use heavy inline SVG `<feTurbulence>` + `mix-blend-mode: overlay` inside flipping leaves — it stalls headless Chromium and mobile Safari during 24-strip 3D clones. Use lightweight repeating CSS linear gradients instead.
2. **Pure Restraint (No Cartoon Clipart):**
   - **Never** add floating coffee cups, gift boxes, felt hearts, vector roses, or scattered pink dots around the book stage.
   - Use **only 3 grounded editorial prop types** peeking from behind the book with soft directional shadows toward bottom-right:
     1. **3 tilted white-bordered Polaroids** (`border: 6px solid #fff; border-bottom: 16px solid #fff;`, rotated `-14deg`, `4deg`, `18deg`)
     2. **1 dark eucalyptus greenery sprig** entering from the top-left corner
     3. **2 metallic rose-gold paper clips** near the top-right edge (`z-index: 3`)

---

## 6. Sticker Placement & Blending Rules

1. **Only decorate simple photo pages (`P4`, `P5`, `P7`, `P8`, `P9`).** Leave all signature special pages (`P1` Cover, `P2` Opening Note, `P3` Better TOGETHER, `P6` Heart Mosaic, `P10` Polaroids, `P11` Closing Collage, `P12` Back Cover) clean and untouched.
2. **Every sticker must harmonize** with `#9E3245`, `#E3C5C6`, `#6E5457`, `#6B7562` (dusty sage), and `#C9A574` (warm muted gold):
   - `paperPlane` (dashed heart-loop trail)
   - `ticketStub` (`FEB 14 · ADMIT TWO · Always Us`)
   - `loveStamp` (`LOVE MAIL · 14¢`)
   - `youMePatch` (stitched linen `You & Me ♡` patch)
   - `daintyBow` (fine-line rosewood bow)
   - `pressedSprig` (muted sage botanical leaf)
   - `waxSeal` & `stamp` (`FEB 14 · WITH LOVE`)
   - `washiTape` (muted antique rose `#E3C5C6`)
   - `sparkles` (tiny minimal accent stars)
3. **Blending Canva Assets:**
   - When placing a white-background raster sticker (like `canva-happy-valentine-preview.png`) onto `#FBF4EE` cream paper, **place it directly inside the page root (`wrap()`) outside any nested `z-index` stacking context** so `mix-blend-mode: multiply` melts the white background invisibly into the paper.
   - Always verify no sticker overlaps a photo subject/face or caption text.

---

## 7. Smooth Page-Organization Algorithm (For Real Production Engine)

Replace Pixovo's legacy round-robin (`auto-layout.ts`: `turn++ % middleCount`) with this **5-step orientation-aware, spread-level pipeline**:

1. **Ingest & Filter:** Read `{ width, height, aspectRatio, image_date, focalPoint, qualityScore }`; drop blurry shots and near-duplicates (*one best shot per burst*).
2. **Temporal / Visual Clustering:** Sort chronologically (by EXIF `image_date`, fallback to upload order) and segment into coherent moment clusters (matching lighting/event per spread).
3. **Lock Anchors:** Reserve:
   - `P1` Front Cover
   - `P2` Opening Note + `P3` Better TOGETHER *(auto-pick 3 landscape + 1 highest-scoring portrait)*
   - `P6` 11-Photo Heart Mosaic *(pick 1 best hero photo for Row 2 center slot `is-hero` + 10 balanced photos)*
   - `P10–P11` Polaroids + Closing Collage
   - `P12` Back Cover
4. **Score Remaining Facing Spreads (Reuse `reference-from-pixovo/frame-fit.ts` & `spread-layouts.ts`):**
   - **Crop preservation:** `coverKeeps(slotAR, photoAR) * shapeKeeps(frame)` → `keepScore = 0.6 * mean + 0.2 * min + 0.2 * coverage` (`NEAR_BEST = 0.06`).
   - **Bipartite Slot Matching:** Match landscape (`AR > 1.2`) to wide slots and portrait (`AR < 0.85`) to tall slots so faces are never awkwardly cropped.
   - **Facing Balance:** Always pair **dense (`3–4` frames / mosaic)** opposite **calm (`1–2` breathing frames)** — never stack two busy collages face-to-face.
   - **Narrative Arc:** Overture → Rising Action → Visual Peak (`P6` Heart Mosaic) → Quiet Resolution (`P10–P11`).
5. **Safe Crop & Gutter Hygiene:** Apply `focalCoverCrop` using each photo's focal point, and keep faces/text strictly outside the center binding crease.

---

## 8. Physical Curved 3D Flipbook Rules (`PageTurnEngine`)

- **Engine:** Ported from `reference-from-pixovo/PageTurnEngine.ts` + `preview-book.css`.
- **Behavior:** 24 nested vertical strips (16 on narrow screens), per-strip directional shade + specular gloss, cast shadows onto underlying pages, hardcover boards, dynamic page-stack thickness, pointer drag/flick with momentum, tap sides, keyboard `←`/`→`/`Home`/`End`, and automatic closed-book centering.
- **Multi-Page Jump Performance Rule:** Cap `MAX_ANIMATED = 1` so jumping multiple spreads snaps intermediate leaves immediately and animates only the final leaf — prevents tab freezes or frame drops.
- **Proportional Typography:** All page typography and spacing derive from CSS var `--u` (`W / 100`) so pages scale identically from phone to 4K.

---

## 9. Assets Inventory

| File | Source | Used On / Notes |
|---|---|---|
| `assets/main-cover-valentines-photobook.jpg` | User upload | **Active Main Cover (`1 / 7`)** |
| `assets/back-cover-you-and-me.jpg` | User upload | **Active Back Cover (`7 / 7`)** |
| `assets/canva-happy-valentine-preview.png` | Canva `DAHfHSBgtr8` ([view](https://www.canva.com/d/xtZxPt3jKwVv8yL)) | **`P4` Golden Hour Hero** (`mix-blend-mode: multiply`). *Note: view-only link; duplicate in Canva for full-res transparent export.* |
| `assets/canva-valentine-sticker-set-preview.png` | Canva `DAHfHaPO4hE` ([view](https://www.canva.com/d/n6gYTXKSgW8qrwm)) | **`P9` Little Things 4-Grid** sticker card. *Note: view-only link; duplicate in Canva for full-res transparent export.* |

---

## 10. Main `Pixovo_Front` Source Modules Bundled (`./reference-from-pixovo/`)

| File | Purpose in Main App |
|---|---|
| `PageTurnEngine.ts` | Production TypeScript 3D strip page-turn engine |
| `preview-book.css` | Production flipbook CSS |
| `frame-fit.ts` | Exact `coverKeeps` / `shapeKeeps` / `keepScore` / `chooseLayout` math |
| `spread-layouts.ts` | Facing-page spread layout definitions & gutter-safe `panoramaCrops` |
| `crafted-layouts.ts` | Hand-crafted template layout skeletons (`1c`, `1d`, `2d`, `3d`, `4d`, etc.) |
| `auto-layout.ts` | Current round-robin placement logic (replace with Section 7 pipeline) |
| `romance.ts` | Original canvas particle physics (petals & sparkles) |
| `palettes.ts` | Original 60-30-10 color palette schema |
| `fonts.ts` | Original font pairing role schema |
| `art.ts` | Original inline SVG data-URI page background generator |

### Developer Integration Checklist in `Pixovo_Front`
1. Add the unified rosewood-and-cream palette (`#FBF4EE`, `#FFFFFF`, `#3A2628`, `#6E5457`, `#9E3245`, `#E3C5C6`) to `palettes.ts`.
2. Add the exact Main Cover, Back Cover, and Canva assets (exported at print resolution) to S3 / template-kit.
3. Add `heart-collage` (`2–3–3–2–1` 11-photo mosaic), `better-together-split`, and `closing-polaroids` to `crafted-layouts.ts` / `sample-book.ts`.
4. Register the rosewood SVG sticker pack in `sticker-library.ts` and restrict auto-decoration strictly to simple photo pages.
5. Upgrade `auto-layout.ts` using `frame-fit.ts` + `spread-layouts.ts` per Section 7.
6. Replace `SamplePreview.tsx` static swaps with `PageTurnEngine` + the blush-clay editorial tabletop stage (`MAX_ANIMATED = 1`).
