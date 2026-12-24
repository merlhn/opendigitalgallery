import Link from "next/link";
import { SplitHero } from "@/components/marketing";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import LinkLine, { type PageLink } from "@/components/seo/LinkLine";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import PostersFilter from "./PostersFilter";
import { PAGE, pagePath, pageSlice } from "./paging";
import { sortItems } from "./sorting";
import { filterLabels, filterOptions, sortOptions, toFilterItems } from "./filterConfig";
import { type Poster, posterImage } from "@/lib/posters";
import { getTranslator, localePath, type Locale } from "@/lib/i18n";

const SITE_URL = "https://opendigitalgallery.com";

// Categories open with the split hero (a tuned cover crop of one poster);
// collections and artist pages open with a plain centred heading and go
// straight to the grid.
export type CuratedHero =
  | { kind: "image"; image: string; focus?: string; zoom?: number; band?: [number, number]; imageBg?: string }
  | { kind: "none" };


export type CuratedView = {
  /** Route under the site root, e.g. /posters/c/salon. */
  path: string;
  /** Short name for the breadcrumb and the schema. */
  name: string;
  h1: string;
  heroBody: string;
  description: string;
  eyebrow: string;
  intro: string[];
  posters: Poster[];
  hero: CuratedHero;
  /** Sibling pages shown as a tab row under the heading (the room pages). */
  tabs?: { href: string; label: string; active: boolean }[];
  /** A second, smaller row under the tabs: pages inside this one (the artists of a category). */
  subnav?: { label: string; links: PageLink[] };
  /** Neighbouring pages, linked in a line under the "hakkında" copy. */
  related?: PageLink[];
  /** One page only: the first page's tiles, then this link instead of page numbers. */
  seeAll?: PageLink;
  /** Guides and tools that go with this listing (lib/pageLinks). */
  helpers?: PageLink[];
  /** Theme order for the default sort; a one-category listing leaves it out. */
  themeOrder?: readonly string[];
  /** Extra JSON-LD, e.g. a Person for an artist page. */
  about?: Record<string, unknown>;
};

// One listing page: split hero, breadcrumb, the filterable grid, the
// "hakkında" copy and the FAQ. Category, collection and artist pages all
// render through here so they stay identical in layout and markup.
export default function CuratedPage({ locale, view, page = 1 }: { locale: Locale; view: CuratedView; page?: number }) {
  const t = getTranslator(locale);
  const basePath = localePath(locale, view.path);
  const url = `${SITE_URL}${pagePath(basePath, page)}`;

  const breadcrumbItems = [
    { name: t("postersBreadcrumbHome"), href: localePath(locale, "/") },
    { name: t("postersBreadcrumbPosters"), href: localePath(locale, "/posters") },
    { name: view.name },
  ];

  const items = toFilterItems(view.posters, locale);
  // The tiles this page renders, in the grid's default order.
  const pageItems = pageSlice(sortItems(items, "featured", locale, view.themeOrder), page);
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: view.h1,
    description: view.description,
    url,
    ...(view.about ? { about: view.about } : {}),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: view.posters.length,
      // This page's tiles, as rendered; the count is the whole listing.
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
          {view.hero.kind === "image" ? (
            <SplitHero
              eyebrow={view.eyebrow}
              title={view.h1}
              body={view.heroBody}
              cta={{ href: "#posterler", label: t("postersHubCta") }}
              image={view.hero.image}
              focus={view.hero.focus}
              zoom={view.hero.zoom}
              band={view.hero.band}
              imageBg={view.hero.imageBg}
            />
          ) : (
            <div className="site-container pt-6">
              <Breadcrumb items={breadcrumbItems} />
              {view.tabs ? (
                <>
                  <header className="pt-5 md:pt-6">
                    <h1 className="display text-balance text-[28px] md:text-[34px] leading-[1.1]">{view.h1}</h1>
                    <p className="mt-2 md:mt-3 text-[14px] md:text-[15px] leading-[1.6] text-text/70">
                      {view.heroBody}
                    </p>
                  </header>
                  <nav aria-label="İlgili sayfalar" className="mt-6 md:mt-8 border-t border-border">
                    <ul className="flex gap-x-5 md:gap-x-7 overflow-x-auto whitespace-nowrap md:flex-wrap md:overflow-visible">
                      {view.tabs.map((tab) => (
                        <li key={tab.href}>
                          <Link
                            href={localePath(locale, tab.href)}
                            aria-current={tab.active ? "page" : undefined}
                            className={`block py-3 text-[14px] md:text-[15px] border-b-2 -mb-px transition-colors ${
                              tab.active ? "border-text text-text font-medium" : "border-transparent text-text/70 hover:text-text"
                            }`}
                          >
                            {tab.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                  {view.subnav && (
                    <nav aria-label={view.subnav.label} className="border-t border-border">
                      <ul className="flex items-baseline gap-x-5 md:gap-x-6 overflow-x-auto whitespace-nowrap md:flex-wrap md:overflow-visible py-3 text-[13px] md:text-[14px]">
                        <li className="text-text/50">{view.subnav.label}</li>
                        {view.subnav.links.map((l) => (
                          <li key={l.href}>
                            <Link href={localePath(locale, l.href)} className="text-text/70 hover:text-text transition-colors">
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  )}
                </>
              ) : (
                <header className="mx-auto max-w-[900px] pt-8 md:pt-12 pb-1 md:pb-2 text-center">
                  <p className="text-[12px] text-text/60">{view.eyebrow}</p>
                  <h1 className="display text-balance mt-1.5 text-[28px] md:text-[36px] leading-[1.1]">{view.h1}</h1>
                  <p className="mt-2.5 md:mt-3 text-[14px] md:text-[15px] leading-[1.6] text-text/70">
                    {view.heroBody}
                  </p>
                </header>
              )}
            </div>
          )}
          <section id="posterler" className={`scroll-mt-32 site-container pb-section ${view.tabs ? "" : "pt-6"}`}>
            {view.hero.kind === "image" && <Breadcrumb items={breadcrumbItems} />}

            <PostersFilter
              items={items}
              options={filterOptions(locale, new Set(view.posters.map((p) => p.category)).size > 1)}
              sortOptions={sortOptions(locale)}
              locale={locale}
              labels={filterLabels(locale)}
              themeOrder={view.themeOrder}
              galleryToggle={Boolean(view.tabs)}
              basePath={basePath}
              page={page}
              seeAll={view.seeAll && { href: localePath(locale, view.seeAll.href), label: view.seeAll.label }}
              eagerTiles={view.hero.kind === "image" ? 0 : 4}
            />

            {/* The long read for search sits last, small and in two
                columns, so the posters and the answers stay first. */}
            <section className="mt-section border-t border-text/10 pt-8 md:pt-10" aria-labelledby="hakkinda">
              <h2 id="hakkinda" className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">
                {view.h1} hakkında
              </h2>
              {/* The copy is on the first page only; later pages point back
                  to it, so the same text is not repeated on each of them. */}
              {page <= 1 ? (
                <div className="mt-3 md:mt-4 md:columns-2 gap-x-12 text-[14px] leading-[1.65] text-text/65">
                  {view.intro.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="mb-4 break-inside-avoid">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="mt-3 md:mt-4 mb-4 text-[14px] leading-[1.65] text-text/65">
                  {view.heroBody}{" "}
                  <Link href={basePath} className="underline underline-offset-2 hover:text-text">
                    Seçkinin tanıtımı ilk sayfada
                  </Link>
                  .
                </p>
              )}
              <LinkLine label="Benzer sayfalar" links={view.related ?? []} locale={locale} />
              <LinkLine label="Rehber ve araçlar" links={view.helpers ?? []} locale={locale} className="mt-2" />
            </section>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
