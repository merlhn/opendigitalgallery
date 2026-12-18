import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import CuratedPage from "../../../CuratedPage";
import { parsePage } from "../../../paging";
import { LISTING_SLUGS, metadataFor, pagesOf, viewFor } from "../view";

// /posters/c/{slug}/{n}: page n (2 and up) of a listing. Page 1 is the
// bare slug, so "/1" is not generated and 404s.

export const dynamicParams = false;

export function generateStaticParams() {
  return LISTING_SLUGS.flatMap((category) => {
    const pages = pagesOf(category, "tr");
    return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ lang: "tr", category, page: String(i + 2) }));
  });
}

type Params = { params: Promise<{ lang: string; category: string; page: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, category, page } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const n = parsePage(page);
  if (!n) return {};
  return metadataFor(category, locale, n);
}

export default async function PosterCategoryPagedPage({ params }: Params) {
  const { lang, category, page } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const n = parsePage(page);
  const view = viewFor(category, locale);
  if (!n || !view || n > pagesOf(category, locale)) notFound();
  return <CuratedPage locale={locale} view={view} page={n} />;
}
