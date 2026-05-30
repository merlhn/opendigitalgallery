import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import { POSTERS, localizedPoster } from "@/lib/posters";
import { getTranslator, isLocale, localePath, type Locale } from "@/lib/i18n";

const SITE_URL = "https://opendigitalgallery.com";

const META: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "Posters — limited-edition gallery wall prints",
    description:
      "A small, hand-curated collection of gallery wall posters from opendigitalgallery — quiet, narrative prints designed to anchor a wall.",
  },
  tr: {
    title: "Posterler — sınırlı sayıda galeri duvarı baskıları",
    description:
      "opendigitalgallery'den özenle seçilmiş, küçük bir galeri duvarı posteri koleksiyonu — bir duvara karakter katmak için tasarlanmış, sakin ve anlatımcı baskılar.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const path = locale === "tr" ? "/tr/posters" : "/posters";
  const m = META[locale];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: path,
      languages: { en: "/posters", tr: "/tr/posters" },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: path,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
    },
  };
}

export default async function PostersListingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const t = getTranslator(locale);
  const homeHref = locale === "tr" ? "/tr" : "/";
  const postersUrl = locale === "tr" ? "/tr/posters" : "/posters";

  const breadcrumbItems = [
    { name: t("postersBreadcrumbHome"), href: homeHref },
    { name: t("postersBreadcrumbPosters") },
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t("postersBreadcrumbPosters"),
    description: META[locale].description,
    url: `${SITE_URL}${postersUrl}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: POSTERS.length,
      // List items point at the same-locale detail page and carry the
      // localized title; both locales now have detail pages.
      itemListElement: POSTERS.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}${localePath(locale, `/posters/${p.slug}`)}`,
        name: localizedPoster(p, locale).title,
        image: `${SITE_URL}/posters/${p.slug}/hero.jpg`,
      })),
    },
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <section className="max-w-6xl w-full mx-auto px-4 md:px-6 pt-12 md:pt-20 pb-16 md:pb-24">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-6 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              {t("postersHubEyebrow")}
            </p>
            <h1 className="mt-2 text-[30px] md:text-[40px] font-bold leading-[1.05] tracking-tight max-w-3xl">
              {t("postersHubTitle")}
            </h1>
            <p className="mt-3 max-w-5xl text-[14px] md:text-[15px] leading-relaxed text-text/75">
              {t("postersHubIntro")}
            </p>

            <ul className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
              {POSTERS.map((p) => {
                const text = localizedPoster(p, locale);
                return (
                  <li key={p.slug}>
                    <Link
                      href={localePath(locale, `/posters/${p.slug}`)}
                      className="group block sm:max-w-[280px]"
                    >
                      <div
                        data-no-save
                        className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-surface"
                      >
                        <Image
                          src={`/posters/${p.slug}/tile.jpg`}
                          alt={text.alt}
                          width={600}
                          height={900}
                          quality={70}
                          sizes="(max-width: 640px) 45vw, 280px"
                          draggable={false}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      <div className="mt-4">
                        <h2 className="text-[17px] md:text-[18px] font-bold tracking-tight text-text">
                          {text.title}
                        </h2>
                        <p className="mt-1 text-[13px] md:text-[14px] text-text-muted leading-snug">
                          {text.tileCaption}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
