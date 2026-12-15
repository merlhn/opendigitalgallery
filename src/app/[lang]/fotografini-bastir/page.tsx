import type { Metadata } from "next";
import PhotoPrint from "@/components/custom/PhotoPrint";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    title: "Fotoğrafını Bastır — Çerçeveli Fotoğraf Tasarla",
    description:
      "Özel anlarını, sevdiğin tasarımları ve seyahat fotoğraflarını siyah ya da beyaz çerçevede, beyaz paspartuyla duvara yakışan bir ürüne dönüştür. 25 × 25 ya da 21 × 30 cm; editörde 3D olarak tasarla.",
    alternates: { canonical: localePath(locale, "/fotografini-bastir") },
  };
}

export default function PhotoPrintPage() {
  return <PhotoPrint />;
}
