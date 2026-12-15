import type { Metadata } from "next";
import GiftGuide from "@/components/gifts/GiftGuide";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: "Hediye Rehberi — Poster, Fotoğraf Baskısı ve Özel Tasarım",
    description:
      "Sevdiklerin için poster, çerçeveli fotoğraf baskısı ya da kişiye özel tasarım; hepsi hediye paketiyle. Hediye etmeden önce duvarında ücretsiz dene.",
    alternates: { canonical: localePath(locale, "/hediye") },
  };
}

export default function GiftPage() {
  return <GiftGuide />;
}
