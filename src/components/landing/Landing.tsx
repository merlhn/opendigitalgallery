"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { CATEGORY_NAME_KEY, CATEGORY_DESC_KEY, COLLECTION_COVER } from "@/lib/collections";
import { useRouter } from "next/navigation";
import { useT, useLocale, type TranslationKey } from "@/lib/settings";
import { localePath } from "@/lib/i18n";
import { WallProvider, useWall } from "@/lib/store";
import { POSTERS, POSTER_CATEGORY_ORDER, localizedPoster } from "@/lib/posters";
import { REVIEWS, GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/reviews";
import SiteHeader from "@/components/SiteHeader";
import { posterTile, posterHero, SectionHeading, FramedPrint, CheckBadge, Carousel } from "@/components/marketing";
import Footer from "@/components/Footer";

// Editor (Sidebar + CanvasWall + PropertiesPanel) is the largest chunk on
// landing — keep it out of the initial bundle and mount only when the user
// scrolls within ~400px of the embed section. Small viewports render a
// static fallback instead, so the chunk never loads on phones.
const EmbeddedApp = dynamic(() => import("./EmbeddedApp"), {
  ssr: false,
  loading: () => null,
});

export default function Landing() {
  // WallProvider is hoisted above SiteHeader so the top-nav "Wall Designer"
  // link can read the in-progress wall state and serialize it into
  // sessionStorage before navigating to /app. The same provider feeds the
  // EmbeddedApp tool below — both share state on this page.
  return (
    <>
      <ShareHashRedirect />
      <WallProvider>
        <div className="min-h-screen w-full bg-bg text-text overflow-x-clip">
          <AnnouncementBar />
          <SiteHeader overlay />
          <main>
            <HeroSlider />
            <CategoryMarquee />
            <PostersCarousel />
            <Collections />
            <PostersBanner />
            <HowItWorks />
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

// Snapshot the in-progress wall into sessionStorage so /app resumes editing
// it on mount (same handoff the header's designer link performs).
function useDesignerHandoff() {
  const { wall, wallColor, items, uploads } = useWall();
  return () => {
    try {
      sessionStorage.setItem(
        "design-wall:transfer",
        JSON.stringify({ wall, wallColor, items, uploads })
      );
    } catch {}
  };
}

/* ---------------------------- announcement bar ----------------------------- */

function AnnouncementBar() {
  const t = useT();
  const locale = useLocale();
  const handoff = useDesignerHandoff();
  return (
    <div className="bg-brand-red text-white text-center px-4 py-1.5">
      <Link
        href={localePath(locale, "/app")}
        onClick={handoff}
        className="text-[12px] md:text-[13px] underline underline-offset-2 hover:text-white/85"
      >
        {t("announcementText")} →
      </Link>
    </div>
  );
}

/* ----------------------------------- hero ---------------------------------- */

const SLIDE_MS = 6500;

type Slide = {
  slug: string;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
  ctaKey: TranslationKey;
  href: string;
  // Object-position for the background crop.
  focus: string;
};

const SLIDES: Slide[] = [
  { slug: "vintage-pool-day", titleKey: "heroSlide1Title", bodyKey: "heroSlide1Body", ctaKey: "heroCtaCollection", href: "/posters", focus: "50% 40%" },
  { slug: "killing-of-a-sacred-deer", titleKey: "heroSlide2Title", bodyKey: "heroSlide2Body", ctaKey: "heroCtaFilm", href: "/posters/c/film-posters", focus: "50% 30%" },
  { slug: "city-on-the-move", titleKey: "heroSlide3Title", bodyKey: "heroSlide3Body", ctaKey: "heroCtaTry", href: "#tool", focus: "50% 50%" },
];

// Full-bleed hero slider. The header floats over it (negative top margin
// equal to the sticky header's height). Each slide crossfades; a ring on
// the pause button shows the remaining time and advances the slide when
// its animation ends, so pausing freezes both together.
function HeroSlider() {
  const t = useT();
  const locale = useLocale();
  const handoff = useDesignerHandoff();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={t("heroCarouselLabel")}
      className="relative -mt-[76px] md:-mt-[80px] h-[600px] md:h-[640px] overflow-hidden bg-[#1b1b1b]"
    >
      {SLIDES.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.slug}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${SLIDES.length}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-700 ${active ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <Image
              src={posterHero(slide.slug)}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              style={{ objectPosition: slide.focus }}
              className={`object-cover transition-transform duration-[7000ms] ease-out ${active ? "scale-100" : "scale-[1.06]"}`}
            />
            {/* Legibility: darken the left (copy) side and the top (header) band. */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.38) 38%, rgba(0,0,0,0.05) 70%), linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 25%)",
              }}
            />
            {/* On phones the copy spans the full width, so dim the whole frame. */}
            <div aria-hidden className="absolute inset-0 bg-black/25 md:hidden" />
            <div className="relative h-full max-w-[1380px] mx-auto px-6 md:px-12 flex flex-col justify-center pt-16">
              <h2 className="display text-balance text-white text-[48px] sm:text-[64px] md:text-[88px] max-w-[820px]">
                {t(slide.titleKey)}
              </h2>
              <p className="mt-6 max-w-[360px] text-[16px] md:text-[17px] leading-relaxed text-white/90">
                {t(slide.bodyKey)}
              </p>
              <div className="mt-6">
                {slide.href.startsWith("#") ? (
                  <a
                    href={slide.href}
                    tabIndex={active ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(slide.href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="btn-pill btn-accent h-12 px-8 text-[16px]"
                  >
                    {t(slide.ctaKey)}
                  </a>
                ) : (
                  <Link
                    href={localePath(locale, slide.href)}
                    tabIndex={active ? 0 : -1}
                    onClick={slide.href === "/app" ? handoff : undefined}
                    className="btn-pill btn-accent h-12 px-8 text-[16px]"
                  >
                    {t(slide.ctaKey)}
                  </Link>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Visible h1 lives in the first slide's copy for sighted users; this
          one keeps a single stable page heading for assistive tech / SEO. */}
      <h1 className="sr-only">{t("landingHeroTitle")}</h1>

      <div className="absolute right-4 md:right-6 bottom-6 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t("heroPlay") : t("heroPause")}
          className="relative h-11 w-11 grid place-items-center rounded-full bg-black/35 backdrop-blur-md text-white hover:bg-black/50 transition-colors"
        >
          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" aria-hidden="true">
            <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <circle
              key={index}
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="119.4"
              className="hero-ring"
              style={{
                animationDuration: `${SLIDE_MS}ms`,
                animationPlayState: paused ? "paused" : "running",
              }}
              onAnimationEnd={() => go(1)}
            />
          </svg>
          <svg viewBox="0 0 16 16" className="relative h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
          </svg>
        </button>
        <div className="flex items-center h-11 rounded-full bg-black/35 backdrop-blur-md text-white">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t("carouselPrev")}
            className="h-11 w-11 grid place-items-center rounded-full hover:bg-white/10 transition-colors"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t("carouselNext")}
            className="h-11 w-11 grid place-items-center rounded-full hover:bg-white/10 transition-colors"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- category marquee ---------------------------- */

// Endless strip of poster categories under the hero. The list is rendered
// twice so the -50% marquee loop is seamless; the copy is hidden from AT.
function CategoryMarquee() {
  const t = useT();
  const locale = useLocale();
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center">
      {POSTER_CATEGORY_ORDER.map((c) => (
        <li key={c} className="px-7 md:px-10">
          <Link
            href={localePath(locale, `/posters/c/${c}`)}
            tabIndex={copy ? -1 : undefined}
            className="display whitespace-nowrap text-[24px] md:text-[28px] text-text/85 hover:text-accent transition-colors"
          >
            {t(CATEGORY_NAME_KEY[c])}
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <nav aria-label={t("postersHubCategoriesTitle")} className="overflow-hidden border-b border-border py-6 md:py-7">
      <div className="marquee-track flex w-max hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </nav>
  );
}

/* ------------------------------- how it works ------------------------------ */

type StepVisual = "pick" | "try" | "order";

const STEPS: { visual: StepVisual; titleKey: TranslationKey; descKey: TranslationKey }[] = [
  { visual: "pick", titleKey: "landingHowPosterStep1Title", descKey: "landingHowPosterStep1Desc" },
  { visual: "try", titleKey: "landingHowPosterStep2Title", descKey: "landingHowPosterStep2Desc" },
  { visual: "order", titleKey: "landingHowPosterStep3Title", descKey: "landingHowPosterStep3Desc" },
];

function HowItWorks() {
  const t = useT();
  const locale = useLocale();
  return (
    <section id="how-it-works" className="scroll-mt-20 pt-20 md:pt-28 pb-16 md:pb-24">
      <SectionHeading title={t("landingHowHeading")} subtitle={t("landingHowTitle")} />

      <ol className="mt-12 max-w-[1380px] mx-auto px-4 md:px-6 grid gap-10 md:gap-8 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.visual}>
            <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-card">
              <StepArt visual={step.visual} />
            </div>
            <div className="mt-6 px-1 max-w-[380px]">
              <span className="text-[14px] font-medium text-accent tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1.5 text-[21px] font-medium tracking-[-0.015em]">
                {t(step.titleKey)}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-text/75">
                {t(step.descKey)}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex justify-center">
        <Link
          href={localePath(locale, "/posters")}
          className="btn-pill btn-accent h-14 px-10 text-[17px]"
        >
          {t("landingPostersViewAll")}
        </Link>
      </div>
    </section>
  );
}

// Text-free step illustrations: every panel shares the same warm wall and
// shows only the object that changes in that step.
const FRAME_SWATCHES = ["#1A1A1A", "#8B5A3C", "#FFFFFF", "#C9B79C"];

function Swatches({ active = 0 }: { active?: number }) {
  return (
    <span className="flex items-center gap-2">
      {FRAME_SWATCHES.map((c, i) => (
        <span
          key={c}
          className={`h-5 w-5 rounded-full ring-1 ring-black/10 ${i === active ? "outline outline-2 outline-offset-2 outline-accent" : ""}`}
          style={{ background: c }}
        />
      ))}
    </span>
  );
}

// Measured wall drawing for the "try on your wall" step. Widths are true to
// scale: a 200 cm wall holding three 50 × 70 cm frames with 12 cm gaps and
// 13 cm side margins (13 + 50 + 12 + 50 + 12 + 50 + 13 = 200), so every
// segment's width below is its share of the wall in percent.
const WALL_SEGMENTS: { kind: "margin" | "frame" | "gap"; cm: number }[] = [
  { kind: "margin", cm: 13 },
  { kind: "frame", cm: 50 },
  { kind: "gap", cm: 12 },
  { kind: "frame", cm: 50 },
  { kind: "gap", cm: 12 },
  { kind: "frame", cm: 50 },
  { kind: "margin", cm: 13 },
];
const WALL_CM = 200;
const TRY_SLUGS = ["madrid-1982", "chicago-jazz-festival", "london-olympics"];

function Tick({ className = "" }: { className?: string }) {
  return <span className={`absolute bg-text/40 ${className}`} />;
}

function MeasuredWall() {
  let frameIndex = 0;
  return (
    <div className="absolute inset-x-[7%] top-[9%] bottom-[8%] flex flex-col text-[10px] md:text-[11px] leading-none tabular-nums text-text/60" aria-hidden="true">
      {/* Overall wall width */}
      <div className="relative h-4 shrink-0">
        <span className="absolute inset-x-0 top-1/2 h-px bg-text/40" />
        <Tick className="left-0 top-[3px] h-2.5 w-px" />
        <Tick className="right-0 top-[3px] h-2.5 w-px" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-1.5">
          {WALL_CM} cm
        </span>
      </div>

      {/* Frames, with a height dimension in the left margin. */}
      <div className="relative mt-[7%] flex items-stretch">
        {WALL_SEGMENTS.map((seg, i) => {
          const width = `${(seg.cm / WALL_CM) * 100}%`;
          if (seg.kind === "frame") {
            const idx = frameIndex++;
            const selected = idx === 1;
            return (
              <div key={i} className="relative" style={{ width }}>
                <FramedPrint
                  slug={TRY_SLUGS[idx]}
                  frame={4}
                  mat={6}
                  className={`w-full ${selected ? "outline outline-[1.5px] outline-offset-[3px] outline-accent" : ""}`}
                />
                {selected &&
                  ["-left-2 -top-2", "-right-2 -top-2", "-left-2 -bottom-2", "-right-2 -bottom-2"].map((pos) => (
                    <span key={pos} className={`absolute ${pos} h-2 w-2 bg-white ring-[1.5px] ring-accent`} />
                  ))}
              </div>
            );
          }
          if (i === 0) {
            // Frame height, drawn just left of the first frame.
            return (
              <div key={i} className="relative" style={{ width }}>
                <span className="absolute right-[30%] inset-y-0 w-px bg-text/40" />
                <Tick className="right-[30%] top-0 h-px w-2.5 translate-x-[5px]" />
                <Tick className="right-[30%] bottom-0 h-px w-2.5 translate-x-[5px]" />
                <span className="absolute right-[30%] top-1/2 -translate-y-1/2 translate-x-1/2 -rotate-90 bg-card px-1">
                  70
                </span>
              </div>
            );
          }
          return <div key={i} style={{ width }} />;
        })}
      </div>

      {/* Chain dimension: margin, frame, gap … across the whole wall. */}
      <div className="relative mt-auto flex">
        <span className="absolute inset-x-0 top-0 h-px bg-text/40" />
        {WALL_SEGMENTS.map((seg, i) => (
          <div key={i} className="relative pt-2 text-center" style={{ width: `${(seg.cm / WALL_CM) * 100}%` }}>
            <Tick className="left-0 -top-[4px] h-2.5 w-px" />
            {i === WALL_SEGMENTS.length - 1 && <Tick className="right-0 -top-[4px] h-2.5 w-px" />}
            <span className={seg.kind === "frame" ? "text-text/75" : ""}>{seg.cm}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepArt({ visual }: { visual: StepVisual }) {
  switch (visual) {
    case "pick":
      return (
        <div className="absolute inset-[8%] grid grid-cols-4 gap-3">
          {["equality", "now-is-now", "max-bill", "parasite", "lavventura", "climax", "how-long-is-now", "gloria"].map(
            (s, i) => (
              <div
                key={s}
                className={`relative rounded-lg overflow-hidden aspect-[2/3] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.25)] ${
                  i === 1 ? "ring-2 ring-accent ring-offset-2 ring-offset-card" : ""
                }`}
              >
                <Image src={posterTile(s)} alt="" fill sizes="100px" className="object-cover" />
                {i === 1 && <CheckBadge className="absolute right-1.5 top-1.5 scale-90" />}
              </div>
            )
          )}
        </div>
      );
    case "try":
      return <MeasuredWall />;
    case "order":
      return (
        <>
          <div className="absolute inset-0 flex items-center justify-center pb-[14%]">
            <FramedPrint
              slug="montreux-jazz-1983"
              frame={8}
              mat={14}
              className="w-[34%]"
            />
          </div>
          <div className="glass-light absolute left-1/2 -translate-x-1/2 bottom-[8%] rounded-full pl-4 pr-1.5 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] flex items-center gap-4">
            <Swatches />
            <span className="h-8 w-8 rounded-full bg-accent text-white grid place-items-center" aria-hidden="true">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </span>
          </div>
        </>
      );
  }
}

/* ---------------------------------- tool ----------------------------------- */

function ToolSection() {
  const t = useT();
  return (
    <section id="tool" className="scroll-mt-24 pb-20 md:pb-28">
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
    <div className="mt-10 md:mt-12 max-w-[1380px] mx-auto px-3 md:px-6">
      {!viewportOk && (
        <div className="rounded-[22px] bg-card p-8 flex flex-col items-center text-center gap-5">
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
        <div ref={slotRef} className="min-h-[640px]">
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
    <section className="bg-[#F4F4F4] py-10 md:py-16">
      <div className="relative max-w-[1840px] mx-3 md:mx-10 2xl:mx-auto rounded-[28px] overflow-hidden">
        <Image
          src={posterHero("vintage-pool-day")}
          alt=""
          fill
          sizes="100vw"
          className="object-cover scale-125 blur-[28px]"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative px-6 py-14 md:px-12 md:py-24 grid lg:grid-cols-[1fr_auto] gap-10 items-center">
          <h2 className="display text-white text-[40px] md:text-[56px] max-w-[440px]">
            {t("landingStatsTitle")}
          </h2>
          <ul className="grid sm:grid-cols-3 gap-4">
            {values.map((v) => (
              <li key={v.titleKey} className="glass rounded-[20px] p-7 md:w-[290px] md:min-h-[210px] flex flex-col gap-4">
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
    <section className="bg-card pt-20 md:pt-28 pb-20 md:pb-28">
      <SectionHeading title={t("landingCollectionsTitle")} subtitle={t("landingCollectionsSubtitle")} />
      <div className="mt-12">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {POSTER_CATEGORY_ORDER.map((c) => (
            <Link
              key={c}
              href={localePath(locale, `/posters/c/${c}`)}
              className="group shrink-0 w-[60vw] sm:w-[288px] md:w-[348px] rounded-[20px] bg-white p-2.5 md:p-3 pb-6 md:pb-6"
            >
              {/* Whole poster, uncropped, on a neutral mat. */}
              <div className="aspect-[4/5] rounded-[14px] bg-card flex items-center justify-center overflow-hidden">
                <Image
                  src={posterTile(COLLECTION_COVER[c])}
                  alt=""
                  width={300}
                  height={430}
                  sizes="(max-width: 640px) 45vw, 260px"
                  className="h-[82%] w-auto shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
              <h3 className="mt-4 px-1.5 display text-[22px] md:text-[26px]">
                {t(CATEGORY_NAME_KEY[c])}
              </h3>
              <p className="mt-2 px-1.5 text-[14px] md:text-[15px] leading-relaxed text-text/80 line-clamp-2">
                {t(CATEGORY_DESC_KEY[c])}
              </p>
              <span className="mt-3 px-1.5 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                {t("landingCollectionsCta")}
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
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
    <section className="relative h-[480px] md:h-[460px] overflow-hidden bg-[#141414]">
      <div className="absolute inset-y-0 left-[18%] md:left-[30%] right-0 flex gap-3 rotate-[-4deg] scale-[1.15] origin-left">
        {strip.map((s) => (
          <div key={s} className="relative h-full aspect-[2/3] shrink-0">
            <Image src={posterTile(s)} alt="" fill sizes="280px" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/80 to-transparent" />
      <div className="relative h-full max-w-[1840px] mx-auto px-6 md:px-10 flex flex-col justify-center items-start">
        <p className="display text-white text-[44px] md:text-[72px] max-w-[680px]">
          {t("landingBannerTitle")}
        </p>
        <p className="mt-4 text-white/90 text-[17px] max-w-[440px]">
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

function PostersCarousel() {
  const t = useT();
  const locale = useLocale();
  // POSTERS is newest-first, so the first eight are the latest additions.
  const featured = POSTERS.slice(0, 8);
  return (
    <section className="pt-20 md:pt-28 pb-20 md:pb-28">
      <SectionHeading title={t("landingPostersHeading")} />
      <p className="mt-4 text-center text-[16px] md:text-[18px] text-text/85">
        {t("landingPostersIntro")}
      </p>
      <div className="mt-12">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {featured.map((p) => {
            const text = localizedPoster(p, locale);
            return (
              <Link
                key={p.slug}
                href={localePath(locale, `/posters/${p.slug}`)}
                className="group shrink-0 w-[76vw] sm:w-[360px] md:w-[440px] relative rounded-[20px] overflow-hidden aspect-[2/3] bg-card"
              >
                <Image
                  src={posterTile(p.slug)}
                  alt={text.alt}
                  fill
                  sizes="(max-width: 640px) 76vw, 440px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute left-4 right-4 bottom-4 rounded-[16px] bg-white/90 backdrop-blur-md p-5">
                  <p className="text-[17px] font-medium tracking-[-0.01em]">{text.title}</p>
                  <p className="mt-1 text-[14px] text-text/75 line-clamp-2">{text.tileCaption}</p>
                </div>
              </Link>
            );
          })}
        </Carousel>
      </div>
      <div className="mt-12 flex justify-center">
        <Link
          href={localePath(locale, "/posters")}
          className="btn-pill btn-outline h-14 w-[300px] md:w-[344px] text-[17px]"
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

// Real customer reviews from the Google Maps listing (see lib/reviews.ts),
// with the overall score linking back to the listing so visitors can check.
function Reviews() {
  const t = useT();
  return (
    <section className="pt-20 md:pt-28 pb-6 md:pb-10">
      <SectionHeading title={t("landingReviewsTitle")} subtitle={t("landingReviewsSubtitle")} />
      <div className="mt-8 flex justify-center">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-card pl-5 pr-6 py-3 hover:bg-[#E9E8E5] transition-colors"
        >
          <span className="text-[22px] font-medium tracking-[-0.02em] tabular-nums">
            {GOOGLE_RATING.score.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}
          </span>
          <Stars count={Math.round(GOOGLE_RATING.score)} className="text-[18px]" />
          <span className="text-[15px] text-text/80">
            {t("landingReviewsOnGoogle")} {GOOGLE_RATING.count} {t("landingReviewsCount")}
          </span>
        </a>
      </div>
      <div className="mt-12">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {REVIEWS.map((r) => (
            <figure
              key={r.name + r.text.slice(0, 12)}
              className="shrink-0 w-[80vw] sm:w-[340px] md:w-[380px] rounded-[22px] bg-card p-6 md:p-7 flex flex-col"
            >
              <Stars count={r.rating} className="text-[16px]" />
              <blockquote className="mt-4 flex-1 text-[16px] md:text-[17px] leading-relaxed text-text/90">
                {r.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between gap-3 text-[14px]">
                <span className="font-medium">{r.name}</span>
                <span className="text-text/55">{t("landingReviewsSource")}</span>
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
      <div className="mt-10 flex justify-center">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill btn-outline h-14 w-[300px] md:w-[344px] text-[17px]"
        >
          {t("landingReviewsAll")}
        </a>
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
    <section className="bg-card py-20 md:py-28">
      <h2 className="display text-center text-[40px] md:text-[56px]">{t("faqTitle")}</h2>
      <div className="mt-12 max-w-[896px] mx-auto px-4 flex flex-col gap-5">
        {FAQ_KEYS.map(({ q, a }) => (
          <details key={q} className="faq group rounded-[18px] bg-white">
            <summary className="flex items-center justify-between gap-6 cursor-pointer px-6 py-6 text-[17px] md:text-[19px] font-medium">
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
