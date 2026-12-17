import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_NAME_KEY, CATEGORY_DESC_KEY, COLLECTION_COVER } from "@/lib/collections";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import FramedPoster from "@/components/FramedPoster";
import { SplitHero } from "@/components/marketing";
import { postersInCategory, POSTER_CATEGORY_ORDER, posterImage } from "@/lib/posters";
import { getTranslator, isLocale, localePath, type Locale } from "@/lib/i18n";
import { SHARE_IMAGE } from "@/lib/shareImage";

const SITE_URL = "https://opendigitalgallery.com";

const META: Record<Locale, { title: string; description: string }> = {
  tr: {
    title: "Poster kategorileri — opendigitalgallery",
    description:
      "Film posterlerinden ünlü tablolara, tipografiden yeme-içmeye: opendigitalgallery'deki bütün poster kategorileri.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const path = localePath(locale, "/kategoriler");
  const m = META[locale];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path },
    openGraph: { title: m.title, description: m.description, url: path, type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [SHARE_IMAGE] },
  };
}

// Every poster category on one page, under a split hero: cover, count,
// name and a one-line pitch, each linking to its category page. The shop page lists the
// posters themselves; the header's Tema menu and the footer link here.
export default async function CategoriesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const t = getTranslator(locale);
  const categories = POSTER_CATEGORY_ORDER.filter((c) => postersInCategory(c).length > 0);

  const breadcrumbItems = [
    { name: t("postersBreadcrumbHome"), href: localePath(locale, "/") },
    { name: t("postersBreadcrumbPosters"), href: localePath(locale, "/posters") },
    { name: "Kategoriler" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Poster kategorileri",
    description: META[locale].description,
    url: `${SITE_URL}${localePath(locale, "/kategoriler")}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: categories.length,
      itemListElement: categories.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}${localePath(locale, `/posters/c/${c}`)}`,
        name: t(CATEGORY_NAME_KEY[c]),
      })),
    },
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <SplitHero
            title="Temana göre poster seç"
            body={`Film afişlerinden ünlü tablolara, tipografiden yeme-içmeye ${categories.length} kategori. Birini seç, o temadaki bütün posterleri gör.`}
            cta={{ href: "#kategori-listesi", label: "Kategorileri gör" }}
            image={posterImage("cafe-terrace-at-night", "hero")}
          />
          <div id="kategori-listesi" className="scroll-mt-24 site-container pt-6 pb-section">
            <Breadcrumb items={breadcrumbItems} />
            <ul className="mt-head grid gap-x-4 gap-y-8 md:gap-y-12 grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <li key={category} className="flex flex-col">
                  <Link href={localePath(locale, `/posters/c/${category}`)} className="group block">
                    <div className="relative aspect-[4/3] rounded-[16px] bg-card overflow-hidden flex items-center justify-center">
                      <FramedPoster
                        slug={COLLECTION_COVER[category]}
                        sizes="160px"
                        portrait="h-[78%]"
                        className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
                      />
                    </div>
                    <p className="mt-4 text-[13px] text-text/60 tabular-nums">
                      {postersInCategory(category).length} {t("postersHubPosterCount")}
                    </p>
                    <h2 className="mt-1 text-[18px] md:text-[20px] font-medium tracking-[-0.015em] group-hover:text-accent transition-colors">
                      {t(CATEGORY_NAME_KEY[category])}
                    </h2>
                    <p className="mt-1 text-[14px] md:text-[15px] text-text/70 line-clamp-2">
                      {t(CATEGORY_DESC_KEY[category])}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
