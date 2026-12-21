import localFont from "next/font/local";

export const display = localFont({
  preload: true,
  src: "../public/fonts/ElMessiri-VariableFont_wght.woff2",
  weight: "400 700", variable: "--messiri",
});
export const body = localFont({
  preload: false,
  src: "../public/fonts/Mada-VariableFont_wght.woff2",
  weight: "200 900", variable: "--mada",
});
export const englishDisplay = localFont({
  preload: false,
  src: "../public/fonts/newsreader.woff2",
  weight: "600 700", variable: "--newsreader",
});
export const englishBody = localFont({
  preload: false,
  src: "../public/fonts/sourcesans3.woff2",
  weight: "400 700", variable: "--source",
});
export const mono = localFont({
  preload: false,
  src: "../public/fonts/ibmplexmono.woff2",
  weight: "500", variable: "--plex",
});
