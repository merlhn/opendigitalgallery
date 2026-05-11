import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { POSTERS, getPoster } from "@/lib/posters";
import PosterCustomizer from "./PosterCustomizer";

const SITE_URL = "https://opendigitalgallery.com";

export function generateStaticParams() {
  return POSTERS.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const poster = getPoster(slug);
  if (!poster) return {};
  const title = `${poster.title} — gallery wall poster`;
  const shortDescription = poster.description.split(". ")[0] + ".";
  return {
    title: { absolute: title },
    description: shortDescription,
    alternates: { canonical: `/posters/${poster.slug}` },
    openGraph: {
      title,
      description: shortDescription,
      url: `/posters/${poster.slug}`,
      type: "article",
      images: [
        {
          url: `/posters/${poster.slug}/og.jpg`,
          width: 1200,
          height: 630,
          alt: poster.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: shortDescription,
    },
  };
}

export default async function PosterDetailPage({ params }: Params) {
  const { slug } = await params;
  const poster = getPoster(slug);
  if (!poster) notFound();

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Posters", href: "/posters" },
    { name: poster.title },
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: poster.title,
    description: poster.description,
    image: `${SITE_URL}/posters/${poster.slug}/hero.jpg`,
    brand: {
      "@type": "Brand",
      name: "opendigitalgallery",
    },
    category: "Art print",
    // Sizes available — surfaces as hasVariant in some validators; rich
    // results require offers (price), which lands when commerce ships.
    additionalProperty: poster.sizes.map((s) => ({
      "@type": "PropertyValue",
      name: "Print size",
      value: s.label,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Posters",
        item: `${SITE_URL}/posters`,
      },
      { "@type": "ListItem", position: 3, name: poster.title },
    ],
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <section className="max-w-6xl w-full mx-auto px-4 md:px-6 pt-0 pb-12 md:pt-[30px] md:pb-20">
            <Breadcrumb items={breadcrumbItems} />

            <PosterCustomizer poster={poster} />
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
