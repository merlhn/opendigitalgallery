import type { Metadata } from "next";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import { BUNDLE_TIERS } from "@/lib/bundle";
import { getTranslator, isLocale, localePath, type Locale } from "@/lib/i18n";
import { POSTERS } from "@/lib/posters";
import { brandTitle } from "@/lib/seoTitle";
import { filterOptions, toFilterItems } from "../posters/filterConfig";
import BundleBuilder from "./BundleBuilder";

const TITLE = "Poster seti oluştur · 2'li, 3'lü, 4'lü, 5'li poster seti";
const DESCRIPTION =
  "Kendi poster setini oluştur: 2 posterde %10, 3'te %15, 4'te %20, 5'te %25 indirim. Her poster için boyut ve çerçeve seç; baskı, çerçeveli tablo ya da dijital.";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: { absolute: brandTitle(TITLE) },
    description: DESCRIPTION,
    alternates: { canonical: localePath(locale, "/set-olustur") },
  };
}

// Build a set: the poster grid on the left, the set panel on the right.
export default async function BundlePage({ params }: Params) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const t = getTranslator(locale);
  const tiers = BUNDLE_TIERS.map((x) => `${x.size} posterde %${x.percent}`).join(", ");
  return (
    <WallProvider>
      <PageJsonLd path="/set-olustur" name="Poster seti oluştur" description={DESCRIPTION} kind={{ type: "CollectionPage" }} />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <div className="site-container pt-6 pb-section">
            <Breadcrumb
              items={[
                { name: t("postersBreadcrumbHome"), href: localePath(locale, "/") },
                { name: t("postersBreadcrumbPosters"), href: localePath(locale, "/posters") },
                { name: "Set oluştur" },
              ]}
            />
            <header className="pt-5 md:pt-6">
              <h1 className="display text-balance text-[28px] md:text-[34px] leading-[1.1]">Poster seti oluştur</h1>
              <p className="mt-2 md:mt-3 text-[14px] md:text-[15px] leading-[1.6] text-text/70">
                Birlikte alınan posterlerde indirim var: {tiers}. İndirim baskıya ve dijital dosyaya uygulanır; çerçeve fiyatı değişmez. Her
                poster için boyutu ve çerçeveyi ayrı seçebilirsin.
              </p>
            </header>
            <BundleBuilder
              locale={locale}
              items={toFilterItems(POSTERS, locale)}
              options={filterOptions(locale, true)}
            />
          </div>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
