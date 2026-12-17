// Frame wood tiles: public/textures/wood-<hex>.webp, one per finish in
// frameFinish.ts, made from photo scans of real wood veneer so the grain
// is real: Poly Haven's "Oak Veneer 01" and "American Walnut Veneer"
// (polyhaven.com/a/<id>, CC0), their 2k diffuse maps. The scans are not
// kept in the repo; download them again to re-run this.
//
// Each tile is a strip of the scan at its true scale (120 cm along the
// grain by 15 cm across, 16 px per cm, the size PosterPreview3D maps onto
// the mouldings), recoloured to the finish: every pixel keeps its
// brightness relative to the strip's median, around the finish's tone, so
// the grain, pores and figure stay as photographed while the body colour
// is exactly the swatch's.
//
// Usage: node --experimental-strip-types scripts/wood-textures.ts <dir>
// where <dir> holds oak_veneer_01_diff_2k.jpg and
// american_walnut_veneer_diff_2k.jpg. Commit the generated files.

import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { FRAME_FINISHES, WOOD_TILE_CM, woodTextureUrl, type WoodScan } from "../src/app/[lang]/posters/[slug]/frameFinish.ts";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = process.argv[2];
if (!dir) throw new Error("usage: wood-textures.ts <folder with the veneer scans>");

const PPC = 16; // texels per cm in the tile
const W = WOOD_TILE_CM.along * PPC;
const H = WOOD_TILE_CM.across * PPC;

// Per scan: its real size (cm, from Poly Haven), whether the grain runs
// vertically (then it is turned), where the strip starts across the grain
// (a fraction of the scan), picked where the grain runs straight, and how
// much to deepen the grain (1 = as scanned; the walnut scan is flat).
const SCANS: Record<WoodScan, { file: string; cm: number; vertical: boolean; at: number; contrast: number }> = {
  oak: { file: "oak_veneer_01_diff_2k.jpg", cm: 183, vertical: true, at: 0.12, contrast: 1 },
  walnut: { file: "american_walnut_veneer_diff_2k.jpg", cm: 100, vertical: false, at: 0.36, contrast: 2.2 },
};

for (const f of FRAME_FINISHES) {
  const scan = SCANS[f.scan];
  const img = sharp(join(dir, scan.file)).rotate(scan.vertical ? 90 : 0);
  const { width: sw = 0 } = await img.clone().metadata();
  const ppc = sw / scan.cm;
  // As much of the grain as the scan has (up to the tile's length), then
  // scaled to the tile; a scan shorter than 120 cm is stretched along the
  // grain only, which reads as longer growth lines.
  const along = Math.min(sw, Math.round(WOOD_TILE_CM.along * ppc));
  const across = Math.round(WOOD_TILE_CM.across * ppc);
  const top = Math.round(sw * scan.at);
  const { data } = await img
    .extract({ left: 0, top, width: along, height: across })
    .resize(W, H, { fit: "fill" })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const sorted = Uint8Array.from(data).sort();
  const median = sorted[sorted.length >> 1] || 1;
  const tone = [1, 3, 5].map((i) => parseInt(f.hex.slice(i, i + 2), 16));
  const out = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const k = Math.pow(data[i] / median, scan.contrast);
    for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.max(0, Math.min(255, Math.round(tone[c] * k)));
  }
  const file = join(ROOT, "public", woodTextureUrl(f));
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 90, effort: 6 }).toFile(file);
  console.log(`✓ ${f.name}: ${file}`);
}
