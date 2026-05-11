import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { POSTERS } from "@/lib/posters";

const SITE_URL = "https://opendigitalgallery.com";

export const metadata: Metadata = {
  title: { absolute: "Posters — limited-edition gallery wall prints" },
  description:
    "A small, hand-curated collection of gallery wall posters from opendigitalgallery — quiet, narrative prints designed to anchor a wall.",
  alternates: { canonical: "/posters" },
  openGraph: {
    title: "Posters — limited-edition gallery wall prints",
    description:
      "A small, hand-curated collection of gallery wall posters — quiet, narrative prints designed to anchor a wall.",
    url: "/posters",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Posters — limited-edition gallery wall prints",
    description:
      "Hand-curated gallery wall posters — quiet, narrative prints designed to anchor a wall.",
  },
};

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Posters" },
];

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Posters",
  description:
    "A hand-curated collection of gallery wall posters from opendigitalgallery.",
  url: `${SITE_URL}/posters`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: POSTERS.length,
    itemListElement: POSTERS.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `${SITE_URL}/posters/${p.slug}`,
      name: p.title,
      image: `${SITE_URL}/posters/${p.slug}/hero.jpg`,
    })),
  },
};

export default function PostersListingPage() {
  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <section className="max-w-6xl w-full mx-auto px-4 md:px-6 pt-12 md:pt-20 pb-16 md:pb-24">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-6 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              Posters
            </p>
            <h1 className="mt-2 text-[30px] md:text-[40px] font-bold leading-[1.05] tracking-tight max-w-3xl">
              Gallery wall posters, hand-curated.
            </h1>
            <p className="mt-3 max-w-5xl text-[14px] md:text-[15px] leading-relaxed text-text/75">
              Original prints sized for the standard gallery formats — 30 × 40,
              50 × 70, and 70 × 100 cm. Single piece or composed in the planner.
            </p>

            <ul className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
              {POSTERS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/posters/${p.slug}`}
                    className="group block sm:max-w-[280px]"
                  >
                    <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-surface">
                      <Image
                        src={`/posters/${p.slug}/tile.jpg`}
                        alt={p.alt}
                        width={600}
                        height={900}
                        quality={70}
                        sizes="(max-width: 640px) 45vw, 280px"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="mt-4">
                      <h2 className="text-[17px] md:text-[18px] font-bold tracking-tight text-text">
                        {p.title}
                      </h2>
                      <p className="mt-1 text-[13px] md:text-[14px] text-text-muted leading-snug">
                        {p.tileCaption}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
