// Product page → wall designer hand-off. The product page opens the
// designer in a NEW tab, so sessionStorage (per tab) can't carry the
// choice; the poster and its options travel in the query string instead:
//
//   /app?poster=<slug>[&fc=<hex>&fw=<cm>]
//
// The site offers no size or mat choice, so links carry only the poster and,
// when framed, the frame colour (hex without '#') and moulding width. The
// reader still accepts the older long form (size, mc, mw) so links already
// shared keep working; missing values fall back to the defaults below.

import { POSTERS, localizedPoster, posterImage } from "@/lib/posters";
import type { Locale } from "@/lib/i18n";
import type { WallItem, WallSize } from "@/lib/types";

export type PosterHandoff = {
  slug: string;
  frameColor: string;
  frameWidth: number;
};

const hex = (c: string) => c.replace(/^#/, "");
const HEX_RE = /^[0-9a-fA-F]{6}$/;
const clampCm = (v: number) => (Number.isFinite(v) ? Math.min(10, Math.max(0, Math.round(v * 2) / 2)) : 0);

export function posterHandoffQuery(h: PosterHandoff): string {
  const q = new URLSearchParams({ poster: h.slug });
  // Without a frame the colour means nothing, so it is left out.
  if (h.frameWidth > 0) {
    q.set("fc", hex(h.frameColor));
    q.set("fw", String(h.frameWidth));
  }
  return `?${q.toString()}`;
}

const WALL: WallSize = { width: 400, height: 250 };

// Builds the design for /app from the query string, or null when the URL
// carries no (valid) poster.
export function readPosterHandoff(search: string, locale: Locale) {
  const q = new URLSearchParams(search);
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
    frameColor: HEX_RE.test(fc) ? `#${fc.toUpperCase()}` : "#1A1A1A",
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
