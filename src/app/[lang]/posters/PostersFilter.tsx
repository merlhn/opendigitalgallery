"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { PosterColor } from "@/lib/posters";
import { POSTER_COLOR_ORDER, POSTER_COLOR_SLUG } from "@/lib/posters";
import FramedPoster from "@/components/FramedPoster";

const COLOR_BY_SLUG = Object.fromEntries(
  Object.entries(POSTER_COLOR_SLUG).map(([color, slug]) => [slug, color as PosterColor]),
);

type Orientation = "portrait" | "landscape";
const ORIENT_SLUG: Record<Orientation, string> = { portrait: "dikey", landscape: "yatay" };
const ORIENT_BY_SLUG: Record<string, Orientation> = { dikey: "portrait", yatay: "landscape" };

// Applies ?renk= and ?yon= (the header's colour and "Yatay posterler"
// links) to the filter. It reads the search params, so it sits in its own
// Suspense boundary: the grid above it stays prerendered and only this
// empty component renders on the client.
function ParamSync({
  onColors,
  onOrients,
}: {
  onColors: (colors: PosterColor[]) => void;
  onOrients: (orients: Orientation[]) => void;
}) {
  const params = useSearchParams();
  const renk = params.get("renk") ?? "";
  const yon = params.get("yon") ?? "";
  useEffect(() => {
    onColors(renk.split(",").flatMap((s) => (COLOR_BY_SLUG[s] ? [COLOR_BY_SLUG[s]] : [])));
  }, [renk, onColors]);
  useEffect(() => {
    onOrients(yon.split(",").flatMap((s) => (ORIENT_BY_SLUG[s] ? [ORIENT_BY_SLUG[s]] : [])));
  }, [yon, onOrients]);
  return null;
}

// One poster as the listing needs it — already localized server-side. The tile
// image path is derived from the slug at render time.
type FilterItem = {
  slug: string;
  href: string;
  title: string;
  tileCaption: string;
  alt: string;
  colors: PosterColor[];
  // Theme (poster category) and orientation: the default view runs theme
  // by theme, and landscape sheets never share a row with portrait ones.
  category: string;
  landscape: boolean;
};

// Within a theme, posters run by their main colour (the first listed),
// so the default view never reads as an alphabetical list.
const COLOR_RANK = new Map(POSTER_COLOR_ORDER.map((c, i) => [c, i]));
const colorRank = (p: FilterItem) => COLOR_RANK.get(p.colors[0]) ?? POSTER_COLOR_ORDER.length;

const GRID = "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 md:gap-y-12 items-start";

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
  orientSection: string;
  portrait: string;
  landscape: string;
  apply: string;
  clear: string;
  close: string;
  countSuffix: string;
  empty: string;
};

// Sort keys + their localized labels (display order set by the array). The
// first option is the default. Posters carry no price/stock, so sorting runs
// on catalog order and title only. "featured" groups by theme (see the
// blocks below); "newest" keeps the catalog's newest-first order.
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
      return list;
  }
}

// Standalone filter module for the posters listing: a count + "Filter" bar, a
// slide-in modal with a collapsible colour section, and the filtered grid.
// Matching is OR (any selected colour); an empty selection imposes no
// constraint; orientation works the same way. (No size filter: the site
// doesn't offer a size choice.)
// Deliberately self-contained.

export default function PostersFilter({
  items,
  colorOptions,
  sortOptions,
  locale,
  labels,
  themeOrder,
}: {
  items: FilterItem[];
  colorOptions: ColorOption[];
  sortOptions: SortOption[];
  locale: string;
  labels: FilterLabels;
  // Theme order for the default view (a category page has one theme).
  themeOrder?: readonly string[];
}) {
  const [appliedColors, setAppliedColors] = useState<PosterColor[]>([]);
  const [draftColors, setDraftColors] = useState<PosterColor[]>([]);
  const [appliedOrients, setAppliedOrients] = useState<Orientation[]>([]);
  const [draftOrients, setDraftOrients] = useState<Orientation[]>([]);
  const [open, setOpen] = useState(false);
  const [colorOpen, setColorOpen] = useState(true);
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
    setDraftOrients(appliedOrients);
    setOpen(true);
  };

  const toggleColor = (key: PosterColor) =>
    setDraftColors((cur) =>
      cur.includes(key) ? cur.filter((c) => c !== key) : [...cur, key],
    );

  const toggleOrient = (key: Orientation) =>
    setDraftOrients((cur) =>
      cur.includes(key) ? cur.filter((o) => o !== key) : [...cur, key],
    );

  // Applied filters go into the URL too, so a filtered list can be shared
  // and the header's links land on the same state.
  const apply = () => {
    setAppliedColors(draftColors);
    setAppliedOrients(draftOrients);
    setOpen(false);
    const url = new URL(window.location.href);
    if (draftColors.length) url.searchParams.set("renk", draftColors.map((c) => POSTER_COLOR_SLUG[c]).join(","));
    else url.searchParams.delete("renk");
    if (draftOrients.length) url.searchParams.set("yon", draftOrients.map((o) => ORIENT_SLUG[o]).join(","));
    else url.searchParams.delete("yon");
    window.history.replaceState(null, "", url);
  };

  const appliedCount = appliedColors.length + appliedOrients.length;
  const draftCount = draftColors.length + draftOrients.length;

  const filtered = items.filter(
    (it) =>
      (appliedColors.length === 0 || it.colors.some((c) => appliedColors.includes(c))) &&
      (appliedOrients.length === 0 || appliedOrients.includes(it.landscape ? "landscape" : "portrait")),
  );
  const visible = sortItems(filtered, sort, locale);
  // The default view runs theme by theme, by colour inside a theme, with
  // no breaks: every row stays full. Portrait posters come first, then the
  // landscape ones in rows of their own.
  const themeRank = (p: FilterItem) => themeOrder?.indexOf(p.category) ?? 0;
  const ordered =
    sort === "featured"
      ? [...visible].sort((a, b) => themeRank(a) - themeRank(b) || colorRank(a) - colorRank(b))
      : visible;
  const portraits = ordered.filter((p) => !p.landscape);
  const landscapes = ordered.filter((p) => p.landscape);
  const tile = (p: FilterItem) => (
    <li key={p.slug}>
      <Link href={p.href} className="group block">
        {/* Gift-guide card: the whole poster on a neutral mat. */}
        <div
          data-no-save
          className={`relative ${p.landscape ? "aspect-[5/4]" : "aspect-[4/5]"} rounded-[16px] bg-card overflow-hidden flex items-center justify-center`}
        >
          <FramedPoster
            slug={p.slug}
            alt={p.alt}
            quality={70}
            sizes="(max-width: 640px) 40vw, 300px"
            landscape="w-[78%]"
            className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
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
  );
  const currentSort =
    sortOptions.find((o) => o.key === sort)?.label ?? sortOptions[0]?.label;

  return (
    <div className="mt-head">
      <Suspense fallback={null}>
        <ParamSync onColors={setAppliedColors} onOrients={setAppliedOrients} />
      </Suspense>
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
        <p className="mt-head text-[14px] text-text-muted">{labels.empty}</p>
      ) : (
        <div className="mt-8">
          {portraits.length > 0 && <ul className={GRID}>{portraits.map(tile)}</ul>}
          {landscapes.length > 0 && (
            <ul className={`${GRID} ${portraits.length > 0 ? "mt-8 md:mt-12" : ""}`}>{landscapes.map(tile)}</ul>
          )}
        </div>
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

              {/* Orientation section */}
              <p className="mt-8 text-[13px] uppercase tracking-[0.14em] font-bold text-text">
                {labels.orientSection}
              </p>
              <div className="mt-4 flex gap-3">
                {(["portrait", "landscape"] as const).map((o) => {
                  const on = draftOrients.includes(o);
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleOrient(o)}
                      className={`h-10 px-5 rounded-full text-[14px] ring-1 transition ${
                        on ? "bg-text text-bg ring-text" : "ring-border text-text hover:ring-text"
                      }`}
                    >
                      {o === "portrait" ? labels.portrait : labels.landscape}
                    </button>
                  );
                })}
              </div>
            </div>

            <footer className="space-y-2 border-t border-border p-4">
              {draftCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDraftColors([]);
                    setDraftOrients([]);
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
