import type { Metadata } from "next";
import { CATEGORY_NAME_KEY, COLLECTION_COVER } from "@/lib/collections";
import { getPoster, isPosterCategory, POSTER_CATEGORY_ORDER, posterImage, postersInCategory, type PosterCategory } from "@/lib/posters";
import { CATEGORY_SEO } from "@/lib/categorySeo";
import { ARTISTS, COLLECTIONS, getCollection, ROOMS, SIZE_PAGES, type Curated } from "@/lib/curated";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { getTranslator, localePath, type Locale } from "@/lib/i18n";
import type { CuratedView } from "../../CuratedPage";
import { pageCount, pagedDescription, pagedTitle, pagePath } from "../../paging";
import { collectionRelated, listingHelpers, listingLink } from "@/lib/pageLinks";

// /posters/c/{slug}: one of the 13 categories (film-posters, music…) or a
// curated collection from lib/curated.ts (cerceveli, vintage, salon…).
// Both render through CuratedPage; the copy comes from categorySeo.ts for
// categories and curated.ts for collections. page.tsx renders the first
// page, [page]/page.tsx the rest.

export const LISTING_SLUGS = [...POSTER_CATEGORY_ORDER, ...COLLECTIONS.map((c) => c.slug)];

// Listings that hold (nearly) the whole catalogue: every poster comes
// framed and as a digital file, and most come in 30 × 40 and 50 × 70.
// Paged, they repeated /posters page by page and queued ~50 copies ahead of
// the poster pages in Google's crawl, so they keep one page and send the
// rest to /posters.
// Their old /2, /3… URLs 301 to the first page (next.config.ts).
const SINGLE_PAGE_LISTINGS = new Set(["cerceveli", "dijital", "30x40-poster", "50x70-poster"]);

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

// Artists whose posters sit mostly in this category get a link row on it.
function artistsIn(category: PosterCategory) {
  return ARTISTS.filter((a) => a.posters.filter((p) => p.category === category).length * 2 > a.posters.length).map(
    (a) => ({ href: `/posters/a/${a.slug}`, label: a.name }),
  );
}

// The page is titled "botanik posterler ve çiçek tabloları", but the flower
// paintings sit in famous-paintings (one category per poster), so it links to them.
const FLOWER_PAINTINGS = (
  [
    ["vase-with-twelve-sunflowers", "Ayçiçekleri, Van Gogh"],
    ["irises-van-gogh", "İrisler, Van Gogh"],
    ["roses-van-gogh", "Güller, Van Gogh"],
    ["vase-with-pink-roses", "Pembe Güller, Van Gogh"],
    ["vase-of-flowers-de-heem", "Çiçek Vazosu, De Heem"],
    ["vase-of-flowers-van-huysum", "Çiçek Vazosu, Van Huysum"],
    ["flower-still-life-bosschaert", "Çiçekli Natürmort, Bosschaert"],
    ["still-life-with-flowers-bosschaert", "Wan-Li Vazoda Çiçekler, Bosschaert"],
  ] as const
).map(([slug, label]) => {
  if (!getPoster(slug)) throw new Error(`view: unknown poster "${slug}"`);
  return { href: `/posters/${slug}`, label };
});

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
      ...(slug === "botanical-nature" ? { subnav: { label: "Çiçek tabloları", links: FLOWER_PAINTINGS } } : {}),
      related: RELATED[slug].map(listingLink),
      helpers: listingHelpers(slug),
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
    ...(SINGLE_PAGE_LISTINGS.has(c.slug) ? { seeAll: { href: "/posters", label: "Tüm posterleri gör" } } : {}),
    related: collectionRelated(c.slug),
    helpers: listingHelpers(c.slug),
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
  if (!view) return 0;
  return view.seeAll ? 1 : pageCount(view.posters.length);
}

export function metadataFor(slug: string, locale: Locale, page = 1): Metadata {
  const view = viewFor(slug, locale);
  const seoTitle = titleFor(slug);
  if (!view || !seoTitle) return {};
  const title = pagedTitle(seoTitle, page);
  const description = pagedDescription(view.description, page);
  const path = pagePath(localePath(locale, view.path), page);
  // Link previews show the listing's cover poster, then the site image.
  const cover = isPosterCategory(slug) ? COLLECTION_COVER[slug] : getCollection(slug)?.cover;
  const image = cover ? { url: posterImage(cover, "og"), width: 1200, height: 630, alt: view.h1 } : SHARE_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      images: cover ? [image, SHARE_IMAGE] : [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
