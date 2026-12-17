import type { Metadata } from "next";
import { CATEGORY_NAME_KEY } from "@/lib/collections";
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
  posterImage,
} from "@/lib/posters";
import {
  getTranslator,
  isLocale,
  localePath,
  type Locale,
} from "@/lib/i18n";
import PosterCustomizer from "./PosterCustomizer";
import PosterDetails from "./PosterDetails";

const SITE_URL = "https://opendigitalgallery.com";

// Category → display-name translation key, for the breadcrumb trail.

export const dynamicParams = false;

export function generateStaticParams() {
  // Turkish only (internal /tr tree, served unprefixed). dynamicParams stays
  // false so any other lang or unknown slug 404s.
  return POSTERS.map((p) => ({ lang: "tr", slug: p.slug }));
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const poster = getPoster(slug);
  if (!poster) return {};
  const text = localizedPoster(poster, locale);
  const title = `${text.title} — galeri duvarı posteri`;
  const shortDescription = text.description.split(". ")[0] + ".";
  return {
    title: { absolute: title },
    description: shortDescription,
    alternates: {
      canonical: localePath(locale, `/posters/${poster.slug}`),
    },
    openGraph: {
      title,
      description: shortDescription,
      url: localePath(locale, `/posters/${poster.slug}`),
      type: "article",
      images: [
        {
          url: posterImage(poster.slug, "og"),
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
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const poster = getPoster(slug);
  if (!poster) notFound();

  const text = localizedPoster(poster, locale);
  const t = getTranslator(locale);
  const homeHref = localePath(locale, "/");
  const postersHref = localePath(locale, "/posters");
  const homeName = t("postersBreadcrumbHome");
  const postersName = t("postersBreadcrumbPosters");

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
    image: `${SITE_URL}${posterImage(poster.slug, "hero")}`,
    brand: {
      "@type": "Brand",
      name: "opendigitalgallery",
    },
    category: "Art print",
    // No print sizes: the site doesn't offer a size choice. Rich results
    // need offers (price), which lands when commerce ships.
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
          <section className="site-container pt-4 pb-20 md:pt-5 md:pb-28">
            {/* A narrower column than the site's 1376px, like a product
                page: everything on it shares the same left and right edge. */}
            <div className="mx-auto max-w-[1200px]">
            <Breadcrumb items={breadcrumbItems} />

            <PosterCustomizer poster={poster} locale={locale} text={text} />

            <PosterDetails />

            {recommendations.length > 0 && (
              <section className="mt-20 md:mt-32">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="display text-balance text-[32px] md:text-[56px]">
                    {t("postersRecommendTitle")}
                  </h2>
                  <Link
                    href={categoryHref}
                    className="shrink-0 mb-1 md:mb-2 text-[15px] md:text-[18px] text-text underline underline-offset-4 transition-colors hover:text-text/70"
                  >
                    {t("postersViewAll")}
                  </Link>
                </div>

                <ul className="mt-8 md:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 items-start">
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
                            className="aspect-[4/5] rounded-[16px] bg-card flex items-center justify-center overflow-hidden"
                          >
                            <Image
                              src={posterImage(p.slug, "tile")}
                              alt={recText.alt}
                              width={600}
                              height={900}
                              quality={70}
                              sizes="(max-width: 1024px) 36vw, 240px"
                              draggable={false}
                              style={{ aspectRatio: p.digitalPixels.width / p.digitalPixels.height }}
                              // Landscape posters are sized by width so they fit the portrait card.
                              className={`${p.digitalPixels.width > p.digitalPixels.height ? "w-[84%] h-auto" : "h-[80%] w-auto"} shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1`}
                            />
                          </div>
                          <div className="mt-3">
                            <h3 className="text-[15px] md:text-[16px] font-medium leading-snug tracking-[-0.01em] text-text line-clamp-1">
                              {recText.title}
                            </h3>
                            <p className="mt-0.5 text-[13px] text-text/65 line-clamp-1">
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
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
