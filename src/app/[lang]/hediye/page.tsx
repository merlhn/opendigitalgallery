import type { Metadata } from "next";
import GiftGuide from "@/components/gifts/GiftGuide";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { brandTitle } from "@/lib/seoTitle";
import PageJsonLd from "@/components/seo/PageJsonLd";

const TITLE = "Poster ve tablo hediye fikirleri · çerçeveli baskı";
const DESCRIPTION =
  "Ev hediyesi için çerçeveli poster, ünlü tablo baskısı, fotoğraftan tablo ya da kişiye özel tasarım; hepsi hediye paketiyle. Hediye etmeden önce duvarında dene.";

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
    alternates: { canonical: localePath(locale, "/hediye") },
  };
}

export default function GiftPage() {
  return (
    <>
      <PageJsonLd path="/hediye" name="Poster ve tablo hediye fikirleri" description={DESCRIPTION} kind={{ type: "CollectionPage" }} />
      <GiftGuide />
    </>
  );
}
