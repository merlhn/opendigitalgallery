import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTISTS, getArtist } from "@/lib/curated";
import { posterImage } from "@/lib/posters";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { artistRelated, listingHelpers } from "@/lib/pageLinks";
import CuratedPage from "../../CuratedPage";
import { brandTitle } from "@/lib/seoTitle";

// Artist pages: every poster by one artist or school (Van Gogh, Matisse,
// Bauhaus…) with a short biography and FAQ. The data and copy live in
// lib/curated.ts.

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTISTS.map((a) => ({ lang: "tr", artist: a.slug }));
}

type Params = { params: Promise<{ lang: string; artist: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, artist } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const a = getArtist(artist);
  if (!a) return {};
  const title = brandTitle(a.title);
  const path = localePath(locale, `/posters/a/${a.slug}`);
  const image = { url: posterImage(a.cover, "og"), width: 1200, height: 630, alt: a.h1 };
  return {
    title: { absolute: title },
    description: a.description,
    alternates: { canonical: path },
    openGraph: { title, description: a.description, url: path, type: "website", images: [image, SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description: a.description, images: [image] },
  };
}

export default async function ArtistPage({ params }: Params) {
  const { lang, artist } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const a = getArtist(artist);
  if (!a) notFound();

  return (
    <CuratedPage
      locale={locale}
      view={{
        path: `/posters/a/${a.slug}`,
        name: a.name,
        h1: a.h1,
        heroBody: a.heroBody,
        description: a.description,
        eyebrow: "Sanatçı",
        intro: a.intro,
        posters: a.posters,
        hero: { kind: "none" },
        tabs: ARTISTS.map((x) => ({ href: `/posters/a/${x.slug}`, label: x.name, active: x.slug === a.slug })),
        related: artistRelated(a.slug),
        helpers: listingHelpers(`a/${a.slug}`),
        about: {
          "@type": a.slug === "bauhaus" ? "Organization" : "Person",
          name: a.name,
          ...(a.wikipedia ? { sameAs: a.wikipedia } : {}),
        },
      }}
    />
  );
}
