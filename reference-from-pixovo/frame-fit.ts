import { PHOTO_SHAPES, type PhotoFrame } from "../photo-render";
import type { LayoutTemplate, SlotRect } from "../layouts";

/**
 * How much of a photo a frame keeps, and how much of the page a layout uses: the numbers behind "which frame has which
 * limit" (frame-registry.ts) and behind the choice of a page's layout when a template is built (applyThemeLayouts).
 *
 * Two things take photo away. (1) A photo FILLS its frame (cover crop): a 3:2 landscape in a square frame shows 67 % of the
 * photo, in a 1:2 column only 33 %. (2) A cut-out shape hides the corners: a diamond keeps half of the frame box, an oval 79 %.
 * Both are plain geometry, so they are worked out here, not guessed.
 */

/** Typical photo shapes (width / height): a 3:2 landscape, a square, a 2:3 portrait. */
export const PHOTO_ASPECTS = { landscape: 1.5, square: 1, portrait: 2 / 3 } as const;

/** The share of a photo that stays visible when it fills a frame of aspect `slotAR` (1 = all of it). */
export function coverKeeps(slotAR: number, photoAR: number): number {
  if (!(slotAR > 0) || !(photoAR > 0)) return 1;
  const r = slotAR / photoAR;
  return r >= 1 ? 1 / r : r;
}

/** Area of a CSS `polygon(x y, ...)` in percentages, as a fraction of the box (shoelace formula). */
function polygonArea(clip: string): number {
  const pts = clip
    .replace(/^polygon\(|\)$/g, "")
    .split(",")
    .map((p) => p.trim().split(/\s+/).map((v) => parseFloat(v) / 100));
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}

/** A corner rounded by an ellipse of (rx, ry) as fractions of the box takes away rx·ry·(1 − π/4) of it. */
const corner = (rx: number, ry: number) => rx * ry * (1 - Math.PI / 4);

/** The share of the frame box a cut-out shape keeps (1 = the whole box). `radius` is a px radius on a frame of `w × h` px. */
export function shapeKeeps(frame: PhotoFrame | null | undefined, w = 400, h = 400): number {
  if (!frame) return 1;
  const shape = frame.shape ? PHOTO_SHAPES[frame.shape] : undefined;
  if (shape?.clip) return polygonArea(shape.clip);
  if (frame.shape === "arch") return 1 - 2 * corner(0.5, 0.32);
  if (frame.shape === "leaf") return 1 - 2 * corner(0.42, 0.42);
  const r = frame.radius ?? 0;
  if (r >= 999) return Math.PI / 4; // an oval
  if (r > 0) {
    const rr = Math.min(r, w / 2, h / 2);
    return 1 - (4 * corner(rr / w, rr / h)); // four rounded corners
  }
  return 1;
}

/** The share of a photo one frame keeps: the cover crop and the cut-out shape together. */
export function slotKeeps(rect: { width: number; height: number }, photoAR: number, frame: PhotoFrame | null | undefined): number {
  return coverKeeps(rect.width / Math.max(1e-6, rect.height), photoAR) * shapeKeeps(frame, rect.width, rect.height);
}

/** The share of the page the layout's frames cover (the frames never overlap in the generic layouts). */
export function pageCoverage(rects: Pick<SlotRect, "width" | "height">[], page: { width: number; height: number }): number {
  const area = rects.reduce((s, r) => s + r.width * r.height, 0);
  return Math.min(1, area / Math.max(1, page.width * page.height));
}

/** What a layout keeps of the photos it is given: the mean and the worst frame (photo i sits in frame `assignment[i]`). */
export function layoutKeeps(
  rects: { width: number; height: number }[],
  photoAspects: number[],
  assignment: number[],
  frameOf: (slot: number) => PhotoFrame | null | undefined
): { mean: number; min: number } {
  if (!photoAspects.length) return { mean: 1, min: 1 };
  const each = photoAspects.map((ar, i) => slotKeeps(rects[assignment[i]] ?? rects[i], ar, frameOf(assignment[i])));
  return { mean: each.reduce((a, b) => a + b, 0) / each.length, min: Math.min(...each) };
}

/**
 * A layout's score for these photos: mostly the mean share kept, some the worst frame (so one ruined photo counts), and how
 * much of the usable area it fills (`coverage`, relative to the fullest option: 1 = as full as the best one), so a page is
 * not left half bare when a fuller layout keeps the photos just as well.
 */
export const keepScore = (k: { mean: number; min: number }, coverage = 1) => 0.6 * k.mean + 0.2 * k.min + 0.2 * coverage;

/** How far below the best layout another may score and still be a candidate (the choice then goes by variety). */
export const NEAR_BEST = 0.06;

/**
 * The layout for a page. `scored` are the theme's layouts for this photo count with their keepScore on this page's own
 * photos. Every layout within NEAR_BEST of the best is a candidate; among those the one used least so far wins (the earlier
 * list order breaks ties), so neighbouring pages still differ. Before, the layouts simply took turns whatever the photos
 * were: landscape photos landed in tall columns and lost two thirds of themselves.
 */
export function chooseLayout<T extends { id: string }>(scored: { tpl: T; score: number }[], used: (layoutId: string) => number): T {
  const best = Math.max(...scored.map((s) => s.score));
  const candidates = scored.filter((s) => s.score >= best - NEAR_BEST);
  let pick = candidates[0];
  for (const c of candidates) if (used(c.tpl.id) < used(pick.tpl.id)) pick = c;
  return pick.tpl;
}
