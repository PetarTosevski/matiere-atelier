import { Karla, Libre_Caslon_Display, Libre_Caslon_Text, Playfair_Display } from "next/font/google";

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

// Only the Originals title. The Display cut has no italic, so the italic word
// uses its sister family's italic.
export const caslonDisplay = Libre_Caslon_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-caslon-display",
});

export const caslonItalic = Libre_Caslon_Text({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: "italic",
  variable: "--font-caslon-italic",
});

export const fontVariables = `${karla.variable} ${playfair.variable} ${caslonDisplay.variable} ${caslonItalic.variable}`;
