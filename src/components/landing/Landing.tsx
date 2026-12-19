"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CATEGORY_NAME_KEY, CATEGORY_DESC_KEY, COLLECTION_COVER, HOME_EDIT_CARDS, HOME_FEATURED_SLUGS } from "@/lib/collections";
import { useRouter } from "next/navigation";
import { useT, useLocale } from "@/lib/settings";
import { localePath } from "@/lib/i18n";
import { WallProvider } from "@/lib/store";
import { POSTERS, POSTER_CATEGORY_ORDER, localizedPoster, posterCaption } from "@/lib/posters";
import { REVIEWS, GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "@/lib/reviews";
import SiteHeader from "@/components/SiteHeader";
import { posterTile, SectionHeading, Carousel } from "@/components/marketing";
import { FRAME_PRICE_FROM, priceLabel } from "@/lib/frames";
import Footer from "@/components/Footer";
import BoxFrame3D from "@/components/custom/BoxFrame3D";
import FramedPoster from "@/components/FramedPoster";
import DayNightImage from "@/components/DayNightImage";
import type { LifestyleSrcs } from "@/lib/lifestyle.server";

// `hero`: the lifestyle photo pair for the hero when it exists (page.tsx
// checks the files; this is a client component). `artists` and `guides`:
// two blocks rendered on the server (./HomeExplore).
export default function Landing({
  hero,
  artists,
  guides,
}: {
  hero?: LifestyleSrcs | null;
  artists?: React.ReactNode;
  guides?: React.ReactNode;
}) {
  // WallProvider wraps SiteHeader, which reads the wall state for its
  // "Wall Designer" link. The designer itself is on /app only; the home
  // page no longer embeds it.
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
            {artists}
            <PhotoPrintSection />
            <CustomRequestSection />
            <FramesBand />
            <Reviews />
            {guides}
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
            alt={t("landingHeroTitle")}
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
// The section heading sits inside the card, above the text on the right.
function PhotoPrintSection() {
  const t = useT();
  const locale = useLocale();
  return (
    <section className="pt-section">
      <div className="site-container">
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
            <h2 className="display text-balance text-[32px] md:text-[56px]">{t("landingPhotoTitle")}</h2>
            <p className="mt-3 md:mt-4 text-[16px] md:text-[20px] leading-[1.4] tracking-[-0.02em]">{t("landingPhotoSubtitle")}</p>
            <h3 className="mt-8 md:mt-10 text-[22px] md:text-[26px] font-medium tracking-[-0.02em] leading-tight">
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
// The section heading sits inside the card on the left, the details on the right.
function CustomRequestSection() {
  const t = useT();
  const locale = useLocale();
  return (
    <section className="pt-section">
      <div className="site-container">
        <div className="rounded-[20px] bg-card px-6 py-10 md:px-14 md:py-16 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <h2 className="display text-balance text-[32px] md:text-[56px]">{t("landingCustomTitle")}</h2>
            <p className="mt-3 md:mt-4 text-[16px] md:text-[20px] leading-[1.4] tracking-[-0.02em]">{t("landingCustomSubtitle")}</p>
          </div>
          <div>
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

/* ------------------------------- frames band ------------------------------- */

// The frames, shown the way the frames page opens: brand red on the left
// with the heading, one line and the button, the oak frame's corner on the
// right. Edge to edge, so it takes its space outside (mt-section).
function FramesBand() {
  const locale = useLocale();
  return (
    <section className="mt-section grid md:grid-cols-2 md:h-[600px]">
      <div className="order-2 md:order-1 bg-brand-red text-white flex flex-col justify-end pl-[var(--gutter)] pr-6 md:pr-10 py-8 md:py-16">
        <h2 className="display text-balance leading-[1] text-[38px] md:text-[54px] lg:text-[70px]">Ahşap poster çerçeveleri</h2>
        <p className="mt-3 md:mt-4 max-w-[480px] text-[14px] md:text-[16px] leading-[1.5] md:leading-[1.6] text-white/95">
          Meşe, ceviz, huş ve siyah. Her çerçeve sana özel, seçtiğin boyutta yapılır; {priceLabel(FRAME_PRICE_FROM)}&apos;den başlayan fiyatlarla.
        </p>
        <div className="mt-6 md:mt-8">
          <Link href={localePath(locale, "/cerceveler")} className="btn-pill btn-light h-12 px-10 text-[14px]">
            Çerçeveleri gör
          </Link>
        </div>
      </div>
      <div className="relative order-1 md:order-2 h-[260px] md:h-auto overflow-hidden bg-[#f2f2f2]">
        <Image src="/frames/mese/3.webp" alt="Meşe ahşap çerçevenin köşe detayı" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}

/* ------------------------------- collections ------------------------------- */

// One card per poster category: cover art, name, one-line pitch, link.
function Collections() {
  const t = useT();
  const locale = useLocale();
  // The thirteen categories, with the three edits slotted in after theirs.
  const cards = POSTER_CATEGORY_ORDER.flatMap((c) => [
    { slug: c as string, name: t(CATEGORY_NAME_KEY[c]), desc: t(CATEGORY_DESC_KEY[c]), cover: COLLECTION_COVER[c] },
    ...HOME_EDIT_CARDS.filter((e) => e.after === c),
  ]);
  return (
    <section className="pt-section">
      <SectionHeading align="left" title={t("landingCollectionsTitle")} subtitle={t("landingCollectionsSubtitle")} />
      <div className="mt-head">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {cards.map((c) => (
            <Link
              key={c.slug}
              href={localePath(locale, `/posters/c/${c.slug}`)}
              // White card with a soft shadow; my: room for the shadow and
              // the hover lift inside the scrolling row.
              className="group shrink-0 w-[72vw] sm:w-[346px] md:w-[384px] rounded-[16px] bg-white overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06),0_12px_32px_-12px_rgba(0,0,0,0.22)] transition-shadow duration-300 hover:shadow-[0_1px_3px_rgba(0,0,0,0.06),0_18px_40px_-12px_rgba(0,0,0,0.3)]"
            >
              {/* Whole poster, uncropped, centred in a tall picture area. */}
              <div className="aspect-[8/9] flex items-center justify-center">
                <FramedPoster slug={c.cover} sizes="(max-width: 640px) 55vw, 320px" className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1" />
              </div>
              <div className="px-5 pb-5 md:px-6 md:pb-6">
              <h3 className="text-[20px] font-medium tracking-[-0.015em]">
                {c.name}
              </h3>
              <p className="mt-1 text-[15px] text-text/70 line-clamp-2">
                {c.desc}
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
              <p className="mt-1 text-[14px] md:text-[15px] text-text/70 line-clamp-1">{posterCaption(text)}</p>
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
    <section className="pt-section">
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

