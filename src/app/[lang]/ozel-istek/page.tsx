import type { Metadata } from "next";
import CustomRequest from "@/components/custom/CustomRequest";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: "Özel Poster Üretimi — Tasarımını Gönder",
    description:
      "Kendi fotoğrafını, çizimini ya da tasarımını gönder; baskıya hazırlayıp istediğin boyutta poster olarak üretelim. İsteğini birkaç adımda WhatsApp'tan ilet.",
    alternates: { canonical: localePath(locale, "/ozel-istek") },
  };
}

export default function CustomRequestPage() {
  return <CustomRequest />;
}
