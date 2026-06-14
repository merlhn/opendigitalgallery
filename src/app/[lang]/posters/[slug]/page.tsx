import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import {
  POSTERS,
  getPoster,
  localizedPoster,
  postersInCategory,
  type PosterCategory,
} from "@/lib/posters";
import {
  getTranslator,
  isLocale,
  localePath,
  hreflangFor,
  type Locale,
  type TranslationKey,
} from "@/lib/i18n";
import PosterCustomizer from "./PosterCustomizer";

const SITE_URL = "https://opendigitalgallery.com";

// Category → display-name translation key, for the breadcrumb trail.
const CATEGORY_NAME_KEY: Record<PosterCategory, TranslationKey> = {
  "film-posters": "postersCatFilmPosters",
  music: "postersCatMusic",
  sports: "postersCatSports",
  "cities-travel": "postersCatCitiesTravel",
  "abstract-art": "postersCatAbstractArt",
  illustration: "postersCatIllustration",
  culture: "postersCatCulture",
  typography: "postersCatTypography",
};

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
  const t = getTranslator(locale);
  const homeHref = localePath(locale, "/");
  const postersHref = localePath(locale, "/posters");
  const homeName = locale === "tr" ? "Ana Sayfa" : "Home";
  const postersName = locale === "tr" ? "Posterler" : "Posters";

  // Same-category recommendations — up to four other posters, catalog order.
  const recommendations = postersInCategory(poster.category)
    .filter((p) => p.slug !== poster.slug)
    .slice(0, 4);
  const categoryHref = localePath(locale, `/posters/c/${poster.category}`);
  const categoryName = t(CATEGORY_NAME_KEY[poster.category]);

  const breadcrumbItems = [
    { name: homeName, href: homeHref },
    { name: postersName, href: postersHref },
    { name: categoryName, href: categoryHref },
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
      {
        "@type": "ListItem",
        position: 3,
        name: categoryName,
        item: `${SITE_URL}${categoryHref}`,
      },
      { "@type": "ListItem", position: 4, name: text.title },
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

            {recommendations.length > 0 && (
              <section className="mt-16 md:mt-24 border-t border-border pt-10 md:pt-14">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-[20px] md:text-[26px] font-bold tracking-tight">
                    {t("postersRecommendTitle")}
                  </h2>
                  <Link
                    href={categoryHref}
                    className="shrink-0 text-[13px] md:text-[14px] font-medium text-text underline underline-offset-4 transition-colors hover:text-text-muted"
                  >
                    {t("postersViewAll")}
                  </Link>
                </div>

                <ul className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8 items-start">
                  {recommendations.map((p) => {
                    const recText = localizedPoster(p, locale);
                    return (
                      <li key={p.slug}>
                        <Link
                          href={localePath(locale, `/posters/${p.slug}`)}
                          className="group block"
                        >
                          <div
                            data-no-save
                            style={{
                              aspectRatio: `${p.digitalPixels.width} / ${p.digitalPixels.height}`,
                            }}
                            className="relative overflow-hidden rounded-lg border border-border bg-surface"
                          >
                            <Image
                              src={`/posters/${p.slug}/tile.jpg`}
                              alt={recText.alt}
                              width={600}
                              height={900}
                              quality={70}
                              sizes="(max-width: 640px) 45vw, 240px"
                              draggable={false}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="mt-3">
                            <h3 className="text-[15px] md:text-[16px] font-bold tracking-tight text-text">
                              {recText.title}
                            </h3>
                            <p className="mt-1 text-[12px] md:text-[13px] text-text-muted leading-snug">
                              {recText.tileCaption}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
