import type { LayoutCategory, LayoutTemplate, SlotLook } from "../layouts";

/**
 * The crafted templates' own page layouts: drag-and-drop frames, designed per template. Every template has a safe zone
 * (where its page art leaves room for photos: a beach book keeps the bottom for the waves, a film book keeps the sides
 * for the sprockets), a short list of arrangements for each photo count (1 to 4), and a look for every frame: its cut-out
 * shape (arch, diamond, hexagon, oval ...), a paper border or a thin line, a shadow, and a tilt. Arrangements are
 * drawn once (SKELETONS, as fractions of a unit square) and fitted into the safe zone, so each template's pages share one
 * rhythm while the shapes and spacing give it its character. The page's layout panel lists these first for a template's
 * book (lib/theme-extras.ts), and a photo dropped into a frame keeps the frame's shape (actions/layoutActions.ts).
 */
type Slot = [number, number, number, number];
type Skeleton = { key: string; name: string; category: LayoutCategory; slots: Slot[] };

const SKELETONS: Skeleton[] = [
  { key: "1a", name: "Full frame", category: "full", slots: [[0, 0, 1, 1]] },
  { key: "1b", name: "Inset frame", category: "minimal", slots: [[0.1, 0.04, 0.9, 0.96]] },
  { key: "2a", name: "Side by side", category: "grid", slots: [[0, 0.1, 0.49, 0.9], [0.51, 0.1, 1, 0.9]] },
  { key: "2b", name: "Stacked", category: "grid", slots: [[0, 0, 1, 0.49], [0, 0.51, 1, 1]] },
  { key: "2c", name: "Big and small", category: "hero", slots: [[0, 0, 0.64, 1], [0.66, 0.2, 1, 0.8]] },
  { key: "3a", name: "Hero left", category: "hero", slots: [[0, 0, 0.6, 1], [0.62, 0, 1, 0.49], [0.62, 0.51, 1, 1]] },
  { key: "3b", name: "Staggered trio", category: "collage", slots: [[0, 0.04, 0.32, 0.76], [0.34, 0.24, 0.66, 0.96], [0.68, 0.04, 1, 0.76]] },
  { key: "3c", name: "Wide top", category: "hero", slots: [[0, 0, 1, 0.55], [0, 0.57, 0.49, 1], [0.51, 0.57, 1, 1]] },
  { key: "4a", name: "Four squares", category: "grid", slots: [[0, 0, 0.49, 0.49], [0.51, 0, 1, 0.49], [0, 0.51, 0.49, 1], [0.51, 0.51, 1, 1]] },
  { key: "4b", name: "Hero top", category: "hero", slots: [[0, 0, 1, 0.58], [0, 0.6, 0.32, 1], [0.34, 0.6, 0.66, 1], [0.68, 0.6, 1, 1]] },
  { key: "4c", name: "Mosaic", category: "collage", slots: [[0, 0, 0.55, 0.55], [0.57, 0, 1, 0.3], [0.57, 0.32, 1, 0.55], [0, 0.57, 1, 1]] },
  // The "fit" frames (17 Nov): drawn for the photos people really take (3:2 landscape, 2:3 portrait). Each keeps at least 75 %
  // of a photo of its orientation and uses most of the zone, where the older ones above could keep a third of a landscape
  // photo or leave half of the zone bare. frame-registry.ts lists what each one keeps and where it is weak.
  { key: "1c", name: "Wide frame", category: "minimal", slots: [[0, 0.1, 1, 0.9]] },
  { key: "1d", name: "Tall frame", category: "minimal", slots: [[0.1, 0, 0.9, 1]] },
  { key: "2d", name: "Two wide", category: "grid", slots: [[0.04, 0, 0.96, 0.48], [0.04, 0.52, 0.96, 1]] },
  { key: "3d", name: "Wide top and two", category: "hero", slots: [[0, 0, 1, 0.62], [0, 0.64, 0.49, 1], [0.51, 0.64, 1, 1]] },
  { key: "4d", name: "Four wide", category: "grid", slots: [[0, 0.04, 0.49, 0.48], [0.51, 0.04, 1, 0.48], [0, 0.52, 0.49, 0.96], [0.51, 0.52, 1, 0.96]] },
];

/** The fit frames every crafted template offers besides its own list (they take the template's zone and look). */
export const FIT_KEYS = ["1c", "1d", "2d", "3d", "4d"];

type Zone = [number, number, number, number];
type Craft = {
  /** where the photos may go, as fractions of the page */
  zone: Zone;
  /** the arrangements to offer, by skeleton key (every photo count 1 to 4 needs at least one) */
  use: string[];
  /** the look of frame `i` of `n` in arrangement number `v` (0, 1, ...) for that count */
  look: (i: number, n: number, v: number) => SlotLook;
};

const shadow = (op = 0.22, y = 3, blur = 8, color = "#000000") => ({ x: 0, y, blur, color, opacity: op });
const paper = (w: number, tilt = 0, color = "#ffffff"): SlotLook => ({ border: { width: w, color }, shadow: shadow(), tilt });
const tiltOf = (i: number, deg: number) => (i % 2 ? deg : -deg);

export const CRAFTS: Record<string, Craft> = {
  // BEACH / OCEAN: arches and portholes, white borders, nothing in the bottom fifth (the waves)
  "sea-breeze": {
    zone: [0.07, 0.06, 0.93, 0.79],
    use: ["1b", "1a", "2a", "2c", "3a", "3b", "4a", "4b"],
    // (a lone photo is always an arch, plain or with a white border: the template's look; a rounded frame kept less of the photo
    // than the wide and tall frames and made the arch rare once layouts were chosen by fit)
    look: (i, n, v) => (n === 1 ? (v % 2 === 0 ? { shape: "arch", shadow: shadow() } : { shape: "arch", border: { width: 7, color: "#ffffff" }, shadow: shadow() })
      : n === 2 ? (i % 2 ? { radius: 18, border: { width: 6, color: "#ffffff" }, shadow: shadow(), tilt: v ? 1.5 : 0 } : { shape: "arch", shadow: shadow() })
      : { radius: 16, border: { width: 6, color: "#ffffff" }, shadow: shadow(), tilt: v ? tiltOf(i, 1.5) : 0 }),
  },
  // GOLDEN HOUR (warm): instant-photo frames with a thick white border, slightly crooked, over a sunset
  "golden-hour": {
    zone: [0.08, 0.08, 0.92, 0.88],
    use: ["1b", "1a", "2c", "2a", "3a", "3b", "4a", "4c"],
    look: (i, n) => paper(n === 1 ? 14 : 10, n === 1 ? 0 : tiltOf(i, 2.2)),
  },
  // FAMILY HEARTH (playful warm): soft rounded and leaf-cut photos on polka dots
  "family-hearth": {
    zone: [0.07, 0.07, 0.93, 0.93],
    use: ["1b", "1a", "2c", "2b", "3c", "3a", "4a", "4b"],
    look: (i, n, v) => (n === 1 ? { shape: "leaf", shadow: shadow() }
      : (i + v) % 3 === 0 ? { shape: "leaf", shadow: shadow(0.2) }
      : { radius: 26, border: { width: 6, color: "#ffffff" }, shadow: shadow(0.2), tilt: v ? tiltOf(i, 1.6) : 0 }),
  },
  // LOVE LETTER (lovely): ovals and diamonds among hearts, no hard borders
  "love-letter": {
    zone: [0.09, 0.09, 0.91, 0.91],
    use: ["1b", "1a", "2a", "2c", "3a", "3b", "4a", "4c"],
    // (arches in place of diamonds: a diamond keeps only half of its frame, an arch 93 %; ovals keep 79 %)
    look: (i, n, v) => (n === 1 ? { shape: "arch", border: { width: 8, color: "#ffffff" }, shadow: shadow(0.18, 4, 12, "#b04a61") }
      : (i + v) % 2 === 0 ? { shape: "arch", shadow: shadow(0.18, 3, 10, "#b04a61") }
      : { radius: 999, border: { width: 6, color: "#ffffff" }, shadow: shadow(0.18, 3, 10, "#b04a61") }),
  },
  // EVER IVORY (formal): a white mat and a hairline inside the page's double border; always straight
  "ever-ivory": {
    zone: [0.1, 0.1, 0.9, 0.9],
    use: ["1b", "1a", "2b", "2a", "3c", "3a", "4a", "4b"],
    look: () => ({ border: { width: 9, color: "#ffffff" }, shadow: shadow(0.14, 2, 6, "#3a2e28") }),
  },
  // INK & PAPER (vintage, monochrome): black-and-white film frames between the sprocket strips, no colour anywhere
  "ink-paper": {
    zone: [0.14, 0.1, 0.86, 0.9],
    use: ["1b", "1a", "2b", "2a", "3a", "3c", "4a", "4c"],
    look: () => ({ border: { width: 4, color: "#161616" } }),
  },
  // MIDNIGHT FILM (monochrome, dark): octagon cuts for big frames, gold hairlines for small ones, on a starry page
  "midnight-film": {
    zone: [0.08, 0.08, 0.92, 0.92],
    use: ["1b", "1a", "2c", "2a", "3a", "3c", "4a", "4b"],
    look: (i, n) => (n <= 2 ? { shape: "octagon", shadow: shadow(0.5, 0, 14, "#e0b26b") } : { border: { width: 3, color: "#e0b26b" }, shadow: shadow(0.45, 3, 10) }),
  },
  // GARDEN NOTES (calm): hexagons and leaves in the clearing between the foliage
  "garden-notes": {
    zone: [0.1, 0.1, 0.9, 0.9],
    use: ["1b", "1a", "2a", "2c", "3b", "3a", "4a", "4c"],
    // (a lone photo takes the leaf, which keeps 92 % of its frame; a hexagon keeps 75 %)
    look: (i, n, v) => (n === 1 ? { shape: "leaf", shadow: shadow(0.18) } : (i + v) % 2 === 0 ? { shape: "hexagon", shadow: shadow(0.18) } : { shape: "leaf", shadow: shadow(0.18) }),
  },
  // YEAR IN REVIEW (party): crooked instant photos scattered under the confetti, white borders, bright shadows
  "year-review": {
    zone: [0.1, 0.1, 0.9, 0.9],
    use: ["1b", "1a", "2c", "2a", "3b", "3a", "4c", "4a"],
    look: (i, n, v) => paper(8, n === 1 ? 0 : tiltOf(i + v, 3)),
  },
};

CRAFTS["passport"] = {
  // PASSPORT (travel): postcard prints with a white border, a little crooked, over a map; the compass and pins stay in the corners
  zone: [0.1, 0.1, 0.9, 0.9],
  use: ["1b", "1a", "2c", "2a", "3a", "3b", "4a", "4c"],
  look: (i, n) => paper(n === 1 ? 12 : 9, n === 1 ? 0 : tiltOf(i, 1.6)),
};
CRAFTS["birthday-bash"] = {
  // BIRTHDAY BASH (celebration): rounded instant photos below the bunting (nothing in the top sixth), a little crooked
  zone: [0.08, 0.17, 0.92, 0.92],
  use: ["1b", "1a", "2c", "2a", "3b", "3a", "4c", "4a"],
  look: (i, n, v) => ({ radius: 22, border: { width: 7, color: "#ffffff" }, shadow: shadow(0.22), tilt: n === 1 ? 0 : tiltOf(i + v, 2.4) }),
};
CRAFTS["wedding-day"] = {
  // WEDDING DAY (celebration): arches and ovals with a fine gold line, straight and still, among the greenery
  zone: [0.11, 0.11, 0.89, 0.89],
  use: ["1b", "1a", "2a", "2c", "3c", "3a", "4a", "4b"],
  look: (i, n) =>
    n === 1 ? { shape: "arch", shadow: shadow(0.14, 2, 8, "#3a2e28") }
    : n === 2 ? (i % 2 ? { radius: 999, border: { width: 3, color: "#c9a95a" }, shadow: shadow(0.14, 2, 8, "#3a2e28") } : { shape: "arch", shadow: shadow(0.14, 2, 8, "#3a2e28") })
    : { border: { width: 3, color: "#c9a95a" }, shadow: shadow(0.14, 2, 6, "#3a2e28")},
};

const fit = (s: Slot, z: Zone): Slot => [z[0] + s[0] * (z[2] - z[0]), z[1] + s[1] * (z[3] - z[1]), z[0] + s[2] * (z[2] - z[0]), z[1] + s[3] * (z[3] - z[1])].map((v) => Math.round(v * 1000) / 1000) as Slot;

for (const c of Object.values(CRAFTS)) for (const k of FIT_KEYS) if (!c.use.includes(k)) c.use.push(k);

/** The layouts of one crafted template, for every photo count. */
export function craftLayouts(key: string): LayoutTemplate[] {
  const craft = CRAFTS[key];
  if (!craft) return [];
  const seen: Record<number, number> = {};
  return craft.use.map((sk) => {
    const s = SKELETONS.find((x) => x.key === sk)!;
    const n = s.slots.length;
    const v = seen[n] ?? 0;
    seen[n] = v + 1;
    return {
      id: `c:${key}:${s.key}`,
      name: s.name,
      category: s.category,
      crafted: key,
      slots: s.slots.map((slot) => fit(slot, craft.zone)),
      looks: s.slots.map((_, i) => craft.look(i, n, v)),
    };
  });
}

/**
 * DIGITAL SCRAPBOOK: prints laid on the page by hand, overlapping and slightly crooked, each with a white paper border and a
 * shadow; the washi tape and cut-outs on top come from scrapbook.ts. Drawn directly (not from the skeletons): frames overlap
 * here on purpose, later frames lying over earlier ones.
 */
const print = (tilt: number, border = 9): SlotLook => ({ border: { width: border, color: "#ffffff" }, shadow: shadow(0.28, 3, 9), tilt });
const hand = (id: string, name: string, category: LayoutCategory, frames: [Slot, number, number?][]): LayoutTemplate => ({
  id: `c:digital-scrapbook:${id}`,
  name,
  category,
  crafted: "digital-scrapbook",
  slots: frames.map(([s]) => s),
  looks: frames.map(([, t, b]) => print(t, b)),
});
export const SCRAPBOOK_KEY = "digital-scrapbook";
const SCRAPBOOK_LAYOUTS: LayoutTemplate[] = [
  hand("1a", "Taped photo", "minimal", [[[0.12, 0.16, 0.88, 0.84], -2, 12]]),
  hand("1b", "Big print", "full", [[[0.08, 0.1, 0.92, 0.9], 1.5, 12]]),
  hand("2a", "Overlap", "collage", [[[0.08, 0.1, 0.64, 0.56], -3], [[0.36, 0.44, 0.92, 0.9], 2.5]]),
  hand("2b", "Two prints", "collage", [[[0.08, 0.14, 0.52, 0.62], -2.5], [[0.48, 0.38, 0.92, 0.86], 3]]),
  hand("3a", "Pile of three", "collage", [[[0.08, 0.08, 0.58, 0.48], -3], [[0.42, 0.26, 0.92, 0.66], 2.5], [[0.14, 0.52, 0.64, 0.92], -1.5]]),
  hand("3b", "Scatter", "collage", [[[0.08, 0.1, 0.5, 0.5], 2], [[0.5, 0.1, 0.92, 0.4], -2.5], [[0.2, 0.46, 0.88, 0.92], 1.5]]),
  hand("4a", "Four prints", "collage", [[[0.07, 0.07, 0.52, 0.47], -3], [[0.48, 0.1, 0.93, 0.5], 2.5], [[0.07, 0.5, 0.52, 0.92], 2], [[0.48, 0.54, 0.93, 0.93], -2.5]]),
  hand("4b", "Hero and three", "hero", [[[0.08, 0.08, 0.92, 0.52], -1.5], [[0.06, 0.54, 0.38, 0.92], 3], [[0.34, 0.58, 0.66, 0.94], -2], [[0.62, 0.54, 0.94, 0.92], 2.5]]),
];

export const CRAFTED_LAYOUTS: LayoutTemplate[] = [...Object.keys(CRAFTS).flatMap(craftLayouts), ...SCRAPBOOK_LAYOUTS];
