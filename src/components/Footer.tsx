"use client";

import Link from "next/link";
import Image from "next/image";
import { posterImage } from "@/lib/posters";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/reviews";
import { CATEGORY_NAME_KEY } from "@/lib/collections";
import { useT } from "@/lib/settings";
import { POSTER_CATEGORY_ORDER } from "@/lib/posters";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/contact";
import { LEGAL_PAGES } from "@/lib/legal";
import { ARTISTS, FORMATS, ROOMS } from "@/lib/curated";
import { GUIDES } from "@/lib/guides";
import { WhatsAppIcon } from "@/components/icons";
import { openConsentPreferences } from "@/lib/consent";

// Only Turkish is live; the rest are shown greyed out under a "soon" tag.
// Phones show the short code so the row stays on one line.
const SOON_LANGUAGES = [
  { name: "English", code: "EN" },
  { name: "Deutsch", code: "DE" },
  { name: "Français", code: "FR" },
  { name: "Español", code: "ES" },
];

// The footer's "Ürünler" column. WhatsApp and email live in the white
// bottom bar's icons.
const PRODUCT_LINKS = [
  { href: "/posters", label: "Poster" },
  { href: "/set-olustur", label: "Poster seti" },
  { href: "/cerceveler", label: "Çerçeve" },
  { href: "/fotografini-bastir", label: "Fotoğraf baskı" },
  { href: "/ozel-istek", label: "Özel üretim" },
  { href: "/hediye", label: "Hediye" },
  { href: "/app", label: "Duvar tasarlayıcı" },
];

// The footer's "İşletmeler için" column: sectors on the business page,
// then its consultation form.
const BUSINESS_LINKS = [
  { href: "/isletmeler#mimarlik", label: "Mimarlık ofisleri" },
  { href: "/isletmeler#otel", label: "Oteller" },
  { href: "/isletmeler#kafe-restoran", label: "Kafe ve restoranlar" },
  { href: "/isletmeler#danismanlik", label: "Ücretsiz danışmanlık" },
];

// Contact and social icons for the white bottom bar, left to right.
const SOCIAL_LINKS: { href: string; label: string; icon: React.ReactNode }[] = [
  {
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    label: "WhatsApp",
    icon: <WhatsAppIcon />,
  },
  {
    href: `mailto:${CONTACT_EMAIL}`,
    label: "E-posta",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    href: "https://www.instagram.com/opendigitalgallery/",
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: "https://tr.pinterest.com/opendigitalgallery/",
    label: "Pinterest",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.78-.17-1.98.03-2.83l1.17-4.97s-.3-.6-.3-1.48c0-1.39.8-2.42 1.8-2.42.85 0 1.26.64 1.26 1.4 0 .85-.54 2.13-.82 3.31-.24.99.5 1.8 1.47 1.8 1.77 0 3.13-1.87 3.13-4.56 0-2.38-1.71-4.05-4.16-4.05-2.83 0-4.5 2.13-4.5 4.33 0 .86.33 1.78.74 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.47 0 6.17 2.47 6.17 5.78 0 3.45-2.18 6.23-5.2 6.23-1.01 0-1.97-.53-2.3-1.15l-.62 2.38c-.23.87-.84 1.96-1.25 2.62A10 10 0 1 0 12 2z" />
      </svg>
    ),
  },
];

// The privacy-choices toggle: a blue pill, tick on the left, cross on the
// right, as in the usual "privacy choices" link.
function PrivacyChoicesIcon() {
  return (
    <svg viewBox="0 0 30 14" className="h-[14px] w-[30px] shrink-0" aria-hidden="true">
      <rect x="0.75" y="0.75" width="28.5" height="12.5" rx="6.25" fill="#fff" stroke="var(--accent)" strokeWidth="1.5" />
      <path d="M15 0.75h7.75a6.25 6.25 0 0 1 0 12.5H11.5Z" fill="var(--accent)" />
      <path d="M5.2 7.1l1.9 1.9 3.6-3.9" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.6 4.6l4.4 4.4M24 4.6l-4.4 4.4" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// Full-bleed closing band that sits directly on top of the red footer on
// every page: photo, one line, real Google rating, one CTA. The wall
// designer needs a tablet/desktop screen, so phones get the posters CTA.
function ClosingBand({ image }: { image: string }) {
  const t = useT();
  const score = GOOGLE_RATING.score.toLocaleString("tr-TR", { minimumFractionDigits: 1 });
  return (
    <section className="relative overflow-hidden bg-[#1b1b1b] text-white">
      {/* Low priority: on phones the lazy-load margin is wide enough that this
          band starts loading with the page, so keep it behind the content. */}
      <Image src={posterImage(image, "hero")} alt="" fill sizes="100vw" fetchPriority="low" className="object-cover" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.1) 80%)" }}
      />
      {/* On phones the copy spans the full width, so dim the whole frame. */}
      <div aria-hidden className="absolute inset-0 bg-black/30 md:hidden" />
      <div className="relative site-container py-section min-h-[440px] md:min-h-[540px] flex flex-col justify-center">
        <h2 className="display text-balance text-[40px] md:text-[72px] max-w-[700px] leading-[1]">
          {t("footerBandTitle")}
        </h2>
        <p className="mt-5 max-w-[520px] text-[16px] md:text-[18px] leading-[1.6] text-white/95">{t("footerBandBody")}</p>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-fit items-center gap-2 text-[14px] md:text-[15px] text-white/85 hover:text-white transition-colors"
        >
          <span className="text-[#F5B400]" aria-hidden="true">★★★★★</span>
          {t("footerBandRating").replace("{score}", score).replace("{count}", String(GOOGLE_RATING.count))}
        </a>
        <div className="mt-8 hidden md:block">
          <Link href="/app" className="btn-pill btn-accent h-12 px-10 text-[16px]">
            {t("footerBandCtaDesigner")}
          </Link>
        </div>
        <div className="mt-8 md:hidden">
          <Link href="/posters" className="btn-pill btn-accent h-12 px-10 text-[16px]">
            {t("footerBandCtaPosters")}
          </Link>
        </div>
      </div>
    </section>
  );
}

// Site footer: the closing band, then a deep-red band with a large headline
// + posters CTA, link columns (collections, products, business, legal) and the
// oversized wordmark, then a white bar with contact/social icons and the
// copyright.
export default function Footer() {
  const t = useT();

  return (
    <>
    <ClosingBand image="summer-people" />
    <footer className="bg-brand-red text-white">
      <div className="site-container py-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <h2 className="display font-[350] text-[40px] md:text-[56px]">
            {t("footerHeadline")}
          </h2>
          <div className="flex items-center justify-between gap-4 rounded-full bg-white/10 pl-6 md:pl-10 pr-2 py-2 min-h-16 w-full lg:w-[48%]">
            <span className="text-[15px] md:text-[18px] text-white/85">
              {t("footerCtaNote")}
            </span>
            <Link href="/posters" className="btn-pill btn-accent h-[42px] px-6 md:px-10 text-[15px] font-normal">
              {t("footerCtaButton")}
            </Link>
          </div>
        </div>

        <div className="mt-16 md:mt-section grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8">
          <div className="col-span-2">
            <h3 className="text-[14px] text-white/60">{t("footerCollectionsHeading")}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 text-[15px]">
              {POSTER_CATEGORY_ORDER.map((c) => (
                <li key={c}>
                  <Link href={`/posters/c/${c}`} className="hover:text-white/75 transition-colors">
                    {t(CATEGORY_NAME_KEY[c])}
                  </Link>
                </li>
              ))}
              {FORMATS.slice(0, 3).map((c) => (
                <li key={c.slug}>
                  <Link href={`/posters/c/${c.slug}`} className="hover:text-white/75 transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="col-span-2">
                <Link href="/kategoriler" className="font-medium underline underline-offset-4 hover:text-white/75 transition-colors">
                  Tüm kategoriler
                </Link>
              </li>
            </ul>
          </div>
          {/* Artist and room pages: every page links to them, so Google
              finds the new listings from anywhere on the site. */}
          <div>
            <h3 className="text-[14px] text-white/60">Sanatçılar</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              {ARTISTS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/posters/a/${a.slug}`} className="hover:text-white/75 transition-colors">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[14px] text-white/60">Odalar</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              {ROOMS.map((r) => (
                <li key={r.slug}>
                  <Link href={`/posters/c/${r.slug}`} className="hover:text-white/75 transition-colors">
                    {r.name}
                  </Link>
                </li>
              ))}
              {FORMATS.slice(3).map((c) => (
                <li key={c.slug}>
                  <Link href={`/posters/c/${c.slug}`} className="hover:text-white/75 transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[14px] text-white/60">{t("footerProductsHeading")}</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white/75 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* The guides: linked from every page, like the listings. */}
          <div>
            <h3 className="text-[14px] text-white/60">Rehber</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link href={`/rehber/${g.slug}`} className="hover:text-white/75 transition-colors">
                    {g.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/rehber" className="font-medium underline underline-offset-4 hover:text-white/75 transition-colors">
                  Tüm rehberler
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-[14px] text-white/60">{t("footerBusinessHeading")}</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              {BUSINESS_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white/75 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal pages: one row under the columns. */}
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/70">
          {LEGAL_PAGES.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div
          role="group"
          aria-label={t("footerLanguageLabel")}
          className="mt-16 md:mt-24 flex flex-nowrap items-center gap-x-2.5 sm:gap-x-5 md:gap-x-6 text-[14px] sm:text-[15px] whitespace-nowrap"
        >
          <span className="font-semibold">{t("footerLanguageLabel")}</span>
          <span aria-current="true" className="inline-flex items-center gap-1.5 font-semibold">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3.5 8.5l3 3 6-7" />
            </svg>
            Türkçe
          </span>
          <span className="inline-flex items-center rounded-full bg-white/10 px-2 sm:px-2.5 py-0.5 text-[12px] text-white/70">
            {t("footerLanguageSoon")}
          </span>
          {SOON_LANGUAGES.map(({ name, code }) => (
            <span key={name} aria-disabled="true" title={`${name} · ${t("footerLanguageSoon")}`} className="text-white/40 cursor-not-allowed select-none">
              <span aria-hidden="true" className="sm:hidden">{code}</span>
              <span className="max-sm:sr-only">{name}</span>
            </span>
          ))}
        </div>

        <p
          className="mt-8 md:mt-12 font-logo font-bold leading-[0.85] tracking-[-0.05em]"
          style={{ fontSize: "clamp(2.6rem, 7.4vw, 6.4rem)" }}
        >
          opendigitalgallery
        </p>
      </div>

      {/* White bottom bar: contact and social icons left, copyright right. */}
      <div className="bg-white text-text">
        {/* Phones: extra bottom room so the fixed help button (bottom right)
          doesn't cover the copyright line at the end of the page. */}
        <div className="site-container flex flex-col items-start gap-2 pt-4 pb-20 sm:py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <ul className="flex items-center gap-1">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-text/80 transition-colors hover:bg-card hover:text-text"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
          {/* Phones: one line under the icons (wraps only on the narrowest
              screens). Wider: a right margin leaves the corner to the help
              button. */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pl-2.5 sm:pl-0 sm:mr-[64px] md:mr-[124px] sm:gap-6">
            <button
              type="button"
              onClick={openConsentPreferences}
              className="inline-flex items-center gap-2 text-[13px] text-text-muted hover:text-text transition-colors whitespace-nowrap"
            >
              <PrivacyChoicesIcon />
              {t("footerPrivacyChoices")}
            </button>
            <p className="text-[13px] text-text-muted whitespace-nowrap">
              © {new Date().getFullYear()} opendigitalgallery
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
