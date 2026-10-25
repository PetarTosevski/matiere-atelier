import { Karla, Playfair_Display } from "next/font/google";

// Self-hosted at build time by next/font: no request to Google from the
// visitor's browser. The CSS variables feed --font-sans and --font-serif
// in tokens.css.

export const karla = Karla({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-karla",
});

export const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const fontVariables = `${karla.variable} ${playfair.variable}`;
