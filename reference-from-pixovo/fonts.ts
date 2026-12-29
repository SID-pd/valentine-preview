import type { StoryTextRole } from "../../../api/service/storyMode";

/**
 * BATCH 1: ten font pairings. Each names, for every text role of a book, a font of the editor's catalogue
 * (lib/fonts.ts FONT_CATALOG ids) with a weight that exists as a real face, and a size. A display or script face only
 * ever carries the short roles (title, chapter, closing); the reading roles (caption, back) are always a plain face.
 * `moods` say what a pairing feels like: a template combines a pairing with a palette that shares a mood (recipe.ts).
 */
export type Mood = "classic" | "romantic" | "formal" | "modern" | "minimal" | "casual" | "travel" | "journal" | "playful" | "family" | "bold" | "retro";

export type RoleType = { font: string; size: number; weight: number };

export type FontPairing = {
  id: string;
  name: string;
  moods: Mood[];
  /** the pairing uses a script or display face for its headings */
  expressive: boolean;
  type: Record<StoryTextRole, RoleType>;
};

const roles = (title: RoleType, chapter: RoleType, caption: RoleType, closing: RoleType, back: RoleType): FontPairing["type"] => ({ title, chapter, caption, closing, back });
const r = (font: string, size: number, weight: number): RoleType => ({ font, size, weight });

export const FONT_PAIRINGS: FontPairing[] = [
  { id: "classic-serif", name: "Classic Serif", moods: ["classic", "romantic", "formal"], expressive: false,
    type: roles(r("Playfair", 30, 700), r("Playfair", 22, 600), r("Lora", 18, 400), r("Playfair", 18, 400), r("Lora", 12, 400)) },
  { id: "elegant-contrast", name: "Elegant Contrast", moods: ["classic", "modern", "formal"], expressive: false,
    type: roles(r("Playfair", 30, 700), r("Playfair", 22, 600), r("OpenSans", 18, 400), r("Playfair", 17, 400), r("OpenSans", 12, 400)) },
  { id: "modern-minimal", name: "Modern Minimal", moods: ["modern", "minimal"], expressive: false,
    type: roles(r("Montserrat", 28, 700), r("Montserrat", 20, 600), r("work-sans", 18, 400), r("Montserrat", 16, 400), r("work-sans", 12, 400)) },
  { id: "editorial", name: "Editorial", moods: ["classic", "journal", "modern"], expressive: false,
    type: roles(r("Merriweather", 28, 700), r("Merriweather", 22, 700), r("source-sans", 18, 400), r("Merriweather", 17, 400), r("source-sans", 12, 400)) },
  { id: "romantic-script", name: "Romantic Script", moods: ["romantic", "formal"], expressive: true,
    type: roles(r("great-vibes", 40, 400), r("great-vibes", 30, 400), r("Lora", 18, 400), r("great-vibes", 26, 400), r("Lora", 12, 400)) },
  { id: "handwritten-travel", name: "Handwritten Travel", moods: ["travel", "casual", "playful"], expressive: true,
    type: roles(r("Dancing-script", 38, 700), r("Dancing-script", 28, 600), r("OpenSans", 18, 400), r("Dancing-script", 24, 600), r("OpenSans", 12, 400)) },
  { id: "playful-round", name: "Playful Round", moods: ["playful", "family", "casual"], expressive: true,
    type: roles(r("fredoka", 30, 600), r("fredoka", 22, 600), r("OpenSans", 18, 400), r("fredoka", 18, 500), r("OpenSans", 12, 400)) },
  { id: "clean-geometric", name: "Clean Geometric", moods: ["modern", "casual", "minimal"], expressive: false,
    type: roles(r("poppins-regular", 28, 700), r("poppins-regular", 20, 600), r("Roboto", 18, 400), r("poppins-regular", 16, 500), r("Roboto", 12, 400)) },
  { id: "bold-display", name: "Bold Display", moods: ["bold", "playful"], expressive: true,
    type: roles(r("bungee", 28, 400), r("bungee", 20, 400), r("ibm-plex-sans", 18, 400), r("ibm-plex-sans", 16, 500), r("ibm-plex-sans", 12, 400)) },
  { id: "retro-fun", name: "Retro Fun", moods: ["retro", "playful", "casual"], expressive: true,
    type: roles(r("Pacifico", 30, 400), r("Pacifico", 22, 400), r("work-sans", 18, 400), r("Pacifico", 18, 400), r("work-sans", 12, 400)) },
];

export const pairingById = (id: string | undefined) => FONT_PAIRINGS.find((p) => p.id === id);
