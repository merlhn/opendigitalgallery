import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import { POSTERS, getPoster, localizedPoster } from "@/lib/posters";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";
import PosterCustomizer from "./PosterCustomizer";

const SITE_URL = "https://opendigitalgallery.com";

export const dynamicParams = false;

export function generateStaticParams() {
  // Both locales render: English unprefixed (/posters/<slug>) and Turkish
  // under /tr/posters/<slug>. dynamicParams stays false so any other lang 404s.
  return POSTERS.flatMap((p) => [
    { lang: "en", slug: p.slug },
    { lang: "tr", slug: p.slug },
  ]);
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const poster = getPoster(slug);
  if (!poster) return {};
  const text = localizedPoster(poster, locale);
  const title =
    locale === "tr"
      ? `${text.title} — galeri duvarı posteri`
      : `${text.title} — gallery wall poster`;
  const shortDescription = text.description.split(". ")[0] + ".";
  return {
    title: { absolute: title },
    description: shortDescription,
    alternates: {
      canonical: localePath(locale, `/posters/${poster.slug}`),
      languages: hreflangFor(`/posters/${poster.slug}`),
    },
    openGraph: {
      title,
      description: shortDescription,
      url: localePath(locale, `/posters/${poster.slug}`),
      type: "article",
      images: [
        {
          url: `/posters/${poster.slug}/og.jpg`,
          width: 1200,
          height: 630,
          alt: text.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shortDescription,
    },
  };
}

export default async function PosterDetailPage({ params }: Params) {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const poster = getPoster(slug);
  if (!poster) notFound();

  const text = localizedPoster(poster, locale);
  const homeHref = localePath(locale, "/");
  const postersHref = localePath(locale, "/posters");
  const homeName = locale === "tr" ? "Ana Sayfa" : "Home";
  const postersName = locale === "tr" ? "Posterler" : "Posters";

  const breadcrumbItems = [
    { name: homeName, href: homeHref },
    { name: postersName, href: postersHref },
    { name: text.title },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: text.title,
    description: text.description,
    image: `${SITE_URL}/posters/${poster.slug}/hero.jpg`,
    brand: {
      "@type": "Brand",
      name: "opendigitalgallery",
    },
    category: "Art print",
    // Sizes available — surfaces as hasVariant in some validators; rich
    // results require offers (price), which lands when commerce ships.
    additionalProperty: poster.sizes.map((s) => ({
      "@type": "PropertyValue",
      name: "Print size",
      value: s.label,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeName,
        item: `${SITE_URL}${homeHref === "/" ? "" : homeHref}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: postersName,
        item: `${SITE_URL}${postersHref}`,
      },
      { "@type": "ListItem", position: 3, name: text.title },
    ],
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <section className="max-w-6xl w-full mx-auto px-4 md:px-6 pt-12 pb-12 md:pt-20 md:pb-20">
            <Breadcrumb items={breadcrumbItems} />

            <PosterCustomizer poster={poster} locale={locale} text={text} />
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
