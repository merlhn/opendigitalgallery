import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import CuratedPage from "../../CuratedPage";
import { LISTING_SLUGS, metadataFor, viewFor } from "./view";

// First page of a category or collection listing; see view.ts.

export const dynamicParams = false;

export function generateStaticParams() {
  // Turkish only; dynamicParams stays false so an unknown slug 404s
  // rather than rendering an empty page.
  return LISTING_SLUGS.map((category) => ({ lang: "tr", category }));
}

type Params = { params: Promise<{ lang: string; category: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, category } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return metadataFor(category, locale);
}

export default async function PosterCategoryPage({ params }: Params) {
  const { lang, category } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const view = viewFor(category, locale);
  if (!view) notFound();
  return <CuratedPage locale={locale} view={view} />;
}
