import type { Metadata } from "next";
import Landing from "@/components/landing/Landing";
import { LIFESTYLE } from "@/lib/lifestyle";
import { lifestyleSrcs } from "@/lib/lifestyle.server";
import { isLocale, localePath, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  return {
    alternates: {
      canonical: localePath(locale, "/"),
    },
  };
}

const SITE_URL = "https://opendigitalgallery.com";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "opendigitalgallery",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.svg`,
      },
      description:
        "Galeri duvarları için seçilmiş posterler sunan çevrimiçi galeri. Sinema, müzik, spor, şehir ve soyut sanat posterleri.",
      sameAs: [
        "https://github.com/merlhn/opendigitalgallery",
        "https://www.instagram.com/opendigitalgallery/",
        "https://tr.pinterest.com/opendigitalgallery/",
        "https://eksisozluk.com/open-digital-gallery--7237519",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "opendigitalgallery",
      description:
        "Sinema, müzik, spor, şehir ve soyut sanattan özenle seçilmiş posterler. Ücretsiz duvar tasarlayıcıyla posterini satın almadan önce duvarında gerçek ölçekte gör.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "tr-TR",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "opendigitalgallery",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description:
        "Ücretsiz, tarayıcı tabanlı galeri duvarı tasarlayıcı. Posterleri ya da kendi görsellerini duvarının gerçek ölçüsünde yerleştir, düzeni PDF olarak indir.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      browserRequirements: "JavaScript etkin modern bir tarayıcı gerektirir",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  // The lifestyle hero replaces the mockup once its photo is in (lib/lifestyle.ts).
  const hero = lifestyleSrcs(LIFESTYLE.anaSayfaHero);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Landing hero={hero} />
    </>
  );
}
