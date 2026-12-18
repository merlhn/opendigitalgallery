import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidePage from "@/components/guides/GuidePage";
import { GUIDES, getGuide } from "@/lib/guides";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { posterImage } from "@/lib/posters";
import { lifestyleSrc } from "@/lib/lifestyle.server";
import { brandTitle } from "@/lib/seoTitle";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; guide: string }> }): Promise<Metadata> {
  const { lang, guide: slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const guide = getGuide(slug);
  if (!guide) return {};
  const path = localePath(locale, `/rehber/${guide.slug}`);
  const title = brandTitle(guide.metaTitle);
  const image = lifestyleSrc(guide.photo) ?? posterImage(guide.cover, "og");
  return {
    title: { absolute: title },
    description: guide.description,
    alternates: { canonical: path },
    openGraph: { title, description: guide.description, url: path, type: "article", images: [image] },
    twitter: { card: "summary_large_image", title, description: guide.description, images: [image] },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string; guide: string }> }) {
  const { lang, guide: slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const guide = getGuide(slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} locale={locale} />;
}
