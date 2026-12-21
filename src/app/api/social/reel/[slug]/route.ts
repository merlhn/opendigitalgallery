import { getPoster } from "@/lib/posters";
import { renderReel } from "@/lib/social";

// The Reels video of one poster (lib/social). Instagram downloads it from
// here when the daily job (/api/cron/instagram) creates the post.

export const maxDuration = 60;

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getPoster(slug)) return new Response("Not found", { status: 404 });
  const mp4 = await renderReel(slug);
  return new Response(new Uint8Array(mp4), {
    headers: {
      "Content-Type": "video/mp4",
      "Content-Length": String(mp4.length),
      "Cache-Control": "public, max-age=86400",
    },
  });
}
