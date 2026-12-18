import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import TemplateDiagram from "@/components/guides/TemplateDiagram";
import { priceLabel } from "@/lib/frames";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { brandTitle } from "@/lib/seoTitle";
import { WALL_TEMPLATES, templateSize, templateTotals } from "@/lib/wallTemplates";

const SITE_URL = "https://opendigitalgallery.com";
const TITLE = "Hazır duvar düzenleri · üçlü, ikili, ızgara tablo düzeni";
const DESCRIPTION =
  "Altı hazır galeri duvarı düzeni: üçleme, ikili, dörtlü ve altılı ızgara, asimetrik düzen, koridor sırası. Ölçüleri ve fiyatıyla; tek tıkla tasarlayıcıda aç.";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: { absolute: brandTitle(TITLE) },
    description: DESCRIPTION,
    alternates: { canonical: localePath(locale, "/app/sablon") },
  };
}

// The ready layouts: one row of facts and a to-scale drawing each.
export default async function TemplatesPage({ params }: Params) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const href = (p: string) => localePath(locale, p);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Hazır duvar düzenleri",
    description: DESCRIPTION,
    url: `${SITE_URL}${href("/app/sablon")}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: WALL_TEMPLATES.length,
      itemListElement: WALL_TEMPLATES.map((t, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}${href(`/app/sablon/${t.slug}`)}`,
        name: t.title,
      })),
    },
  };
  return (
    <WallProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <div className="site-container pt-6 pb-section">
            <Breadcrumb
              items={[
                { name: "Ana Sayfa", href: href("/") },
                { name: "Duvar tasarlayıcı", href: href("/app") },
                { name: "Hazır düzenler" },
              ]}
            />
            <header className="mt-head">
              <h1 className="display text-balance text-[38px] md:text-[56px]">Hazır duvar düzenleri</h1>
              <p className="mt-5 md:mt-6 text-[17px] md:text-[19px] leading-[1.5] text-text/75">
                Altı düzen, hepsi sattığımız boylarda ve 1 cm'lik ahşap çerçevenin dış ölçüsüyle çizildi. Her birinin kapladığı yer, aralığı ve
                fiyatı yazıyor; beğendiğini duvar tasarlayıcıda boş çerçeveler olarak açıp kendi posterlerinle doldurabilirsin.
              </p>
            </header>
            <ul className="mt-section grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {WALL_TEMPLATES.map((t) => {
                const size = templateSize(t);
                const totals = templateTotals(t);
                return (
                  <li key={t.slug}>
                    <Link href={href(`/app/sablon/${t.slug}`)} className="group block">
                      <TemplateDiagram template={t} />
                      <h2 className="mt-4 text-[17px] md:text-[18px] font-medium tracking-[-0.01em] group-hover:text-accent transition-colors">{t.name}</h2>
                      <p className="mt-1 text-[14px] leading-[1.55] text-text/65">
                        {t.pieces.length} çerçeve · {size.w} × {size.h} cm · baskı {priceLabel(totals.print)}, çerçeveli {priceLabel(totals.framed)}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
