import type { MetadataRoute } from "next";

// The web manifest (/manifest.webmanifest): name and icons for a home
// screen shortcut. Icons come from scripts/app-icons.mjs.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "opendigitalgallery",
    short_name: "opendigitalgallery",
    description: "Poster baskı, çerçeveli tablo ve ahşap poster çerçeveleri.",
    lang: "tr",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
