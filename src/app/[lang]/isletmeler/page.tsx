import type { Metadata } from "next";
import BusinessPage from "@/components/business/BusinessPage";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { brandTitle } from "@/lib/seoTitle";
import PageJsonLd from "@/components/seo/PageJsonLd";

const TITLE = "İşletmeler için poster ve tablo · kafe, ofis, otel";
const DESCRIPTION =
  "Mimarlık ofisleri, oteller, kafe ve restoranlar için poster seçkisi, özel ölçüde baskı ve çerçeve. Toplu siparişe özel fiyat, kurumsal fatura, minimum adet yok.";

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
    alternates: { canonical: localePath(locale, "/isletmeler") },
  };
}

export default function Page() {
  return (
    <>
      <PageJsonLd path="/isletmeler" name="İşletmeler için poster ve tablo" description={DESCRIPTION} kind={{ type: "Service", serviceType: "Kurumsal poster baskı ve çerçeveleme", business: true }} />
      <BusinessPage />
    </>
  );
}
