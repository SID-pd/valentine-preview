import { clampCrop, coverSize, type PhotoCrop, type Size } from "./photo-crop";

/**
 * Spread layouts: one arrangement for the two facing inner pages (2|3, 4|5, ...) of the open book. Each page stays a page of its
 * own (an element never crosses the gutter: lib/spreads.ts, docs/EDITOR-PRINT-CONTRACT.md), so a spread layout is a pair of page
 * layouts that line up, or a panorama: one photo shown half on each page.
 *
 * A side is a generic layout (lib/layouts.ts), optionally mirrored left to right, so a spread reads as one composition around the
 * gutter. The photos of both pages together are laid out: a spread layout fits when its frames equal the number of photos.
 */
export type SpreadSide = { layout: string; mirror?: boolean };
export type SpreadLayout =
  | { id: string; name: string; kind: "pair"; left: SpreadSide; right: SpreadSide }
  /** one photo across both pages; `frame` is each page's frame as fractions of the page (the outer edge is the page's own edge) */
  | { id: string; name: string; kind: "panorama"; frame: [number, number, number, number] };

const pair = (id: string, name: string, left: SpreadSide, right: SpreadSide): SpreadLayout => ({ id, name, kind: "pair", left, right });
const L = (layout: string, mirror = false): SpreadSide => ({ layout, mirror });

export const SPREAD_LAYOUTS: SpreadLayout[] = [
  // 1 photo across both pages
  { id: "sp-pano-full", name: "Panorama", kind: "panorama", frame: [0, 0, 1, 1] },
  { id: "sp-pano-band", name: "Panorama band", kind: "panorama", frame: [0, 0.2, 1, 0.8] },
  // 2 photos
  pair("sp-2-full", "Two full pages", L("full"), L("full")),
  pair("sp-2-framed", "Two framed", L("centered"), L("centered")),
  pair("sp-2-full-framed", "Full and framed", L("full"), L("centered")),
  // 3 photos
  pair("sp-3-full-rows", "Full + 2 stacked", L("full"), L("2-rows")),
  pair("sp-3-rows-full", "2 stacked + full", L("2-rows"), L("full")),
  pair("sp-3-framed-cols", "Framed + 2 side by side", L("centered"), L("2-cols")),
  // 4 photos
  pair("sp-4-rows", "Stacked pair", L("2-rows"), L("2-rows")),
  pair("sp-4-cols", "Columns pair", L("2-cols", true), L("2-cols")),
  pair("sp-4-full-hero", "Full + large left + 2", L("full"), L("3-hero-left")),
  pair("sp-4-hero-full", "Large left + 2, full", L("3-hero-left", true), L("full")),
  // 5 photos
  pair("sp-5-hero-rows", "Large + 2, 2 stacked", L("3-hero-left", true), L("2-rows")),
  pair("sp-5-rows-hero", "2 stacked, large + 2", L("2-rows"), L("3-hero-left")),
  pair("sp-5-full-grid", "Full + 4 grid", L("full"), L("4-grid")),
  // 6 photos
  pair("sp-6-hero-pair", "Large + 2, both pages", L("3-hero-left", true), L("3-hero-left")),
  pair("sp-6-rows-pair", "Three rows pair", L("3-rows"), L("3-rows")),
  pair("sp-6-rows-grid", "2 stacked + grid", L("2-rows"), L("4-grid")),
  // 7 photos
  pair("sp-7-hero-grid", "Large + 2, grid", L("3-hero-left", true), L("4-grid")),
  pair("sp-7-grid-hero", "Grid, large + 3", L("4-grid"), L("4-hero-left")),
  // 8 photos
  pair("sp-8-grids", "Grid pair", L("4-grid"), L("4-grid")),
  pair("sp-8-hero-pair", "Large + 3, both pages", L("4-hero-left", true), L("4-hero-left")),
  pair("sp-8-cols-pair", "Four columns pair", L("4-cols"), L("4-cols")),
];

export const spreadLayoutById = (id: string | undefined) => SPREAD_LAYOUTS.find((s) => s.id === id);
export const spreadFrames = (s: SpreadLayout, slotCount: (layout: string) => number): number => (s.kind === "panorama" ? 1 : slotCount(s.left.layout) + slotCount(s.right.layout));

/** The id of the hidden page layout a spread's side uses (lib/layouts.ts registers them): mirrored copies and the panorama halves. */
export const mirroredId = (layout: string) => `sp:${layout}~m`;
export const panoramaId = (spread: string, side: "left" | "right") => `sp:${spread}:${side}`;

/**
 * The crops of one photo shown across two facing pages. `page` is one page's canvas (trim plus bleed all round), `trimWidth` the trim's
 * width, `focus` the photo's automatic crop on the whole spread (the face-aware framing; a plain cover when absent).
 *
 * The photo covers the spread and is centred on the gutter. Each page's trim meets the other's at the gutter, so the photo pixel at
 * the left page's inner trim edge is the photo pixel at the right page's inner trim edge: the halves line up on the printed book.
 */
export function panoramaCrops(page: Size, img: Size, trimWidth: number, focus: PhotoCrop = { scale: 1, offsetX: 0, offsetY: 0 }): { left: PhotoCrop; right: PhotoCrop } {
  const bleed = (page.width - trimWidth) / 2;
  // the spread as the two canvases lie in the photo's plane: from the left canvas's outer edge to the right canvas's outer edge
  const spread = { width: 2 * trimWidth + 2 * bleed, height: page.height };
  const toPage = coverSize(page, img);
  const toSpread = coverSize(spread, img);
  const scale = (toSpread.width * Math.max(1, focus.scale)) / toPage.width; // the photo's width in units of the page frame's own cover width
  const shift = (focus.offsetX * spread.width) / page.width; // the framing's own sideways move, in page widths
  const centre = trimWidth / 2 / page.width; // the gutter is this far (in page widths) beyond a page's centre
  const make = (offsetX: number): PhotoCrop => ({ scale, offsetX, offsetY: focus.offsetY });
  return {
    left: clampCrop(page, img, make(centre + shift)),
    right: clampCrop(page, img, make(-centre + shift)),
  };
}
