"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PosterColor } from "@/lib/posters";
import { posterImage } from "@/lib/posters";

// One poster as the listing needs it — already localized server-side. The tile
// image path is derived from the slug at render time.
type FilterItem = {
  slug: string;
  href: string;
  title: string;
  tileCaption: string;
  alt: string;
  colors: PosterColor[];
  // cm size labels this poster prints at, e.g. "60 × 90 cm".
  sizes: string[];
  // CSS aspect-ratio of the source sheet ("width / height"), so the tile
  // frame matches the poster and never crops it.
  aspect: string;
};

// A selectable colour swatch: its bucket key, localized label (for a11y), and a
// CSS background value for the swatch (flat hue or tint).
type ColorOption = {
  key: PosterColor;
  label: string;
  swatch: string;
};

type FilterLabels = {
  button: string;
  title: string;
  colorSection: string;
  sizeSection: string;
  apply: string;
  clear: string;
  close: string;
  countSuffix: string;
  empty: string;
};

// Sort keys + their localized labels (display order set by the array). The
// first option is the default. Posters carry no price/stock, so sorting runs
// on catalog order and title only. `items` arrive in the catalog's canonical
// newest-first order, so both "featured" and "newest" are identity — the
// default view leads with the most recently listed posters.
type SortKey = "featured" | "newest" | "az" | "za";
type SortOption = { key: SortKey; label: string };

function sortItems(
  list: FilterItem[],
  key: SortKey,
  locale: string,
): FilterItem[] {
  switch (key) {
    case "az":
      return [...list].sort((a, b) => a.title.localeCompare(b.title, locale));
    case "za":
      return [...list].sort((a, b) => b.title.localeCompare(a.title, locale));
    default:
      // "featured" and "newest" both preserve the newest-first catalog order.
      return list;
  }
}

// Standalone filter module for the posters listing: a count + "Filter" bar, a
// slide-in modal with collapsible colour and size sections, and the filtered
// grid. Within a section matching is OR (any selected value); across sections
// it is AND (colour AND size). An empty selection imposes no constraint.
// Deliberately self-contained.
export default function PostersFilter({
  items,
  colorOptions,
  sizeOptions,
  sortOptions,
  locale,
  labels,
}: {
  items: FilterItem[];
  colorOptions: ColorOption[];
  sizeOptions: string[];
  sortOptions: SortOption[];
  locale: string;
  labels: FilterLabels;
}) {
  const [appliedColors, setAppliedColors] = useState<PosterColor[]>([]);
  const [appliedSizes, setAppliedSizes] = useState<string[]>([]);
  const [draftColors, setDraftColors] = useState<PosterColor[]>([]);
  const [draftSizes, setDraftSizes] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [colorOpen, setColorOpen] = useState(true);
  const [sizeOpen, setSizeOpen] = useState(true);
  const [sort, setSort] = useState<SortKey>(sortOptions[0]?.key ?? "featured");
  const [sortOpen, setSortOpen] = useState(false);

  // Lock body scroll and wire Escape while the modal is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openModal = () => {
    setDraftColors(appliedColors);
    setDraftSizes(appliedSizes);
    setOpen(true);
  };

  const toggleColor = (key: PosterColor) =>
    setDraftColors((cur) =>
      cur.includes(key) ? cur.filter((c) => c !== key) : [...cur, key],
    );

  const toggleSize = (label: string) =>
    setDraftSizes((cur) =>
      cur.includes(label) ? cur.filter((s) => s !== label) : [...cur, label],
    );

  const apply = () => {
    setAppliedColors(draftColors);
    setAppliedSizes(draftSizes);
    setOpen(false);
  };

  const appliedCount = appliedColors.length + appliedSizes.length;
  const draftCount = draftColors.length + draftSizes.length;

  const filtered = items.filter(
    (it) =>
      (appliedColors.length === 0 ||
        it.colors.some((c) => appliedColors.includes(c))) &&
      (appliedSizes.length === 0 ||
        it.sizes.some((s) => appliedSizes.includes(s))),
  );
  const visible = sortItems(filtered, sort, locale);
  const currentSort =
    sortOptions.find((o) => o.key === sort)?.label ?? sortOptions[0]?.label;

  return (
    <div className="mt-8">
      {/* Filter · count · sort bar */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-border py-4">
        {/* Left — open the filter modal */}
        <div className="justify-self-start">
          <button
            type="button"
            onClick={openModal}
            className="flex items-center gap-2 text-[13px] sm:text-[14px] font-medium text-text transition-colors hover:opacity-70"
          >
            {labels.button}
            {appliedCount > 0 ? ` (${appliedCount})` : ""}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M7 4v9M7 17v3M17 4v3M17 11v9M12 4v5M12 13v7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="7" cy="15" r="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="17" cy="9" r="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        {/* Center — count */}
        <div className="justify-self-center whitespace-nowrap text-[13px] sm:text-[14px] font-bold text-text underline underline-offset-4">
          {visible.length} {labels.countSuffix}
        </div>

        {/* Right — sort */}
        <div className="relative justify-self-end">
          <button
            type="button"
            onClick={() => setSortOpen((v) => !v)}
            aria-expanded={sortOpen}
            className="flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-text transition-colors hover:opacity-70"
          >
            {currentSort}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
              className={`text-text-muted transition-transform ${
                sortOpen ? "rotate-180" : ""
              }`}
            >
              <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {sortOpen && (
            <>
              <button
                type="button"
                aria-hidden
                tabIndex={-1}
                onClick={() => setSortOpen(false)}
                className="fixed inset-0 z-10 cursor-default"
              />
              <div className="absolute right-0 top-full z-20 mt-2 w-56 border border-border bg-bg shadow-lg">
                {sortOptions.map((o) => {
                  const on = o.key === sort;
                  return (
                    <button
                      key={o.key}
                      type="button"
                      onClick={() => {
                        setSort(o.key);
                        setSortOpen(false);
                      }}
                      className={`block w-full px-5 py-3 text-left text-[14px] transition-colors hover:bg-surface ${
                        on ? "bg-surface font-bold text-text" : "text-text"
                      }`}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <p className="mt-10 text-[14px] text-text-muted">{labels.empty}</p>
      ) : (
        <ul className="mt-8 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-3 sm:gap-x-4 gap-y-8 md:gap-y-10 items-start">
          {visible.map((p) => (
            <li key={p.slug}>
              <Link href={p.href} className="group block">
                {/* Gift-guide card: the whole poster on a neutral mat. */}
                <div
                  data-no-save
                  className="relative aspect-[4/5] rounded-[22px] bg-card overflow-hidden flex items-center justify-center"
                >
                  <Image
                    src={posterImage(p.slug, "tile")}
                    alt={p.alt}
                    width={600}
                    height={900}
                    quality={70}
                    sizes="(max-width: 640px) 40vw, 300px"
                    draggable={false}
                    style={{ aspectRatio: p.aspect }}
                    className="h-[80%] w-auto shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
                  />
                </div>
                <div className="mt-4">
                  <h2 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em] text-text">
                    {p.title}
                  </h2>
                  <p className="mt-1 text-[13px] md:text-[14px] text-text-muted leading-snug">
                    {p.tileCaption}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label={labels.close}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="absolute inset-y-0 left-0 flex w-full max-w-[440px] flex-col bg-bg shadow-2xl">
            <header className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="text-[24px] font-semibold tracking-tight text-text">
                {labels.title}
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={labels.close}
                className="text-text-muted transition-colors hover:text-text"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {/* Colour section */}
              <button
                type="button"
                onClick={() => setColorOpen((v) => !v)}
                className="flex w-full items-center justify-between text-left"
                aria-expanded={colorOpen}
              >
                <span className="text-[13px] uppercase tracking-[0.14em] font-bold text-text">
                  {labels.colorSection}
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                  className={`text-text-muted transition-transform ${
                    colorOpen ? "" : "rotate-180"
                  }`}
                >
                  <path
                    d="M6 15l6-6 6 6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {colorOpen && (
                <div className="mt-4 grid grid-cols-7 gap-3">
                  {colorOptions.map((opt) => {
                    const on = draftColors.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        title={opt.label}
                        aria-label={opt.label}
                        aria-pressed={on}
                        onClick={() => toggleColor(opt.key)}
                        className={`aspect-square w-full rounded-md ring-1 ring-black/10 transition ${
                          on
                            ? "outline outline-2 outline-offset-2 outline-text"
                            : ""
                        }`}
                        style={{ background: opt.swatch }}
                      />
                    );
                  })}
                </div>
              )}

              {/* Size section */}
              <div className="mt-7 border-t border-border pt-6">
                <button
                  type="button"
                  onClick={() => setSizeOpen((v) => !v)}
                  className="flex w-full items-center justify-between text-left"
                  aria-expanded={sizeOpen}
                >
                  <span className="text-[13px] uppercase tracking-[0.14em] font-bold text-text">
                    {labels.sizeSection}
                  </span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    className={`text-text-muted transition-transform ${
                      sizeOpen ? "" : "rotate-180"
                    }`}
                  >
                    <path
                      d="M6 15l6-6 6 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {sizeOpen && (
                  <ul className="mt-3">
                    {sizeOptions.map((label) => {
                      const on = draftSizes.includes(label);
                      return (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => toggleSize(label)}
                            aria-pressed={on}
                            className="flex w-full items-center gap-3 py-2.5 text-left text-[15px] text-text transition-colors hover:opacity-70"
                          >
                            <span
                              aria-hidden
                              className={`flex h-[18px] w-[18px] items-center justify-center rounded-[3px] border transition-colors ${
                                on
                                  ? "border-accent bg-accent text-white"
                                  : "border-border bg-transparent"
                              }`}
                            >
                              {on && (
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                                  <path
                                    d="M5 12l5 5L20 7"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              )}
                            </span>
                            {label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

            <footer className="space-y-2 border-t border-border p-4">
              {draftCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDraftColors([]);
                    setDraftSizes([]);
                  }}
                  className="w-full py-1 text-center text-[12px] text-text-muted underline underline-offset-2 transition-colors hover:text-text"
                >
                  {labels.clear}
                </button>
              )}
              <button
                type="button"
                onClick={apply}
                className="btn-pill btn-accent w-full h-12 text-[15px]"
              >
                {labels.apply}
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
