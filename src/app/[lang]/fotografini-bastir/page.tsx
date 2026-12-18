import type { Metadata } from "next";
import PhotoPrint from "@/components/custom/PhotoPrint";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { brandTitle } from "@/lib/seoTitle";
import PageJsonLd from "@/components/seo/PageJsonLd";

const TITLE = "Fotoğraftan çerçeveli tablo · paspartulu çerçeveye baskı";
const DESCRIPTION =
  "Fotoğrafını foto tablo olarak bastır: siyah ya da beyaz ahşap çerçeve, beyaz paspartu, 25 × 25 ya da 21 × 30 cm. Kadrajı editörde ayarla, çerçeveli gelsin.";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: { absolute: brandTitle(TITLE) },
    description: DESCRIPTION,
    alternates: { canonical: localePath(locale, "/fotografini-bastir") },
  };
}

export default function PhotoPrintPage() {
  return (
    <>
      <PageJsonLd path="/fotografini-bastir" name="Fotoğraftan çerçeveli tablo" description={DESCRIPTION} kind={{ type: "Service", serviceType: "Fotoğraf baskı ve çerçeveleme" }} />
      <PhotoPrint />
    </>
  );
}
