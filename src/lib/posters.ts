// Poster catalog — drives the /posters listing and /posters/[slug] detail
// pages. Each entry corresponds to a folder under public/posters/{slug}/
// containing exactly three optimized variants:
//   tile.jpg  ~600 × 900   ~150 KB  listing thumbnail
//   hero.jpg  ~1600 × 2400 ~1.4 MB  detail-page hero (next/image picks
//                                    a per-viewport variant at serve time)
//   og.jpg    1200 × 630   ~280 KB  social share card (Facebook /
//                                    Twitter / LinkedIn / Slack)
// The master print-resolution PNG lives in /Poster/ at the repo root
// (gitignored) and never ships.

export type Poster = {
  slug: string;
  title: string;
  // Short editorial blurb, used on the detail page intro and as the
  // shared description in metadata + JSON-LD.
  description: string;
  // One-sentence tile caption — shorter than `description`, surfaces
  // on the listing grid below the thumbnail.
  tileCaption: string;
  // Print sizes offered. Real cm so the planner can drop the poster
  // onto a wall at true scale. Listed largest first.
  sizes: Array<{ widthCm: number; heightCm: number; label: string }>;
  // Native pixel dimensions of the digital master delivered to digital-
  // licence buyers. Surfaced on the customizer when the Digital type is
  // selected so the buyer sees exactly what they're getting.
  digitalPixels: { width: number; height: number };
  // Alt text reused for tile and hero <img>. Keep informative.
  alt: string;
};

export const POSTERS: Poster[] = [
  {
    slug: "winter-people",
    title: "Winter People",
    description:
      "An aerial view of twenty-odd skiers and snowboarders scattered across a fresh-powder slope, painted in warm vintage tones against a soft white ground. The matte texture of the snow and the long late-afternoon shadows turn the print into a piece of quiet narrative — every figure on its own line, every line about to cross another's.",
    tileCaption: "Aerial ski slope · warm vintage palette",
    sizes: [
      { widthCm: 70, heightCm: 100, label: "70 × 100 cm" },
      { widthCm: 50, heightCm: 70, label: "50 × 70 cm" },
      { widthCm: 30, heightCm: 40, label: "30 × 40 cm" },
    ],
    digitalPixels: { width: 7056, height: 10560 },
    alt:
      "Aerial view of around twenty skiers and snowboarders descending a fresh-powder slope; figures wear warm vintage-toned jackets — red, yellow, orange, mustard, green — casting long soft shadows across the matte-textured snow.",
  },
  {
    slug: "summer-people",
    title: "Summer People",
    description:
      "An aerial view of fifteen surfers strung along a single breaking wave, painted in deep cobalt and turquoise impasto that catches every brush mark. Wetsuited figures wait, paddle, and drop in along a clean diagonal of white water — the summer counterpart to Winter People, the same quiet narrative now staged on the surface of the sea instead of fresh-powder snow.",
    tileCaption: "Aerial surf break · cobalt & turquoise impasto",
    sizes: [
      { widthCm: 70, heightCm: 100, label: "70 × 100 cm" },
      { widthCm: 50, heightCm: 70, label: "50 × 70 cm" },
      { widthCm: 30, heightCm: 40, label: "30 × 40 cm" },
    ],
    digitalPixels: { width: 7056, height: 10560 },
    alt:
      "Aerial view of around fifteen surfers in wetsuits scattered along a single breaking ocean wave; deep cobalt and turquoise water painted in textured impasto strokes, with a clean white-water line running diagonally across the composition.",
  },
  {
    slug: "blue-winter",
    title: "Blue Winter",
    description:
      "A wide vertical view of a forested ski mountain drawn entirely in inky blue line work on a cream ground. A chairlift traces the slope from a small valley lodge to the conical summit, with dozens of skiers feathering down the open piste between snow-laden pines. The dense crosshatched texture and limited two-tone palette give it the patient, hand-engraved feel of a vintage travel print.",
    tileCaption: "Forested ski mountain · ink-blue line print",
    sizes: [
      { widthCm: 70, heightCm: 100, label: "70 × 100 cm" },
      { widthCm: 50, heightCm: 70, label: "50 × 70 cm" },
      { widthCm: 30, heightCm: 40, label: "30 × 40 cm" },
    ],
    digitalPixels: { width: 6138, height: 9222 },
    alt:
      "Vertical print of a forested ski mountain rendered in inky blue line work on a cream ground; a chairlift runs up the centre from a small lodge at the base to the conical summit, with dozens of skiers descending the piste between snow-covered pines.",
  },
  {
    slug: "vintage-pool-day",
    title: "Vintage Pool Day",
    description:
      "A bird's-eye view of a modernist seaside villa, its colonnaded white wing sitting on a strip of cut green lawn that curves around a kidney pool. Four bathers float and lean at the water's edge while two small boats drift across the deep cobalt bay beyond. Flat color blocks and crisp shadows give the scene the pared-back, mid-century calm of a vintage travel poster.",
    tileCaption: "Modernist poolside villa · mid-century travel-poster palette",
    sizes: [
      { widthCm: 70, heightCm: 100, label: "70 × 100 cm" },
      { widthCm: 50, heightCm: 70, label: "50 × 70 cm" },
      { widthCm: 30, heightCm: 40, label: "30 × 40 cm" },
    ],
    digitalPixels: { width: 7680, height: 9600 },
    alt:
      "Bird's-eye view of a modernist white villa with a kidney-shaped pool on a strip of green lawn beside a deep cobalt sea; four bathers swim and stand around the pool, sun loungers sit on the grass, and two small boats drift on the water beyond.",
  },
];

export function getPoster(slug: string): Poster | undefined {
  return POSTERS.find((p) => p.slug === slug);
}

// ---------------------------------------------------------------------------
// Editor preset surface — referenced by Sidebar's library section. Stays an
// empty array for now since the catalog is small; once the gallery designer
// gains a "Drop a poster onto your wall" flow, expose the entries here.

export type PosterPreset = {
  id: string;
  src: string;
  label: string;
};

export const POSTER_PRESETS: PosterPreset[] = [];
