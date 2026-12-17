import { execSync } from "node:child_process";
import path from "node:path";
import type { MetadataRoute } from "next";
import { POSTERS, POSTER_CATEGORY_ORDER, posterImage } from "@/lib/posters";
import { LEGAL_PAGES } from "@/lib/legal";
import { FRAMES } from "@/lib/frames";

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

// The site is Turkish-only, served unprefixed at the root.
function entry(
  routePath: string,
  lastModified: Date,
  opts: EntryOpts,
): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}${routePath}`,
      lastModified,
      changeFrequency: opts.changeFrequency,
      priority: opts.priority,
      ...(opts.images ? { images: opts.images } : {}),
    },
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

  const categoryTemplateLastMod = mtimeOf("src/app/[lang]/posters/c/[category]/page.tsx");
  const legalLastMod = mtimeOf("src/lib/legal.ts");

  return [
    ...entry("/", mtimeOf("src/app/[lang]/page.tsx"), {
      changeFrequency: "weekly",
      priority: 1,
    }),
    ...entry("/posters", postersHubLastMod, {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...entry("/kategoriler", mtimeOf("src/app/[lang]/kategoriler/page.tsx"), {
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...entry("/cerceveler", mtimeOf("src/app/[lang]/cerceveler/page.tsx"), {
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...FRAMES.flatMap((f) =>
      entry(`/cerceveler/${f.slug}`, mtimeOf("src/lib/frames.ts"), {
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    ...entry("/fotografini-bastir", mtimeOf("src/components/custom/PhotoPrint.tsx"), {
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...entry("/hediye", mtimeOf("src/components/gifts/GiftGuide.tsx"), {
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...entry("/ozel-istek", mtimeOf("src/components/custom/CustomRequest.tsx"), {
      changeFrequency: "monthly",
      priority: 0.6,
    }),
    ...entry("/isletmeler", mtimeOf("src/components/business/BusinessPage.tsx"), {
      changeFrequency: "monthly",
      priority: 0.6,
    }),
    ...entry("/app", mtimeOf("src/components/App.tsx"), {
      changeFrequency: "monthly",
      priority: 0.5,
    }),
    // A category page changes with its template or with its newest poster.
    ...POSTER_CATEGORY_ORDER.flatMap((c) =>
      entry(
        `/posters/c/${c}`,
        new Date(
          Math.max(
            categoryTemplateLastMod.getTime(),
            ...POSTERS.filter((p) => p.category === c).map((p) => posterLastMod.get(p.slug)!.getTime()),
          ),
        ),
        { changeFrequency: "weekly", priority: 0.7 },
      ),
    ),
    ...POSTERS.flatMap((p) =>
      entry(`/posters/${p.slug}`, posterLastMod.get(p.slug)!, {
        changeFrequency: "monthly",
        priority: 0.7,
        images: [`${SITE_URL}${posterImage(p.slug, "hero")}`],
      }),
    ),
    // Legal pages share their seller details and date in src/lib/legal.ts.
    ...LEGAL_PAGES.flatMap((l) =>
      entry(l.href, legalLastMod, { changeFrequency: "monthly", priority: 0.3 }),
    ),
  ];
}
