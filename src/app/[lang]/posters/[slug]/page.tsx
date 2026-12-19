import type { Metadata } from "next";
import { DIGITAL_PRICE } from "@/lib/printPrices";
import { CATEGORY_NAME_KEY } from "@/lib/collections";
import { notFound } from "next/navigation";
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
  posterCaption,
  posterImage,
  type Poster,
} from "@/lib/posters";
import {
  getTranslator,
  isLocale,
  localePath,
  type Locale,
} from "@/lib/i18n";
import PosterCustomizer from "./PosterCustomizer";
import { posterSeoDescription, posterSeoTitle } from "@/lib/categorySeo";
import { ARTISTS } from "@/lib/curated";
import { FRAME_FINISHES } from "./frameFinish";
import PosterDetails from "./PosterDetails";
import OrderSteps from "./OrderSteps";
import LinkLine from "@/components/seo/LinkLine";
import { PRODUCT_HELPERS, posterListings } from "@/lib/pageLinks";
import FramedPoster from "@/components/FramedPoster";
import { POSTER_STORIES } from "@/lib/posterStories";
import PosterStory from "./PosterStory";
import { RETURN_POLICY, SHIPPING_DETAILS, posterVariantQuery } from "@/lib/merchantSchema";
import QuickAddButton from "@/components/cart/QuickAddButton";
import PostersHub from "../PostersHub";
import { hubMetadata, hubPages } from "../hubMeta";
import { parsePage } from "../paging";

const SITE_URL = "https://opendigitalgallery.com";

// Category → display-name translation key, for the breadcrumb trail.

export const dynamicParams = false;

export function generateStaticParams() {
  // Turkish only (internal /tr tree, served unprefixed). dynamicParams stays
  // false so any other lang or unknown slug 404s. A numeric slug is a page
  // of the hub (/posters/2 …); page 1 is /posters itself, so "1" is left out.
  return [
    ...POSTERS.map((p) => ({ lang: "tr", slug: p.slug })),
    ...Array.from({ length: Math.max(0, hubPages() - 1) }, (_, i) => ({ lang: "tr", slug: String(i + 2) })),
  ];
}

type Params = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const hubPage = parsePage(slug);
  if (hubPage) return hubMetadata(locale, hubPage);
  const poster = getPoster(slug);
  if (!poster) return {};
  const text = localizedPoster(poster, locale);
  const title = posterSeoTitle(poster, text);
  const shortDescription = posterSeoDescription(poster, text);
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
  const hubPage = parsePage(slug);
  if (hubPage && hubPage <= hubPages()) return <PostersHub locale={locale} page={hubPage} />;
  const poster = getPoster(slug);
  if (!poster) notFound();

  const text = localizedPoster(poster, locale);
  const t = getTranslator(locale);
  const homeHref = localePath(locale, "/");
  const postersHref = localePath(locale, "/posters");
  const homeName = t("postersBreadcrumbHome");
  const postersName = t("postersBreadcrumbPosters");

  const categoryHref = localePath(locale, `/posters/c/${poster.category}`);
  // The artist page this poster belongs to, if it has one (lib/curated.ts).
  const artist = ARTISTS.find((a) => a.posters.some((p) => p.slug === poster.slug));
  // Eight recommendations (two rows) that differ from page to page, so every
  // poster is linked from other product pages (the first four of a category
  // used to take every link). Up to two more works by the same artist, then the
  // posters that follow this one in its category; both lists wrap around.
  const after = (list: Poster[]) => {
    const at = list.findIndex((p) => p.slug === poster.slug);
    return at < 0 ? list : [...list.slice(at + 1), ...list.slice(0, at)];
  };
  const byArtist = artist ? after(artist.posters).slice(0, 2) : [];
  const recommendations = [
    ...byArtist,
    ...after(postersInCategory(poster.category)).filter((p) => !byArtist.some((x) => x.slug === p.slug)),
  ].slice(0, 8);
  const categoryName = t(CATEGORY_NAME_KEY[poster.category]);

  const breadcrumbItems = [
    { name: homeName, href: homeHref },
    { name: postersName, href: postersHref },
    { name: categoryName, href: categoryHref },
    { name: text.title },
  ];

  const story = POSTER_STORIES[poster.slug];
  const productUrl = `${SITE_URL}${localePath(locale, `/posters/${poster.slug}`)}`;
  // `shipped`: prints and framed prints travel by courier; the digital
  // file is e-mailed and carries no shipping details.
  const offer = (name: string, price: number, sku: string, shipped = true, query = "") => ({
    "@type": "Offer",
    name,
    sku,
    price,
    priceCurrency: "TRY",
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    url: `${productUrl}${query}`,
    seller: { "@type": "Organization", name: "opendigitalgallery" },
    ...(shipped ? { shippingDetails: SHIPPING_DETAILS } : {}),
    hasMerchantReturnPolicy: RETURN_POLICY,
  });
  // Every way to buy, so Merchant Center and the rich result see the
  // real price list: the digital file, each print size, each framed size.
  const offers = [
    offer("Dijital dosya", DIGITAL_PRICE, `${poster.slug}-digital`, false),
    ...poster.sizes.map((s) => offer(`Poster baskı ${s.label}`, s.price, `${poster.slug}-print-${s.code}`, true, posterVariantQuery("print", s.code))),
    ...poster.sizes.map((s) => offer(`Çerçeveli baskı ${s.label}`, s.framedPrice, `${poster.slug}-framed-${s.code}`, true, posterVariantQuery("framed", s.code))),
  ];
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: posterSeoTitle(poster, text),
    ...(text.knownAs ? { alternateName: [text.knownAs, text.title] } : {}),
    // The lead and, where the poster has one, its long read.
    description: [text.description, ...(story?.paragraphs ?? [])].join(" "),
    ...(story
      ? { additionalProperty: story.kunye.map(([name, value]) => ({ "@type": "PropertyValue", name, value })) }
      : {}),
    image: [`${SITE_URL}${posterImage(poster.slug, "hero")}`, `${SITE_URL}${posterImage(poster.slug, "og")}`],
    sku: poster.slug,
    brand: {
      "@type": "Brand",
      name: "opendigitalgallery",
    },
    category: "Poster",
    material: "300 g mat kuşe kağıt",
    color: FRAME_FINISHES.map((f) => f.name).join(", "),
    url: productUrl,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "TRY",
      lowPrice: DIGITAL_PRICE,
      highPrice: Math.max(...poster.sizes.map((s) => s.framedPrice)),
      offerCount: offers.length,
      availability: "https://schema.org/InStock",
      offers,
    },
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <section className="site-container pt-6 pb-section">
            {/* Full width like the rest of the site: everything on the
                page shares the gutter's left and right edge. */}
            <div>
            <Breadcrumb items={breadcrumbItems} />

            <PosterCustomizer poster={poster} locale={locale} text={text} />

            {story && <PosterStory story={story} locale={locale} />}

            <PosterDetails />

            <OrderSteps />

            {/* Where else this poster is listed, and the guides that help
                choose a size and a frame. */}
            <nav aria-label="İlgili sayfalar" className="mt-8 md:mt-10 border-t border-text/10 pt-6">
              <LinkLine label="Bu posterin yer aldığı seçkiler" links={posterListings(poster)} locale={locale} />
              <LinkLine label="Rehber ve araçlar" links={PRODUCT_HELPERS} locale={locale} className="mt-2" />
            </nav>

            {recommendations.length > 0 && (
              <section className="mt-section">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="display text-balance text-[32px] md:text-[56px]">
                    {t("postersRecommendTitle")}
                  </h2>
                  <div className="shrink-0 mb-1 md:mb-2 flex flex-wrap justify-end gap-x-5 gap-y-1 text-[15px] md:text-[18px]">
                    {artist && (
                      <Link
                        href={localePath(locale, `/posters/a/${artist.slug}`)}
                        className="text-text underline underline-offset-4 transition-colors hover:text-text/70"
                      >
                        {artist.name} posterleri
                      </Link>
                    )}
                    <Link href={categoryHref} className="text-text underline underline-offset-4 transition-colors hover:text-text/70">
                      {t("postersViewAll")}
                    </Link>
                  </div>
                </div>

                <ul className="mt-head grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-y-12 items-start">
                  {recommendations.map((p) => {
                    const recText = localizedPoster(p, locale);
                    return (
                      <li key={p.slug} className="group relative">
                        <Link
                          href={localePath(locale, `/posters/${p.slug}`)}
                          className="block"
                        >
                          <div
                            data-no-save
                            className="aspect-[4/5] rounded-[16px] bg-card flex items-center justify-center overflow-hidden"
                          >
                            <FramedPoster
                              slug={p.slug}
                              alt={recText.alt}
                              quality={70}
                              sizes="(max-width: 1024px) 36vw, 240px"
                              className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
                            />
                          </div>
                          <div className="mt-4">
                            <h3 className="text-[15px] md:text-[16px] font-medium leading-snug tracking-[-0.01em] text-text line-clamp-1">
                              {recText.title}
                            </h3>
                            <p className="mt-0.5 text-[13px] text-text/65 line-clamp-1">
                              {posterCaption(recText)}
                            </p>
                          </div>
                        </Link>
                        <QuickAddButton slug={p.slug} title={recText.title} sizes={p.sizes.map((x) => x.code)} />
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
