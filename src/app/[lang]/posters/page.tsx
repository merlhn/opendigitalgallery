import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import PostersHub from "./PostersHub";
import { hubMetadata } from "./hubMeta";

// /posters: the first page of the catalogue. /posters/2 and up render
// through [slug]/page.tsx, which treats a numeric slug as a page number.

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return hubMetadata(locale);
}

export default async function PostersListingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return <PostersHub locale={locale} />;
}
