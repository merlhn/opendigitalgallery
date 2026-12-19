import type { PageLink } from "@/components/seo/LinkLine";
import { ARTISTS, COLLECTIONS, getArtist, getCollection } from "@/lib/curated";
import { CATEGORY_SEO } from "@/lib/categorySeo";
import { GUIDES } from "@/lib/guides";
import { isPosterCategory, type Poster, type PosterCategory } from "@/lib/posters";
import { WALL_TEMPLATES } from "@/lib/wallTemplates";

// Internal links between the site's hubs: which guide, tool and neighbour
// each listing and product page points to. Every slug is checked at module
// load, so a renamed page fails the build instead of leaving a dead link.

export function guideLink(slug: string): PageLink {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`pageLinks: unknown guide "${slug}"`);
  return { href: `/rehber/${g.slug}`, label: g.title };
}

export const TOOL_LINKS = {
  designer: { href: "/app", label: "Ücretsiz duvar tasarlayıcı" },
  templates: { href: "/app/sablon", label: "Hazır duvar düzenleri" },
  frames: { href: "/cerceveler", label: "Poster çerçeveleri" },
  set: { href: "/set-olustur", label: "Poster seti oluştur" },
  gift: { href: "/hediye", label: "Hediye rehberi" },
  categories: { href: "/kategoriler", label: "Tüm kategoriler" },
  posters: { href: "/posters", label: "Tüm posterler" },
  guides: { href: "/rehber", label: "Tüm rehberler" },
  business: { href: "/isletmeler", label: "İşletmeler için poster ve tablo" },
  custom: { href: "/ozel-istek", label: "Kendi tasarımını bastır" },
  photo: { href: "/fotografini-bastir", label: "Fotoğrafını çerçeveli bastır" },
} satisfies Record<string, PageLink>;

// Ready-made layouts, labelled without commas so they sit in a link list.
const TEMPLATE_LABEL: Record<string, string> = {
  "uclu-50x70": "Üçlü tablo düzeni (50 × 70)",
  "ikili-60x90": "İkili düzen (60 × 90)",
  "izgara-alti-30x40": "Altılı ızgara düzeni (30 × 40)",
  "izgara-dort-40x50": "Dörtlü ızgara düzeni (40 × 50)",
  "buyuk-ve-ikili": "Bir büyük iki küçük düzeni",
  "koridor-besli-30x40": "Koridor beşlisi (30 × 40)",
};

export function templateLink(slug: string): PageLink {
  if (!WALL_TEMPLATES.some((t) => t.slug === slug) || !TEMPLATE_LABEL[slug]) {
    throw new Error(`pageLinks: unknown wall template "${slug}"`);
  }
  return { href: `/app/sablon/${slug}`, label: TEMPLATE_LABEL[slug] };
}

/** A category ("film-posters"), a collection ("salon") or an artist ("a/van-gogh"), by its H1. */
export function listingLink(ref: string): PageLink {
  if (ref.startsWith("a/")) {
    const a = getArtist(ref.slice(2));
    if (!a) throw new Error(`pageLinks: unknown artist "${ref}"`);
    return { href: `/posters/${ref}`, label: a.h1 };
  }
  const h1 = isPosterCategory(ref) ? CATEGORY_SEO[ref].h1 : getCollection(ref)?.h1;
  if (!h1) throw new Error(`pageLinks: unknown listing "${ref}"`);
  return { href: `/posters/c/${ref}`, label: h1 };
}

// Neighbours of each collection page (the 13 categories keep theirs in
// posters/c/[category]/view.ts).
const COLLECTION_RELATED: Record<string, string[]> = {
  cerceveli: ["30x40-poster", "50x70-poster", "60x90-poster", "salon"],
  dijital: ["cerceveli", "50x70-poster", "famous-paintings"],
  vintage: ["vintage-ads", "cities-travel", "festival-afisleri", "a/penfield"],
  "festival-afisleri": ["film-posters", "music", "vintage", "kafe-restoran"],
  "30x40-poster": ["cerceveli", "yatak-odasi", "ofis"],
  "50x70-poster": ["cerceveli", "salon", "yatak-odasi"],
  "60x90-poster": ["cerceveli", "salon", "famous-paintings"],
  salon: ["famous-paintings", "abstract-art", "50x70-poster", "60x90-poster"],
  "yatak-odasi": ["botanical-nature", "illustration", "famous-paintings", "30x40-poster"],
  ofis: ["abstract-art", "typography", "cities-travel", "a/bauhaus"],
  mutfak: ["food-drink", "vintage-ads", "typography", "kafe-restoran"],
  "kafe-restoran": ["food-drink", "music", "film-posters", "vintage"],
};

export function collectionRelated(slug: string): PageLink[] {
  return (COLLECTION_RELATED[slug] ?? []).map(listingLink);
}

/** An artist page's neighbours: the category most of the works sit in, then the framed and living-room pages. */
export function artistRelated(slug: string): PageLink[] {
  const a = getArtist(slug);
  if (!a) return [];
  const counts = new Map<PosterCategory, number>();
  for (const p of a.posters) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  const main = [...counts.entries()].sort((x, y) => y[1] - x[1])[0]?.[0];
  return [...(main ? [main] : []), "cerceveli", "salon"].map(listingLink);
}

// The guide and the ready-made layouts that answer the question a listing
// raises ("which size?", "how do I hang three of these?").
const LISTING_GUIDE: Record<string, string | string[]> = {
  "film-posters": "film-afisi-koleksiyonu",
  "festival-afisleri": "film-afisi-koleksiyonu",
  salon: ["kanepe-ustu-tablo", "salon-duvari"],
  "yatak-odasi": "yatak-basi-tablo",
  ofis: "ofis-duvari",
  mutfak: "poster-boyutu",
  "kafe-restoran": "kafe-restoran-duvari",
  dijital: "dijital-poster",
  "a/van-gogh": "yildizli-gece",
  "a/bauhaus": "bauhaus-afisleri",
  "30x40-poster": "poster-boyutu",
  "50x70-poster": "poster-boyutu",
  "60x90-poster": "poster-boyutu",
  cerceveli: ["cerceveli-mi-cercevesiz-mi", "cerceveleme"],
  "famous-paintings": "cerceveleme",
};

const LISTING_TEMPLATES: Record<string, string[]> = {
  salon: ["uclu-50x70", "buyuk-ve-ikili"],
  "yatak-odasi": ["ikili-60x90"],
  ofis: ["izgara-dort-40x50"],
  "kafe-restoran": ["izgara-alti-30x40"],
  "30x40-poster": ["izgara-alti-30x40", "koridor-besli-30x40"],
  "50x70-poster": ["uclu-50x70"],
  "60x90-poster": ["ikili-60x90"],
};

/** "Rehber ve araçlar" under a category, collection or artist page ("a/…"). */
export function listingHelpers(ref: string): PageLink[] {
  const specific = [LISTING_GUIDE[ref] ?? (ref.startsWith("a/") ? "cerceveleme" : "galeri-duvari")].flat();
  const templates = (LISTING_TEMPLATES[ref] ?? []).map(templateLink);
  return [
    ...specific.map(guideLink),
    ...(specific.includes("galeri-duvari") ? [] : [guideLink("galeri-duvari")]),
    ...(templates.length ? templates : [TOOL_LINKS.templates]),
    TOOL_LINKS.designer,
    TOOL_LINKS.frames,
    TOOL_LINKS.set,
    ...(ref === "kafe-restoran" || ref === "ofis" ? [TOOL_LINKS.business] : []),
  ];
}

/** The artist, room, format and size pages a poster is listed on, by their short names. */
export function posterListings(poster: Poster): PageLink[] {
  const artist = ARTISTS.find((a) => a.posters.some((p) => p.slug === poster.slug));
  return [
    ...(artist ? [{ href: `/posters/a/${artist.slug}`, label: artist.name }] : []),
    ...COLLECTIONS.filter((c) => c.posters.some((p) => p.slug === poster.slug)).map((c) => ({
      href: `/posters/c/${c.slug}`,
      label: c.name,
    })),
  ];
}

/** "Rehber ve araçlar" under a product page. */
export const PRODUCT_HELPERS: PageLink[] = [
  guideLink("poster-boyutu"),
  guideLink("cerceveleme"),
  guideLink("poster-asma"),
  TOOL_LINKS.frames,
  TOOL_LINKS.set,
  TOOL_LINKS.gift,
];
