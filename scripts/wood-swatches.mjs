// Small swatches of the frame wood tiles, for the colour buttons on the
// product page: public/textures/swatch-<hex>.webp, cut from the tile
// (public/textures/wood-<hex>.webp, scripts/wood-textures.ts) where the
// buttons used to show it. A button is 14 px wide, so the page no longer
// downloads the full 1920 px tiles just to draw them.
//
// Usage: node scripts/wood-swatches.mjs   (after wood-textures.ts; commit the files)
import { readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const sharp = createRequire(import.meta.url)("sharp");
const DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "textures");
const SIZE = 56; // 14 CSS px at 4x

for (const file of readdirSync(DIR).filter((f) => /^wood-[0-9a-f]{6}\.webp$/.test(f))) {
  const img = sharp(join(DIR, file));
  const { width = 0, height = 0 } = await img.metadata();
  // The quarter of the tile the buttons showed: 30 % along the grain.
  const w = Math.round(width / 4);
  const left = Math.round((width - w) * 0.3);
  const out = join(DIR, file.replace("wood-", "swatch-"));
  const info = await img.extract({ left, top: 0, width: w, height }).resize(SIZE, SIZE, { fit: "fill" }).webp({ quality: 82 }).toFile(out);
  console.log(`${out}: ${info.size} bytes`);
}
