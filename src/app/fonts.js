import localFont from "next/font/local";

/**
 * Self-hosted through next/font (no request to Google at build or run time).
 * Files: latin subset of the variable fonts from @fontsource-variable (OFL licence).
 * next/font adds preload links, font-display: swap and size-adjusted fallbacks
 * automatically, which keeps layout shift (CLS) near zero.
 */
export const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const montserrat = localFont({
  src: [{ path: "./fonts/montserrat-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});
