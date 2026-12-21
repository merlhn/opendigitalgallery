import { REEL_ORDER, nextReel, reelCaption, reelHead, renderReel } from "@/lib/social";

// Instagram job, twice a day at 07:00 and 19:00 Istanbul (vercel.json
// "crons"; Hobby allows each cron once a day, so there are two): posts the next poster in
// lib/social's order not yet on the account, as a Reel that also shows in the feed, then the same video
// as a story. Music can't be added through the API; the video has no audio track.
//
// Env:
//   CRON_SECRET         Vercel sends it as "Authorization: Bearer …"; any
//                       other caller is refused.
//   META_ACCESS_TOKEN   system-user token with instagram_content_publish.
//   INSTAGRAM_AUTOPOST  must be "on" to publish. Otherwise the job only
//                       reports what it would post (a dry run).
// ?dry=1 forces a dry run even when autopost is on.

export const maxDuration = 300;

const SITE = "https://opendigitalgallery.com";
const GRAPH = "https://graph.facebook.com/v27.0";

type Json = Record<string, unknown>;

async function graph(path: string, body?: Record<string, string>): Promise<Json> {
  const res = await fetch(`${GRAPH}/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `OAuth ${process.env.META_ACCESS_TOKEN}` },
    body: body ? new URLSearchParams(body) : undefined,
    cache: "no-store",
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
 * Creates a media container, uploads the video bytes to it, waits until
 * Instagram has processed the video, publishes it. The bytes go up directly
 * (resumable upload): when Instagram fetched the same file from our URL it
 * failed with error 2207077, while a direct upload of it is processed.
 */
async function publish(ig: string, video: Buffer, params: Record<string, string>): Promise<string> {
  const { id } = (await graph(`${ig}/media`, { ...params, upload_type: "resumable" })) as { id: string };
  const up = await fetch(`https://rupload.facebook.com/ig-api-upload/v27.0/${id}`, {
    method: "POST",
    headers: {
      Authorization: `OAuth ${process.env.META_ACCESS_TOKEN}`,
      offset: "0",
      file_size: String(video.length),
    },
    body: new Uint8Array(video),
    cache: "no-store",
  });
  if (!up.ok) throw new Error(`Upload ${id}: ${up.status} ${await up.text()}`);
  for (let i = 0; i < 40; i++) {
    const { status_code, status } = (await graph(`${id}?fields=status_code,status`)) as {
      status_code?: string;
      status?: string;
    };
    if (status_code === "FINISHED") break;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`Container ${id}: ${status}`);
    if (i === 39) throw new Error(`Container ${id} still ${status_code}`);
    await new Promise((r) => setTimeout(r, 5000));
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

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const dry = process.env.INSTAGRAM_AUTOPOST !== "on" || new URL(req.url).searchParams.has("dry");

  let slug = "";
  try {
    const ig = await instagramId();
    const { heads, latest } = await postedHeads(ig);
    slug = nextReel(heads);
    const caption = reelCaption(slug);
    const videoUrl = `${SITE}/api/social/reel/${slug}`;
    if (dry) {
      const posted = new Set(heads);
      const upcoming = REEL_ORDER.filter((s) => !posted.has(reelHead(s))).slice(0, 30);
      return Response.json({ dry: true, slug, videoUrl, caption, upcoming });
    }

    // Two Reels a day, 12 hours apart: a retried or doubled run must not post again.
    const known = new Set(REEL_ORDER.map(reelHead));
    if (latest && Date.now() - latest < 6 * 3600 * 1000 && heads[0] && known.has(heads[0])) {
      return Response.json({ skipped: "posted in the last 6 hours", last: heads[0] });
    }

    const video = await renderReel(slug);
    const reel = await publish(ig, video, { media_type: "REELS", caption, share_to_feed: "true" });
    const story = await publish(ig, video, { media_type: "STORIES" });
    return Response.json({ slug, reel, story });
  } catch (e) {
    console.error("instagram cron", slug, e);
    return Response.json({ slug, error: String(e) }, { status: 500 });
  }
}
