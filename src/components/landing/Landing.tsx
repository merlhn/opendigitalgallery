"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { CATEGORY_NAME_KEY, CATEGORY_DESC_KEY, COLLECTION_COVER, HOME_FEATURED_SLUGS } from "@/lib/collections";
import { useRouter } from "next/navigation";
import { useT, useLocale, type TranslationKey } from "@/lib/settings";
import { localePath } from "@/lib/i18n";
import { WallProvider } from "@/lib/store";
import { POSTERS, POSTER_CATEGORY_ORDER, localizedPoster } from "@/lib/posters";
import { REVIEWS, GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/reviews";
import SiteHeader from "@/components/SiteHeader";
import { posterTile, posterHero, SectionHeading, Carousel } from "@/components/marketing";
import Footer from "@/components/Footer";
import BoxFrame3D from "@/components/custom/BoxFrame3D";
import FramedPoster from "@/components/FramedPoster";
import DayNightImage from "@/components/DayNightImage";
import type { LifestyleSrcs } from "@/lib/lifestyle.server";

// Editor (Sidebar + CanvasWall + PropertiesPanel) is the largest chunk on
// landing — keep it out of the initial bundle and mount only when the user
// scrolls within ~400px of the embed section. Small viewports render a
// static fallback instead, so the chunk never loads on phones.
const EmbeddedApp = dynamic(() => import("./EmbeddedApp"), {
  ssr: false,
  loading: () => null,
});

// `hero`: the lifestyle photo pair for the hero when it exists (page.tsx
// checks the files; this is a client component).
export default function Landing({ hero }: { hero?: LifestyleSrcs | null }) {
  // WallProvider is hoisted above SiteHeader so the top-nav "Wall Designer"
  // link can read the in-progress wall state and serialize it into
  // sessionStorage before navigating to /app. The same provider feeds the
  // EmbeddedApp tool below — both share state on this page.
  return (
    <>
      <ShareHashRedirect />
      <WallProvider>
        <div className="min-h-screen w-full bg-bg text-text overflow-x-clip">
          <SiteHeader />
          <main>
            <Hero photo={hero ?? undefined} />
            <FeaturedPosters />
            <Collections />
            <PostersBanner />
            <PhotoPrintSection />
            <CustomRequestSection />
            <ToolSection />
            <ValueBand />
            <Reviews />
            <Faq />
          </main>
          <Footer />
        </div>
      </WallProvider>
    </>
  );
}

/* --------------------------------- helpers --------------------------------- */

// If the user lands on `/#s=...` (current share format) or `/#share=...`
// (legacy share links from when the app lived at `/`), bounce them to
// `/app` with the same hash so the design loads.
function ShareHashRedirect() {
  const router = useRouter();
  const locale = useLocale();
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash || (!hash.startsWith("#s=") && !hash.startsWith("#share="))) return;
    router.replace(`${localePath(locale, "/app")}${hash}`);
  }, [router, locale]);
  return null;
}

/* ----------------------------------- hero ---------------------------------- */

// Split hero in the site-wide gift-guide style: brand-red copy panel on the
// left, one room photo (a framed Bauhaus poster) on the right; the photo
// comes first on phones. Phones: tighter copy and a photo panel sized to
// the screen under the header bar, so the button shows without scrolling.
function Hero({ photo }: { photo?: LifestyleSrcs }) {
  const t = useT();
  const locale = useLocale();
  return (
    <section className="relative grid md:grid-cols-2 md:h-[600px]">
      <div className="relative order-2 md:order-1 bg-brand-red text-white pl-[var(--gutter)] pr-6 md:pr-10 py-8 md:py-16 flex flex-col justify-end">
        {/* The visible headline is the h2; this keeps one stable page
            heading for assistive tech / SEO. */}
        <h1 className="sr-only">{t("landingHeroTitle")}</h1>
        <h2 className="display text-balance leading-[1] text-[36px] md:text-[52px] lg:text-[68px]">{t("heroTitle")}</h2>
        <p className="mt-3 md:mt-4 max-w-[640px] text-[12px] md:text-[14px] leading-[1.5] md:leading-[1.6] text-white/95">
          {t("heroBody")}
        </p>
        <div className="mt-6 md:mt-8">
          {/* Opens the full poster catalog. */}
          <Link href={localePath(locale, "/posters")} className="btn-pill btn-light h-12 px-10 text-[14px]">
            {t("heroCta")}
          </Link>
        </div>
      </div>
      <div className="relative order-1 md:order-2 h-[clamp(200px,calc(100svh-444px),360px)] md:h-auto overflow-hidden bg-[#1b1b1b]">
        {photo ? (
          <DayNightImage day={photo.day} night={photo.night} alt={t("landingHeroTitle")} priority sizes="(min-width: 768px) 50vw, 100vw" />
        ) : (
          <Image
            src="/hero/mockup-bauhaus.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            // Keeps the top of the frame in view.
            style={{ objectPosition: "50% 26%" }}
            className="object-cover"
          />
        )}
      </div>
    </section>
  );
}

/* ----------------------- print your photo / custom request ----------------------- */

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-text" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <circle cx="10" cy="10" r="8.25" />
        <path d="M6.5 10.2l2.4 2.4 4.6-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

// Limited custom product: fixed frame options, ordered from its own page.
function PhotoPrintSection() {
  const t = useT();
  const locale = useLocale();
  return (
    <section className="pt-section">
      <SectionHeading title={t("landingPhotoTitle")} subtitle={t("landingPhotoSubtitle")} />
      <div className="mt-head site-container">
        <div className="rounded-[20px] bg-card p-3 md:p-4 grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-12 items-center">
          <div aria-hidden="true" className="relative aspect-[4/3] rounded-[16px] bg-white overflow-hidden">
            <BoxFrame3D
              still={{ rx: -6, ry: 24 }}
              size="21x30"
              color="white"
              photoUrl={posterTile("hot-dog-spot-london")}
              rootClassName="absolute left-[8%] top-[10%] h-[80%] w-[48%]"
              className="h-full"
            />
            <BoxFrame3D
              still={{ rx: -6, ry: -22 }}
              size="25x25"
              color="black"
              photoUrl={posterTile("wait-in-the-tube")}
              pos={{ x: 50, y: 40 }}
              rootClassName="absolute right-[6%] top-[22%] h-[56%] w-[44%]"
              className="h-full"
            />
          </div>
          <div className="px-3 pb-6 md:px-0 md:pb-0 md:pr-10">
            <p className="text-[14px] text-text/60">{t("landingPhotoEyebrow")}</p>
            <h3 className="mt-2 text-[28px] md:text-[34px] font-medium tracking-[-0.02em] leading-tight">
              {t("landingPhotoCardTitle")}
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-text/75">{t("landingPhotoCardBody")}</p>
            <ul className="mt-6 flex flex-col gap-2.5 text-[15px]">
              <CheckItem>{t("landingPhotoPoint1")}</CheckItem>
              <CheckItem>{t("landingPhotoPoint2")}</CheckItem>
              <CheckItem>{t("landingPhotoPoint3")}</CheckItem>
            </ul>
            <Link href={localePath(locale, "/fotografini-bastir")} className="mt-8 btn-pill btn-accent h-12 w-full text-[16px]">
              {t("landingPhotoCta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Open-ended custom work: no limits, every request is scoped as a project.
function CustomRequestSection() {
  const t = useT();
  const locale = useLocale();
  return (
    <section className="pt-section">
      <SectionHeading title={t("landingCustomTitle")} subtitle={t("landingCustomSubtitle")} />
      <div className="mt-head site-container">
        <div className="rounded-[20px] bg-card px-6 py-12 md:py-16">
          <div className="max-w-[520px] mx-auto">
            <p className="text-[14px] text-text/60">{t("landingCustomEyebrow")}</p>
            <h3 className="mt-2 text-[28px] md:text-[34px] font-medium tracking-[-0.02em] leading-tight">
              {t("landingCustomCardTitle")}
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-text/75">{t("landingCustomCardBody")}</p>
            <ul className="mt-6 flex flex-col gap-2.5 text-[15px]">
              <CheckItem>{t("landingCustomPoint1")}</CheckItem>
              <CheckItem>{t("landingCustomPoint2")}</CheckItem>
              <CheckItem>{t("landingCustomPoint3")}</CheckItem>
            </ul>
            <Link href={localePath(locale, "/ozel-istek")} className="mt-8 btn-pill btn-accent h-12 w-full text-[16px]">
              {t("landingCustomCta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- tool ----------------------------------- */

function ToolSection() {
  const t = useT();
  return (
    <section id="tool" className="scroll-mt-32 pt-section">
      <SectionHeading title={t("landingToolTitle")} subtitle={t("landingHeroTagline")} />
      <EmbedSection />
    </section>
  );
}

function EmbedSection() {
  const t = useT();
  const slotRef = useRef<HTMLDivElement | null>(null);
  const [mountEditor, setMountEditor] = useState(false);
  // Same 768 × 600 viewport gate as /app — Wall Designer's three-column
  // shell + safe area can't fit comfortably below that, so smaller
  // viewports get the requirement card instead of the live tool. Defaults
  // to true so SSR + hydration on desktops doesn't flash the fallback.
  const [viewportOk, setViewportOk] = useState(true);
  useEffect(() => {
    const mql = window.matchMedia(
      "(min-width: 768px) and (min-height: 600px)"
    );
    setViewportOk(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setViewportOk(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Observe the desktop slot; when it's near the viewport, mount the lazy
  // editor chunk. Skipped while the viewport doesn't meet the requirement.
  useEffect(() => {
    if (!viewportOk) return;
    const el = slotRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setMountEditor(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [viewportOk]);

  return (
    <div className="mt-head site-container">
      {!viewportOk && (
        <div className="rounded-[16px] bg-card p-8 flex flex-col items-center text-center gap-5">
          <div className="h-14 w-14 rounded-2xl bg-white grid place-items-center text-text/70">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8M12 16v4" />
            </svg>
          </div>
          <h3 className="text-[20px] font-medium leading-snug max-w-xs">
            {t("mobileBlockTitle")}
          </h3>
          <p className="text-[15px] text-text/75 leading-relaxed max-w-sm">
            {t("mobileBlockBody")}
          </p>
        </div>
      )}
      {viewportOk && (
        // Desktop slot — reserves vertical space (≈ canvas card aspect)
        // so the page doesn't shift when the lazy editor chunk mounts.
        <div ref={slotRef} className="min-h-[632px]">
          {mountEditor && <EmbeddedApp />}
        </div>
      )}
    </div>
  );
}

/* -------------------------------- value band ------------------------------- */

// Photographic band with frosted cards: why buy here, in plain words.
function ValueBand() {
  const t = useT();
  const values: { titleKey: TranslationKey; descKey: TranslationKey }[] = [
    { titleKey: "landingValueCuratedTitle", descKey: "landingValueCuratedDesc" },
    { titleKey: "landingValueTryTitle", descKey: "landingValueTryDesc" },
    { titleKey: "landingValueOrderTitle", descKey: "landingValueOrderDesc" },
  ];
  return (
    <section className="pt-section">
      <div className="relative site-band rounded-[24px] md:rounded-[40px] overflow-hidden">
        <Image
          src={posterHero("winter-people")}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative px-6 pt-40 pb-6 md:px-8 md:pt-64 md:pb-8">
          <h2 className="display text-balance text-white text-[36px] md:text-[56px] max-w-[860px]">
            {t("landingStatsTitle")}
          </h2>
          <ul className="mt-head grid sm:grid-cols-3 gap-4">
            {values.map((v) => (
              <li key={v.titleKey} className="glass rounded-[20px] p-6 md:p-8 flex flex-col gap-3">
                <span className="text-white text-[26px] md:text-[28px] font-medium tracking-[-0.02em] leading-tight">
                  {t(v.titleKey)}
                </span>
                <span className="text-white/90 text-[16px] leading-relaxed">{t(v.descKey)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- collections ------------------------------- */

// One card per poster category: cover art, name, one-line pitch, link.
function Collections() {
  const t = useT();
  const locale = useLocale();
  return (
    <section className="pt-section">
      <SectionHeading align="left" title={t("landingCollectionsTitle")} subtitle={t("landingCollectionsSubtitle")} />
      <div className="mt-head">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {POSTER_CATEGORY_ORDER.map((c) => (
            <Link
              key={c}
              href={localePath(locale, `/posters/c/${c}`)}
              // White card with a soft shadow; my: room for the shadow and
              // the hover lift inside the scrolling row.
              className="group shrink-0 w-[72vw] sm:w-[346px] md:w-[384px] rounded-[16px] bg-white overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06),0_12px_32px_-12px_rgba(0,0,0,0.22)] transition-shadow duration-300 hover:shadow-[0_1px_3px_rgba(0,0,0,0.06),0_18px_40px_-12px_rgba(0,0,0,0.3)]"
            >
              {/* Whole poster, uncropped, centred in a tall picture area. */}
              <div className="aspect-[8/9] flex items-center justify-center">
                <FramedPoster slug={COLLECTION_COVER[c]} sizes="(max-width: 640px) 55vw, 320px" className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1" />
              </div>
              <div className="px-5 pb-5 md:px-6 md:pb-6">
              <h3 className="text-[20px] font-medium tracking-[-0.015em]">
                {t(CATEGORY_NAME_KEY[c])}
              </h3>
              <p className="mt-1 text-[15px] text-text/70 line-clamp-2">
                {t(CATEGORY_DESC_KEY[c])}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                {t("landingCollectionsCta")}
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
              </div>
            </Link>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

/* ------------------------------ posters banner ----------------------------- */

// Full-bleed promotional band: a strip of poster art under a dark gradient,
// with an editorial headline and a white pill CTA.
function PostersBanner() {
  const t = useT();
  const locale = useLocale();
  const strip = ["killing-of-a-sacred-deer", "equality", "montreux-jazz-festival-10th", "melancholia", "colorful-energy", "anatomy-of-a-fall", "womens-day-march-1975"];
  return (
    <section className="relative mt-section site-band rounded-[24px] md:rounded-[40px] h-[480px] md:h-[460px] overflow-hidden bg-[#141414]">
      <div className="absolute inset-y-0 left-[18%] md:left-[30%] right-0 flex gap-3 rotate-[-4deg] scale-[1.15] origin-left">
        {strip.map((s) => (
          <div key={s} className="relative h-full aspect-[2/3] shrink-0">
            <Image src={posterTile(s)} alt="" fill sizes="280px" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/80 to-transparent" />
      <div className="relative h-full px-6 md:px-8 flex flex-col justify-center items-start">
        <p className="display text-white text-[44px] md:text-[72px] max-w-[680px]">
          {t("landingBannerTitle")}
        </p>
        <p className="mt-4 text-white/95 text-[16px] md:text-[18px] leading-[1.6] max-w-[480px]">
          {t("landingBannerBody")}
        </p>
        <Link
          href={localePath(locale, "/posters")}
          className="mt-8 btn-pill btn-light h-12 px-10 text-[16px]"
        >
          {t("heroCtaCollection")}
        </Link>
      </div>
    </section>
  );
}

/* ----------------------------- posters carousel ---------------------------- */

function FeaturedPosters() {
  const t = useT();
  const locale = useLocale();
  const featured = HOME_FEATURED_SLUGS.map((slug) => POSTERS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof POSTERS)[number] => Boolean(p)
  );
  return (
    // No heading: the posters speak for themselves under the hero. A row
    // that scrolls sideways, every poster at one height (that of a 5:7 box
    // a quarter of the column wide on desktop, 42 % on phones). Each card
    // is exactly as wide as its framed poster, so the gaps between frames
    // are all equal and the title lines up with the frame's left edge.
    <section aria-label="Öne çıkan posterler" className="pt-section">
      <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")} gapClassName="gap-6 md:gap-8">
        {featured.map((p) => {
          const text = localizedPoster(p, locale);
          const ar = p.digitalPixels.width / p.digitalPixels.height;
          return (
            <Link
              key={p.slug}
              href={localePath(locale, `/posters/${p.slug}`)}
              style={{ "--ar": ar } as React.CSSProperties}
              className="group block shrink-0 w-[calc(42%*1.4*var(--ar))] md:w-[calc((100%-96px)/4*1.4*var(--ar))]"
            >
              <div className="flex">
                <FramedPoster
                  slug={p.slug}
                  alt={text.alt}
                  sizes="(max-width: 768px) 42vw, 25vw"
                  portrait="w-full"
                  landscape="w-full"
                  className="shadow-[0_1px_3px_rgba(0,0,0,0.08),0_14px_32px_-12px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
              <h3 className="mt-4 text-[17px] md:text-[20px] leading-snug font-medium tracking-[-0.015em] line-clamp-2">{text.title}</h3>
              <p className="mt-1 text-[14px] md:text-[15px] text-text/70 line-clamp-1">{text.tileCaption}</p>
            </Link>
          );
        })}
      </Carousel>
      <div className="mt-head flex justify-center">
        <Link
          href={localePath(locale, "/posters")}
          className="btn-pill btn-outline h-[42px] px-9 text-[12px] md:h-16 md:px-14 md:text-[18px] font-normal"
        >
          {t("landingPostersViewAll")}
        </Link>
      </div>
    </section>
  );
}

/* --------------------------------- reviews --------------------------------- */

function Stars({ count, className = "" }: { count: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-[#F5B400] ${className}`} aria-label={`${count} / 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[1em] w-[1em]" fill={i < count ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.2} aria-hidden="true">
          <path d="M10 1.8l2.47 5.3 5.8.68-4.29 3.97 1.15 5.73L10 14.6l-5.13 2.88 1.15-5.73L1.73 7.78l5.8-.68L10 1.8z" />
        </svg>
      ))}
    </span>
  );
}

// Google "G" mark — attribution on each review card.
function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.63h6.45a5.5 5.5 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.17 3.57-8.8Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.61H1.28a12 12 0 0 0 0 10.78l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.43-3.43A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.28 6.61l4 3.1C6.22 6.88 8.87 4.77 12 4.77Z" />
    </svg>
  );
}

// Real customer reviews from the Google Maps listing (see lib/reviews.ts),
// with the overall score linking back to the listing so visitors can check.
function Reviews() {
  const t = useT();
  return (
    <section className="pt-section pb-section">
      <SectionHeading
        align="left"
        title={t("landingReviewsTitle")}
        subtitle={t("landingReviewsSubtitle")}
        aside={
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="flex items-center gap-2.5">
              <span className="text-[22px] font-medium tracking-[-0.02em] tabular-nums">
                {GOOGLE_RATING.score.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}
              </span>
              <Stars count={Math.round(GOOGLE_RATING.score)} className="text-[18px]" />
              <span className="text-[15px] text-text/70">
                {t("landingReviewsOnGoogle")} {GOOGLE_RATING.count} {t("landingReviewsCount")}
              </span>
            </p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-accent"
            >
              {t("landingReviewsAll")}
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        }
      />
      <div className="mt-head">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {REVIEWS.map((r) => (
            <figure
              key={r.name + r.text.slice(0, 12)}
              className="shrink-0 w-[80vw] sm:w-[340px] md:w-[380px] rounded-[16px] bg-card p-6 flex flex-col"
            >
              <Stars count={r.rating} className="text-[16px]" />
              {/* Clamped so one long review doesn't stretch every card. */}
              <blockquote title={r.text} className="mt-3 flex-1 text-[16px] leading-[1.55] text-text/90 line-clamp-5">
                {r.text}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-[14px]">
                <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[14px] font-medium text-text/80">
                  {r.name.trim().charAt(0).toLocaleUpperCase("tr-TR")}
                </span>
                <span className="font-medium">{r.name}</span>
                <span className="ml-auto" title={t("landingReviewsSource")}>
                  <GoogleMark />
                  <span className="sr-only">{t("landingReviewsSource")}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

/* ----------------------------------- faq ----------------------------------- */

const FAQ_KEYS: { q: TranslationKey; a: TranslationKey }[] = [
  { q: "faqOrderQ", a: "faqOrderA" },
  { q: "faqDeliveryQ", a: "faqDeliveryA" },
  { q: "faqPrintQ", a: "faqPrintA" },
  { q: "faqSizeQ", a: "faqSizeA" },
  { q: "faqFreeQ", a: "faqFreeA" },
  { q: "faqImagesQ", a: "faqImagesA" },
];

function Faq() {
  const t = useT();
  return (
    <section className="bg-card py-section">
      <h2 className="display text-center text-[32px] md:text-[56px]">{t("faqTitle")}</h2>
      <div className="mt-head max-w-[896px] mx-auto px-4 flex flex-col gap-4">
        {FAQ_KEYS.map(({ q, a }) => (
          <details key={q} className="faq group rounded-[24px] bg-white">
            <summary className="flex items-center justify-between gap-6 cursor-pointer px-6 py-[26px] text-[16px] md:text-[18px] font-semibold tracking-[-0.01em]">
              {t(q)}
              <svg viewBox="0 0 16 16" className="faq-chevron h-4 w-4 shrink-0 text-accent transition-transform" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 6l4.5 4.5L12.5 6" />
              </svg>
            </summary>
            <p className="px-6 pb-6 -mt-1 text-[16px] leading-relaxed text-text/80 max-w-[760px]">
              {t(a)}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
