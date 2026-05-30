import type { WallItem, WallSize } from "./types";

// Each layout is a wall + items snapshot the user can seed into the
// designer with one click ("Try in designer" on the templates page).
// All items are EMPTY FRAMES (no src) — the user supplies the content
// later by drag-dropping uploads into each frame.

export type LayoutItem = Omit<WallItem, "id">;

export type LayoutSeed = {
  wall: WallSize;
  wallColor: string;
  items: LayoutItem[];
};

const WALL: WallSize = { width: 400, height: 250 };
const COLOR = "#FFFFFF";

// Three frame "weights" used across the templates. The slim profile
// reads as a tight architectural grid; the base profile is the default
// for most layouts; the thick profile gives the spotlight / anchor a
// physical heft so the lone piece earns the wall.
const slim = { rotation: 0, frameColor: "#1A1A1A", frameWidth: 2, matColor: "#FFFFFF", matWidth: 2 };
const base = { rotation: 0, frameColor: "#1A1A1A", frameWidth: 3, matColor: "#FFFFFF", matWidth: 4 };
const thick = { rotation: 0, frameColor: "#1A1A1A", frameWidth: 4, matColor: "#FFFFFF", matWidth: 5 };

// `x, y, w, h` describe the OUTER (frame + mat + image) rectangle —
// i.e. the visible footprint on the wall. WallItem stores the IMAGE
// (print) dimensions internally, with the chrome added OUTSIDE, so we
// inset by `off = frameWidth + matWidth` here to convert. Layouts can
// keep using outer numbers (which is how they were tuned visually)
// without each call site needing to know about the print-vs-outer
// split.
function f(
  x: number,
  y: number,
  w: number,
  h: number,
  style: typeof base = base
): LayoutItem {
  const off = style.frameWidth + style.matWidth;
  return {
    ...style,
    x: x + off,
    y: y + off,
    width: Math.max(10, w - 2 * off),
    height: Math.max(10, h - 2 * off),
  };
}

function tightGrid(
  cols: number,
  rows: number,
  fw: number,
  fh: number,
  gap: number
): LayoutItem[] {
  const items: LayoutItem[] = [];
  const totalW = cols * fw + (cols - 1) * gap;
  const totalH = rows * fh + (rows - 1) * gap;
  const startX = (WALL.width - totalW) / 2;
  const startY = (WALL.height - totalH) / 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      items.push(f(startX + c * (fw + gap), startY + r * (fh + gap), fw, fh, slim));
    }
  }
  return items;
}

// Two-line stagger (staircase) — primary 40×50 line ascending L→R, with
// a parallel 25×35 secondary line 30 cm above each primary frame's top.
function twoLineStagger(): LayoutItem[] {
  const items: LayoutItem[] = [];
  const primaryX = [30, 110, 190, 270];
  const primaryY = [170, 140, 110, 80];
  for (let i = 0; i < 4; i++) {
    items.push(f(primaryX[i], primaryY[i], 40, 50));
  }
  for (let i = 0; i < 4; i++) {
    const sx = primaryX[i] + (40 - 25) / 2; // centered above primary
    const sy = primaryY[i] - 30 - 35;
    items.push(f(sx, sy, 25, 35, slim));
  }
  return items;
}

// Single-line ascending (staircase) — 6 identical 28×36 frames at 35 cm
// centre-to-centre horizontal spacing, climbing the slope.
function singleLineAscending(): LayoutItem[] {
  const items: LayoutItem[] = [];
  const fw = 28;
  const fh = 36;
  const total = 5 * 35 + fw; // 203
  const startX = (WALL.width - total) / 2;
  const xs = Array.from({ length: 6 }, (_, i) => startX + i * 35);
  const ys = [200, 175, 150, 125, 100, 75];
  for (let i = 0; i < 6; i++) items.push(f(xs[i], ys[i], fw, fh));
  return items;
}

// Quick presets surfaced inside the Editor panel's empty state. Smaller
// + simpler than the templates page set — designed to give the user a
// frictionless first move (one click → a few centred frames).
export const PRESETS: Record<
  "single" | "sideBySide" | "stack" | "grid" | "triptych" | "asymmetric",
  LayoutItem[]
> = {
  single: [
    // "Curated" — 5-frame gallery wall, perfectly symmetric: a
    // floor-anchored tall portrait on the left, plus two identical
    // stacked columns (portrait above, square below) on the right.
    // All three columns share an 80 cm outer width, a common outer
    // top at y=38 and a common outer bottom at y=222 — top and
    // bottom rails the eye locks onto. 30 cm gutters, 50 cm side
    // margins, all centred on the 400 cm wall. The col 2/3 stacks
    // pair an outer 80×110 portrait with an outer 80×64 square,
    // 10 cm internal gap, which together rise to the same 184 cm
    // height the col 1 anchor occupies as a single piece.
    f(50, 23, 80, 184),    // F1 left: tall portrait anchor
    f(160, 23, 80, 110),   // F2 mid-top: portrait
    f(160, 143, 80, 64),   // F3 mid-bottom: square
    f(270, 23, 80, 110),   // F4 right-top: portrait
    f(270, 143, 80, 64),   // F5 right-bottom: square
  ],
  sideBySide: (() => {
    const fw = 70;
    const fh = 90;
    const gap = 10;
    const totalW = 2 * fw + gap;
    const startX = (WALL.width - totalW) / 2;
    const y = (WALL.height - fh) / 2;
    return [f(startX, y, fw, fh), f(startX + fw + gap, y, fw, fh)];
  })(),
  stack: (() => {
    const fw = 90;
    const fh = 70;
    const gap = 10;
    const totalH = 2 * fh + gap;
    const startY = (WALL.height - totalH) / 2;
    const x = (WALL.width - fw) / 2;
    return [f(x, startY, fw, fh), f(x, startY + fh + gap, fw, fh)];
  })(),
  grid: tightGrid(2, 2, 60, 70, 8),
  // Triptych — 3 frames in a line, centered. Maps to the website's
  // Horizontal triptych template but slightly enlarged so it reads well
  // in the editor preview grid.
  triptych: (() => {
    const fw = 50;
    const fh = 40;
    const gap = 8;
    const totalW = 3 * fw + 2 * gap;
    const startX = (WALL.width - totalW) / 2;
    const y = (WALL.height - fh) / 2;
    return [0, 1, 2].map((i) => f(startX + i * (fw + gap), y, fw, fh));
  })(),
  // Asymmetric anchor — large piece offset left + 3 satellites stacked
  // to its right. Maps to the website's Asymmetric anchor template.
  asymmetric: [
    f(110, 75, 60, 80), // anchor
    f(180, 50, 30, 40),
    f(180, 95, 30, 40),
    f(180, 140, 30, 40),
  ],
};

// Applied templates were tuned to read well in the small preview grid,
// which makes them land too small on the real 400×250 wall. Enlarge each
// seed by LAYOUT_SCALE around the group's centre, then re-centre the
// group on the wall. A couple of dense templates already fill the wall
// vertically, so the scale is capped per-layout to whatever still fits
// (with a small margin) instead of overflowing the wall edges.
const LAYOUT_SCALE = 1.5;

function scaleSeed(seed: LayoutSeed, scale = LAYOUT_SCALE): LayoutSeed {
  if (seed.items.length === 0) return seed;
  const { width: wallW, height: wallH } = seed.wall;

  // Outer bounding box — items store the IMAGE (print) rect, with the
  // frame + mat chrome sitting OUTSIDE, so include `off` on every edge.
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const it of seed.items) {
    const off = it.frameWidth + it.matWidth;
    minX = Math.min(minX, it.x - off);
    minY = Math.min(minY, it.y - off);
    maxX = Math.max(maxX, it.x + it.width + off);
    maxY = Math.max(maxY, it.y + it.height + off);
  }
  const bw = maxX - minX;
  const bh = maxY - minY;

  // Don't let the enlarged group spill past the wall (keep ~4% breathing
  // room on each axis). Most layouts are well under this and get the full
  // 1.5×; only the densest few get clamped down to a perfect fit.
  const fit = Math.min((wallW * 0.96) / bw, (wallH * 0.96) / bh);
  const s = Math.min(scale, fit);

  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const wallCx = wallW / 2;
  const wallCy = wallH / 2;

  // Scale frame size + spacing by `s` while keeping the frame/mat chrome
  // thickness physically constant (bigger prints, not chunkier frames).
  const items = seed.items.map((it) => {
    const off = it.frameWidth + it.matWidth;
    const outerX = wallCx + (it.x - off - cx) * s;
    const outerY = wallCy + (it.y - off - cy) * s;
    return {
      ...it,
      x: outerX + off,
      y: outerY + off,
      width: it.width * s,
      height: it.height * s,
    };
  });

  return { ...seed, items };
}

const RAW_LAYOUTS: Record<string, LayoutSeed> = {
  "tight-grid-2x3": {
    wall: WALL,
    wallColor: COLOR,
    items: tightGrid(3, 2, 30, 40, 5),
  },
  "tight-grid-3x3": {
    wall: WALL,
    wallColor: COLOR,
    items: tightGrid(3, 3, 28, 36, 4),
  },
  "salon-style": {
    wall: WALL,
    wallColor: COLOR,
    items: [
      f(140, 90, 50, 70), // anchor
      f(80, 20, 30, 40), // top-left medium
      f(200, 15, 30, 40), // top-right medium
      f(255, 70, 30, 40), // right medium
      f(80, 165, 25, 25, slim), // bottom-left small
      f(160, 165, 25, 25, slim), // bottom-mid small
      f(220, 165, 30, 40), // bottom-right medium
    ],
  },
  "asymmetric-anchor": {
    wall: WALL,
    wallColor: COLOR,
    items: [
      f(110, 75, 60, 80), // anchor offset to the left
      f(180, 50, 30, 40), // satellite — top
      f(180, 95, 30, 40), // satellite — mid
      f(180, 140, 30, 40), // satellite — bottom
    ],
  },
  spotlight: {
    wall: WALL,
    wallColor: COLOR,
    items: [f(150, 55, 100, 140, thick)],
  },
  "horizontal-triptych": {
    wall: WALL,
    wallColor: COLOR,
    items: [f(135, 110, 40, 30), f(180, 110, 40, 30), f(225, 110, 40, 30)],
  },
  "two-line-stagger": {
    wall: WALL,
    wallColor: COLOR,
    items: twoLineStagger(),
  },
  "single-line-ascending": {
    wall: WALL,
    wallColor: COLOR,
    items: singleLineAscending(),
  },
};

export const LAYOUTS: Record<string, LayoutSeed> = Object.fromEntries(
  Object.entries(RAW_LAYOUTS).map(([slug, seed]) => [slug, scaleSeed(seed)])
);
