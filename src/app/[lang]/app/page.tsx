import type { Metadata } from "next";
import App from "@/components/App";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

const META: Record<Locale, { title: string; description: string }> = {
  tr: {
    title: "Duvar Tasarlayıcı — opendigitalgallery",
    description:
      "Tam ekran galeri duvarı tasarlayıcıyı aç. Baskılarını yükle, çerçeveleri yerine sürükle ve düzeni paylaş.",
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
    title: { absolute: META[locale].title },
    description: META[locale].description,
    robots: { index: false, follow: true },
    alternates: {
      canonical: localePath(locale, "/app"),
    },
  };
}

export default function AppPage() {
  return <App />;
}
