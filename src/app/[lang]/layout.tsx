import type { Metadata } from "next";
import { Inter, Onest } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { LocaleProvider } from "@/lib/settings";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n";
import SupportWidget from "@/components/SupportWidget";
import ConsentManager from "@/components/consent/ConsentManager";
import { brandTitle } from "@/lib/seoTitle";

// latin-ext carries the Turkish letters (ğ, ş, ı, İ …); without it those
// glyphs fall back to a system font.
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// The wordmark stays in Inter Bold (the brand's logo type); everything else
// is Onest. Only the Latin subset and weight it needs.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "700",
  display: "swap",
});

const SITE_URL = "https://opendigitalgallery.com";
const SITE_NAME = "opendigitalgallery";

const DEFAULTS: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  tr: {
    title: "Poster ve çerçeveli tablo · film afişleri, ünlü tablolar",
    description:
      "Film afişlerinden ünlü tablolara, Bauhaus'tan caz afişlerine yüzlerce poster; baskı ya da çerçeveli tablo olarak. Satın almadan önce duvarında ücretsiz dene.",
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
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const d = DEFAULTS[locale];
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: { default: brandTitle(d.title), template: "%s — opendigitalgallery" },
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
    <html lang={lang} className={`${onest.variable} ${inter.variable} min-h-full`}>
      <body className="min-h-full">
        <LocaleProvider locale={lang}>
          {children}
          <SupportWidget />
          {/* Loads Google Analytics only after the visitor allows it. */}
          <ConsentManager />
        </LocaleProvider>
      </body>
    </html>
  );
}
