import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { LocaleProvider } from "@/lib/settings";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://opendigitalgallery.com";
const SITE_NAME = "opendigitalgallery";

const DEFAULTS: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  en: {
    title: "Free Gallery Wall Designer — Plan Your Wall Online",
    description:
      "Free gallery wall designer. Upload prints, set room scale, drag frames into place, and share — runs entirely in your browser, no signup.",
    ogLocale: "en_US",
  },
  tr: {
    title: "Ücretsiz Galeri Duvarı Tasarlayıcı — Duvarını Çevrimiçi Planla",
    description:
      "Ücretsiz galeri duvarı tasarlayıcı. Baskılarını yükle, oda ölçeğini ayarla, çerçeveleri yerine sürükle ve paylaş — tamamen tarayıcında çalışır, kayıt gerektirmez.",
    ogLocale: "tr_TR",
  },
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const d = DEFAULTS[locale];
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: { default: d.title, template: "%s — opendigitalgallery" },
    description: d.description,
    robots: { index: true, follow: true },
    openGraph: {
      title: d.title,
      description: d.description,
      siteName: SITE_NAME,
      type: "website",
      locale: d.ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: d.title,
      description: d.description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${inter.variable} min-h-full`}>
      <body className="min-h-full">
        <LocaleProvider locale={lang}>{children}</LocaleProvider>
      </body>
      <GoogleAnalytics gaId="G-Y5N639T7N8" />
    </html>
  );
}
