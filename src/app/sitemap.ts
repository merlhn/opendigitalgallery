import { execSync } from "node:child_process";
import path from "node:path";
import type { MetadataRoute } from "next";
import { LAYOUTS } from "@/lib/layouts";
import { POSTERS } from "@/lib/posters";

const SITE_URL = "https://opendigitalgallery.com";
const PROJECT_ROOT = process.cwd();
const BUILD_TIME = new Date();

// Per-route last-modified timestamps come from `git log -1` on the page source.
// Falls back to build time when git history is unavailable (shallow clone, dev
// scratch file, etc.) so the sitemap never breaks.
function mtimeOf(routeSource: string): Date {
  try {
    const iso = execSync(
      `git log -1 --format=%cI -- "${path.join(PROJECT_ROOT, routeSource)}"`,
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    if (iso) return new Date(iso);
  } catch {
    // fall through to build time
  }
  return BUILD_TIME;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Each poster's last-modified comes from its own asset folder
  // (public/posters/{slug}) rather than the shared [slug]/page.tsx template,
  // so newer posters carry their real publish date instead of all collapsing
  // to the template's single commit date.
  const posterEntries = POSTERS.map((p) => ({
    url: `${SITE_URL}/posters/${p.slug}`,
    lastModified: mtimeOf(`public/posters/${p.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [`${SITE_URL}/posters/${p.slug}/hero.jpg`],
  }));

  // The hub lists every poster, so it's "modified" whenever the newest poster
  // landed — take the most recent of the page source and any poster.
  const postersHubLastMod = new Date(
    Math.max(
      mtimeOf("src/app/posters/page.tsx").getTime(),
      ...posterEntries.map((e) => e.lastModified.getTime()),
    ),
  );

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: mtimeOf("src/app/page.tsx"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/posters`,
      lastModified: postersHubLastMod,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posterEntries,
    {
      url: `${SITE_URL}/guides/how-to-plan-a-gallery-wall`,
      lastModified: mtimeOf("src/app/guides/how-to-plan-a-gallery-wall/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guides/gallery-wall-frames`,
      lastModified: mtimeOf("src/app/guides/gallery-wall-frames/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/seo/gallery-wall-frames-og.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/gallery-wall-above-couch`,
      lastModified: mtimeOf("src/app/ideas/gallery-wall-above-couch/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/gallery-wall-above-couch.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/living-room-gallery-wall`,
      lastModified: mtimeOf("src/app/ideas/living-room-gallery-wall/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/living-room-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/bedroom-gallery-wall`,
      lastModified: mtimeOf("src/app/ideas/bedroom-gallery-wall/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/bedroom-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/gallery-wall-above-bed`,
      lastModified: mtimeOf("src/app/ideas/gallery-wall-above-bed/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/gallery-wall-above-bed.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/staircase-gallery-wall`,
      lastModified: mtimeOf("src/app/ideas/staircase-gallery-wall/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/staircase-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/styles/vintage-gallery-wall`,
      lastModified: mtimeOf("src/app/styles/vintage-gallery-wall/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/vintage-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/styles/mirror-gallery-wall`,
      lastModified: mtimeOf("src/app/styles/mirror-gallery-wall/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/mirror-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/templates/gallery-wall-layouts`,
      lastModified: mtimeOf("src/app/templates/gallery-wall-layouts/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.8,
      images: Object.keys(LAYOUTS).map(
        (slug) => `${SITE_URL}/seo/layouts/${slug}.svg`,
      ),
    },
    {
      url: `${SITE_URL}/services/gallery-wall-design`,
      lastModified: mtimeOf("src/app/services/gallery-wall-design/page.tsx"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
