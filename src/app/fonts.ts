import { Karla, Playfair_Display, Xanh_Mono } from "next/font/google";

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

// Only the Originals title: a free stand-in for Swiss Typefaces' TheW Clan RZA.
export const xanhMono = Xanh_Mono({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-xanh-mono",
});

export const fontVariables = `${karla.variable} ${playfair.variable} ${xanhMono.variable}`;
