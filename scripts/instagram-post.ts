// Instagram job, run by GitHub Actions (.github/workflows/instagram.yml)
// twice a day at 07:00 and 19:00 Istanbul: posts the next poster in
// lib/social's order not yet on the account, as a Reel that also shows in
// the feed, then the same video as a story. Music can't be added through
// the API; the video has no audio track.
//
// It used to be a Vercel cron route. It runs as a script because the site
// is served by Cloudflare Workers, where ffmpeg and sharp can't run.
//
//   npx tsx scripts/instagram-post.ts          posts
//   npx tsx scripts/instagram-post.ts --dry    only reports what it would post
//
// Env:
//   META_ACCESS_TOKEN   system-user token with instagram_content_publish
//                       (a GitHub Actions secret; .env.local when run by hand).

import { readFileSync, existsSync } from "node:fs";
import { REEL_ORDER, nextReel, reelCaption, reelHead, renderReel } from "@/lib/social";

const GRAPH = "https://graph.facebook.com/v27.0";

// By hand, read the token from .env.local; in Actions it comes from the env.
if (!process.env.META_ACCESS_TOKEN && existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split("\n")) {
    const i = line.indexOf("=");
    if (i > 0 && line.slice(0, i) === "META_ACCESS_TOKEN") process.env.META_ACCESS_TOKEN = line.slice(i + 1);
  }
}

type Json = Record<string, unknown>;

async function graph(path: string, body?: Record<string, string>): Promise<Json> {
  const res = await fetch(`${GRAPH}/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `OAuth ${process.env.META_ACCESS_TOKEN}` },
    body: body ? new URLSearchParams(body) : undefined,
  });
  const json = (await res.json()) as Json;
  if (!res.ok || json.error) throw new Error(`Graph ${path}: ${JSON.stringify(json.error ?? json)}`);
  return json;
}

/** The Instagram account linked to the token's Facebook page. */
async function instagramId(): Promise<string> {
  const pages = (await graph("me/accounts?fields=instagram_business_account")) as {
    data?: { instagram_business_account?: { id: string } }[];
  };
  const id = pages.data?.find((p) => p.instagram_business_account)?.instagram_business_account?.id;
  if (!id) throw new Error("No Instagram account on the token's pages");
  return id;
}

/**
 * Creates a media container, uploads the video bytes to it and waits until
 * Instagram has processed the video. The bytes go up directly
 * (resumable upload): when Instagram fetched the same file from a URL it
 * failed with error 2207077, while a direct upload of it is processed.
 */
async function prepare(ig: string, video: Buffer, params: Record<string, string>): Promise<string> {
  const { id } = (await graph(`${ig}/media`, { ...params, upload_type: "resumable" })) as { id: string };
  const up = await fetch(`https://rupload.facebook.com/ig-api-upload/v27.0/${id}`, {
    method: "POST",
    headers: {
      Authorization: `OAuth ${process.env.META_ACCESS_TOKEN}`,
      offset: "0",
      file_size: String(video.length),
    },
    body: new Uint8Array(video),
  });
  if (!up.ok) throw new Error(`Upload ${id}: ${up.status} ${await up.text()}`);
  for (let i = 0; i < 40; i++) {
    const { status_code, status } = (await graph(`${id}?fields=status_code,status`)) as {
      status_code?: string;
      status?: string;
    };
    if (status_code === "FINISHED") return id;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`Container ${id}: ${status}`);
    await new Promise((r) => setTimeout(r, 5000));
  }
  throw new Error(`Container ${id} still not processed`);
}

/**
 * Publishes the video. Instagram now and then turns down an upload it accepts
 * a moment later, so preparing it gets three tries, each in a new container.
 * Publishing itself is never repeated: it could put the same post up twice.
 */
async function publish(ig: string, video: Buffer, params: Record<string, string>): Promise<string> {
  let id: string | undefined;
  for (let attempt = 1; !id; attempt++) {
    try {
      id = await prepare(ig, video, params);
    } catch (e) {
      if (attempt === 3) throw e;
      console.warn(`${params.media_type} attempt ${attempt} failed, trying again:`, e);
      await new Promise((r) => setTimeout(r, attempt * 30_000));
    }
  }
  const res = (await graph(`${ig}/media_publish`, { creation_id: id })) as { id: string };
  return res.id;
}

/** First caption lines of the account's posts, newest first, with the latest post's time. */
async function postedHeads(ig: string): Promise<{ heads: string[]; latest?: number }> {
  const heads: string[] = [];
  let latest: number | undefined;
  let url: string | undefined = `${ig}/media?fields=caption,timestamp&limit=100`;
  for (let page = 0; url && page < 10; page++) {
    const res = (await graph(url)) as {
      data?: { caption?: string; timestamp: string }[];
      paging?: { cursors?: { after?: string }; next?: string };
    };
    for (const m of res.data ?? []) {
      latest ??= Date.parse(m.timestamp);
      if (m.caption) heads.push(m.caption.split("\n")[0]);
    }
    const after = res.paging?.next ? res.paging.cursors?.after : undefined;
    url = after ? `${ig}/media?fields=caption,timestamp&limit=100&after=${after}` : undefined;
  }
  return { heads, latest };
}

async function main() {
  if (!process.env.META_ACCESS_TOKEN) throw new Error("META_ACCESS_TOKEN is not set");
  const dry = process.argv.includes("--dry");

  const ig = await instagramId();
  const { heads, latest } = await postedHeads(ig);
  const slug = nextReel(heads);
  if (dry) {
    const posted = new Set(heads);
    const upcoming = REEL_ORDER.filter((s) => !posted.has(reelHead(s))).slice(0, 10);
    console.log(JSON.stringify({ dry: true, slug, caption: reelCaption(slug), upcoming }, null, 2));
    return;
  }

  // Two Reels a day, 12 hours apart: a retried or doubled run must not post again.
  const known = new Set(REEL_ORDER.map(reelHead));
  if (latest && Date.now() - latest < 6 * 3600 * 1000 && heads[0] && known.has(heads[0])) {
    console.log(JSON.stringify({ skipped: "posted in the last 6 hours", last: heads[0] }));
    return;
  }

  const video = await renderReel(slug);
  const reel = await publish(ig, video, { media_type: "REELS", caption: reelCaption(slug), share_to_feed: "true" });
  const story = await publish(ig, video, { media_type: "STORIES" });
  console.log(JSON.stringify({ slug, reel, story }));
}

main().catch((e) => {
  console.error("instagram job", e);
  process.exit(1);
});
