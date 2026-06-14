"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useT, useLocale, type TranslationKey } from "@/lib/settings";
import { localePath } from "@/lib/i18n";
import { WallProvider, useWall } from "@/lib/store";
import { POSTERS, localizedPoster } from "@/lib/posters";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

// Editor (Sidebar + CanvasWall + PropertiesPanel) is the largest chunk on
// landing — keep it out of the initial bundle and mount only when the user
// scrolls within ~400px of the embed section. Mobile renders a static
// fallback above, so the chunk never loads on phones.
const EmbeddedApp = dynamic(() => import("./EmbeddedApp"), {
  ssr: false,
  loading: () => null,
});

export default function Landing() {
  // WallProvider is hoisted above SiteHeader so the top-nav "Wall Designer"
  // link can read the in-progress wall state and serialize it into
  // sessionStorage before navigating to /app. The same provider feeds the
  // EmbeddedApp tool below — both share state on this page now.
  return (
    <>
      <ShareHashRedirect />
      <WallProvider>
        <div className="min-h-screen w-full bg-bg text-text overflow-x-clip">
          <SiteHeader />
          <main className="pt-2.5">
            <MarketingHero />
            <Hero />
            <HowItWorks />
            <Features />
            <Audiences />
            <PostersSection />
            <FooterCta />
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

/* ------------------------------ marketing hero ----------------------------- */

function MarketingHero() {
  const t = useT();
  const locale = useLocale();
  const { wall, wallColor, items, uploads } = useWall();
  // Mirror SiteHeader's "Wall Designer" handoff: snapshot the in-progress
  // wall state into sessionStorage before navigating to /app so the
  // designer can resume editing it on mount. Kept inline (not extracted)
  // per the codebase's no-shared-helpers rule.
  const onPrimaryCtaClick = () => {
    try {
      sessionStorage.setItem(
        "design-wall:transfer",
        JSON.stringify({ wall, wallColor, items, uploads })
      );
    } catch {}
  };
  return (
    <section className="relative pt-16 md:pt-24 pb-12 md:pb-16 overflow-hidden">
      {/* Stacked-gradient backdrop. The three logo colours (blue / yellow /
          red) live in the centre-lower band; the top 30 % fades to white so
          there's no visible seam against the header, and the radials taper to
          transparent before they reach the side edges. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background: [
            // Top fade to white — kills the hard edge against the header.
            "linear-gradient(to bottom, #FFFFFF 0%, rgba(255,255,255,0) 32%)",
            // Left-centre blue glow.
            "radial-gradient(ellipse 55% 60% at 32% 70%, rgba(30,50,201,0.28), transparent 65%)",
            // Right-centre warm yellow glow (reads as cream when softened).
            "radial-gradient(ellipse 55% 60% at 68% 70%, rgba(255,199,0,0.24), transparent 65%)",
            // Bottom-centre red accent — gentle peach wash where the eye lands.
            "radial-gradient(ellipse 70% 45% at 50% 100%, rgba(246,28,16,0.18), transparent 70%)",
            // Solid white base.
            "#FFFFFF",
          ].join(", "),
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-medium text-text-muted">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "#F61C10" }}
          />
          {t("landingPreHeroEyebrow")}
        </div>

        <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-text">
          {t("landingPreHeroTitle1")}
          <br />
          {t("landingPreHeroTitle2")}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-text-muted">
          {t("landingPreHeroSubtitle")}
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={localePath(locale, "/app")}
            onClick={onPrimaryCtaClick}
            className="inline-flex items-center gap-2 h-[34px] px-6 rounded-full bg-text hover:bg-text/85 text-bg text-sm font-bold transition-colors"
          >
            {t("landingPreHeroPrimary")}
            <svg
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
          <a
            href="#tool"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("tool")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="inline-flex items-center gap-2 h-[34px] px-6 rounded-full border border-border-strong hover:border-text bg-transparent hover:bg-surface text-text text-sm font-semibold transition-colors"
          >
            {t("landingPreHeroSecondary")}
          </a>
        </div>

        {/* Service upsell — small text below the primary CTA pair, sized to
            stay subordinate to the free-tool CTAs above. */}
        <p className="mt-5 text-[13px] text-text-muted">
          {t("landingDesignerPrompt")}{" "}
          <Link
            href={localePath(locale, "/services/gallery-wall-design")}
            className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
          >
            {t("landingDesignerCta")}
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ----------------------------------- hero ---------------------------------- */

function Hero() {
  const t = useT();
  return (
    <section id="tool" className="relative pt-0 md:pt-[13px] pb-12 md:pb-20">
      {/* subtle backdrop */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 0%, rgba(91,95,233,0.08) 0%, rgba(91,95,233,0) 55%)",
        }}
      />

      {/* Headline row — left-aligned with the tool below it (same max-w +
          padding). The whole row stays on a single line at every breakpoint:
          font-size and gaps scale with the viewport via clamp/responsive
          utilities so the row never wraps. */}
      <div className="hidden md:block max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-3 md:gap-5 lg:gap-7 whitespace-nowrap">
          <h2
            className="font-bold tracking-tight text-text leading-none"
            style={{ fontSize: "clamp(0.95rem, 2vw, 1.75rem)" }}
          >
            {t("landingHeroTitle")}
          </h2>
          <span
            aria-hidden
            className="w-px shrink-0 bg-border-strong"
            style={{ height: "clamp(1rem, 2vw, 1.75rem)" }}
          />
          <p
            className="text-text-muted font-normal"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1rem)" }}
          >
            {t("landingHeroTagline")}
          </p>
        </div>
      </div>

      {/* Embedded app — mobile gets a static fallback, desktop lazy-loads the
          full editor (Sidebar + CanvasWall + PropertiesPanel) once the user
          scrolls within ~400px of this section. */}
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
  // viewports get the redirect card instead of the live tool. Defaults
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
  // editor chunk. Skipped while the viewport doesn't meet the requirement
  // (the fallback card renders instead, no editor needed).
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
    <div className="mt-0 md:mt-[9px] max-w-7xl mx-auto px-4 md:px-6">
      {!viewportOk && (
        // Below 768 × 600 — show a redirect / requirement card instead of the
        // live tool. The same copy/treatment is reused on the /app shell.
        <div className="rounded-xl bg-surface border border-border p-8 shadow-sm flex flex-col items-center text-center gap-5">
          <div className="h-14 w-14 rounded-lg border border-border grid place-items-center text-text-muted">
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="12" rx="2" />
              <path d="M8 20h8M12 16v4" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-text leading-snug max-w-xs">
            {t("mobileBlockTitle")}
          </h2>
          <p className="text-sm text-text-muted leading-relaxed max-w-sm">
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

/* --------------------------------- posters --------------------------------- */

// Featured posters strip — a hand-picked set of 6 from the catalog, links the
// rest to /posters. Sits above the closing CTA so the landing page hands off
// to commerce before the final "let's design" push.
function PostersSection() {
  // The home-page teaser leads with the six most recently listed posters.
  // POSTERS is newest-first, so the first six are the latest additions.
  const featured = POSTERS.slice(0, 6);
  const t = useT();
  const locale = useLocale();
  return (
    <section className="py-[38px] md:py-[58px] border-t border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              {t("landingNavPosters")}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
              {t("landingPostersHeading")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm md:text-base leading-relaxed text-text-muted">
              {t("landingPostersIntro")}
            </p>
          </div>
          <Link
            href={localePath(locale, "/posters")}
            className="hidden sm:inline-flex items-center gap-2 text-[13px] font-semibold text-text hover:text-text/80 transition-colors"
          >
            {t("landingPostersViewAll")}
            <svg
              viewBox="0 0 16 16"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8 items-start">
          {featured.map((p) => {
            const text = localizedPoster(p, locale);
            return (
              <li key={p.slug}>
                <Link href={localePath(locale, `/posters/${p.slug}`)} className="group block">
                  <div
                    style={{
                      aspectRatio: `${p.digitalPixels.width} / ${p.digitalPixels.height}`,
                    }}
                    className="relative overflow-hidden rounded-lg border border-border bg-surface"
                  >
                    <Image
                      src={`/posters/${p.slug}/tile.jpg`}
                      alt={text.alt}
                      width={720}
                      height={1080}
                      quality={75}
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 45vw, 320px"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4">
                    <h3 className="text-[17px] md:text-[18px] font-bold tracking-tight text-text">
                      {text.title}
                    </h3>
                    <p className="mt-1 text-[13px] md:text-[14px] text-text-muted leading-snug">
                      {text.tileCaption}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href={localePath(locale, "/posters")}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-text hover:text-text/80 transition-colors"
          >
            {t("landingPostersViewAll")}
            <svg
              viewBox="0 0 16 16"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- how it works -------------------------------- */

function HowItWorks() {
  const t = useT();
  const steps: { n: string; titleKey: TranslationKey; descKey: TranslationKey }[] = [
    { n: "01", titleKey: "landingHowStep1Title", descKey: "landingHowStep1Desc" },
    { n: "02", titleKey: "landingHowStep2Title", descKey: "landingHowStep2Desc" },
    { n: "03", titleKey: "landingHowStep3Title", descKey: "landingHowStep3Desc" },
  ];
  return (
    <section id="how-it-works" className="py-[38px] md:py-[58px] border-t border-border bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight max-w-2xl mx-auto">
          {t("landingHowTitle")}
        </h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li
              key={s.n}
              className="rounded-lg border border-border bg-bg p-7 flex flex-col gap-4"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xl font-bold tracking-wider text-text-muted">
                  {s.n}
                </span>
                <h3 className="text-xl font-bold text-text tracking-tight">
                  {t(s.titleKey)}
                </h3>
              </div>
              <p className="text-sm text-text-muted leading-relaxed">{t(s.descKey)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------- features ----------------------------------- */

function Features() {
  const t = useT();
  const features: {
    titleKey: TranslationKey;
    descKey: TranslationKey;
    icon: React.ReactNode;
  }[] = [
    {
      titleKey: "landingFeatureScaleTitle",
      descKey: "landingFeatureScaleDesc",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7h18M3 7v10M21 7v10M3 17h18M7 7v4M11 7v6M15 7v4M19 7v6" />
        </svg>
      ),
    },
    {
      titleKey: "landingFeatureFrameTitle",
      descKey: "landingFeatureFrameDesc",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <rect x="7" y="7" width="10" height="10" rx="1" />
        </svg>
      ),
    },
    {
      titleKey: "landingFeatureShareTitle",
      descKey: "landingFeatureShareDesc",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="py-[38px] md:py-[58px] border-t border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight whitespace-normal md:whitespace-nowrap">
          {t("landingFeaturesTitle")}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.titleKey}
              className="rounded-lg border border-border bg-surface p-6 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 shrink-0 grid place-items-center rounded-md bg-bg text-text">
                  <span className="h-5 w-5 block">{f.icon}</span>
                </span>
                <h3 className="text-base font-bold text-text tracking-tight">
                  {t(f.titleKey)}
                </h3>
              </div>
              <p className="text-[13px] text-text-muted leading-relaxed">{t(f.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- audiences ------------------------------- */

function Audiences() {
  const t = useT();
  return (
    <section className="py-[38px] md:py-[58px] border-t border-border bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="relative overflow-hidden rounded-xl border border-border bg-bg p-8 md:p-10 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              {/* Home icon — Home decorators card */}
              <span className="grid place-items-center h-10 w-10 rounded-md bg-text/5 text-text shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 11l9-8 9 8" />
                  <path d="M5 10v10h14V10" />
                  <path d="M10 20v-6h4v6" />
                </svg>
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-text tracking-tight leading-tight">
                {t("landingAudienceHomeTitle")}
              </h3>
            </div>
            <p className="text-sm text-text-muted leading-relaxed max-w-md">
              {t("landingAudienceHomeDesc")}
            </p>
            <span
              aria-hidden
              className="absolute -bottom-8 -right-8 h-44 w-44 rounded-full opacity-20"
              style={{ background: "radial-gradient(circle, #F61C10 0%, transparent 70%)" }}
            />
          </article>

          <article className="relative overflow-hidden rounded-xl border border-border bg-bg p-8 md:p-10 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              {/* Camera + brush combo — Artist & photographer card */}
              <span className="grid place-items-center h-10 w-10 rounded-md bg-text/5 text-text shrink-0">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-text tracking-tight leading-tight">
                {t("landingAudienceProTitle")}
              </h3>
            </div>
            <p className="text-sm text-text-muted leading-relaxed max-w-md">
              {t("landingAudienceProDesc")}
            </p>
            <span
              aria-hidden
              className="absolute -bottom-8 -right-8 h-44 w-44 rounded-full opacity-20"
              style={{ background: "radial-gradient(circle, #1E32C9 0%, transparent 70%)" }}
            />
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- footer cta -------------------------------- */

function FooterCta() {
  const t = useT();
  const locale = useLocale();
  const { wall, wallColor, items, uploads } = useWall();
  const onCtaClick = () => {
    try {
      sessionStorage.setItem(
        "design-wall:transfer",
        JSON.stringify({ wall, wallColor, items, uploads })
      );
    } catch {}
  };
  return (
    <section className="pt-[48px] md:pt-[77px] pb-[8px] md:pb-[37px] border-t border-border">
      <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-text">
          {t("landingCtaTitle")}
        </h2>
        <p className="mt-4 text-base text-text-muted">{t("landingCtaSubtitle")}</p>
        <Link
          href={localePath(locale, "/app")}
          onClick={onCtaClick}
          className="mt-8 inline-flex items-center gap-2 h-[34px] px-7 rounded-full bg-text hover:bg-text/85 text-bg text-sm font-bold transition-colors"
        >
          {t("landingCtaButton")}
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </div>
    </section>
  );
}

