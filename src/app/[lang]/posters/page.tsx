import type { Metadata } from "next";
import { CATEGORY_NAME_KEY } from "@/lib/collections";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import Link from "next/link";
import PostersFilter from "./PostersFilter";
import {
  POSTERS,
  localizedPoster,
  postersInCategory,
  POSTER_CATEGORY_ORDER,
  POSTER_COLOR_ORDER,
  POSTER_COLOR_SWATCH,
  type PosterColor,
  posterImage,
} from "@/lib/posters";
import {
  getTranslator,
  isLocale,
  localePath,
  type Locale,
  type TranslationKey,
} from "@/lib/i18n";

// Maps each colour bucket to its label translation key. Kept beside the page
// since the filter chips are the only consumer.
const COLOR_LABEL_KEY: Record<PosterColor, TranslationKey> = {
  red: "postersFilterColorRed",
  orange: "postersFilterColorOrange",
  yellow: "postersFilterColorYellow",
  green: "postersFilterColorGreen",
  blue: "postersFilterColorBlue",
  purple: "postersFilterColorPurple",
  pink: "postersFilterColorPink",
  white: "postersFilterColorWhite",
  neutral: "postersFilterColorNeutral",
  black: "postersFilterColorBlack",
};

// Category → display-name translation key, for the "browse by category" row.

const SITE_URL = "https://opendigitalgallery.com";

const META: Record<Locale, { title: string; description: string }> = {
  tr: {
    title: "Posterler — sınırlı sayıda galeri duvarı baskıları",
    description:
      "opendigitalgallery'den özenle seçilmiş, küçük bir galeri duvarı posteri koleksiyonu — bir duvara karakter katmak için tasarlanmış, sakin ve anlatımcı baskılar.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const path = localePath(locale, "/posters");
  const m = META[locale];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: path,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
    },
  };
}

export default async function PostersListingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const t = getTranslator(locale);
  const homeHref = localePath(locale, "/");
  const postersUrl = localePath(locale, "/posters");

  const breadcrumbItems = [
    { name: t("postersBreadcrumbHome"), href: homeHref },
    { name: t("postersBreadcrumbPosters") },
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("postersBreadcrumbPosters"),
    description: META[locale].description,
    url: `${SITE_URL}${postersUrl}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: POSTERS.length,
      // List items point at the same-locale detail page and carry the
      // localized title; both locales now have detail pages.
      itemListElement: POSTERS.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}${localePath(locale, `/posters/${p.slug}`)}`,
        name: localizedPoster(p, locale).title,
        image: `${SITE_URL}${posterImage(p.slug, "hero")}`,
      })),
    },
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <section className="max-w-6xl w-full mx-auto px-4 md:px-6 pt-12 md:pt-20 pb-16 md:pb-24">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-6 text-[14px] font-medium text-text/55">
              {t("postersHubEyebrow")}
            </p>
            <h1 className="mt-2 display text-[40px] md:text-[60px] max-w-3xl">
              {t("postersHubTitle")}
            </h1>
            <p className="mt-3 max-w-5xl text-[14px] md:text-[15px] leading-relaxed text-text/75">
              {t("postersHubIntro")}
            </p>

            {/* Browse by category */}
            <nav aria-label={t("postersHubCategoriesTitle")} className="mt-8">
              <p className="text-[14px] font-medium text-text/55">
                {t("postersHubCategoriesTitle")}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {POSTER_CATEGORY_ORDER.map((category) => {
                  const count = postersInCategory(category).length;
                  if (count === 0) return null;
                  return (
                    <li key={category}>
                      <Link
                        href={localePath(locale, `/posters/c/${category}`)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-card px-4 py-2 text-[14px] font-medium text-text transition-colors hover:bg-[#E9E8E5]"
                      >
                        {t(CATEGORY_NAME_KEY[category])}
                        <span className="text-text-muted">{count}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <PostersFilter
              items={POSTERS.map((p) => {
                const text = localizedPoster(p, locale);
                return {
                  slug: p.slug,
                  href: localePath(locale, `/posters/${p.slug}`),
                  title: text.title,
                  tileCaption: text.tileCaption,
                  alt: text.alt,
                  colors: p.colors,
                  sizes: p.sizes.map((s) => s.label),
                  aspect: `${p.digitalPixels.width} / ${p.digitalPixels.height}`,
                };
              })}
              colorOptions={POSTER_COLOR_ORDER.map((key) => ({
                key,
                label: t(COLOR_LABEL_KEY[key]),
                swatch: POSTER_COLOR_SWATCH[key],
              }))}
              sizeOptions={Array.from(
                new Map(
                  POSTERS.flatMap((p) => p.sizes).map((s) => [s.label, s]),
                ).values(),
              )
                .sort((a, b) => b.widthCm * b.heightCm - a.widthCm * a.heightCm)
                .map((s) => s.label)}
              sortOptions={[
                { key: "featured", label: t("postersSortFeatured") },
                { key: "newest", label: t("postersSortNewest") },
                { key: "az", label: t("postersSortAZ") },
                { key: "za", label: t("postersSortZA") },
              ]}
              locale={locale}
              labels={{
                button: t("postersFilterButton"),
                title: t("postersFilterTitle"),
                colorSection: t("postersFilterColorSection"),
                sizeSection: t("postersFilterSizeSection"),
                apply: t("postersFilterApply"),
                clear: t("postersFilterClear"),
                close: t("postersFilterClose"),
                countSuffix: t("postersFilterCountSuffix"),
                empty: t("postersFilterEmpty"),
              }}
            />
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
