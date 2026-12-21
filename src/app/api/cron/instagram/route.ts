import { posterOfDay, reelCaption } from "@/lib/social";

// Daily Instagram job (vercel.json "crons"): posts the day's poster
// (lib/social) as a Reel that also shows in the feed, then the same video
// as a story. Music can't be added through the API; the video is silent.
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

/** Creates a media container, waits until Instagram has processed the video, publishes it. */
async function publish(ig: string, params: Record<string, string>): Promise<string> {
  const { id } = (await graph(`${ig}/media`, params)) as { id: string };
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

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const slug = posterOfDay(new Date());
  const caption = reelCaption(slug);
  const videoUrl = `${SITE}/api/social/reel/${slug}`;
  const dry = process.env.INSTAGRAM_AUTOPOST !== "on" || new URL(req.url).searchParams.has("dry");
  if (dry) return Response.json({ dry: true, slug, videoUrl, caption });

  try {
    const ig = await instagramId();

    // A retried run must not post the same poster twice: skip when one of
    // the last few posts already starts with today's first caption line.
    const firstLine = caption.split("\n")[0];
    const recent = (await graph(`${ig}/media?fields=caption,timestamp&limit=5`)) as {
      data?: { caption?: string; timestamp: string }[];
    };
    if (recent.data?.some((m) => m.caption?.startsWith(firstLine))) {
      return Response.json({ skipped: "already posted", slug });
    }

    const reel = await publish(ig, {
      media_type: "REELS",
      video_url: videoUrl,
      caption,
      share_to_feed: "true",
    });
    const story = await publish(ig, { media_type: "STORIES", video_url: videoUrl });
    return Response.json({ slug, reel, story });
  } catch (e) {
    console.error("instagram cron", slug, e);
    return Response.json({ slug, error: String(e) }, { status: 500 });
  }
}
