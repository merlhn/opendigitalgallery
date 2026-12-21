// Daily Instagram Reels: which poster goes out next, its caption,
// and its video. Server only (sharp and ffmpeg). Used by
// /api/social/reel/[slug] (the video Instagram fetches) and
// /api/cron/instagram (the daily job).

import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import sharp from "sharp";
import { POSTERS, getPoster, localizedPoster, type PosterCategory } from "@/lib/posters";
import { POSTER_STORIES } from "@/lib/posterStories";

const run = promisify(execFile);

// The binary ffmpeg-static downloads at install time for the build machine's
// platform (Linux on Vercel). Imported, the package resolves its path from
// the bundle's own folder, so the path is built from the project root;
// next.config.ts traces the file into the function.
const ffmpegPath = path.join(process.cwd(), "node_modules/ffmpeg-static/ffmpeg");

// ---------------------------------------------------------------- schedule

/** The first Reel. */
const FIRST = "now-is-now";
/** Posters never posted to Instagram. */
const NOT_POSTED = new Set(["how-long-is-now"]);
/** After FIRST, these categories go out first, in this order; then the rest. */
const CATEGORY_FIRST: PosterCategory[] = ["film-posters", "abstract-art"];

/** Small seeded PRNG, so the order is shuffled but the same on every run. */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Every poster with a story: FIRST, then the CATEGORY_FIRST categories one
 * after another, then the rest; shuffled within each group, in a fixed order.
 * The daily job posts the first one not yet on the account, so a missed day
 * skips no poster and the order starts with FIRST whenever posting begins.
 */
export const REEL_ORDER: string[] = (() => {
  const slugs = POSTERS.map((p) => p.slug)
    .filter((s) => POSTER_STORIES[s] && !NOT_POSTED.has(s) && s !== FIRST)
    .sort();
  const rand = mulberry32(20261222);
  for (let i = slugs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [slugs[i], slugs[j]] = [slugs[j], slugs[i]];
  }
  const rank = (slug: string) => {
    const i = CATEGORY_FIRST.indexOf(getPoster(slug)!.category);
    return i < 0 ? CATEGORY_FIRST.length : i;
  };
  return [FIRST, ...slugs.sort((a, b) => rank(a) - rank(b))];
})();

/**
 * The next poster to post, given the first caption lines already on the
 * account: the first in REEL_ORDER not among them. Once every poster has
 * gone out, the order starts again from the one posted longest ago.
 */
export function nextReel(postedHeads: string[]): string {
  const posted = new Set(postedHeads);
  const fresh = REEL_ORDER.find((s) => !posted.has(reelHead(s)));
  if (fresh) return fresh;
  // postedHeads is newest first: the last match is the oldest post.
  const ages = new Map(postedHeads.map((h, i) => [h, i]));
  return REEL_ORDER.reduce((a, b) => ((ages.get(reelHead(b)) ?? 0) > (ages.get(reelHead(a)) ?? 0) ? b : a));
}

/** First caption line: "Türkçe ad (Original)", or the title alone. */
export function reelHead(slug: string): string {
  const poster = getPoster(slug);
  if (!poster) throw new Error(`No poster ${slug}`);
  const text = localizedPoster(poster, "tr");
  return text.knownAs ? `${text.knownAs} (${text.title})` : text.title;
}

// ----------------------------------------------------------------- caption

const CATEGORY_TAGS: Record<PosterCategory, string[]> = {
  "famous-paintings": ["#sanatposteri", "#tabloposteri"],
  "film-posters": ["#filmposteri", "#sinema"],
  music: ["#müzikposteri", "#konserposteri"],
  sports: ["#sporposteri"],
  "cities-travel": ["#şehirposteri", "#seyahatposteri"],
  "abstract-art": ["#soyutsanat", "#sanatposteri"],
  typography: ["#tipografi", "#grafiktasarım"],
  culture: ["#vintageposter", "#grafiktasarım"],
  illustration: ["#illüstrasyon", "#sanatposteri"],
  "pop-art": ["#popart", "#sanatposteri"],
  "food-drink": ["#vintageposter", "#mutfakdekorasyonu"],
  "vintage-ads": ["#vintageposter", "#reklamposteri"],
  "botanical-nature": ["#botanikposter", "#sanatposteri"],
};

/** The person the poster is by, from the künye, as a hashtag. */
const PERSON_LABELS = ["Sanatçı", "Yönetmen", "Tasarım", "Tasarımcı"];

function hashtag(name: string): string | undefined {
  const tag = name
    .split(/[,;/]| ve /)[0]
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]/g, "");
  return tag.length >= 3 && !/bilinmiyor|anonim/.test(tag) ? `#${tag}` : undefined;
}

const CAPTION_MAX = 2200; // Instagram's limit

/**
 * "Türkçe ad (Original title)", the künye line, up to three paragraphs of
 * the poster's story, and hashtags. Paragraphs are dropped from the end
 * until the caption fits Instagram's limit.
 */
export function reelCaption(slug: string): string {
  const poster = getPoster(slug);
  const story = POSTER_STORIES[slug];
  if (!poster || !story) throw new Error(`No poster or story for ${slug}`);
  const text = localizedPoster(poster, "tr");

  const head = reelHead(slug);
  const person = story.kunye.find(([label]) => PERSON_LABELS.includes(label))?.[1];
  const tags = [
    ...new Set([person && hashtag(person), ...CATEGORY_TAGS[poster.category], "#duvardekorasyonu", "#opendigitalgallery"]),
  ].filter(Boolean);

  const paragraphs = story.paragraphs.slice(0, 3);
  for (;;) {
    const caption = [head, text.tileCaption].join("\n") + "\n\n" + [...paragraphs, tags.join(" ")].join("\n\n");
    if (caption.length <= CAPTION_MAX || paragraphs.length === 1) return caption.slice(0, CAPTION_MAX);
    paragraphs.pop();
  }
}

// ------------------------------------------------------------------- video

const W = 1080;
const H = 1920;
const SECONDS = 9;

// Where the whole poster must sit so nothing of it is hidden: below the
// Reels header (account name, top ~250 px), above the caption and buttons
// (bottom ~470 px), clear of the like/comment column on the right, and
// inside the 1080 × 1440 middle band the profile grid shows.
const SAFE = { left: 90, top: 260, width: 900, height: 1190 };

/** The black frame of the product page (lib/frames: siyah), seen straight on. */
const FRAME_HEX = "#292929";
const WOOD_TILE = "public/textures/wood-292929.webp"; // 120 × 15 cm, grain along x

let woodPng: Promise<string> | undefined;
/** The black wood tile as a PNG data URI (librsvg reads PNG, not WebP). */
function woodDataUri(): Promise<string> {
  woodPng ??= sharp(path.join(process.cwd(), WOOD_TILE))
    .png()
    .toBuffer()
    .then((b) => `data:image/png;base64,${b.toString("base64")}`);
  return woodPng;
}

/**
 * The poster in the site's black wooden frame, hung on a white wall and
 * seen straight on: four mitred mouldings with the wood grain, light from
 * above (lit top, darker bottom edge), the shadow the frame casts on the
 * wall, and the mouldings' shadow on the print set back inside it.
 */
async function reelFrame(slug: string): Promise<Buffer> {
  const sheet = sharp(path.join(process.cwd(), "public/posters", slug, "hero.jpg"));
  const { width = 1, height = 1 } = await sheet.metadata();

  // Moulding: 1 cm on a print about 45 cm across its short side.
  const rough = Math.min(SAFE.width / width, SAFE.height / height);
  const m = Math.max(14, Math.round((Math.min(width, height) * rough) / 45));
  const scale = Math.min((SAFE.width - 2 * m) / width, (SAFE.height - 2 * m) / height);
  const pw = Math.round(width * scale);
  const ph = Math.round(height * scale);
  const ow = pw + 2 * m;
  const oh = ph + 2 * m;
  const ox = SAFE.left + Math.round((SAFE.width - ow) / 2);
  const oy = SAFE.top + Math.round((SAFE.height - oh) / 2);
  const px = ox + m;
  const py = oy + m;

  const wood = await woodDataUri();
  const tw = 120 * m; // tile size at 1 cm = m px
  const th = 15 * m;
  const r = ox + ow;
  const b = oy + oh;
  const pr = px + pw;
  const pb = py + ph;

  // Wall shadows and the four mouldings, drawn under the print.
  const back = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="near" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="4"/></filter>
      <pattern id="woodH" patternUnits="userSpaceOnUse" width="${tw}" height="${th}">
        <image href="${wood}" width="${tw}" height="${th}" preserveAspectRatio="none"/>
      </pattern>
      <pattern id="woodV" patternUnits="userSpaceOnUse" width="${tw}" height="${th}" patternTransform="rotate(90)">
        <image href="${wood}" width="${tw}" height="${th}" preserveAspectRatio="none"/>
      </pattern>
    </defs>
    <rect x="${ox + 4}" y="${oy + 26}" width="${ow}" height="${oh}" fill="rgba(0,0,0,0.20)" filter="url(#soft)"/>
    <rect x="${ox + 1}" y="${oy + 6}" width="${ow}" height="${oh}" fill="rgba(0,0,0,0.30)" filter="url(#near)"/>
    <rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="${FRAME_HEX}"/>
    <polygon points="${ox},${oy} ${r},${oy} ${pr},${py} ${px},${py}" fill="url(#woodH)"/>
    <polygon points="${ox},${b} ${r},${b} ${pr},${pb} ${px},${pb}" fill="url(#woodH)"/>
    <polygon points="${ox},${oy} ${px},${py} ${px},${pb} ${ox},${b}" fill="url(#woodV)"/>
    <polygon points="${r},${oy} ${pr},${py} ${pr},${pb} ${r},${b}" fill="url(#woodV)"/>
    <polygon points="${ox},${oy} ${r},${oy} ${pr},${py} ${px},${py}" fill="rgba(255,255,255,0.10)"/>
    <polygon points="${ox},${oy} ${px},${py} ${px},${pb} ${ox},${b}" fill="rgba(255,255,255,0.04)"/>
    <polygon points="${r},${oy} ${pr},${py} ${pr},${pb} ${r},${b}" fill="rgba(0,0,0,0.12)"/>
    <polygon points="${ox},${b} ${r},${b} ${pr},${pb} ${px},${pb}" fill="rgba(0,0,0,0.22)"/>
    <line x1="${ox}" y1="${oy + 0.5}" x2="${r}" y2="${oy + 0.5}" stroke="rgba(255,255,255,0.18)"/>
  </svg>`;

  // The mouldings' shadow on the print, deepest under the top one.
  const s = Math.round(m * 1.2);
  const inner = `<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}">
    <defs>
      <linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
      <linearGradient id="l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
      <linearGradient id="rr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.14"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
      <linearGradient id="bb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.08"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="${pw}" height="${s}" fill="url(#t)"/>
    <rect width="${Math.round(s * 0.8)}" height="${ph}" fill="url(#l)"/>
    <rect x="${pw - Math.round(s * 0.8)}" width="${Math.round(s * 0.8)}" height="${ph}" fill="url(#rr)"/>
    <rect y="${ph - Math.round(s * 0.5)}" width="${pw}" height="${Math.round(s * 0.5)}" fill="url(#bb)"/>
    <rect x="0.5" y="0.5" width="${pw - 1}" height="${ph - 1}" fill="none" stroke="rgba(0,0,0,0.35)"/>
  </svg>`;

  return sharp({ create: { width: W, height: H, channels: 3, background: "#FFFFFF" } })
    .composite([
      { input: Buffer.from(back), left: 0, top: 0 },
      { input: await sheet.resize(pw, ph, { kernel: "lanczos3" }).toBuffer(), left: px, top: py },
      { input: Buffer.from(inner), left: px, top: py },
    ])
    .png()
    .toBuffer();
}

/**
 * 9-second 1080 × 1920 MP4 of the poster: the whole sheet centred in the
 * Reels safe area, framed on a white wall, standing still, with a silent audio track
 * (Instagram's Reels spec expects AAC audio).
 */
export async function renderReel(slug: string): Promise<Buffer> {
  const dir = await mkdtemp(path.join(tmpdir(), "reel-"));
  try {
    const src = path.join(dir, "frame.png");
    const out = path.join(dir, "reel.mp4");
    await sharp(await reelFrame(slug)).toFile(src);
    await run(ffmpegPath, [
      "-y",
      "-loop", "1", "-framerate", "30", "-i", src,
      "-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000",
      "-t", String(SECONDS),
      "-vf", "format=yuv420p",
      "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-tune", "stillimage",
      "-c:a", "aac", "-b:a", "128k",
      "-movflags", "+faststart",
      "-shortest",
      out,
    ]);
    return await readFile(out);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
