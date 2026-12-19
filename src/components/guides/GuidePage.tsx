import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import ImageSaveGuard from "@/components/ImageSaveGuard";
import LifestylePhoto from "@/components/LifestylePhoto";
import { nextGuides, type Guide } from "@/lib/guides";
import { localePath, type Locale } from "@/lib/i18n";
import { posterImage } from "@/lib/posters";
import { lifestyleSrc } from "@/lib/lifestyle.server";

const SITE_URL = "https://opendigitalgallery.com";

// One guide: breadcrumb, h1, lead, opening photo, h2 sections with room
// photographs, then where to go next and the other guides. No hero, no
// cards: the type and the photographs carry the page.
export default function GuidePage({ guide, locale }: { guide: Guide; locale: Locale }) {
  const path = localePath(locale, `/rehber/${guide.slug}`);
  const others = nextGuides(guide.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: `${SITE_URL}${path}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
    datePublished: guide.published,
    dateModified: guide.updated ?? guide.published,
    image: `${SITE_URL}${lifestyleSrc(guide.photo) ?? posterImage(guide.cover, "og")}`,
    inLanguage: "tr",
    author: { "@type": "Organization", name: "opendigitalgallery", url: SITE_URL },
    publisher: { "@type": "Organization", name: "opendigitalgallery", url: SITE_URL },
  };
  return (
    <WallProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ImageSaveGuard />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <article className="site-container pt-6 pb-section">
            <Breadcrumb
              items={[
                { name: "Ana Sayfa", href: localePath(locale, "/") },
                { name: "Rehber", href: localePath(locale, "/rehber") },
                { name: guide.name },
              ]}
            />
            <header className="mt-head">
              <h1 className="display text-balance text-[38px] md:text-[56px]">{guide.title}</h1>
              <p className="mt-5 md:mt-6 text-[17px] md:text-[19px] leading-[1.5] text-text/75">{guide.lead}</p>
            </header>
            <LifestylePhoto slot={guide.photo} sizes="(min-width: 1280px) 1200px, 100vw" priority className="mt-head" />

            <div className="mt-section">
              {guide.blocks.map((b) => (
                <section key={b.heading} className="border-t border-text/10 pt-6 md:pt-8 [&+&]:mt-10 md:[&+&]:mt-12">
                  <h2 className="text-[22px] md:text-[26px] font-medium tracking-[-0.015em]">{b.heading}</h2>
                  <div className="mt-3 md:mt-4 text-[15px] md:text-[16px] leading-[1.65] text-text/75 [&_p+p]:mt-4">
                    {b.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {b.points && (
                    <ul className="mt-4 space-y-2 text-[15px] md:text-[16px] leading-[1.6] text-text/75">
                      {b.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span aria-hidden className="mt-[0.72em] h-1 w-1 shrink-0 rounded-full bg-text/50" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {b.photo && <LifestylePhoto slot={b.photo} sizes="(min-width: 1024px) 820px, 100vw" className="mt-8 md:mt-10" />}
                </section>
              ))}
            </div>

            <div className="mt-section border-t border-text/10 pt-6 md:pt-8">
              <h2 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">Duvarında dene</h2>
              <p className="mt-2 text-[15px] leading-[1.6] text-text/70">
                Ücretsiz duvar tasarlayıcıda duvarının ölçüsünü gir, posterleri ve çerçeve rengini gerçek ölçekte dene, düzeni ölçülü PDF olarak indir.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link href={localePath(locale, "/app")} className="btn-pill btn-accent h-12 px-7 text-[14px]">
                  Duvar tasarlayıcıyı aç
                </Link>
                <Link href={localePath(locale, "/posters")} className="btn-pill h-12 px-7 border border-border text-[14px] text-text transition-colors hover:border-text">
                  Posterlere göz at
                </Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                {guide.related.map((r) => (
                  <li key={r.href}>
                    <Link href={localePath(locale, r.href)} className="underline underline-offset-4 decoration-text/30 hover:decoration-text transition-colors">
                      {r.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <nav className="mt-section border-t border-text/10 pt-6 md:pt-8" aria-label="Diğer rehberler">
              <h2 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">Diğer rehberler</h2>
              <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
                {others.map((g) => (
                  <li key={g.slug} className="border-b border-text/10 py-4">
                    <Link href={localePath(locale, `/rehber/${g.slug}`)} className="group block">
                      <span className="block text-[17px] font-medium tracking-[-0.01em] group-hover:text-accent transition-colors">{g.title}</span>
                      <span className="mt-1 block text-[14px] text-text/65">{g.teaser}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </article>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}
