import type { Metadata } from "next";
import Landing from "@/components/landing/Landing";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
        "Free, browser-based gallery wall designer. Plan a gallery wall at real wall scale, no signup required.",
      sameAs: [
        "https://github.com/merlhn/opendigitalgallery",
        "https://www.instagram.com/opendigitalgallery/",
        "https://www.pinterest.com/opendigitalgallery/",
        "https://www.etsy.com/shop/OpenDigitalGallery",
        "https://www.facebook.com/opendigitalgallery/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "opendigitalgallery",
      description:
        "Free gallery wall designer. Upload prints, set room scale, drag frames into place, and share the layout.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "opendigitalgallery",
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description:
        "Free, browser-based gallery wall designer. Upload prints, set room scale, drag frames into place, and share the layout.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      browserRequirements: "Requires modern browser with JavaScript enabled",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Landing />
    </>
  );
}
