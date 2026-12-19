// Pre-built image files, so no visitor waits for an on-demand resize.
//
//   1. Product-page poster: public/posters/<slug>/hero-<w>.{avif,webp}
//      at the widths in HERO_WIDTHS (see posterHeroSrcSet in lib/posters).
//   2. Cards and thumbnails: tile-<w>.avif (TILE_WIDTHS) and one WebP.
//   3. The home page's main photo, in public/hero.
//   (Frame wood tiles come from scripts/wood-textures.ts.)
//
// A file newer than its source is skipped.
//
// Usage: npm run image-variants   (run after adding or replacing a poster;
// add-poster runs it for you). Commit the generated files.

import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { HERO_WIDTHS, HOME_HERO, HOME_HERO_WIDTHS, TILE_WEBP_WIDTH, TILE_WIDTHS } from "../src/lib/posterVariants.ts";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const POSTERS = join(ROOT, "public/posters");
const force = process.argv.includes("--force");

const fresh = (out: string, src: string) =>
  !force && existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;

// The encoder uses every core for one image; a few images at a time keeps
// them busy without flooding memory.
const JOBS = 3;

type Variant = { src: string; out: string; width: number; format: "avif" | "webp"; quality: number };
const variants: Variant[] = [];

for (const slug of readdirSync(POSTERS).sort()) {
  const src = join(POSTERS, slug, "hero.jpg");
  if (!existsSync(src)) continue;
  const add = (name: string, width: number, format: "avif" | "webp", quality: number) =>
    variants.push({ src, out: join(POSTERS, slug, `${name}-${width}.${format}`), width, format, quality });
  for (const w of HERO_WIDTHS) {
    add("hero", w, "avif", 55);
    add("hero", w, "webp", 78);
  }
  for (const w of TILE_WIDTHS) add("tile", w, "avif", 45);
  add("tile", TILE_WEBP_WIDTH, "webp", 75);
}

const home = join(ROOT, "public/hero", HOME_HERO);
for (const w of HOME_HERO_WIDTHS) {
  variants.push({ src: `${home}.jpg`, out: `${home}-${w}.avif`, width: w, format: "avif", quality: 55 });
  variants.push({ src: `${home}.jpg`, out: `${home}-${w}.webp`, width: w, format: "webp", quality: 78 });
}

const todo = variants.filter((v) => !fresh(v.out, v.src));
let next = 0;
await Promise.all(
  Array.from({ length: JOBS }, async () => {
    while (next < todo.length) {
      const { src, out, width, format, quality } = todo[next++];
      const image = sharp(src).resize({ width, withoutEnlargement: true });
      await (format === "avif" ? image.avif({ quality, effort: 6 }) : image.webp({ quality, effort: 6 })).toFile(out);
    }
  }),
);
const made = todo.length;

console.log(`✓ image variants up to date (${made} written)`);
