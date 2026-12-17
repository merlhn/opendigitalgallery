import type { Metadata } from "next";
import { COLOR_NAME_KEY } from "@/lib/collections";
import { SplitHero } from "@/components/marketing";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import PostersFilter from "./PostersFilter";
import {
  POSTERS,
  localizedPoster,
  POSTER_CATEGORY_ORDER,
  POSTER_COLOR_ORDER,
  POSTER_COLOR_SWATCH,
  posterImage,
} from "@/lib/posters";
import { SHARE_IMAGE } from "@/lib/shareImage";
import {
  getTranslator,
  isLocale,
  localePath,
  type Locale,
} from "@/lib/i18n";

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
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [SHARE_IMAGE],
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
          <SplitHero
            eyebrow={t("postersHubEyebrow")}
            title={t("postersHubTitle")}
            body={t("postersHubIntro")}
            cta={{ href: "#tum-posterler", label: t("postersHubCta") }}
            image={posterImage("city-on-the-move", "hero")}
          />

          <div className="site-container pt-6">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          <section id="tum-posterler" className="scroll-mt-24 pb-section">
            <div className="site-container">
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
                  category: p.category,
                  landscape: p.digitalPixels.width > p.digitalPixels.height,
                };
              })}
              colorOptions={POSTER_COLOR_ORDER.map((key) => ({
                key,
                label: t(COLOR_NAME_KEY[key]),
                swatch: POSTER_COLOR_SWATCH[key],
              }))}
              sortOptions={[
                { key: "featured", label: t("postersSortFeatured") },
                { key: "newest", label: t("postersSortNewest") },
                { key: "az", label: t("postersSortAZ") },
                { key: "za", label: t("postersSortZA") },
              ]}
              locale={locale}
              themeOrder={POSTER_CATEGORY_ORDER}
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
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
