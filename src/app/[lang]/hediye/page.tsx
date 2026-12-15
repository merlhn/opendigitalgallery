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
    title: "Hediye Rehberi — Hediyelik Poster Fikirleri",
    description:
      "Sinemaseverden gezgine, sevdiklerinin ilgi alanına göre seçilmiş hediyelik poster fikirleri. Hediye etmeden önce duvarında ücretsiz dene ya da kendi tasarımını özel ürettir.",
    alternates: { canonical: localePath(locale, "/hediye") },
  };
}

export default function GiftPage() {
  return <GiftGuide />;
}
