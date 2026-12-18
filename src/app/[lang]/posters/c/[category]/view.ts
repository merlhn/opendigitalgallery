import type { Metadata } from "next";
import { CATEGORY_NAME_KEY } from "@/lib/collections";
import { isPosterCategory, POSTER_CATEGORY_ORDER, postersInCategory, type PosterCategory } from "@/lib/posters";
import { CATEGORY_SEO } from "@/lib/categorySeo";
import { ARTISTS, COLLECTIONS, getArtist, getCollection, ROOMS, SIZE_PAGES, type Curated } from "@/lib/curated";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { getTranslator, localePath, type Locale } from "@/lib/i18n";
import type { CuratedView } from "../../CuratedPage";
import { pageCount, pagedDescription, pagedTitle, pagePath } from "../../paging";

// /posters/c/{slug}: one of the 13 categories (film-posters, music…) or a
// curated collection from lib/curated.ts (cerceveli, vintage, salon…).
// Both render through CuratedPage; the copy comes from categorySeo.ts for
// categories and curated.ts for collections. page.tsx renders the first
// page, [page]/page.tsx the rest.

export const LISTING_SLUGS = [...POSTER_CATEGORY_ORDER, ...COLLECTIONS.map((c) => c.slug)];

// Neighbours of each category, linked under its copy: other categories,
// collections ("c/…" is implied) and artist pages ("a/…").
const RELATED: Record<PosterCategory, string[]> = {
  "film-posters": ["festival-afisleri", "music", "vintage", "pop-art"],
  "famous-paintings": ["abstract-art", "botanical-nature", "illustration", "salon"],
  "abstract-art": ["a/bauhaus", "a/miro", "typography", "ofis"],
  music: ["festival-afisleri", "film-posters", "culture", "kafe-restoran"],
  "cities-travel": ["vintage", "vintage-ads", "illustration", "sports"],
  sports: ["cities-travel", "culture", "typography"],
  typography: ["abstract-art", "culture", "pop-art", "ofis"],
  illustration: ["vintage-ads", "cities-travel", "pop-art", "a/penfield"],
  "pop-art": ["a/keith-haring", "a/warhol", "typography", "culture"],
  "food-drink": ["mutfak", "kafe-restoran", "vintage-ads"],
  "vintage-ads": ["vintage", "a/penfield", "food-drink", "cities-travel"],
  "botanical-nature": ["famous-paintings", "illustration", "yatak-odasi"],
  culture: ["typography", "pop-art", "music"],
};

function relatedLink(ref: string) {
  if (ref.startsWith("a/")) {
    const a = getArtist(ref.slice(2));
    if (!a) throw new Error(`Unknown artist in RELATED: ${ref}`);
    return { href: `/posters/${ref}`, label: a.h1 };
  }
  const h1 = isPosterCategory(ref) ? CATEGORY_SEO[ref].h1 : getCollection(ref)?.h1;
  if (!h1) throw new Error(`Unknown page in RELATED: ${ref}`);
  return { href: `/posters/c/${ref}`, label: h1 };
}

// Artists whose posters sit mostly in this category get a link row on it.
function artistsIn(category: PosterCategory) {
  return ARTISTS.filter((a) => a.posters.filter((p) => p.category === category).length * 2 > a.posters.length).map(
    (a) => ({ href: `/posters/a/${a.slug}`, label: a.name }),
  );
}

export function viewFor(slug: string, locale: Locale): CuratedView | null {
  const t = getTranslator(locale);
  if (isPosterCategory(slug)) {
    const seo = CATEGORY_SEO[slug];
    return {
      path: `/posters/c/${slug}`,
      name: t(CATEGORY_NAME_KEY[slug]),
      h1: seo.h1,
      heroBody: seo.heroBody,
      description: seo.description,
      eyebrow: t("postersCategoryEyebrow"),
      intro: seo.intro,
      posters: postersInCategory(slug),
      themeOrder: POSTER_CATEGORY_ORDER,
      hero: { kind: "none" },
      // The same layout as the artist and room pages: a tab per category.
      tabs: POSTER_CATEGORY_ORDER.map((c) => ({
        href: `/posters/c/${c}`,
        label: t(CATEGORY_NAME_KEY[c]),
        active: c === slug,
      })),
      ...(slug === "famous-paintings" ? { subnav: { label: "Sanatçılar", links: artistsIn(slug) } } : {}),
      related: RELATED[slug].map(relatedLink),
    };
  }
  const c = getCollection(slug);
  if (!c) return null;
  return {
    path: `/posters/c/${c.slug}`,
    name: c.name,
    h1: c.h1,
    heroBody: c.heroBody,
    description: c.description,
    eyebrow: "Koleksiyon",
    intro: c.intro,
    posters: c.posters,
    hero: { kind: "none" },
    tabs: tabsFor(c),
  };
}

// Rooms and sizes are shown as tabs of one another; the tab label drops
// the "posterler" suffix ("30 × 40 cm posterler" → "30 × 40 cm").
function tabsFor(c: Curated): CuratedView["tabs"] {
  const group = [ROOMS, SIZE_PAGES].find((g) => g.some((x) => x.slug === c.slug));
  return group?.map((x) => ({
    href: `/posters/c/${x.slug}`,
    label: x.name.replace(/ posterler$/, ""),
    active: x.slug === c.slug,
  }));
}

function titleFor(slug: string): string | null {
  if (isPosterCategory(slug)) return CATEGORY_SEO[slug].title;
  return getCollection(slug)?.title ?? null;
}

/** Pages a listing has (1 when it fits on one). */
export function pagesOf(slug: string, locale: Locale): number {
  const view = viewFor(slug, locale);
  return view ? pageCount(view.posters.length) : 0;
}

export function metadataFor(slug: string, locale: Locale, page = 1): Metadata {
  const view = viewFor(slug, locale);
  const seoTitle = titleFor(slug);
  if (!view || !seoTitle) return {};
  const title = pagedTitle(seoTitle, page);
  const description = pagedDescription(view.description, page);
  const path = pagePath(localePath(locale, view.path), page);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}
