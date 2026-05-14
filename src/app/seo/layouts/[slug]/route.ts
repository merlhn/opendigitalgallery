import { LAYOUTS } from "@/lib/layouts";

export const dynamic = "force-static";
export const revalidate = false;

export function generateStaticParams() {
  return Object.keys(LAYOUTS).map((slug) => ({ slug: `${slug}.svg` }));
}

function renderSvg(slug: string): string | null {
  const seed = LAYOUTS[slug];
  if (!seed) return null;
  const { wall, wallColor, items } = seed;

  const itemsSvg = items
    .map((it) => {
      const off = it.frameWidth + it.matWidth;
      const outerX = it.x - off;
      const outerY = it.y - off;
      const outerW = it.width + 2 * off;
      const outerH = it.height + 2 * off;
      const innerX = outerX + it.frameWidth;
      const innerY = outerY + it.frameWidth;
      const innerW = outerW - 2 * it.frameWidth;
      const innerH = outerH - 2 * it.frameWidth;
      return (
        `<rect x="${outerX}" y="${outerY}" width="${outerW}" height="${outerH}" fill="${it.frameColor}"/>` +
        `<rect x="${innerX}" y="${innerY}" width="${innerW}" height="${innerH}" fill="${it.matColor}"/>`
      );
    })
    .join("");

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wall.width} ${wall.height}" preserveAspectRatio="xMidYMid meet">` +
    `<rect width="${wall.width}" height="${wall.height}" fill="${wallColor}"/>` +
    itemsSvg +
    `</svg>`
  );
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const svg = renderSvg(slug.replace(/\.svg$/, ""));
  if (!svg) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
