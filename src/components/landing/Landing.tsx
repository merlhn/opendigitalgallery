"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useT, type TranslationKey } from "@/lib/settings";
import { WallProvider, useWall } from "@/lib/store";
import Sidebar from "@/components/Sidebar";
import CanvasWall, { type ScaleInfo } from "@/components/CanvasWall";
import PropertiesPanel from "@/components/PropertiesPanel";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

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
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash || (!hash.startsWith("#s=") && !hash.startsWith("#share="))) return;
    router.replace(`/app${hash}`);
  }, [router]);
  return null;
}

/* ------------------------------ marketing hero ----------------------------- */

function MarketingHero() {
  const t = useT();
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

        <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] text-text">
          {t("landingPreHeroTitle1")}
          <br />
          {t("landingPreHeroTitle2")}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-text-muted">
          {t("landingPreHeroSubtitle")}
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/app"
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

      {/* Embedded app — the actual Sidebar + CanvasWall + PropertiesPanel.
          Reads from Landing's WallProvider so the user's design is visible
          to the top-nav too (for the state-transfer-to-/app handler). */}
      <EmbeddedApp />
    </section>
  );
}

// Row height = canvas_col_width × this ratio. Sidebar / CanvasWall /
// PropertiesPanel all stretch to this height, so all three cards stay the
// same height. The wall's cm dimensions are now derived from the card's
// rendered shape (see CanvasWall's wallStateRef ResizeObserver), so this
// ratio just controls how tall the embed feels — it no longer needs to
// match a fixed wall aspect.
const EMBED_ROW_HEIGHT_RATIO = 0.957;

// Holds the scale-info state pushed up from CanvasWall (since wallPxWidth is a
// DOM measurement that lives inside the component) and renders the scale
// explanation as a caption underneath the surface card.
function EmbeddedApp() {
  const t = useT();
  const [scaleInfo, setScaleInfo] = useState<ScaleInfo | null>(null);
  // The row has no parent-imposed height in landing (unlike /app where main
  // is h-screen − chrome). Without an explicit row height, Sidebar's intrinsic
  // content height grows with the upload count and `align-items: stretch`
  // would pull the canvas + panel along with it. We measure the canvas
  // column's *width* and pin the row's height to width × ratio. All three
  // cards align-stretch to this bounded height; their inner lists scroll.
  const canvasColRef = useRef<HTMLDivElement | null>(null);
  const [rowHeight, setRowHeight] = useState<number | null>(null);
  useEffect(() => {
    const el = canvasColRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setRowHeight(w * EMBED_ROW_HEIGHT_RATIO);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="mt-0 md:mt-[9px] max-w-7xl mx-auto px-4 md:px-6">
      {/* Mobile fallback — Wall Designer only makes sense at real-wall scale,
          so phone viewports get a redirect card instead of the embedded tool. */}
      <div className="md:hidden rounded-3xl bg-surface border border-border p-8 shadow-sm flex flex-col items-center text-center gap-5">
        <div className="h-14 w-14 rounded-2xl border border-border grid place-items-center text-text-muted">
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
      <div className="hidden md:block rounded-3xl bg-surface border border-border p-3 md:p-4 shadow-sm">
          <div
            className="w-full flex flex-col md:flex-row gap-3 md:gap-4 items-stretch md:min-h-0"
            style={rowHeight ? { height: rowHeight } : undefined}
          >
            <Sidebar />
            <div
              ref={canvasColRef}
              className="flex md:flex-1 md:min-w-0"
            >
              <CanvasWall embed onScaleChange={setScaleInfo} />
            </div>
            <PropertiesPanel />
          </div>
          {/* Scale row — sits inside the same outer card as the canvas, with
              md spacers that mirror Sidebar/PropertiesPanel widths so the pill
              snaps to the canvas column's LEFT edge and the explanation prose
              snaps to its RIGHT edge. */}
          {scaleInfo && (
            <div className="flex w-full gap-3 md:gap-4 mt-3">
              <div className="hidden md:block md:w-60 shrink-0" aria-hidden />
              <div className="flex-1 min-w-0 flex flex-col md:flex-row items-center md:justify-between gap-3 text-[10px] md:text-[11px] text-text-muted/80">
                <div className="shrink-0 flex items-center gap-3 bg-surface border border-border rounded-full px-3 py-1.5 text-[11px] font-semibold text-text-muted whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <div className="relative" style={{ width: scaleInfo.barPx, height: 7 }}>
                      <span className="absolute left-0 top-0 bottom-0 w-px bg-current" />
                      <span className="absolute right-0 top-0 bottom-0 w-px bg-current" />
                      <span className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-current" />
                    </div>
                    <span>{scaleInfo.barLabel}</span>
                  </div>
                  <span className="opacity-40">·</span>
                  <span>1:{scaleInfo.ratioDenom}</span>
                </div>
                <p className="leading-snug">
                  <span className="block">
                    {t("scaleExplanation1")}{" "}
                    <strong className="font-semibold">{scaleInfo.barLabel}</strong>
                    {t("scaleExplanation2")}
                  </span>
                  <span className="block">
                    1:{scaleInfo.ratioDenom}
                    {t("scaleExplanation3")}{" "}
                    <strong className="font-semibold">
                      {scaleInfo.ratioDenom} {t("scaleExplanation4")}
                    </strong>
                  </span>
                </p>
              </div>
              <div className="hidden md:block md:w-60 shrink-0" aria-hidden />
            </div>
          )}
      </div>
    </div>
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
              className="rounded-2xl border border-border bg-bg p-7 flex flex-col gap-4"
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
              className="rounded-2xl border border-border bg-surface p-6 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 shrink-0 grid place-items-center rounded-xl bg-bg text-text">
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
          <article className="relative overflow-hidden rounded-3xl border border-border bg-bg p-8 md:p-10 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              {/* Home icon — Home decorators card */}
              <span className="grid place-items-center h-10 w-10 rounded-xl bg-text/5 text-text shrink-0">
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

          <article className="relative overflow-hidden rounded-3xl border border-border bg-bg p-8 md:p-10 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              {/* Camera + brush combo — Artist & photographer card */}
              <span className="grid place-items-center h-10 w-10 rounded-xl bg-text/5 text-text shrink-0">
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
          href="/app"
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

