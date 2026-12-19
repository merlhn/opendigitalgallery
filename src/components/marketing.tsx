"use client";

// Shared marketing-page building blocks (landing, gift guide, custom
// requests, posters): poster image paths, split hero, section heading,
// framed print, check badge and the snap carousel.

import { useRef } from "react";
import Image from "next/image";
import PosterPicture from "@/components/PosterPicture";
import { posterAlt, posterAltOfPath, posterImage, posterSlugOfPath } from "@/lib/posters";

export function posterTile(slug: string) {
  return posterImage(slug, "tile");
}

export function posterHero(slug: string) {
  return posterImage(slug, "hero");
}

// Site-wide split hero (gift-guide style): brand-red panel with the page
// headline on the left, full-bleed artwork on the right, under the header
// bar. On phones the artwork comes first.
export function SplitHero({
  eyebrow,
  title,
  body,
  cta,
  image,
  imageAlt,
  focus = "50% 50%",
  zoom,
  band,
  imageBg,
  titleClassName = "text-[38px] md:text-[54px] lg:text-[70px]",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { href: string; label: string };
  image: string;
  // Alt text of the artwork; a poster image falls back to the poster's own.
  imageAlt?: string;
  focus?: string;
  // Enlarge the cover crop around `focus` (pushes paper margins out).
  zoom?: number;
  // Fit this vertical slice [top, bottom] (fractions of the image height)
  // to the panel height, centred, instead of a plain cover crop.
  band?: [number, number];
  // Paper colour of the art, shown behind it while it loads.
  imageBg?: string;
  titleClassName?: string;
}) {
  const bandH = band ? band[1] - band[0] : 1;
  // A poster's hero image carries the poster's own alt text.
  const alt = imageAlt ?? posterAltOfPath(image);
  const slug = posterSlugOfPath(image);
  const bandStyle: React.CSSProperties = band
    ? {
        position: "absolute",
        left: "50%",
        top: `${(-band[0] / bandH) * 100}%`,
        height: `${100 / bandH}%`,
        width: "auto",
        maxWidth: "none",
        transform: "translateX(-50%)",
      }
    : {};
  const coverStyle: React.CSSProperties = {
    objectPosition: focus,
    ...(zoom ? { transform: `scale(${zoom})`, transformOrigin: focus } : null),
  };
  return (
    <section className="relative grid md:grid-cols-2 md:h-[600px]">
      {/* Phones: tighter copy and an art panel sized to the screen, so the
          button shows without scrolling. */}
      <div className="relative order-2 md:order-1 bg-brand-red text-white flex flex-col justify-end pl-[var(--gutter)] pr-6 md:pr-10 py-8 md:py-16">
        {eyebrow && <p className="mb-3 text-[12px] text-white/80">{eyebrow}</p>}
        <h1 className={`display text-balance leading-[1] ${titleClassName}`}>{title}</h1>
        {body && <p className="mt-3 md:mt-4 max-w-[480px] text-[14px] md:text-[16px] leading-[1.5] md:leading-[1.6] text-white/95">{body}</p>}
        {cta && (
          <div className="mt-6 md:mt-8">
            <a href={cta.href} className="btn-pill btn-light h-12 px-10 text-[14px]">
              {cta.label}
            </a>
          </div>
        )}
      </div>
      <div
        className="relative order-1 md:order-2 h-[clamp(200px,calc(100svh-444px),360px)] md:h-auto overflow-hidden bg-[#1b1b1b]"
        style={imageBg ? { background: imageBg } : undefined}
      >
        <div className="absolute inset-0 overflow-hidden">
          {slug ? (
            <PosterPicture
              slug={slug}
              kind="hero"
              alt={alt}
              priority
              sizes={band ? "(min-width: 768px) 50vw, 120vw" : "(min-width: 768px) 50vw, 100vw"}
              {...(band ? { width: 1920, height: 2880, className: "", style: bandStyle } : { style: coverStyle })}
            />
          ) : (
            <Image
              src={image}
              alt={alt}
              fill
              preload
              sizes="(min-width: 768px) 50vw, 100vw"
              style={coverStyle}
              className="object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}

// Section heading: large display title + one-line subtitle. Centred by
// default; `align="left"` puts it on the page gutter (product rows).
export function SectionHeading({
  title,
  subtitle,
  light = false,
  align = "center",
  aside,
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "center" | "left";
  // Left-aligned headings only: content on the right of the title block
  // (e.g. a rating or a "see all" link); drops below it on small screens.
  aside?: React.ReactNode;
}) {
  const text = (
    <>
      <h2 className={`display text-balance text-[32px] md:text-[56px] ${light ? "text-white" : "text-text"}`}>
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 md:mt-4 text-[16px] md:text-[20px] leading-[1.4] tracking-[-0.02em] ${light ? "text-white/90" : "text-text"}`}
        >
          {subtitle}
        </p>
      )}
    </>
  );
  if (align === "left" && aside) {
    return (
      <div className="site-container flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-12">
        <div>{text}</div>
        <div className="shrink-0">{aside}</div>
      </div>
    );
  }
  return (
    <div className={align === "left" ? "site-container" : "text-center max-w-4xl mx-auto px-4"}>
      {text}
    </div>
  );
}

// A framed print: dark frame, white mat, poster inside. Width drives size;
// the 2:3 poster aspect sets the height.
export function FramedPrint({
  slug,
  className = "",
  frame = 5,
  mat = 9,
}: {
  slug: string;
  className?: string;
  frame?: number;
  mat?: number;
}) {
  return (
    <div
      className={`bg-[#292929] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] ${className}`}
      style={{ padding: frame }}
    >
      <div className="bg-white" style={{ padding: mat }}>
        <div className="relative aspect-[2/3] overflow-hidden">
          <PosterPicture slug={slug} alt={posterAlt(slug)} sizes="200px" />
        </div>
      </div>
    </div>
  );
}

export function CheckBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`grid place-items-center h-7 w-7 rounded-full bg-accent text-white ring-2 ring-white/70 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </span>
  );
}

function ArrowButton({
  dir,
  onClick,
  label,
}: {
  dir: "left" | "right";
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="hidden md:grid absolute top-1/2 -translate-y-1/2 z-10 h-11 w-11 place-items-center rounded-full bg-white text-text shadow-[0_4px_16px_rgba(0,0,0,0.12)] ring-1 ring-black/5 hover:bg-white/90 transition-colors"
      style={dir === "left" ? { left: "calc(var(--gutter) - 22px)" } : { right: "calc(var(--gutter) - 22px)" }}
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dir === "left" ? <path d="M10 3L5 8l5 5" /> : <path d="M6 3l5 5-5 5" />}
      </svg>
    </button>
  );
}

// Horizontal snap carousel with prev/next arrows on desktop.
export function Carousel({
  children,
  prevLabel,
  nextLabel,
  gapClassName = "gap-4",
}: {
  children: React.ReactNode;
  prevLabel: string;
  nextLabel: string;
  gapClassName?: string;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const scroll = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    // One page at a time: as many whole items as are in view, so the
    // next ones start right at the left edge.
    const item = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = item ? item.offsetWidth + gap : el.clientWidth;
    const perPage = Math.max(1, Math.floor((el.clientWidth + gap) / step));
    el.scrollBy({ left: dir * perPage * step, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <ArrowButton dir="left" label={prevLabel} onClick={() => scroll(-1)} />
      {/* Clipped to the page column (gutter to gutter) so its edges line
          up with the bands and cards above and below it. */}
      <div
        ref={rowRef}
        // Room inside the scroller, taken back with negative margins so
        // the row still lines up with the gutter and the heading above:
        // 8px at the sides for the first and last poster's frame (drawn
        // outside the sheet), 16px above and below for card shadows and
        // the hover lift.
        className={`snap-row flex ${gapClassName} overflow-x-auto mx-[calc(var(--gutter)-8px)] px-[8px] scroll-px-[8px] -my-4 py-4`}
      >
        {children}
      </div>
      <ArrowButton dir="right" label={nextLabel} onClick={() => scroll(1)} />
    </div>
  );
}
