"use client";

// Shared marketing-page building blocks (landing, gift guide, custom
// requests, posters): poster image paths, split hero, section heading,
// framed print, check badge and the snap carousel.

import { useRef } from "react";
import Image from "next/image";
import { posterImage } from "@/lib/posters";

export function posterTile(slug: string) {
  return posterImage(slug, "tile");
}

export function posterHero(slug: string) {
  return posterImage(slug, "hero");
}

// Site-wide split hero (gift-guide style): brand-red panel with the page
// headline on the left, full-bleed artwork on the right. The header floats
// over it (negative top margin = sticky header height), so pages that use it
// render <SiteHeader overlay />. On phones the artwork comes first.
export function SplitHero({
  eyebrow,
  title,
  body,
  cta,
  image,
  focus = "50% 50%",
  titleClassName = "text-[48px] md:text-[56px] lg:text-[72px]",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { href: string; label: string };
  image: string;
  focus?: string;
  titleClassName?: string;
}) {
  return (
    <section className="relative -mt-[76px] md:-mt-[84px] grid md:grid-cols-2 md:h-[640px]">
      <div className="relative order-2 md:order-1 bg-brand-red text-white flex flex-col justify-end pl-[var(--gutter)] pr-6 md:pr-10 pb-12 pt-12 md:pb-16 md:pt-32">
        {eyebrow && <p className="mb-3 text-[14px] text-white/80">{eyebrow}</p>}
        <h1 className={`display text-balance leading-[1] ${titleClassName}`}>{title}</h1>
        {body && <p className="mt-5 max-w-[480px] text-[16px] md:text-[18px] leading-[1.6] text-white/95">{body}</p>}
        {cta && (
          <div className="mt-8">
            <a href={cta.href} className="btn-pill btn-light h-12 px-10 text-[16px]">
              {cta.label}
            </a>
          </div>
        )}
      </div>
      <div className="relative order-1 md:order-2 h-[420px] md:h-auto bg-[#1b1b1b]">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          style={{ objectPosition: focus }}
          className="object-cover"
        />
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
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "left" ? "site-container" : "text-center max-w-4xl mx-auto px-4"}>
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
      className={`bg-[#1A1A1A] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] ${className}`}
      style={{ padding: frame }}
    >
      <div className="bg-white" style={{ padding: mat }}>
        <div className="relative aspect-[2/3] overflow-hidden">
          <Image
            src={posterTile(slug)}
            alt=""
            fill
            sizes="200px"
            className="object-cover"
          />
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
}: {
  children: React.ReactNode;
  prevLabel: string;
  nextLabel: string;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const scroll = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <ArrowButton dir="left" label={prevLabel} onClick={() => scroll(-1)} />
      {/* Starts on the page gutter and bleeds off the right edge. */}
      <div
        ref={rowRef}
        className="snap-row flex gap-4 overflow-x-auto px-[var(--gutter)] scroll-px-[var(--gutter)]"
      >
        {children}
      </div>
      <ArrowButton dir="right" label={nextLabel} onClick={() => scroll(1)} />
    </div>
  );
}
