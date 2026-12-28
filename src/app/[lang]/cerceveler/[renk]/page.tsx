import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ProductDetails from "@/components/ProductDetails";
import { DELIVERY_DETAIL, SAFE_SHIPPING_DETAIL, customDetail, frontDetail, type Detail } from "@/lib/productInfo";
import { FRAMES, FRAME_PRICE_FROM, FRAME_SIZES, getFrame, priceLabel, sizeLabel } from "@/lib/frames";
import { RETURN_POLICY, SHIPPING_DETAILS } from "@/lib/merchantSchema";
import SizesAndMaterials from "./SizesAndMaterials";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { FrameGallery, FrameOptions } from "./FrameBuy";
import { brandTitle } from "@/lib/seoTitle";

const SITE_URL = "https://opendigitalgallery.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return FRAMES.map((f) => ({ lang: "tr", renk: f.slug }));
}

type Params = { params: Promise<{ lang: string; renk: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, renk } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const frame = getFrame(renk);
  if (!frame) return {};
  const title = brandTitle(`${frame.name} ahşap poster çerçevesi · 21 × 30'dan 60 × 90 cm'ye`);
  const description = `${frame.lead} ${FRAME_SIZES.map(sizeLabel).join(", ")} boyutlarında, seçtiğin boyutta yapılır.`;
  const path = localePath(locale, `/cerceveler/${frame.slug}`);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // A JPEG copy of the first photo: link previews (WhatsApp) skip WebP.
    openGraph: { title, description, url: path, type: "website", images: [{ url: `/frames/${frame.slug}/og.jpg`, width: 1200, height: 1200 }] },
    twitter: { card: "summary_large_image", title, description, images: [`/frames/${frame.slug}/og.jpg`] },
  };
}

// The supplier's facts, in our own words.
const DETAILS: Detail[] = [
  customDetail("Ahşap çerçeveler sana özel, seçtiğin boyutta yapılır."),
  { title: "Derin profil", desc: "Sade çizgili, derin profilli bir çerçeve; duvarda hafif bir gölge ve derinlik verir." },
  {
    title: "İki yerleşim",
    desc: "Görseli ön panelin hemen arkasına koyabilir ya da birlikte gelen montaj parçasıyla daha arkaya alıp içeride derinlik yaratabilirsin.",
  },
  { title: "Paspartu", desc: "Asitsiz (pH nötr) beyaz paspartuyla gelir; görselin rengini zamanla bozmaz." },
  frontDetail("içindeki görseli"),
  {
    title: "Asma",
    desc: "Dikey ya da yatay asılabilir. Arkadaki destek kancaları çerçeveyi sıkıca bir arada tutar; arka pano eğilmeye karşı güçlendirilmiştir.",
  },
  DELIVERY_DETAIL,
  SAFE_SHIPPING_DETAIL,
];

export default async function FramePage({ params }: Params) {
  const { lang, renk } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const frame = getFrame(renk);
  if (!frame) notFound();

  const listHref = localePath(locale, "/cerceveler");
  const breadcrumbItems = [
    { name: "Ana Sayfa", href: localePath(locale, "/") },
    { name: "Çerçeveler", href: listHref },
    { name: frame.name },
  ];
  const others = FRAMES.filter((f) => f.slug !== frame.slug);

  const frameUrl = `${SITE_URL}${localePath(locale, `/cerceveler/${frame.slug}`)}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${frame.name} ahşap çerçeve`,
    description: frame.lead,
    image: frame.photos.map((p) => `${SITE_URL}${p.file}`),
    sku: `cerceve-${frame.slug}`,
    url: frameUrl,
    brand: { "@type": "Brand", name: "opendigitalgallery" },
    category: "Çerçeve",
    material: "Ahşap",
    color: frame.name,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "TRY",
      lowPrice: Math.min(...FRAME_SIZES.map((s) => s.price)),
      highPrice: Math.max(...FRAME_SIZES.map((s) => s.price)),
      offerCount: FRAME_SIZES.length,
      availability: "https://schema.org/InStock",
      // One offer per size, each with its own price and code, all at the
      // page's address (see the note in the poster page).
      offers: FRAME_SIZES.map((s) => ({
        "@type": "Offer",
        name: `${frame.name} ahşap çerçeve ${sizeLabel(s)}`,
        sku: `cerceve-${frame.slug}-${s.w}x${s.h}`,
        price: s.price,
        priceCurrency: "TRY",
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        url: frameUrl,
        seller: { "@type": "Organization", name: "opendigitalgallery" },
        shippingDetails: SHIPPING_DETAILS,
        hasMerchantReturnPolicy: RETURN_POLICY,
      })),
    },
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <section className="site-container pt-6 pb-section">
            <Breadcrumb items={breadcrumbItems} />

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,640fr)_minmax(0,464fr)] gap-8 lg:gap-16 xl:gap-24 items-start">
              <div className="lg:sticky lg:top-32 w-full lg:max-w-[calc(100svh-240px)] lg:mx-auto">
                <FrameGallery frame={frame} />
              </div>
              <FrameOptions frame={frame} />
            </div>

            <ProductDetails details={DETAILS} />

            <SizesAndMaterials />

            <section className="mt-section">
              <div className="flex items-end justify-between gap-4">
                <h2 className="display text-balance text-[32px] md:text-[56px]">Diğer renkler</h2>
                <Link
                  href={listHref}
                  className="shrink-0 mb-1 md:mb-2 text-[15px] md:text-[18px] text-text underline underline-offset-4 transition-colors hover:text-text/70"
                >
                  Tüm çerçeveler
                </Link>
              </div>
              <ul className="mt-head grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 md:gap-y-12 items-start">
                {others.map((f) => (
                  <li key={f.slug}>
                    <Link href={localePath(locale, `/cerceveler/${f.slug}`)} className="group block">
                      <div className="relative aspect-square rounded-[16px] bg-card overflow-hidden">
                        <Image
                          src={f.photos[0].file}
                          alt={f.photos[0].alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, 50vw"
                          className="object-contain mix-blend-multiply p-[12%] transition-transform duration-500 group-hover:-translate-y-1"
                        />
                      </div>
                      <h3 className="mt-4 text-[18px] md:text-[20px] font-medium tracking-[-0.015em] group-hover:text-accent transition-colors">
                        {f.name} ahşap çerçeve
                      </h3>
                      <p className="mt-1 text-[14px] md:text-[15px] text-text/70 tabular-nums">
                        {priceLabel(FRAME_PRICE_FROM)}&apos;den başlayan fiyatlarla
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
