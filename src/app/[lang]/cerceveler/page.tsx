import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { SplitHero } from "@/components/marketing";
import { FRAMES, FRAME_PRICE_FROM, FRAME_SIZES, priceLabel, sizeLabel } from "@/lib/frames";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { SHARE_IMAGE } from "@/lib/shareImage";

const SITE_URL = "https://opendigitalgallery.com";

const META: Record<Locale, { title: string; description: string }> = {
  tr: {
    title: "Ahşap çerçeveler — opendigitalgallery",
    description: `Meşe, ceviz, huş ve siyah ahşap çerçeveler; ${FRAME_SIZES.map(sizeLabel).join(", ")} boyutlarında, seçtiğin boyutta yapılır.`,
  },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const path = localePath(locale, "/cerceveler");
  const m = META[locale];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path },
    openGraph: { title: m.title, description: m.description, url: path, type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [SHARE_IMAGE] },
  };
}

// The frames on their own: a split hero, then one card per colour (the
// empty frame, name, starting price) linking to its product page.
export default async function FramesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";

  const breadcrumbItems = [{ name: "Ana Sayfa", href: localePath(locale, "/") }, { name: "Çerçeveler" }];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Ahşap çerçeveler",
    description: META[locale].description,
    url: `${SITE_URL}${localePath(locale, "/cerceveler")}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: FRAMES.length,
      itemListElement: FRAMES.map((f, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}${localePath(locale, `/cerceveler/${f.slug}`)}`,
        name: `${f.name} ahşap çerçeve`,
      })),
    },
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <SplitHero
            title="Ahşap çerçeveler"
            body={`Meşe, ceviz, huş ve siyah. Her çerçeve sana özel, seçtiğin boyutta yapılır; ${priceLabel(FRAME_PRICE_FROM)}'den başlayan fiyatlarla.`}
            cta={{ href: "#cerceve-listesi", label: "Çerçeveleri gör" }}
            image="/frames/mese/3.webp"
            imageBg="#f2f2f2"
          />
          <div id="cerceve-listesi" className="scroll-mt-24 site-container pt-6 pb-section">
            <Breadcrumb items={breadcrumbItems} />
            <ul className="mt-head grid gap-x-4 gap-y-8 md:gap-y-12 grid-cols-2 lg:grid-cols-4">
              {FRAMES.map((f) => (
                <li key={f.slug}>
                  <Link href={localePath(locale, `/cerceveler/${f.slug}`)} className="group block">
                    <div className="relative aspect-square rounded-[16px] bg-card overflow-hidden">
                      <Image
                        src={f.photos[0].file}
                        alt={f.photos[0].alt}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-contain mix-blend-multiply p-[12%] transition-transform duration-500 group-hover:-translate-y-1"
                      />
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15" style={{ background: f.hex }} />
                      <h2 className="text-[18px] md:text-[20px] font-medium tracking-[-0.015em] group-hover:text-accent transition-colors">
                        {f.name} ahşap çerçeve
                      </h2>
                    </div>
                    <p className="mt-1 text-[14px] md:text-[15px] text-text/70">{f.lead}</p>
                    <p className="mt-2 text-[15px] font-medium tabular-nums">{priceLabel(FRAME_PRICE_FROM)}&apos;den başlayan fiyatlarla</p>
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
