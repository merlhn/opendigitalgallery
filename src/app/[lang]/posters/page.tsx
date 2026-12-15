import type { Metadata } from "next";
import Image from "next/image";
import { CATEGORY_NAME_KEY, CATEGORY_DESC_KEY, COLLECTION_COVER } from "@/lib/collections";
import { SectionHeading, SplitHero } from "@/components/marketing";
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
        <SiteHeader overlay />
        <main className="flex-1 w-full">
          <SplitHero
            eyebrow={t("postersHubEyebrow")}
            title={t("postersHubTitle")}
            body={t("postersHubIntro")}
            cta={{ href: "#tum-posterler", label: t("postersHubCta") }}
            image={posterImage("city-on-the-move", "hero")}
            titleClassName="text-[48px] md:text-[64px] lg:text-[84px]"
          />

          <div className="max-w-[1380px] mx-auto px-4 md:px-6 pt-6">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          {/* Browse by category: gift-guide idea cards. */}
          <section className="pt-14 md:pt-20">
            <SectionHeading title={t("postersHubCategoriesTitle")} subtitle={t("postersHubCategoriesSubtitle")} />
            <ul className="mt-12 max-w-[1380px] mx-auto px-4 md:px-6 grid gap-x-4 gap-y-8 grid-cols-2 lg:grid-cols-4">
              {POSTER_CATEGORY_ORDER.map((category) => {
                const count = postersInCategory(category).length;
                if (count === 0) return null;
                const href = localePath(locale, `/posters/c/${category}`);
                return (
                  <li key={category} className="flex flex-col">
                    <Link href={href} className="group block">
                      <div className="relative aspect-[4/3] rounded-[22px] bg-card overflow-hidden flex items-center justify-center">
                        <Image
                          src={posterImage(COLLECTION_COVER[category], "tile")}
                          alt=""
                          width={300}
                          height={430}
                          sizes="160px"
                          className="h-[78%] w-auto shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
                        />
                      </div>
                      <p className="mt-4 text-[13px] text-text/60 tabular-nums">
                        {count} {t("postersHubPosterCount")}
                      </p>
                      <h3 className="mt-1 text-[18px] md:text-[20px] font-medium tracking-[-0.015em] group-hover:text-accent transition-colors">
                        {t(CATEGORY_NAME_KEY[category])}
                      </h3>
                      <p className="mt-1 text-[14px] md:text-[15px] text-text/70 line-clamp-2">
                        {t(CATEGORY_DESC_KEY[category])}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="tum-posterler" className="scroll-mt-24 pt-20 md:pt-28 pb-20 md:pb-28">
            <SectionHeading title={t("postersHubAllTitle")} subtitle={t("postersHubAllSubtitle")} />
            <div className="max-w-[1380px] mx-auto px-4 md:px-6">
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
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
