// Wooden frames sold on their own (/cerceveler): one product per colour,
// made to the size the customer picks. The photos are the supplier's
// product shots (public/frames/<slug>/1-3.webp: the empty frame, on a wall,
// the corner up close; shown in the order set in photos() below); the
// supplier's name is never shown.
// Swatch colours are measured from the empty-frame photo.

export type FrameSize = {
  /** The artwork without a mat (cm). */
  w: number;
  h: number;
  /** The artwork the mat takes (cm); its window is 1 cm smaller each way. */
  mat: { w: number; h: number };
  price: number;
};

/** Every frame: 1 cm moulding on each side of the artwork, 3 cm deep. */
export const FRAME_MOULDING_CM = 1;
export const FRAME_DEPTH_CM = 3;

/**
 * Sizes and prices (TL), the same for every colour. Outside sizes, mats and
 * depth follow the supplier's specs (outside = artwork + 2 cm); 60 × 90
 * takes the mat of the supplier's 61 × 91 frame.
 */
export const FRAME_SIZES: readonly FrameSize[] = [
  { w: 21, h: 30, mat: { w: 13, h: 18 }, price: 1250 },
  { w: 30, h: 40, mat: { w: 21, h: 30 }, price: 1750 },
  { w: 40, h: 50, mat: { w: 30, h: 40 }, price: 2250 },
  { w: 50, h: 70, mat: { w: 40, h: 50 }, price: 2750 },
  { w: 60, h: 90, mat: { w: 50, h: 70 }, price: 3200 },
];

export type FramePhoto = {
  file: string;
  alt: string;
  /** Shot on white: shown on the grey card with the white blended away. */
  cutout?: boolean;
};

export type FrameProduct = {
  slug: string;
  name: string;
  /** Swatch colour. */
  hex: string;
  /** One line under the name. */
  lead: string;
  photos: FramePhoto[];
};

// The same three shots for every colour, in this order: the empty frame,
// the corner up close (always second), then the frame on a wall.
const photos = (slug: string, look: string): FramePhoto[] => [
  { file: `/frames/${slug}/1.webp`, alt: `${look} ahşap çerçeve, beyaz paspartulu, önden`, cutout: true },
  { file: `/frames/${slug}/3.webp`, alt: `${look} ahşap çerçevenin köşesi ve derin profili, yakından` },
  { file: `/frames/${slug}/2.webp`, alt: `${look} ahşap çerçeve, yemek masasının üstünde duvarda` },
];

export const FRAMES: readonly FrameProduct[] = [
  {
    slug: "mese",
    name: "Meşe",
    hex: "#C5A97F",
    lead: "Meşe görünümlü, sıcak ve açık tonlu ahşap çerçeve.",
    photos: photos("mese", "Meşe görünümlü"),
  },
  {
    slug: "ceviz",
    name: "Ceviz",
    hex: "#695034",
    lead: "Ceviz görünümlü, koyu kahve tonlu ahşap çerçeve.",
    photos: photos("ceviz", "Ceviz görünümlü"),
  },
  {
    slug: "hus",
    name: "Huş",
    hex: "#DFD0B3",
    lead: "Huş görünümlü, en açık tonlu ahşap çerçeve.",
    photos: photos("hus", "Huş görünümlü"),
  },
  {
    slug: "siyah",
    name: "Siyah",
    hex: "#292929",
    lead: "Mat siyah, sade çizgili ahşap çerçeve.",
    photos: photos("siyah", "Siyah"),
  },
];

/** The description on every frame's product page, under its colour line. */
export const FRAME_DESCRIPTION =
  "Fotoğraflarını ve özel günlerini sergilemenin, duvarına sıcak bir dokunuş katmanın en kolay yolu ahşap bir çerçeve. Dört renk ve beş boyut arasından odana ve tarzına uyanı seç; çerçeven seçtiğin boyutta, sana özel yapılır.";

/** The frame used when none is picked: black. */
export const DEFAULT_FRAME_HEX = FRAMES.find((f) => f.slug === "siyah")!.hex;

// Earlier frame colours, still in saved carts, shared links and walls.
const LEGACY_HEX: Record<string, string> = {
  "#BC814F": "#C5A97F",
  "#D2B791": "#C5A97F",
  "#58362D": "#695034",
  "#725131": "#695034",
  "#1C1C1B": "#292929",
  "#1A1A1A": "#292929",
};

/** A frame colour in its current form (upper case, old values mapped). */
export function canonicalFrameHex(hex: string): string {
  const up = hex.toUpperCase();
  return LEGACY_HEX[up] ?? up;
}

export function getFrame(slug: string): FrameProduct | undefined {
  return FRAMES.find((f) => f.slug === slug);
}

/** "21 × 30 cm" */
export const sizeLabel = (s: FrameSize) => `${s.w} × ${s.h} cm`;

/** "1.250 TL" */
export const priceLabel = (tl: number) => `${tl.toLocaleString("tr-TR")} TL`;

/** The lowest price, for "… TL'den başlayan". */
export const FRAME_PRICE_FROM = Math.min(...FRAME_SIZES.map((s) => s.price));
