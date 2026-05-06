import type { Metadata } from "next";
import Landing from "@/components/landing/Landing";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "opendigitalgallery",
  applicationCategory: "DesignApplication",
  operatingSystem: "Web",
  url: "https://opendigitalgallery.com",
  description:
    "Free, browser-based gallery wall designer. Upload prints, set room scale, drag frames into place, and share the layout.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  browserRequirements: "Requires modern browser with JavaScript enabled",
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
