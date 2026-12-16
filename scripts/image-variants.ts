// Pre-built image files, so no visitor waits for an on-demand resize.
//
//   1. Product-page poster: public/posters/<slug>/hero-<w>.{avif,webp}
//      at the widths in HERO_WIDTHS (see posterHeroSrcSet in lib/posters).
//      Skipped when the file is newer than its hero.jpg.
//   2. Frame wood: public/textures/wood-<hex>.webp, one tile per wood
//      finish, rendered from the specs in frameFinish.ts.
//
// Usage: npm run image-variants   (run after adding or replacing a poster;
// add-poster runs it for you). Commit the generated files.

import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { FRAME_FINISHES, woodPixels, woodTextureUrl } from "../src/app/[lang]/posters/[slug]/frameFinish.ts";
import { HERO_WIDTHS } from "../src/lib/posterVariants.ts";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const POSTERS = join(ROOT, "public/posters");
const TEXTURES = join(ROOT, "public/textures");
const force = process.argv.includes("--force");

const fresh = (out: string, src: string) =>
  !force && existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;

let made = 0;
for (const slug of readdirSync(POSTERS).sort()) {
  const src = join(POSTERS, slug, "hero.jpg");
  if (!existsSync(src)) continue;
  for (const w of HERO_WIDTHS) {
    const base = sharp(src).resize({ width: w, withoutEnlargement: true });
    const avif = join(POSTERS, slug, `hero-${w}.avif`);
    const webp = join(POSTERS, slug, `hero-${w}.webp`);
    if (!fresh(avif, src)) {
      await base.clone().avif({ quality: 55, effort: 6 }).toFile(avif);
      made++;
    }
    if (!fresh(webp, src)) {
      await base.clone().webp({ quality: 78, effort: 6 }).toFile(webp);
      made++;
    }
  }
}

mkdirSync(TEXTURES, { recursive: true });
const self = fileURLToPath(new URL("../src/app/[lang]/posters/[slug]/frameFinish.ts", import.meta.url));
for (const f of FRAME_FINISHES) {
  if (!f.wood) continue;
  const out = join(ROOT, "public", woodTextureUrl(f));
  if (fresh(out, self)) continue;
  const { width, height, data } = woodPixels(f.wood);
  await sharp(Buffer.from(data.buffer), { raw: { width, height, channels: 4 } })
    .webp({ quality: 92, effort: 6 })
    .toFile(out);
  made++;
}

console.log(`✓ image variants up to date (${made} written)`);
