"use client";

import Link from "next/link";
import Image from "next/image";
import { posterImage } from "@/lib/posters";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/reviews";
import { CATEGORY_NAME_KEY } from "@/lib/collections";
import { useT, type TranslationKey } from "@/lib/settings";
import { POSTER_CATEGORY_ORDER } from "@/lib/posters";

const CONTACT_EMAIL = "opendigitalgallery@gmail.com";

const LEGAL_LINKS: { href: string; key: TranslationKey }[] = [
  { href: "/privacy", key: "footerPrivacyPolicy" },
  { href: "/terms", key: "footerTermsOfUse" },
];

const SOCIAL_LINKS: { href: string; label: string; icon: React.ReactNode }[] = [
  {
    href: "https://www.instagram.com/opendigitalgallery/",
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true">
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
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.78-.17-1.98.03-2.83l1.17-4.97s-.3-.6-.3-1.48c0-1.39.8-2.42 1.8-2.42.85 0 1.26.64 1.26 1.4 0 .85-.54 2.13-.82 3.31-.24.99.5 1.8 1.47 1.8 1.77 0 3.13-1.87 3.13-4.56 0-2.38-1.71-4.05-4.16-4.05-2.83 0-4.5 2.13-4.5 4.33 0 .86.33 1.78.74 2.28.08.1.09.19.07.29l-.28 1.13c-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.47 0 6.17 2.47 6.17 5.78 0 3.45-2.18 6.23-5.2 6.23-1.01 0-1.97-.53-2.3-1.15l-.62 2.38c-.23.87-.84 1.96-1.25 2.62A10 10 0 1 0 12 2z" />
      </svg>
    ),
  },
];

// Full-bleed closing band that sits directly on top of the red footer on
// every page: photo, one line, real Google rating, one CTA. The wall
// designer needs a tablet/desktop screen, so phones get the posters CTA.
function ClosingBand({ image }: { image: string }) {
  const t = useT();
  const score = GOOGLE_RATING.score.toLocaleString("tr-TR", { minimumFractionDigits: 1 });
  return (
    <section className="relative overflow-hidden bg-[#1b1b1b] text-white">
      <Image src={posterImage(image, "hero")} alt="" fill sizes="100vw" className="object-cover" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.1) 80%)" }}
      />
      {/* On phones the copy spans the full width, so dim the whole frame. */}
      <div aria-hidden className="absolute inset-0 bg-black/30 md:hidden" />
      <div className="relative site-container py-20 md:py-28 min-h-[440px] md:min-h-[540px] flex flex-col justify-center">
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
// + posters CTA, link columns (collections, contact, legal), and the
// oversized wordmark with social links and copyright along the bottom.
export default function Footer() {
  const t = useT();

  return (
    <>
    <ClosingBand image="summer-people" />
    <footer className="bg-brand-red text-white">
      <div className="site-container pt-10 md:pt-10 pb-10">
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

        <div className="mt-16 md:mt-32 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="sm:col-span-2">
            <h3 className="text-[14px] text-white/60">{t("footerCollectionsHeading")}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 text-[15px]">
              {POSTER_CATEGORY_ORDER.map((c) => (
                <li key={c}>
                  <Link href={`/posters/c/${c}`} className="hover:text-white/75 transition-colors">
                    {t(CATEGORY_NAME_KEY[c])}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[14px] text-white/60">{t("footerContactHeading")}</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white/75 transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <Link href="/fotografini-bastir" className="hover:text-white/75 transition-colors">
                  {t("navPhotoPrint")}
                </Link>
              </li>
              <li>
                <Link href="/ozel-istek" className="hover:text-white/75 transition-colors">
                  {t("navCustom")}
                </Link>
              </li>
              <li>
                <Link href="/hediye" className="hover:text-white/75 transition-colors">
                  {t("navGifts")}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-[14px] text-white/60">{t("footerLegalHeading")}</h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              {LEGAL_LINKS.map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className="hover:text-white/75 transition-colors">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 md:mt-28 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <p
            className="font-bold leading-[0.85] tracking-[-0.05em]"
            style={{ fontSize: "clamp(2.6rem, 7.4vw, 6.4rem)" }}
          >
            opendigitalgallery
          </p>
          <div className="flex items-center justify-between lg:justify-end gap-8 lg:pb-2">
            <ul className="flex items-center gap-5">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="block text-white/85 hover:text-white transition-colors"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-[12px] text-white/55 whitespace-nowrap">
              © {new Date().getFullYear()} opendigitalgallery
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
