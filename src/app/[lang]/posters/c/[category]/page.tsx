import type { Metadata } from "next";
import { CATEGORY_NAME_KEY, CATEGORY_DESC_KEY, COLLECTION_COVER, COLLECTION_HERO } from "@/lib/collections";
import { SplitHero } from "@/components/marketing";
import { notFound } from "next/navigation";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import PostersFilter from "../../PostersFilter";
import {
  localizedPoster,
  postersInCategory,
  isPosterCategory,
  POSTER_CATEGORY_ORDER,
  POSTER_COLOR_ORDER,
  POSTER_COLOR_SWATCH,
  type PosterColor,
  posterImage,
} from "@/lib/posters";
import { SHARE_IMAGE } from "@/lib/shareImage";
import {
  getTranslator,
  isLocale,
  localePath,
  type Locale,
  type TranslationKey,
} from "@/lib/i18n";

const SITE_URL = "https://opendigitalgallery.com";

// Category → localized name / description / colour-label translation keys.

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

export const dynamicParams = false;

export function generateStaticParams() {
  // Turkish only; dynamicParams stays false so an unknown category slug 404s
  // rather than rendering an empty page.
  return POSTER_CATEGORY_ORDER.map((category) => ({ lang: "tr", category }));
}

type Params = { params: Promise<{ lang: string; category: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, category } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  if (!isPosterCategory(category)) return {};
  const t = getTranslator(locale);
  const name = t(CATEGORY_NAME_KEY[category]);
  const description = t(CATEGORY_DESC_KEY[category]);
  const title = `${name} — galeri duvarı posterleri`;
  const path = `/posters/c/${category}`;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: localePath(locale, path),
    },
    openGraph: {
      title,
      description,
      url: localePath(locale, path),
      type: "website",
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

export default async function PosterCategoryPage({ params }: Params) {
  const { lang, category } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  if (!isPosterCategory(category)) notFound();

  const t = getTranslator(locale);
  const name = t(CATEGORY_NAME_KEY[category]);
  const description = t(CATEGORY_DESC_KEY[category]);
  const posters = postersInCategory(category);

  const homeHref = localePath(locale, "/");
  const postersHref = localePath(locale, "/posters");
  const categoryUrl = localePath(locale, `/posters/c/${category}`);
  const homeName = t("postersBreadcrumbHome");
  const postersName = t("postersBreadcrumbPosters");

  const breadcrumbItems = [
    { name: homeName, href: homeHref },
    { name: postersName, href: postersHref },
    { name },
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: `${SITE_URL}${categoryUrl}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posters.length,
      itemListElement: posters.map((p, idx) => ({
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
          <SplitHero
            eyebrow={t("postersCategoryEyebrow")}
            title={name}
            body={description}
            cta={{ href: "#posterler", label: t("postersHubCta") }}
            image={posterImage(COLLECTION_HERO[category]?.slug ?? COLLECTION_COVER[category], "hero")}
            focus={COLLECTION_HERO[category]?.focus}
            zoom={COLLECTION_HERO[category]?.zoom}
            band={COLLECTION_HERO[category]?.band}
            imageBg={COLLECTION_HERO[category]?.bg}
          />
          <section id="posterler" className="scroll-mt-24 site-container pt-6 pb-section">
            <Breadcrumb items={breadcrumbItems} />

            <PostersFilter
              items={posters.map((p) => {
                const text = localizedPoster(p, locale);
                return {
                  slug: p.slug,
                  href: localePath(locale, `/posters/${p.slug}`),
                  title: text.title,
                  tileCaption: text.tileCaption,
                  alt: text.alt,
                  colors: p.colors,
                  category: p.category,
                  landscape: p.digitalPixels.width > p.digitalPixels.height,
                };
              })}
              colorOptions={POSTER_COLOR_ORDER.map((key) => ({
                key,
                label: t(COLOR_LABEL_KEY[key]),
                swatch: POSTER_COLOR_SWATCH[key],
              }))}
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
                orientSection: t("postersFilterOrientSection"),
                portrait: t("postersFilterPortrait"),
                landscape: t("postersFilterLandscape"),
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
