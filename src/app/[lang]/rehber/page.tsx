import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import LinkLine from "@/components/seo/LinkLine";
import { TOOL_LINKS, listingLink } from "@/lib/pageLinks";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import FramedPoster from "@/components/FramedPoster";
import LifestylePhoto from "@/components/LifestylePhoto";
import { GUIDES } from "@/lib/guides";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { brandTitle } from "@/lib/seoTitle";

const SITE_URL = "https://opendigitalgallery.com";

const META = {
  title: "Rehber · galeri duvarı, poster boyutu, çerçeve ve asma",
  description:
    "Galeri duvarı, poster boyutu, çerçeveleme, salon duvarı, poster asma ve film afişi koleksiyonu rehberleri; ölçüler, aralıklar, asma yüksekliği ve fiyatlarla.",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const path = localePath(locale, "/rehber");
  return {
    title: { absolute: brandTitle(META.title) },
    description: META.description,
    alternates: { canonical: path },
    openGraph: { title: META.title, description: META.description, url: path, type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: META.title, description: META.description, images: [SHARE_IMAGE] },
  };
}

// The guides, one row each: the cover poster, the title, a line and the
// link. More guides (rooms, your own photo) join this list as they are
// written.
export default async function GuidesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Rehber",
    description: META.description,
    url: `${SITE_URL}${localePath(locale, "/rehber")}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: GUIDES.length,
      itemListElement: GUIDES.map((g, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}${localePath(locale, `/rehber/${g.slug}`)}`,
        name: g.title,
      })),
    },
  };
  return (
    <WallProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <div className="site-container pt-6 pb-section">
            <Breadcrumb items={[{ name: "Ana Sayfa", href: localePath(locale, "/") }, { name: "Rehber" }]} />
            <header className="mt-head">
              <h1 className="display text-balance text-[38px] md:text-[56px]">Rehber</h1>
              <p className="mt-5 md:mt-6 text-[17px] md:text-[19px] leading-[1.5] text-text/75">
                Poster alırken en çok sorulan sorular: hangi boy, hangi çerçeve, nasıl asılır, salona ne gider. Yirmi rehber bu soruları santimetreyle, fiyatla ve odana göre cevaplıyor; kanepenin üstüne kaç poster gider, alçıpana hangi kanca çakılır, meşe mi siyah mı. Her adımı ücretsiz duvar tasarlayıcıda kendi duvarının ölçüsüyle deneyebilirsin.
              </p>
            </header>

            <ul className="mt-section border-t border-text/10">
              {GUIDES.map((g, i) => (
                <li key={g.slug} className="border-b border-text/10">
                  <Link href={localePath(locale, `/rehber/${g.slug}`)} className="group grid gap-x-8 gap-y-4 py-8 md:py-10 md:grid-cols-[4rem_1fr_300px] items-center">
                    <p className="display text-[28px] md:text-[34px] leading-none text-text/25 tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                    <div>
                      <h2 className="text-[24px] md:text-[30px] font-medium tracking-[-0.02em] group-hover:text-accent transition-colors">{g.title}</h2>
                      <p className="mt-2 text-[15px] md:text-[16px] leading-[1.6] text-text/70">{g.teaser}</p>
                      <p className="mt-3 text-[14px] underline underline-offset-4 decoration-text/30 group-hover:decoration-accent transition-colors">Rehberi oku</p>
                    </div>
                    <div className="hidden md:block">
                      <LifestylePhoto
                        slot={g.photo}
                        sizes="300px"
                        className="transition-transform duration-500 group-hover:-translate-y-1"
                        fallback={
                          <div className="flex h-[200px] items-center justify-center rounded-[16px] bg-card">
                            <FramedPoster slug={g.cover} sizes="120px" portrait="h-[78%]" landscape="w-[84%]" className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1" />
                          </div>
                        }
                      />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <nav aria-label="İlgili sayfalar" className="border-t border-text/10 pt-6 pb-section">
              <LinkLine
                label="Poster seç"
                links={[TOOL_LINKS.posters, TOOL_LINKS.categories, listingLink("cerceveli"), listingLink("salon"), listingLink("film-posters"), TOOL_LINKS.gift]}
                locale={locale}
              />
              <LinkLine
                label="Araçlar"
                links={[TOOL_LINKS.designer, TOOL_LINKS.templates, TOOL_LINKS.set, TOOL_LINKS.frames, TOOL_LINKS.custom]}
                locale={locale}
                className="mt-2"
              />
            </nav>
          </div>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
