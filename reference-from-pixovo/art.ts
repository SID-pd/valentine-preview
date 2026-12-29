import type { PageBackground } from "../background";
import { seededRandom } from "./rng";
import { svgUri } from "./svg-uri";
import { paperBody } from "./scrapbook";
import { floralArt, mapArt, partyArt } from "./art-more";
import { autumnArt, fireworksArt, pitchArt, snowflakeArt, stripesArt } from "./art-occasions";

/**
 * Hand-drawn page art for the crafted templates: waves for a beach book, confetti for a year in review, hearts, film
 * strips, stars. Each is a small SVG (vector shapes only: no fonts, so nothing depends on the print machine) that becomes
 * the page's background image as an inline `data:` URI, like any other background, so the editor, the preview and the saved
 * print HTML all draw it the same way (lib/background.ts). The art keeps the middle of the page quiet and puts its shapes
 * at the edges, where the crafted layouts leave room for them (crafted-layouts.ts safe zones).
 *
 * `a` / `b` are two inner-page versions that alternate; `cover` is the front cover's.
 */
export type ArtKind = "waves" | "sun" | "dots" | "hearts" | "ornament" | "film" | "stars" | "leaves" | "confetti" | "scrapbook" | "map" | "party" | "floral"
  // the occasion templates' own (art-occasions.ts)
  | "autumn" | "snowflakes" | "fireworks" | "stripes" | "pitch";
export type ArtVariant = "cover" | "a" | "b";

const f = (n: number) => Math.round(n * 10) / 10;

/** A wavy band: a surface at height `y` (amplitude `amp`, wavelength `len`) filled down to the page bottom. */
function wave(y: number, amp: number, len: number, color: string, opacity = 1, shift = 0): string {
  let d = `M${-len + shift} ${y}`;
  for (let x = -len + shift, up = true; x < 1000 + len; x += len / 2, up = !up) d += ` q${f(len / 4)} ${up ? -amp : amp} ${f(len / 2)} 0`;
  return `<path d="${d} V1000 H${-len + shift}Z" fill="${color}" opacity="${opacity}"/>`;
}

const HEART = "M12 21C5 15 1 11.5 1 7.5 1 4 3.7 2 6.5 2 9 2 11 3.4 12 5.4 13 3.4 15 2 17.5 2 20.3 2 23 4 23 7.5 23 11.5 19 15 12 21Z";
const leaf = (x: number, y: number, len: number, rot: number, color: string, op: number) =>
  `<path d="M0 0C${f(len * 0.3)} ${f(-len * 0.28)} ${f(len * 0.75)} ${f(-len * 0.22)} ${f(len)} 0 ${f(len * 0.75)} ${f(len * 0.22)} ${f(len * 0.3)} ${f(len * 0.28)} 0 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${rot})" fill="${color}" opacity="${op}"/>`;

type Maker = (v: ArtVariant) => string;

const MAKERS: Record<ArtKind, Maker> = {
  waves: (v) => {
    const top = v === "cover" ? 640 : 810;
    const s = v === "b" ? 120 : 0;
    const bubbles = [[860, 120, 26], [905, 190, 14], [820, 205, 10], [120, 150, 18], [170, 105, 9]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" opacity="0.5"/>`)
      .join("");
    return (
      `<rect width="1000" height="1000" fill="#cfe8f3"/>${bubbles}` +
      wave(top, 26, 360, "#a9d6ea", 1, s) +
      wave(top + 48, 24, 300, "#79bddd", 1, -s) +
      wave(top + 96, 22, 340, "#3f93c2", 1, s / 2) +
      (v === "cover" ? `<circle cx="820" cy="190" r="86" fill="#ffe9a8" opacity="0.9"/>` : "")
    );
  },
  sun: (v) => {
    const right = v !== "b";
    const cx = right ? 900 : 100;
    const rings = [230, 170, 115].map((r, i) => `<circle cx="${cx}" cy="${v === "cover" ? 250 : 90}" r="${v === "cover" ? r * 1.3 : r}" fill="#f4b860" opacity="${0.16 + i * 0.1}"/>`).join("");
    const hills = `<path d="M0 ${v === "cover" ? 780 : 900}Q250 ${v === "cover" ? 700 : 850} 520 ${v === "cover" ? 790 : 905}T1000 ${v === "cover" ? 760 : 890}V1000H0Z" fill="#e3a77a" opacity="0.55"/><path d="M0 ${v === "cover" ? 860 : 950}Q300 ${v === "cover" ? 800 : 920} 600 ${v === "cover" ? 870 : 955}T1000 ${v === "cover" ? 850 : 945}V1000H0Z" fill="#c8794a" opacity="0.5"/>`;
    return `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbebd0"/><stop offset="1" stop-color="#f6dcb8"/></linearGradient></defs><rect width="1000" height="1000" fill="url(#g)"/>${rings}${hills}`;
  },
  dots: (v) => {
    // circles of one colour share one group (the colour and opacity are written once, not on every circle)
    const colors = ["#ff9f6b", "#5cc8c0", "#ff8fb1", "#ffd24d"];
    const step = v === "cover" ? 160 : 125;
    const r = v === "cover" ? 34 : 24;
    const by: string[] = colors.map(() => "");
    for (let row = 0, y = step / 2; y < 1000 + step; y += step, row++)
      for (let c = 0, x = (row % 2 ? step : step / 2) - (v === "b" ? 40 : 0); x < 1000 + step; x += step, c++)
        by[(row + c * 2 + (v === "b" ? 1 : 0)) % colors.length] += `<circle cx="${Math.round(x)}" cy="${Math.round(y)}" r="${r}"/>`;
    return `<rect width="1000" height="1000" fill="#fff3c9"/>` + by.map((g, i) => `<g fill="${colors[i]}" opacity=".5">${g}</g>`).join("");
  },
  hearts: (v) => {
    // the heart is drawn once and used many times
    const rnd = seededRandom(v === "a" ? 11 : v === "b" ? 23 : 5);
    const colors = ["#f3b6c0", "#e98fa2", "#f8d3da", "#d96b86"];
    let out = `<defs><path id="h" d="${HEART}" transform="translate(-12 -11)"/></defs><rect width="1000" height="1000" fill="#fdeaec"/>`;
    for (let i = 0; i < (v === "cover" ? 40 : 32); i++) {
      const x = Math.round(rnd() * 1000);
      const y = Math.round(rnd() * 1000);
      out += `<use href="#h" transform="translate(${x} ${y}) rotate(${Math.round(-25 + rnd() * 50)}) scale(${f(0.8 + rnd() * 1.9)})" fill="${colors[Math.floor(rnd() * colors.length)]}" opacity="${f(0.45 + rnd() * 0.3)}"/>`;
    }
    return out;
  },
  ornament: (v) => {
    const c = "#b5835a";
    const corner = (x: number, y: number, sx: number, sy: number) =>
      `<path d="M${x} ${y + sy * 110}V${y + sy * 30}Q${x} ${y} ${x + sx * 30} ${y}H${x + sx * 110}" fill="none" stroke="${c}" stroke-width="5" opacity="0.7"/>`;
    return (
      `<rect width="1000" height="1000" fill="#fbf5ea"/>` +
      `<rect x="26" y="26" width="948" height="948" fill="none" stroke="${c}" stroke-width="3" opacity="0.55"/>` +
      `<rect x="44" y="44" width="912" height="912" fill="none" stroke="${c}" stroke-width="1.5" opacity="0.45"/>` +
      corner(62, 62, 1, 1) + corner(938, 62, -1, 1) + corner(62, 938, 1, -1) + corner(938, 938, -1, -1) +
      (v === "cover" ? `<circle cx="500" cy="500" r="430" fill="none" stroke="${c}" stroke-width="2" opacity="0.25"/>` : "")
    );
  },
  film: (v) => {
    const side = v !== "b";
    const holes = (axis: "v" | "h", at: number) => {
      let h = "";
      for (let p = 40; p < 1000; p += 80) h += axis === "v" ? `<rect x="${at + 16}" y="${p}" width="32" height="44" rx="6"/>` : `<rect x="${p}" y="${at + 16}" width="44" height="32" rx="6"/>`;
      return h;
    };
    const strips = side ? `<rect width="64" height="1000" fill="#161616"/><rect x="936" width="64" height="1000" fill="#161616"/><g fill="#e9e7e2">${holes("v", 0)}${holes("v", 936)}</g>` : `<rect width="1000" height="64" fill="#161616"/><rect y="936" width="1000" height="64" fill="#161616"/><g fill="#e9e7e2">${holes("h", 0)}${holes("h", 936)}</g>`;
    const rnd = seededRandom(v === "a" ? 3 : 8);
    let grain = "";
    for (let i = 0; i < 60; i++) grain += `<circle cx="${Math.round(rnd() * 1000)}" cy="${Math.round(rnd() * 1000)}" r="${f(0.8 + rnd() * 1.6)}"/>`;
    return `<rect width="1000" height="1000" fill="#e9e7e2"/><g fill="#8a8780" opacity=".18">${grain}</g>${strips}`;
  },
  stars: (v) => {
    const rnd = seededRandom(v === "a" ? 41 : v === "b" ? 77 : 9);
    const dim: string[] = [];
    const bright: string[] = [];
    let gold = "";
    for (let i = 0; i < (v === "cover" ? 64 : 46); i++) {
      const x = Math.round(rnd() * 1000);
      const y = Math.round(rnd() * 1000);
      if (rnd() > 0.8) gold += `<use href="#s" transform="translate(${x} ${y}) scale(${Math.round(10 + rnd() * 16)})"/>`;
      else (rnd() > 0.5 ? bright : dim).push(`<circle cx="${x}" cy="${y}" r="${f(1 + rnd() * 2.4)}"/>`);
    }
    return (
      `<defs><radialGradient id="g" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#1f2838"/><stop offset="1" stop-color="#111722"/></radialGradient><path id="s" d="M0 -1L.25 -.25L1 0L.25 .25L0 1L-.25 .25L-1 0L-.25 -.25Z"/></defs><rect width="1000" height="1000" fill="url(#g)"/>` +
      `<g fill="#f2efe9" opacity=".4">${dim.join("")}</g><g fill="#f2efe9" opacity=".8">${bright.join("")}</g><g fill="#e0b26b" opacity=".8">${gold}</g>` +
      `<circle cx="${v === "b" ? 150 : 860}" cy="130" r="54" fill="#f2efe9" opacity=".9"/><circle cx="${v === "b" ? 172 : 884}" cy="116" r="48" fill="#161d2a"/>`
    );
  },
  leaves: (v) => {
    const g = ["#4f7a43", "#7aa06b", "#a8c496"];
    const cluster = (x: number, y: number, flip: number) =>
      [0, 1, 2, 3, 4, 5].map((i) => leaf(x, y, 230 - i * 22, flip * (20 + i * 22) + (flip < 0 ? 180 : 0), g[i % 3], 0.5 + (i % 3) * 0.12)).join("");
    return `<rect width="1000" height="1000" fill="#f1f4ec"/>` + (v === "b" ? cluster(1000, 0, -1) + cluster(0, 1000, 1) : cluster(0, 0, 1) + cluster(1000, 1000, -1)) + (v === "cover" ? cluster(1000, 0, -1) : "");
  },
  map: mapArt,
  party: partyArt,
  floral: floralArt,
  autumn: autumnArt,
  snowflakes: snowflakeArt,
  fireworks: fireworksArt,
  stripes: stripesArt,
  pitch: pitchArt,
  // the scrapbook's own papers are chosen page by page (scrapbook.ts scrapPaperBackground); these stand in for the generic API
  scrapbook: (v) => paperBody(v === "cover" ? 0 : v === "a" ? 1 : 3),
  confetti: (v) => {
    // one group per colour, one shared star shape
    const rnd = seededRandom(v === "a" ? 5 : v === "b" ? 19 : 31);
    const colors = ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#b388eb"];
    const by: string[] = colors.map(() => "");
    for (let i = 0; i < (v === "cover" ? 64 : 52); i++) {
      // keep most pieces toward the edges: the middle stays calm for the photos
      const edge = rnd();
      const x = Math.round(edge < 0.5 ? rnd() * 1000 : rnd() < 0.5 ? rnd() * 160 : 840 + rnd() * 160);
      const y = Math.round(edge < 0.5 ? (rnd() < 0.5 ? rnd() * 150 : 850 + rnd() * 150) : rnd() * 1000);
      const ci = Math.floor(rnd() * colors.length);
      const rot = Math.round(rnd() * 180);
      const kind = Math.floor(rnd() * 3);
      by[ci] += kind === 0 ? `<circle cx="${x}" cy="${y}" r="${Math.round(7 + rnd() * 9)}"/>`
        : kind === 1 ? `<rect x="${x}" y="${y}" width="${Math.round(8 + rnd() * 10)}" height="${Math.round(20 + rnd() * 22)}" transform="rotate(${rot} ${x} ${y})"/>`
        : `<use href="#s" transform="translate(${x} ${y}) scale(${Math.round(14 + rnd() * 12)})"/>`;
    }
    const balloon = (x: number, y: number, col: string) => `<ellipse cx="${x}" cy="${y}" rx="34" ry="42" fill="${col}"/><path d="M${x} ${y + 42}Q${x - 14} ${y + 90} ${x + 6} ${y + 130}" fill="none" stroke="#6b6477" stroke-width="2.5" opacity=".7"/>`;
    return (
      `<defs><path id="s" d="M0 -1L.25 -.25L1 0L.25 .25L0 1L-.25 .25L-1 0L-.25 -.25Z"/></defs><rect width="1000" height="1000" fill="#f4f1fa"/>` +
      by.map((g, i) => `<g fill="${colors[i]}" opacity=".88">${g}</g>`).join("") +
      (v === "cover" ? balloon(120, 150, "#ff6b6b") + balloon(190, 110, "#ffd93d") + balloon(880, 130, "#4d96ff") + balloon(820, 170, "#6bcb77") : "")
    );
  },
};

/** The art's SVG text. */
export const artSvg = (kind: ArtKind, variant: ArtVariant): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">${MAKERS[kind](variant)}</svg>`;

/** The art as a page background (an image background: `src` is the SVG as an inline data URI). */
export function artBackground(kind: ArtKind, variant: ArtVariant): PageBackground {
  return {
    type: "image",
    src: svgUri(artSvg(kind, variant)),
    imageWidth: 1000,
    imageHeight: 1000,
    focalPoint: null,
    fit: "cover",
    crop: { scale: 1, offsetX: 0, offsetY: 0 },
    opacity: 1,
    template: true,
  };
}
