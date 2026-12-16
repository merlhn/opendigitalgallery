import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import { LEGAL_PAGES, SELLER } from "@/lib/legal";
import { localePath, type Locale } from "@/lib/i18n";

// Shared shell for the legal pages: site header/footer, a readable text
// column on the page gutter, and links to the other legal texts.
export default function LegalPage({
  locale,
  path,
  eyebrow,
  title,
  lastUpdated,
  children,
}: {
  locale: Locale;
  path: string;
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  const others = LEGAL_PAGES.filter((p) => p.href !== path);
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 site-container pt-10 pb-20 md:pt-16 md:pb-28">
          <div className="max-w-[800px] text-[16px] md:text-[17px] leading-[1.65]">
            <p className="text-[14px] text-accent">{eyebrow}</p>
            <h1 className="display mt-2 text-balance text-[40px] md:text-[56px] leading-[1.05]">{title}</h1>
            <p className="mt-4 text-[14px] text-text/60">{lastUpdated}</p>
            {children}
            <nav aria-label="Diğer yasal metinler" className="mt-14 border-t border-border pt-6">
              <p className="text-[14px] text-text/60">Diğer yasal metinler</p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                {others.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={localePath(locale, p.href)}
                      className="underline decoration-text/25 underline-offset-4 hover:decoration-text"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[20px] md:text-[22px] font-medium tracking-[-0.02em] leading-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-text/90 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}

// Seller identity block (required in the pre-information form and contract).
export function SellerDetails() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 rounded-[16px] bg-card p-5 text-[15px]">
      <dt className="text-text/60">Satıcı</dt>
      <dd>
        {SELLER.name}
        <span className="block text-text/60">{SELLER.entity}</span>
      </dd>
      <dt className="text-text/60">Marka</dt>
      <dd>opendigitalgallery</dd>
      <dt className="text-text/60">Sicil</dt>
      <dd>{SELLER.registry}</dd>
      <dt className="text-text/60">Yetkili</dt>
      <dd>{SELLER.representative}</dd>
      <dt className="text-text/60">Adres</dt>
      <dd>{SELLER.address}</dd>
      <dt className="text-text/60">Vergi bilgisi</dt>
      <dd>{SELLER.tax}</dd>
      <dt className="text-text/60">Telefon / WhatsApp</dt>
      <dd>
        <a href={SELLER.whatsapp} target="_blank" rel="noopener noreferrer" className="underline decoration-text/25 underline-offset-4 hover:decoration-text">
          {SELLER.phone}
        </a>
      </dd>
      <dt className="text-text/60">E-posta</dt>
      <dd>
        <a href={`mailto:${SELLER.email}`} className="underline decoration-text/25 underline-offset-4 hover:decoration-text">
          {SELLER.email}
        </a>
      </dd>
      <dt className="text-text/60">İnternet sitesi</dt>
      <dd>{SELLER.web}</dd>
    </dl>
  );
}

// Same metadata for every legal page: canonical path (indexable, like every
// page on the site).
export function legalMetadata(locale: Locale, path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: { canonical: localePath(locale, path) },
  };
}
