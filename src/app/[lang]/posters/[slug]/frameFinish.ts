// Frame finishes for the poster product page: the swatch colour, and for
// the wood finishes a procedural wood texture (growth lines with a little
// cathedral figure, open pores and fibre), so no photos are needed.
//
// Wood tones were measured from reference photos of the frames we sell,
// on the front face under even light: 5th, 50th and 95th percentile
// (dark grain, body, light figure).

type Rgb = [number, number, number];

export type WoodSpec = {
  dark: Rgb;
  mid: Rgb;
  light: Rgb;
  /** Open pores: short dark dashes along the grain. */
  pore: Rgb;
  /** Growth lines per cm across the board. */
  lines: number;
  /** How far the lines wander (cm), which makes the cathedral figure. */
  figure: number;
  /** Share of the surface the pores darken (0–1). */
  pores: number;
  seed: number;
};

export type FrameFinish = {
  hex: string;
  name: string;
  wood?: WoodSpec;
};

export const FRAME_FINISHES: readonly FrameFinish[] = [
  {
    hex: "#D2B791",
    name: "Naturel",
    // Oak: pale honey, soft growth lines, distinct pores.
    wood: {
      dark: [191, 161, 120],
      mid: [210, 183, 145],
      light: [222, 200, 166],
      pore: [150, 118, 80],
      lines: 1.6,
      figure: 1.4,
      pores: 0.13,
      seed: 7,
    },
  },
  {
    hex: "#725131",
    name: "Ceviz",
    // Walnut: warm brown, dense dark lines, fine pores.
    wood: {
      dark: [83, 54, 26],
      mid: [114, 81, 49],
      light: [137, 103, 68],
      pore: [58, 36, 18],
      lines: 2.4,
      figure: 1.0,
      pores: 0.12,
      seed: 13,
    },
  },
  { hex: "#1A1A1A", name: "Siyah" },
];

export const DEFAULT_FRAME_COLOR = "#1A1A1A";

/** The one framed size: outside of the frame (a 50 × 70 cm print). */
export const FRAME_OUTER_W_CM = 52;
export const FRAME_OUTER_H_CM = 72;

export function frameFinish(hex: string): FrameFinish | undefined {
  return FRAME_FINISHES.find((f) => f.hex.toUpperCase() === hex.toUpperCase());
}

/* ------------------------------ wood texture ------------------------------ */

/** Texture tile: 120 cm along the grain by 15 cm across. */
export const WOOD_TILE_CM = { along: 120, across: 15 };
const WOOD_PPC = 16; // texels per cm

function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function noise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, seed);
  const b = hash(xi + 1, yi, seed);
  const c = hash(xi, yi + 1, seed);
  const d = hash(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, seed: number, octaves: number): number {
  let sum = 0;
  let amp = 0.5;
  let f = 1;
  for (let o = 0; o < octaves; o++) {
    sum += amp * noise(x * f, y * f, seed + o * 31);
    f *= 2;
    amp *= 0.5;
  }
  return sum / (1 - Math.pow(0.5, octaves));
}

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/**
 * RGBA pixels of a wood tile with the grain running along x. Pure (no
 * DOM): scripts/image-variants.ts renders it to public/textures.
 */
export function woodPixels(w: WoodSpec): { width: number; height: number; data: Uint8ClampedArray<ArrayBuffer> } {
  const width = WOOD_TILE_CM.along * WOOD_PPC;
  const height = WOOD_TILE_CM.across * WOOD_PPC;
  const data = new Uint8ClampedArray(new ArrayBuffer(width * height * 4));
  const s = w.seed;
  for (let py = 0; py < height; py++) {
    const cy = py / WOOD_PPC;
    for (let px = 0; px < width; px++) {
      const cx = px / WOOD_PPC;
      // Growth lines: across-board position, bent by slow noise so the
      // lines drift and arch (cathedral figure) along the board.
      const bend = (fbm(cx * 0.035, cy * 0.12, s, 3) - 0.5) * 2 * w.figure + Math.sin(cx * 0.05 + s) * 0.25 * w.figure;
      // Line spacing itself wanders, so the lines are never evenly ruled.
      const g = (cy + bend) * w.lines * (0.75 + fbm(cx * 0.01, cy * 0.4, s + 3, 2) * 0.5) + (fbm(cx * 0.25, cy * 2.5, s + 5, 2) - 0.5) * 0.6;
      const ring = g - Math.floor(g); // 0…1 across one growth line
      // Late wood: a darker band at the end of each line, its strength
      // fading in and out along the board.
      const lateAmt = 0.25 + fbm(cx * 0.06, g * 0.7, s + 29, 2) * 0.55;
      const late = smooth(0.55, 0.88, ring) * (1 - smooth(0.92, 1, ring)) * lateAmt;
      // Broad tone shifts along the board, and softer streaks a few mm
      // wide that run with the grain (the main look of sliced veneer).
      const broad = fbm(cx * 0.02, cy * 0.15, s + 11, 3);
      const streak = fbm(cx * 0.05, cy * 1.8, s + 37, 4);
      // Fibre: very fine streaks along the grain.
      const fibre = fbm(cx * 0.5, cy * 16, s + 17, 2);
      let t = 0.58 + (broad - 0.5) * 0.6 + (streak - 0.5) * 1.25 + (fibre - 0.5) * 0.45; // 0 dark … 1 light
      t -= late * 0.6;
      t = Math.min(1, Math.max(0, t));
      const lo = t < 0.5 ? w.dark : w.mid;
      const hi = t < 0.5 ? w.mid : w.light;
      const k = t < 0.5 ? t * 2 : (t - 0.5) * 2;
      let r = lo[0] + (hi[0] - lo[0]) * k;
      let gg = lo[1] + (hi[1] - lo[1]) * k;
      let b = lo[2] + (hi[2] - lo[2]) * k;
      // Pores: short dashes, long along the grain, densest in the
      // early wood of each line.
      const pn = noise(cx * 1.4, cy * 26, s + 23);
      const pth = 1 - w.pores;
      const pore = smooth(pth, Math.min(1, pth + 0.08), pn) * 0.55;
      r += (w.pore[0] - r) * pore;
      gg += (w.pore[1] - gg) * pore;
      b += (w.pore[2] - b) * pore;
      const i = (py * width + px) * 4;
      data[i] = r;
      data[i + 1] = gg;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }
  return { width, height, data };
}

/**
 * Where the pre-rendered wood tile of a finish is served. The tiles are
 * built from woodPixels() by scripts/image-variants.ts, so the browser
 * downloads a small image instead of computing ~460k texels (about a
 * second on a phone) when a wood frame is picked.
 */
export function woodTextureUrl(finish: FrameFinish): string {
  return `/textures/wood-${finish.hex.slice(1).toLowerCase()}.webp`;
}

const imageCache = new Map<string, Promise<HTMLImageElement | undefined>>();

/** The wood tile image of a finish (loaded once), for a WebGL texture. */
export function woodImage(finish: FrameFinish): Promise<HTMLImageElement | undefined> {
  if (!finish.wood) return Promise.resolve(undefined);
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

/** Start loading every wood tile, so picking a finish is instant. */
export function preloadWoodImages(): void {
  for (const f of FRAME_FINISHES) void woodImage(f);
}
