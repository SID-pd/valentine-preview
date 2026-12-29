import type { Mood } from "./fonts";

/**
 * BATCH 2: ten colour palettes. Four roles, after the 60-30-10 rule: `page` (the most of the area), `panel` (text
 * panels and cards), `ink` (all text) and `accent` (a little, for large text and shapes: never for body text). Every
 * palette keeps ink on the page and on the panel above 7:1, and the accent above 3:1 on the page (template-kit.spec.ts
 * checks all of it). `dark` palettes have a dark page: kept out of random combinations until print is confirmed for them.
 */
export type Palette = {
  id: string;
  name: string;
  moods: Mood[];
  page: string;
  panel: string;
  ink: string;
  accent: string;
  dark?: boolean;
};

export const PALETTES: Palette[] = [
  { id: "ivory-classic", name: "Ivory Classic", moods: ["classic", "romantic", "formal"], page: "#FBF5EA", panel: "#FFFFFF", ink: "#3A2E28", accent: "#B5835A" },
  { id: "clean-white", name: "Clean White", moods: ["modern", "minimal", "casual"], page: "#FFFFFF", panel: "#F4F4F5", ink: "#1F2A33", accent: "#0F766E" },
  { id: "sand-terracotta", name: "Sand and Terracotta", moods: ["travel", "casual", "retro"], page: "#F6F1E7", panel: "#FFFFFF", ink: "#2B2A26", accent: "#B4531F" },
  { id: "ocean-mist", name: "Ocean Mist", moods: ["modern", "travel", "minimal"], page: "#EEF4F6", panel: "#FFFFFF", ink: "#16324F", accent: "#1F6F99" },
  { id: "sage-garden", name: "Sage Garden", moods: ["casual", "journal", "classic"], page: "#F1F4EC", panel: "#FFFFFF", ink: "#2F3B2B", accent: "#4F7A43" },
  { id: "blush-romance", name: "Blush Romance", moods: ["romantic", "family", "formal"], page: "#FDF2F2", panel: "#FFFFFF", ink: "#4A2B33", accent: "#B04A61" },
  { id: "midnight", name: "Midnight", moods: ["bold", "modern", "formal"], page: "#1B2230", panel: "#252E40", ink: "#F2EFE9", accent: "#E0B26B", dark: true },
  { id: "sunny-family", name: "Sunny Family", moods: ["playful", "family", "casual", "retro"], page: "#FFF8E6", panel: "#FFFFFF", ink: "#3B2F2A", accent: "#B56A00" },
  { id: "lavender-dusk", name: "Lavender Dusk", moods: ["romantic", "playful", "modern"], page: "#F4F1FA", panel: "#FFFFFF", ink: "#2E2748", accent: "#6552B8" },
  { id: "mono-ink", name: "Mono Ink", moods: ["modern", "minimal", "bold"], page: "#F5F5F4", panel: "#FFFFFF", ink: "#111111", accent: "#444444" },
];

/**
 * The occasion templates' own palettes (curated.ts OCCASION_TEMPLATES: Christmas, Fall, Soccer …). Same rules and roles as
 * the ten above, but kept out of PALETTES: the look picker's colour row and the random looks stay as they were; a recipe can
 * still name one (paletteById finds both lists).
 */
export const OCCASION_PALETTES: Palette[] = [
  { id: "autumn-harvest", name: "Autumn Harvest", moods: ["casual", "classic", "family", "travel"], page: "#FBF1E4", panel: "#FFFFFF", ink: "#3B2414", accent: "#A8461B" },
  { id: "holiday-red", name: "Holiday Red", moods: ["classic", "family", "formal"], page: "#FBF4EC", panel: "#FFFFFF", ink: "#2A1A16", accent: "#A3242C" },
  { id: "stars-stripes", name: "Stars and Stripes", moods: ["bold", "playful", "casual", "retro"], page: "#F6F8FC", panel: "#FFFFFF", ink: "#14213D", accent: "#B22234" },
  { id: "pumpkin-night", name: "Pumpkin Night", moods: ["bold", "playful"], page: "#1E1A22", panel: "#2B2530", ink: "#F6EFE6", accent: "#F28C28", dark: true },
  { id: "pitch-green", name: "Pitch Green", moods: ["bold", "casual", "playful", "modern"], page: "#EFF6EE", panel: "#FFFFFF", ink: "#12301C", accent: "#2E7D32" },
  { id: "cap-and-gown", name: "Cap and Gown", moods: ["classic", "formal", "modern"], page: "#F4F5FA", panel: "#FFFFFF", ink: "#141B33", accent: "#8A6A1F" },
  { id: "baby-pastel", name: "Baby Pastel", moods: ["family", "playful", "romantic"], page: "#F3F7FD", panel: "#FFFFFF", ink: "#283044", accent: "#4A6FB0" },
];

export const paletteById = (id: string | undefined) => PALETTES.find((p) => p.id === id) ?? OCCASION_PALETTES.find((p) => p.id === id);
