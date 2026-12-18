const SITE_URL = "https://opendigitalgallery.com";
const ORG = { "@id": `${SITE_URL}/#organization` };

type Kind =
  | { type: "Service"; serviceType: string; business?: boolean }
  | { type: "WebApplication" }
  | { type: "CollectionPage" };

// Structured data for a single landing page: what the page is (a service,
// the free designer, a collection) plus its breadcrumb, tied to the
// Organization node the home page defines. No prices: these pages quote
// per request.
export default function PageJsonLd({
  path,
  name,
  description,
  kind,
}: {
  path: string;
  name: string;
  description: string;
  kind: Kind;
}) {
  const url = `${SITE_URL}${path}`;
  const main =
    kind.type === "Service"
      ? {
          "@type": "Service",
          "@id": `${url}#service`,
          name,
          description,
          url,
          serviceType: kind.serviceType,
          provider: ORG,
          areaServed: { "@type": "Country", name: "Türkiye" },
          ...(kind.business ? { audience: { "@type": "BusinessAudience", name: "İşletmeler" } } : {}),
        }
      : kind.type === "WebApplication"
        ? {
            "@type": "WebApplication",
            "@id": `${url}#app`,
            name,
            description,
            url,
            applicationCategory: "DesignApplication",
            operatingSystem: "Web",
            browserRequirements: "JavaScript etkin modern bir tarayıcı gerektirir",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
            inLanguage: "tr-TR",
            publisher: ORG,
          }
        : {
            "@type": "CollectionPage",
            "@id": `${url}#page`,
            name,
            description,
            url,
            inLanguage: "tr-TR",
            isPartOf: { "@id": `${SITE_URL}/#website` },
          };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      main,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana sayfa", item: SITE_URL },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
