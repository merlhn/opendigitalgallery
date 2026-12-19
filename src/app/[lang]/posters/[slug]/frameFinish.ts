// Frame finishes for the poster product page: the frames we sell
// (lib/frames.ts, the /cerceveler pages) with the wood scan each one's
// texture is made from. Names and swatch colours come from lib/frames.ts,
// so the poster page, the frame pages, the cart and the wall designer always
// show the same four colours. The tiles in public/textures are strips of
// real veneer scans recoloured to the swatch colour (scripts/wood-textures.ts).

import { DEFAULT_FRAME_HEX, FRAMES, canonicalFrameHex } from "../../../../lib/frames.ts";

export type WoodScan = "oak" | "walnut";

export type FrameFinish = {
  hex: string;
  name: string;
  scan: WoodScan;
};

// Oak grain for the light woods, walnut's fine straight grain for the dark.
const SCAN: Record<string, WoodScan> = { mese: "oak", ceviz: "walnut", hus: "oak", siyah: "walnut" };

export const FRAME_FINISHES: readonly FrameFinish[] = FRAMES.map((f) => ({
  hex: f.hex,
  name: f.name,
  scan: SCAN[f.slug] ?? "oak",
}));

export const DEFAULT_FRAME_COLOR = DEFAULT_FRAME_HEX;

/** The one framed size: outside of the frame (a 50 × 70 cm print). */
export const FRAME_OUTER_W_CM = 52;
export const FRAME_OUTER_H_CM = 72;

export function frameFinish(hex: string): FrameFinish | undefined {
  const key = canonicalFrameHex(hex);
  return FRAME_FINISHES.find((f) => f.hex.toUpperCase() === key);
}

/* ------------------------------ wood texture ------------------------------ */

/** Texture tile: 120 cm along the grain by 15 cm across. */
export const WOOD_TILE_CM = { along: 120, across: 15 };

/** Where the wood tile of a finish is served (scripts/wood-textures.ts). */
export function woodTextureUrl(finish: FrameFinish): string {
  return `/textures/wood-${finish.hex.slice(1).toLowerCase()}.webp`;
}

/** The small cut of the tile drawn on a colour button (scripts/wood-swatches.mjs). */
export function woodSwatchUrl(finish: FrameFinish): string {
  return `/textures/swatch-${finish.hex.slice(1).toLowerCase()}.webp`;
}

const imageCache = new Map<string, Promise<HTMLImageElement | undefined>>();

/** The wood tile image of a finish (loaded once), for a WebGL texture. */
export function woodImage(finish: FrameFinish): Promise<HTMLImageElement | undefined> {
  let hit = imageCache.get(finish.hex);
  if (!hit) {
    hit = new Promise((resolve) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => resolve(im);
      im.onerror = () => {
        imageCache.delete(finish.hex);
        resolve(undefined);
      };
      im.src = woodTextureUrl(finish);
    });
    imageCache.set(finish.hex, hit);
  }
  return hit;
}

/** Start loading every wood tile (when the visitor reaches for the colour buttons), so picking a finish is instant. */
export function preloadWoodImages(): void {
  for (const f of FRAME_FINISHES) void woodImage(f);
}
