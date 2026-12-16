#!/usr/bin/env node
// Interactive poster ingestion script.
//
// What it does:
//   1. Prompts for the master PNG filename (in /Poster, gitignored).
//   2. Asks for slug, title, description, tileCaption, alt
//      (slug + title are auto-suggested from the filename).
//   3. Generates the three image variants the site expects:
//        public/posters/<slug>/hero.jpg   1500-max  q=72  ~400 KB
//        public/posters/<slug>/tile.jpg    900-max  q=80  ~200 KB
//        public/posters/<slug>/og.jpg     1200x630  q=85  ~270 KB
//      then runs `npm run image-variants` for the product-page
//      hero-<w>.avif / .webp files.
//   4. Appends a typed POSTERS[] entry to src/lib/posters.ts with the
//      standard three print sizes (70x100, 50x70, 30x40) and the
//      master's native pixel dimensions copied into digitalPixels.
//
// Usage:
//   node scripts/add-poster.mjs
//   bun run add-poster              (after wiring the package.json script)
//
// Requires `sips` (macOS native; no extra npm deps).

import {
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
} from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import readline from "node:readline/promises";
import { stdin as input, stdout as output, exit } from "node:process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const MASTER_DIR = join(ROOT, "Poster");
const PUBLIC_POSTERS = join(ROOT, "public/posters");
const POSTERS_FILE = join(ROOT, "src/lib/posters.ts");

const q = (s) => `"${String(s).replace(/"/g, '\\"')}"`;

function fail(msg) {
  console.error(`✗ ${msg}`);
  exit(1);
}

function getDims(p) {
  const out = execSync(`sips -g pixelWidth -g pixelHeight ${q(p)}`).toString();
  const w = out.match(/pixelWidth:\s*(\d+)/)?.[1];
  const h = out.match(/pixelHeight:\s*(\d+)/)?.[1];
  if (!w || !h) fail(`Couldn't read dimensions from ${p}`);
  return { width: Number(w), height: Number(h) };
}

async function main() {
  if (!existsSync(MASTER_DIR)) fail(`Master folder missing: ${MASTER_DIR}`);
  if (!existsSync(POSTERS_FILE)) fail(`Catalog missing: ${POSTERS_FILE}`);

  const rl = readline.createInterface({ input, output });
  const ask = async (label, fallback = "") => {
    const hint = fallback ? ` [${fallback}]` : "";
    const a = (await rl.question(`${label}${hint}: `)).trim();
    return a || fallback;
  };

  // 1. Master filename ------------------------------------------------------
  const masterName = await ask("Master filename in /Poster (e.g. Summer People.png)");
  if (!masterName) {
    rl.close();
    fail("Master filename required");
  }
  const masterPath = join(MASTER_DIR, masterName);
  if (!existsSync(masterPath)) {
    rl.close();
    fail(`Not found: ${masterPath}`);
  }

  // 2. Derive slug + title --------------------------------------------------
  const baseTitle = masterName.replace(/\.(png|jpe?g|webp|tiff?)$/i, "");
  const defaultSlug = baseTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const slug = await ask("Slug", defaultSlug);
  const title = await ask("Title", baseTitle);

  const outDir = join(PUBLIC_POSTERS, slug);
  if (existsSync(outDir)) {
    rl.close();
    fail(`Slug already exists in public/posters: ${slug}`);
  }
  if (
    readFileSync(POSTERS_FILE, "utf8").includes(`slug: "${slug}"`)
  ) {
    rl.close();
    fail(`Slug already present in src/lib/posters.ts: ${slug}`);
  }

  // 3. Content fields -------------------------------------------------------
  const description = await ask("Description (one paragraph)");
  const tileCaption = await ask("Tile caption (one line)");
  const alt = await ask("Alt text (descriptive sentence)");

  rl.close();

  if (!description || !tileCaption || !alt) {
    fail("description, tileCaption, and alt are all required");
  }

  // 4. Generate variants ----------------------------------------------------
  console.log(`\n• Generating image variants → ${outDir}`);
  mkdirSync(outDir, { recursive: true });

  const heroPath = join(outDir, "hero.jpg");
  const tilePath = join(outDir, "tile.jpg");
  const ogPath = join(outDir, "og.jpg");
  const wideTmp = `/tmp/og-wide-${slug}.jpg`;

  try {
    execSync(
      `sips -s format jpeg -s formatOptions 72 -Z 1500 ${q(masterPath)} --out ${q(heroPath)}`,
      { stdio: "ignore" }
    );
    execSync(
      `sips -s format jpeg -s formatOptions 80 -Z 900 ${q(masterPath)} --out ${q(tilePath)}`,
      { stdio: "ignore" }
    );
    execSync(
      `sips -s format jpeg -s formatOptions 85 --resampleWidth 1200 ${q(masterPath)} --out ${q(wideTmp)}`,
      { stdio: "ignore" }
    );
    execSync(`sips -c 630 1200 ${q(wideTmp)} --out ${q(ogPath)}`, {
      stdio: "ignore",
    });
    execSync(`rm -f ${q(wideTmp)}`);
  } catch (err) {
    fail(`sips failed: ${err.message}`);
  }

  const hero = getDims(heroPath);
  const tile = getDims(tilePath);
  const og = getDims(ogPath);
  const master = getDims(masterPath);

  console.log(`  hero ${hero.width}×${hero.height}`);
  console.log(`  tile ${tile.width}×${tile.height}`);
  console.log(`  og   ${og.width}×${og.height}`);

  // Pre-built product-page files (hero-<w>.avif / .webp).
  try {
    execSync("npm run -s image-variants", { cwd: ROOT, stdio: "inherit" });
  } catch (err) {
    fail(`image-variants failed: ${err.message}`);
  }

  // 5. Append catalog entry -------------------------------------------------
  const entry =
    `  {\n` +
    `    slug: ${JSON.stringify(slug)},\n` +
    `    title: ${JSON.stringify(title)},\n` +
    `    description:\n` +
    `      ${JSON.stringify(description)},\n` +
    `    tileCaption: ${JSON.stringify(tileCaption)},\n` +
    `    sizes: [\n` +
    `      { widthCm: 70, heightCm: 100, label: "70 × 100 cm" },\n` +
    `      { widthCm: 50, heightCm: 70, label: "50 × 70 cm" },\n` +
    `      { widthCm: 30, heightCm: 40, label: "30 × 40 cm" },\n` +
    `    ],\n` +
    `    digitalPixels: { width: ${master.width}, height: ${master.height} },\n` +
    `    alt:\n` +
    `      ${JSON.stringify(alt)},\n` +
    `  },\n`;

  const src = readFileSync(POSTERS_FILE, "utf8");
  const arrStart = src.indexOf("export const POSTERS: Poster[] = [");
  if (arrStart < 0) fail("POSTERS declaration not found in src/lib/posters.ts");
  const closeIdx = src.indexOf("];", arrStart);
  if (closeIdx < 0) fail("POSTERS array close not found in src/lib/posters.ts");

  const updated = src.slice(0, closeIdx) + entry + src.slice(closeIdx);
  writeFileSync(POSTERS_FILE, updated, "utf8");

  // 6. Summary --------------------------------------------------------------
  console.log(`\n✓ Catalog updated  → src/lib/posters.ts`);
  console.log(`✓ Images written   → public/posters/${slug}/`);
  console.log(`\nPreview:  bun dev → http://localhost:3000/posters/${slug}`);
  console.log(`Ship:     git add . && git commit -m "Add ${title} poster"`);
}

main().catch((e) => {
  console.error(e);
  exit(1);
});
