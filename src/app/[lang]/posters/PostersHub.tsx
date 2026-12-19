import { SplitHero } from "@/components/marketing";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import LinkLine from "@/components/seo/LinkLine";
import { TOOL_LINKS, guideLink, listingLink } from "@/lib/pageLinks";
import { ARTISTS, COLLECTIONS } from "@/lib/curated";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import PostersFilter from "./PostersFilter";
import { filterLabels, filterOptions, sortOptions, toFilterItems } from "./filterConfig";
import { POSTERS, POSTER_CATEGORY_ORDER, posterImage } from "@/lib/posters";
import { getTranslator, localePath, type Locale } from "@/lib/i18n";
import { HUB_META } from "./hubMeta";
import { PAGE, pagePath, pageSlice } from "./paging";
import { sortItems } from "./sorting";

const SITE_URL = "https://opendigitalgallery.com";

// The catalogue hub (/posters): split hero, breadcrumb and the whole
// catalogue in the filterable grid, paged on /posters/2, /posters/3, …
export default function PostersHub({ locale, page = 1 }: { locale: Locale; page?: number }) {
  const t = getTranslator(locale);
  const homeHref = localePath(locale, "/");
  const basePath = localePath(locale, "/posters");

  const breadcrumbItems = [
    { name: t("postersBreadcrumbHome"), href: homeHref },
    { name: t("postersBreadcrumbPosters") },
  ];

  const items = toFilterItems(POSTERS, locale);
  const pageItems = pageSlice(sortItems(items, "featured", locale, POSTER_CATEGORY_ORDER), page);
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("postersBreadcrumbPosters"),
    description: HUB_META[locale].description,
    url: `${SITE_URL}${pagePath(basePath, page)}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: POSTERS.length,
      // This page's tiles, as rendered; the count is the whole catalogue.
      itemListElement: pageItems.map((p, idx) => ({
        "@type": "ListItem",
        position: (page - 1) * PAGE + idx + 1,
        url: `${SITE_URL}${p.href}`,
        name: p.title,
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
            title={HUB_META[locale].h1}
            body={t("postersHubIntro")}
            cta={{ href: "#tum-posterler", label: t("postersHubCta") }}
            image={posterImage("city-on-the-move", "hero")}
          />

          <div className="site-container pt-6">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          <section id="tum-posterler" className="scroll-mt-32 pb-section">
            <div className="site-container">
              <PostersFilter
                items={items}
                options={filterOptions(locale, true)}
                sortOptions={sortOptions(locale)}
                locale={locale}
                labels={filterLabels(locale)}
                themeOrder={POSTER_CATEGORY_ORDER}
                basePath={basePath}
                page={page}
              />
              {/* The rest of the shop from the full list: every category,
                  artist, room and size page, then the guides and tools. */}
              <nav aria-label="Posterleri keşfet" className="mt-section border-t border-text/10 pt-8 md:pt-10">
                <h2 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">Posterleri keşfet</h2>
                <LinkLine label="Kategoriler" links={POSTER_CATEGORY_ORDER.map((c) => listingLink(c))} locale={locale} className="mt-3 md:mt-4" />
                <LinkLine label="Sanatçılar" links={ARTISTS.map((a) => ({ href: `/posters/a/${a.slug}`, label: a.name }))} locale={locale} className="mt-2" />
                <LinkLine label="Odalar, boyutlar ve seçkiler" links={COLLECTIONS.map((c) => ({ href: `/posters/c/${c.slug}`, label: c.name }))} locale={locale} className="mt-2" />
                <LinkLine
                  label="Rehber ve araçlar"
                  links={[guideLink("poster-boyutu"), guideLink("galeri-duvari"), TOOL_LINKS.designer, TOOL_LINKS.frames, TOOL_LINKS.set, TOOL_LINKS.categories]}
                  locale={locale}
                  className="mt-2"
                />
              </nav>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
