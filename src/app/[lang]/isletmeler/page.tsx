import type { Metadata } from "next";
import BusinessPage from "@/components/business/BusinessPage";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: "İşletmeler İçin Poster ve Çerçeve — Ücretsiz Danışmanlık",
    description:
      "Mimarlık ofisleri, oteller, kafe ve restoranlar için poster seçkisi, özel ölçüde baskı ve çerçeve. Toplu siparişe özel fiyat, kurumsal fatura, minimum adet yok.",
    alternates: { canonical: localePath(locale, "/isletmeler") },
  };
}

export default function Page() {
  return <BusinessPage />;
}
