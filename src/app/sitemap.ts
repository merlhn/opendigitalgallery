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

type EntryOpts = {
  changeFrequency: "weekly" | "monthly";
  priority: number;
  images?: string[];
};

// Every page is bilingual: English at the unprefixed root and Turkish under
// /tr. Emit both URLs, each cross-linked with hreflang alternates so Google
// pairs them. routePath is the unprefixed route ("/", "/posters/winter-people").
function bilingual(
  routePath: string,
  lastModified: Date,
  opts: EntryOpts,
): MetadataRoute.Sitemap {
  const enUrl = `${SITE_URL}${routePath}`;
  const trUrl = `${SITE_URL}${routePath === "/" ? "/tr" : `/tr${routePath}`}`;
  const languages = { en: enUrl, tr: trUrl };
  const base = {
    lastModified,
    changeFrequency: opts.changeFrequency,
    priority: opts.priority,
    alternates: { languages },
    ...(opts.images ? { images: opts.images } : {}),
  };
  return [
    { url: enUrl, ...base },
    { url: trUrl, ...base },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Each poster's last-modified comes from its own asset folder
  // (public/posters/{slug}) rather than the shared [slug]/page.tsx template.
  const posterLastMod = new Map(
    POSTERS.map((p) => [p.slug, mtimeOf(`public/posters/${p.slug}`)]),
  );

  // The hub lists every poster, so it's "modified" whenever the newest landed.
  const postersHubLastMod = new Date(
    Math.max(
      mtimeOf("src/app/[lang]/posters/page.tsx").getTime(),
      ...[...posterLastMod.values()].map((d) => d.getTime()),
    ),
  );

  return [
    ...bilingual("/", mtimeOf("src/app/[lang]/page.tsx"), {
      changeFrequency: "weekly",
      priority: 1,
    }),
    ...bilingual("/posters", postersHubLastMod, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...POSTERS.flatMap((p) =>
      bilingual(`/posters/${p.slug}`, posterLastMod.get(p.slug)!, {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/posters/${p.slug}/hero.jpg`],
      }),
    ),
    ...bilingual(
      "/guides/how-to-plan-a-gallery-wall",
      mtimeOf("src/app/[lang]/guides/how-to-plan-a-gallery-wall/page.tsx"),
      { changeFrequency: "monthly", priority: 0.8 },
    ),
    ...bilingual(
      "/guides/gallery-wall-frames",
      mtimeOf("src/app/[lang]/guides/gallery-wall-frames/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.8,
        images: [`${SITE_URL}/seo/gallery-wall-frames-og.jpg`],
      },
    ),
    ...bilingual(
      "/ideas/gallery-wall-above-couch",
      mtimeOf("src/app/[lang]/ideas/gallery-wall-above-couch/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/seo/gallery-wall-above-couch.jpg`],
      },
    ),
    ...bilingual(
      "/ideas/living-room-gallery-wall",
      mtimeOf("src/app/[lang]/ideas/living-room-gallery-wall/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/seo/living-room-gallery-wall.jpg`],
      },
    ),
    ...bilingual(
      "/ideas/bedroom-gallery-wall",
      mtimeOf("src/app/[lang]/ideas/bedroom-gallery-wall/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/seo/bedroom-gallery-wall.jpg`],
      },
    ),
    ...bilingual(
      "/ideas/gallery-wall-above-bed",
      mtimeOf("src/app/[lang]/ideas/gallery-wall-above-bed/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/seo/gallery-wall-above-bed.jpg`],
      },
    ),
    ...bilingual(
      "/ideas/staircase-gallery-wall",
      mtimeOf("src/app/[lang]/ideas/staircase-gallery-wall/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/seo/staircase-gallery-wall.jpg`],
      },
    ),
    ...bilingual(
      "/styles/vintage-gallery-wall",
      mtimeOf("src/app/[lang]/styles/vintage-gallery-wall/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/seo/vintage-gallery-wall.jpg`],
      },
    ),
    ...bilingual(
      "/styles/mirror-gallery-wall",
      mtimeOf("src/app/[lang]/styles/mirror-gallery-wall/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}/seo/mirror-gallery-wall.jpg`],
      },
    ),
    ...bilingual(
      "/templates/gallery-wall-layouts",
      mtimeOf("src/app/[lang]/templates/gallery-wall-layouts/page.tsx"),
      {
        changeFrequency: "monthly",
        priority: 0.8,
        images: Object.keys(LAYOUTS).map(
          (slug) => `${SITE_URL}/seo/layouts/${slug}.svg`,
        ),
      },
    ),
    ...bilingual(
      "/services/gallery-wall-design",
      mtimeOf("src/app/[lang]/services/gallery-wall-design/page.tsx"),
      { changeFrequency: "monthly", priority: 0.9 },
    ),
  ];
}
