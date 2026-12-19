import type { Metadata } from "next";
import App from "@/components/App";
import Footer from "@/components/Footer";
import { WallProvider } from "@/lib/store";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import AppGuide from "./AppGuide";
import { brandTitle } from "@/lib/seoTitle";
import PageJsonLd from "@/components/seo/PageJsonLd";

const META: Record<Locale, { title: string; description: string }> = {
  tr: {
    title: "Ücretsiz galeri duvarı tasarlayıcı · gerçek ölçekte planla",
    description:
      "Posterleri ve kendi görsellerini duvarının gerçek ölçüsünde yerleştir, boyut ve çerçeve rengini karşılaştır, düzeni PDF olarak indir. Ücretsiz, kurulum yok.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: { absolute: brandTitle(META[locale].title) },
    description: META[locale].description,
    alternates: {
      canonical: localePath(locale, "/app"),
    },
  };
}

// The full-viewport editor, then the guide and the footer below it: the
// page scrolls past the editor like every other page.
export default async function AppPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return (
    <>
      <PageJsonLd
        path="/app"
        name="Galeri duvarı tasarlayıcı"
        description={META[locale].description}
        kind={{ type: "WebApplication" }}
      />
      <WallProvider>
        <main>
          <App />
          <AppGuide locale={locale} />
        </main>
        <Footer />
      </WallProvider>
    </>
  );
}
