// Product page → wall designer hand-off. The product page opens the
// designer in a NEW tab, so sessionStorage (per tab) can't carry the
// choice; the poster and its options travel in the query string instead:
//
//   /app?poster=<slug>[&size=<i>][&fc=<hex>&fw=<cm>]
//
// Links carry the poster, the chosen print size (index into its sizes,
// largest first; left out for the largest) and, when framed, the frame
// colour (hex without '#') and moulding width. The reader still accepts
// the older mat values (mc, mw) so links already shared keep working;
// missing values fall back to the defaults below.
//
// The cart sends several posters at once, side by side on one wall:
//
//   /app?cart=<slug>[.<hex>],<slug>[.<hex>],...
//
// where <hex> is the frame colour of a framed poster (fixed 1 cm moulding).

import { POSTERS, localizedPoster, posterImage } from "@/lib/posters";
import type { Locale } from "@/lib/i18n";
import type { WallItem, WallSize } from "@/lib/types";
import { DEFAULT_FRAME_HEX } from "@/lib/frames";

export type PosterHandoff = {
  slug: string;
  frameColor: string;
  frameWidth: number;
  /** Index into the poster's sizes (largest first); 0 when left out. */
  sizeIndex?: number;
};

const hex = (c: string) => c.replace(/^#/, "");
const HEX_RE = /^[0-9a-fA-F]{6}$/;
const clampCm = (v: number) => (Number.isFinite(v) ? Math.min(10, Math.max(0, Math.round(v * 2) / 2)) : 0);

export function posterHandoffQuery(h: PosterHandoff): string {
  const q = new URLSearchParams({ poster: h.slug });
  if (h.sizeIndex) q.set("size", String(h.sizeIndex));
  // Without a frame the colour means nothing, so it is left out.
  if (h.frameWidth > 0) {
    q.set("fc", hex(h.frameColor));
    q.set("fw", String(h.frameWidth));
  }
  return `?${q.toString()}`;
}

const WALL: WallSize = { width: 400, height: 250 };
const FRAMED_MOULDING_CM = 1;
const GAP_CM = 15;

export function cartHandoffQuery(lines: { slug: string; frameColor?: string }[]): string {
  const value = lines.map((l) => (l.frameColor ? `${l.slug}.${hex(l.frameColor)}` : l.slug)).join(",");
  return `?${new URLSearchParams({ cart: value }).toString()}`;
}

// Several posters in a row, centred on the wall. Every poster gets the
// largest catalog size that lets the row fit; the wall widens if even the
// smallest sizes don't.
function readCartHandoff(value: string, locale: Locale) {
  const picks = value
    .split(",")
    .map((part) => {
      const [slug, fc = ""] = part.split(".");
      const poster = POSTERS.find((p) => p.slug === slug);
      return poster ? { poster, frameColor: HEX_RE.test(fc) ? `#${fc.toUpperCase()}` : null } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .slice(0, 12);
  if (picks.length === 0) return null;

  const maxSizes = Math.max(...picks.map((p) => p.poster.sizes.length));
  const sizeAt = (p: (typeof picks)[number], i: number) => p.poster.sizes[Math.min(i, p.poster.sizes.length - 1)];
  const rowWidth = (i: number) =>
    picks.reduce((w, p) => w + sizeAt(p, i).widthCm + (p.frameColor ? 2 * FRAMED_MOULDING_CM : 0), 0) +
    GAP_CM * (picks.length - 1);
  let sizeIdx = 0;
  while (sizeIdx < maxSizes - 1 && rowWidth(sizeIdx) > WALL.width - 2 * GAP_CM) sizeIdx++;
  const wall: WallSize = { width: Math.max(WALL.width, Math.ceil(rowWidth(sizeIdx) + 4 * GAP_CM)), height: WALL.height };

  let cursor = (wall.width - rowWidth(sizeIdx)) / 2;
  const items: Omit<WallItem, "id">[] = picks.map((p) => {
    const size = sizeAt(p, sizeIdx);
    const off = p.frameColor ? FRAMED_MOULDING_CM : 0;
    const x = Math.round(cursor + off);
    cursor += size.widthCm + 2 * off + GAP_CM;
    return {
      src: posterImage(p.poster.slug, "hero"),
      name: localizedPoster(p.poster, locale).title,
      width: size.widthCm,
      height: size.heightCm,
      x,
      y: Math.max(off, Math.round((wall.height - size.heightCm) / 2)),
      rotation: 0,
      frameColor: p.frameColor ?? DEFAULT_FRAME_HEX,
      frameWidth: off,
      matColor: "#FFFFFF",
      matWidth: 0,
      naturalWidth: p.poster.digitalPixels.width,
      naturalHeight: p.poster.digitalPixels.height,
    };
  });
  const uploads = [...new Map(picks.map((p) => [p.poster.slug, p.poster])).values()].map((poster) => ({
    src: posterImage(poster.slug, "hero"),
    name: localizedPoster(poster, locale).title,
    naturalWidth: poster.digitalPixels.width,
    naturalHeight: poster.digitalPixels.height,
  }));
  return { wall, wallColor: "#FFFFFF", items, uploads };
}

// Builds the design for /app from the query string, or null when the URL
// carries no (valid) poster.
export function readPosterHandoff(search: string, locale: Locale) {
  const q = new URLSearchParams(search);
  const cart = q.get("cart");
  if (cart) return readCartHandoff(cart, locale);
  const poster = POSTERS.find((p) => p.slug === q.get("poster"));
  if (!poster) return null;
  const sizeIdx = Math.min(poster.sizes.length - 1, Math.max(0, Number(q.get("size")) || 0));
  const size = poster.sizes[sizeIdx];
  const fc = q.get("fc") ?? "";
  const mc = q.get("mc") ?? "";
  const frameWidth = clampCm(Number(q.get("fw")));
  const matWidth = clampCm(Number(q.get("mw")));
  const name = localizedPoster(poster, locale).title;
  const src = posterImage(poster.slug, "hero");
  const off = frameWidth + matWidth;
  const item: Omit<WallItem, "id"> = {
    src,
    name,
    width: size.widthCm,
    height: size.heightCm,
    // Centred on the wall; x/y are the print's top-left (frame grows outward).
    x: Math.round((WALL.width - size.widthCm) / 2),
    y: Math.max(off, Math.round((WALL.height - size.heightCm) / 2)),
    rotation: 0,
    frameColor: HEX_RE.test(fc) ? `#${fc.toUpperCase()}` : DEFAULT_FRAME_HEX,
    frameWidth,
    matColor: HEX_RE.test(mc) ? `#${mc.toUpperCase()}` : "#FFFFFF",
    matWidth,
    naturalWidth: poster.digitalPixels.width,
    naturalHeight: poster.digitalPixels.height,
  };
  return {
    wall: WALL,
    wallColor: "#FFFFFF",
    items: [item],
    uploads: [
      {
        src,
        name,
        naturalWidth: poster.digitalPixels.width,
        naturalHeight: poster.digitalPixels.height,
      },
    ],
  };
}
