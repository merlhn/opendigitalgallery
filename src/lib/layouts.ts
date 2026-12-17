import type { WallItem, WallSize } from "./types";
import { DEFAULT_FRAME_HEX } from "./frames";

// Quick layout presets for the Wall Editor's empty state. Every item is an
// EMPTY FRAME (no src) — the user fills them later by drag-dropping uploads
// into each frame.

type LayoutItem = Omit<WallItem, "id">;

const WALL: WallSize = { width: 400, height: 250 };

// Two frame "weights". The slim profile reads as a tight architectural
// grid; the base profile is the default.
const slim = { rotation: 0, frameColor: DEFAULT_FRAME_HEX, frameWidth: 2, matColor: "#FFFFFF", matWidth: 2 };
const base = { rotation: 0, frameColor: DEFAULT_FRAME_HEX, frameWidth: 3, matColor: "#FFFFFF", matWidth: 4 };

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

// Quick presets surfaced inside the Editor panel's empty state — designed
// to give the user a frictionless first move (one click → a few centred
// frames).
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
