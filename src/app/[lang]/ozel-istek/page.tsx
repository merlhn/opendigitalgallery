import type { Metadata } from "next";
import CustomRequest from "@/components/custom/CustomRequest";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { brandTitle } from "@/lib/seoTitle";
import PageJsonLd from "@/components/seo/PageJsonLd";

const TITLE = "Poster baskı · kendi tasarımını istediğin boyutta bastır";
const DESCRIPTION =
  "Poster baskı ve afiş basımı: fotoğrafını, çizimini ya da tasarımını gönder; 21 × 30'dan 60 × 90 cm'ye kadar poster ya da çerçeveli tablo olarak basalım.";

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
    alternates: { canonical: localePath(locale, "/ozel-istek") },
  };
}

export default function CustomRequestPage() {
  return (
    <>
      <PageJsonLd path="/ozel-istek" name="Kişiye özel poster baskı" description={DESCRIPTION} kind={{ type: "Service", serviceType: "Kişiye özel poster baskı" }} />
      <CustomRequest />
    </>
  );
}
