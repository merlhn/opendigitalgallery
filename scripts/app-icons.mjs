// Raster icons made from src/app/icon.svg, for browsers and devices that
// do not take an SVG icon: src/app/favicon.ico (32 and 48 px),
// src/app/apple-icon.png and public/apple-touch-icon.png (180 px, white
// ground, as iOS shows no transparency) and public/icon-192.png /
// icon-512.png for the web manifest (src/app/manifest.ts).
//
// Usage: node scripts/app-icons.mjs   (after changing icon.svg; commit the files)
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const sharp = createRequire(import.meta.url)("sharp");
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(ROOT, "src/app/icon.svg"));

// The mark centred in a square of `size`, filling `fill` of it.
async function square(size, fill, background) {
  const inner = Math.round(size * fill);
  // The drawing leaves empty space under the mark; trim it so it sits centred.
  const trimmed = await sharp(svg, { density: 600 }).trim().png().toBuffer();
  const mark = await sharp(trimmed).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: mark, gravity: "centre" }])
    .png()
    .toBuffer();
}

const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };

// An .ico file holding PNG images (read by every current browser).
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(png.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((i) => i.png)]);
}

const out = (file, data) => {
  writeFileSync(join(ROOT, file), data);
  console.log(`${file}: ${data.length} bytes`);
};

out("src/app/favicon.ico", ico(await Promise.all([32, 48].map(async (size) => ({ size, png: await square(size, 0.94, CLEAR) })))));
const apple = await square(180, 0.68, WHITE);
out("src/app/apple-icon.png", apple);
out("public/apple-touch-icon.png", apple);
out("public/icon-192.png", await square(192, 0.68, WHITE));
out("public/icon-512.png", await square(512, 0.68, WHITE));
