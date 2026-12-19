import type { Metadata } from "next";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { getTranslator, isLocale, localePath, type Locale, type TranslationKey } from "@/lib/i18n";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { brandTitle } from "@/lib/seoTitle";

const PATH = "/sikca-sorulan-sorular";

const META = {
  title: "Sıkça sorulan sorular · sipariş, teslimat, baskı ve boyut",
  description:
    "Poster siparişi nasıl verilir, dijital poster nasıl teslim edilir, baskı ve çerçeveli seçenekler, hangi boyut seçilir: en çok sorulan soruların cevapları.",
};

// The questions that used to close the home page, in the same order.
const FAQ_KEYS: { q: TranslationKey; a: TranslationKey }[] = [
  { q: "faqOrderQ", a: "faqOrderA" },
  { q: "faqDeliveryQ", a: "faqDeliveryA" },
  { q: "faqPrintQ", a: "faqPrintA" },
  { q: "faqSizeQ", a: "faqSizeA" },
  { q: "faqFreeQ", a: "faqFreeA" },
  { q: "faqImagesQ", a: "faqImagesA" },
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const path = localePath(locale, PATH);
  return {
    title: { absolute: brandTitle(META.title) },
    description: META.description,
    alternates: { canonical: path },
    openGraph: { title: META.title, description: META.description, url: path, type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title: META.title, description: META.description, images: [SHARE_IMAGE] },
  };
}

// The site's general questions on a page of their own (the footer links
// here). One question per row between hairlines; a row opens on click. The
// pages with their own questions (custom print, photo print, business) keep
// them.
export default async function FaqPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const t = getTranslator(locale);
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <div className="site-container pt-6 pb-section">
            <Breadcrumb items={[{ name: "Ana Sayfa", href: localePath(locale, "/") }, { name: "Sıkça sorulan sorular" }]} />
            <h1 className="mt-head display text-balance text-[38px] md:text-[56px]">{t("faqTitle")}</h1>
            <div className="mt-head border-t border-text/10">
              {FAQ_KEYS.map(({ q, a }) => (
                <details key={q} className="faq group border-b border-text/10">
                  <summary className="flex items-center justify-between gap-6 cursor-pointer py-6 md:py-7 text-[19px] md:text-[24px] font-medium tracking-[-0.02em]">
                    {t(q)}
                    <svg viewBox="0 0 16 16" className="faq-chevron h-4 w-4 shrink-0 text-accent transition-transform" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3.5 6l4.5 4.5L12.5 6" />
                    </svg>
                  </summary>
                  <p className="pb-6 md:pb-7 -mt-1 text-[16px] md:text-[17px] leading-[1.6] text-text/80">{t(a)}</p>
                </details>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
