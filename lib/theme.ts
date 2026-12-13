// The app's look. Every colour is defined ONCE, in lib/theme.json. All screens
// and components read them from here (`import { colors } from "../lib/theme"`),
// and app.config.ts reads the same JSON for the splash screen and icon
// background. To change the look, edit lib/theme.json only — never write a
// colour value anywhere else.
//
// The palette:
//   Alabaster Grey #D8E2DC   Powder Petal #FFE5D9   Pastel Pink #FFCAD4
//   Cherry Blossom #F4ACB7   Dusty Mauve  #9D8189
// All five are light, so a few deeper shades of the same hues (rose, ink…)
// carry the page background and the text.
//
// How the colours are used (the names in theme.json):
//   - The PAGE is deep rose (bg). Text directly on it is onBg / onBgMuted.
//   - Main BUTTONS are Powder Petal (primary) with dark text (onPrimary).
//   - CARDS and inputs are a lighter blush (surface). Text on them is
//     ink / text / muted; faint is for placeholders.
//   - ACCENT is the strong rose for things on cards that need to stand out:
//     links, checkmarks, step numbers, selected chips (text on it: onAccent).
//   - Alabaster Grey (secondary) fills secondary buttons and chips.
//   - selected (Pastel Pink) marks a chosen row; blossom (Cherry Blossom)
//     marks saved things.
//   - hover/pressed variants of each fill sit beside it (primaryHover …);
//     components/button.tsx derives the rest from shadeDark / shadeLight.
import theme from "./theme.json";

export const colors = theme.colors;

// One colour per recipe in a compiled plan, so each stays easy to tell apart
// on the timeline.
export const recipePalette = theme.recipePalette;

// Backgrounds for accounts without a profile picture (picked by username).
export const cardTints = theme.cardTints;
export const avatarPalette = theme.avatarPalette;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;
export const radius = { sm: 8, md: 10, lg: 14, pill: 999 } as const;

// Type sizes: compact enough to fit more on screen, still easy to read.
export const font = {
  title: 24,
  heading: 18,
  body: 14,
  small: 12,
} as const;

// The widest the content gets on big screens (web, tablets).
export const MAX_CONTENT_WIDTH = 1100;
