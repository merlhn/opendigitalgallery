import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import TemplateDiagram from "@/components/guides/TemplateDiagram";
import { priceLabel } from "@/lib/frames";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { brandTitle } from "@/lib/seoTitle";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { getWallTemplate, WALL_TEMPLATES, templateSize, templateTotals } from "@/lib/wallTemplates";

// One ready layout: the drawing, its measures and totals, where it fits,
// and a button that opens it in the designer as empty frames.

export const dynamicParams = false;

export function generateStaticParams() {
  return WALL_TEMPLATES.map((t) => ({ lang: "tr", sablon: t.slug }));
}

type Params = { params: Promise<{ lang: string; sablon: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, sablon } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const t = getWallTemplate(sablon);
  if (!t) return {};
  const title = brandTitle(t.metaTitle);
  const path = localePath(locale, `/app/sablon/${t.slug}`);
  return {
    title: { absolute: title },
    description: t.description,
    alternates: { canonical: path },
    openGraph: { title, description: t.description, url: path, type: "article", images: [SHARE_IMAGE] },
  };
}

const label = (code: string) => code.replace("x", " × ");

export default async function TemplatePage({ params }: Params) {
  const { lang, sablon } = await params;
  const locale: Locale = isLocale(lang) ? lang : "tr";
  const t = getWallTemplate(sablon);
  if (!t) notFound();
  const href = (p: string) => localePath(locale, p);
  const size = templateSize(t);
  const totals = templateTotals(t);
  const others = WALL_TEMPLATES.filter((x) => x.slug !== t.slug);
  const facts: [string, string][] = [
    ["Parçalar", totals.sizes.map((s) => `${s.count} adet ${label(s.code)} cm`).join(", ")],
    ["Kapladığı yer", `${size.w} × ${size.h} cm (çerçevelerin dış ölçüsüyle)`],
    ["Çerçeveler arası", `${t.gap} cm`],
    ["Baskı olarak", priceLabel(totals.print)],
    ["Çerçeveli tablo olarak", priceLabel(totals.framed)],
  ];
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <article className="site-container pt-6 pb-section">
            <Breadcrumb
              items={[
                { name: "Ana Sayfa", href: href("/") },
                { name: "Duvar tasarlayıcı", href: href("/app") },
                { name: "Hazır düzenler", href: href("/app/sablon") },
                { name: t.name },
              ]}
            />
            <header className="mt-head">
              <h1 className="display text-balance text-[38px] md:text-[56px]">{t.title}</h1>
              <p className="mt-5 md:mt-6 text-[17px] md:text-[19px] leading-[1.5] text-text/75">{t.lead}</p>
            </header>

            <div className="mt-head grid gap-x-12 gap-y-8 lg:grid-cols-2 lg:items-start">
              <TemplateDiagram template={t} />
              <div>
                <dl className="border-t border-text/10 text-[15px] md:text-[16px]">
                  {facts.map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[10rem_1fr] gap-x-4 border-b border-text/10 py-3">
                      <dt className="text-text/60">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={`${href("/app")}?sablon=${t.slug}`} className="btn-pill btn-accent h-12 px-7 text-[14px]">
                    Bu düzeni tasarlayıcıda aç
                  </Link>
                  <Link href={href(t.posters.href)} className="btn-pill h-12 px-7 border border-border text-[14px] text-text transition-colors hover:border-text">
                    {t.posters.label}
                  </Link>
                </div>
              </div>
            </div>

            <section className="mt-section border-t border-text/10 pt-6 md:pt-8">
              <h2 className="text-[22px] md:text-[26px] font-medium tracking-[-0.015em]">Nereye uyar, nasıl asılır</h2>
              <div className="mt-3 md:mt-4 text-[15px] md:text-[16px] leading-[1.65] text-text/75 [&_p+p]:mt-4">
                {t.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p>
                  Fiyatlar düzendeki her parçanın baskı ve çerçeveli tablo fiyatının toplamıdır. Adım adım kurulum için{" "}
                  <Link href={href("/rehber/galeri-duvari")} className="text-text underline decoration-text/30 underline-offset-4 hover:decoration-text">
                    galeri duvarı rehberine
                  </Link>
                  , kanca seçimi için{" "}
                  <Link href={href("/rehber/poster-asma")} className="text-text underline decoration-text/30 underline-offset-4 hover:decoration-text">
                    poster asma rehberine
                  </Link>{" "}
                  bak.
                </p>
              </div>
            </section>

            <section className="mt-section border-t border-text/10 pt-6 md:pt-8">
              <h2 className="text-[22px] md:text-[26px] font-medium tracking-[-0.015em]">Asma planı ve ölçüler</h2>
              <div className="mt-3 md:mt-4 text-[15px] md:text-[16px] leading-[1.65] text-text/75 [&_p+p]:mt-4">
                {t.guide.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <nav className="mt-section border-t border-text/10 pt-6 md:pt-8" aria-label="Diğer düzenler">
              <h2 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">Diğer düzenler</h2>
              <ul className="mt-5 grid gap-x-6 gap-y-8 grid-cols-2 md:grid-cols-5">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={href(`/app/sablon/${o.slug}`)} className="group block">
                      <TemplateDiagram template={o} labels={false} />
                      <span className="mt-2 block text-[14px] font-medium group-hover:text-accent transition-colors">{o.name}</span>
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
