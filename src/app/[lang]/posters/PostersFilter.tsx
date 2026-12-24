"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { PosterColor } from "@/lib/posters";
import { POSTER_COLOR_SLUG } from "@/lib/posters";
import type { PrintSizeCode } from "@/lib/printPrices";
import FramedPoster from "@/components/FramedPoster";
import QuickAddButton from "@/components/cart/QuickAddButton";
import { pageCount, pagePath, pageSlice } from "./paging";
import { sortItems } from "./sorting";

// Listing filter: a "Filtrele · count · görünüm" bar, a drawer from the
// right with one accordion row per facet (sort, category, size,
// orientation, colour), and the filtered grid. Applied facets go into the
// URL (?kategori, ?boyut, ?yon, ?renk) so a filtered list can be shared
// and the header's colour and "Yatay posterler" links land on it.

const COLOR_BY_SLUG = Object.fromEntries(
  Object.entries(POSTER_COLOR_SLUG).map(([color, slug]) => [slug, color as PosterColor]),
);

type Orientation = "portrait" | "landscape";
const ORIENT_SLUG: Record<Orientation, string> = { portrait: "dikey", landscape: "yatay" };
const ORIENT_BY_SLUG: Record<string, Orientation> = { dikey: "portrait", yatay: "landscape" };

export type FilterItem = {
  slug: string;
  href: string;
  title: string;
  tileCaption: string;
  alt: string;
  colors: PosterColor[];
  category: string;
  landscape: boolean;
  sizes: PrintSizeCode[];
  /** Lowest print price (TL). */
  fromPrice: number;
};

export type FilterOptions = {
  colors: { key: PosterColor; label: string; swatch: string }[];
  sizes: { key: PrintSizeCode; label: string }[];
  /** Left out on a listing with one category. */
  categories?: { key: string; label: string }[];
};

export type FilterLabels = {
  button: string;
  title: string;
  sortSection: string;
  categorySection: string;
  sizeSection: string;
  orientSection: string;
  colorSection: string;
  portrait: string;
  landscape: string;
  /** After the count: "12 posteri gör". */
  apply: string;
  clear: string;
  close: string;
  countSuffix: string;
  empty: string;
  gallery: string;
  /** Page row under the grid: its aria-label and the two arrows. */
  pagination: string;
  prevPage: string;
  nextPage: string;
  /** Suffix after the price: "790 TL'den". */
  from: string;
};

export type SortKey = "featured" | "newest" | "priceAsc" | "priceDesc" | "az" | "za";
export type SortOption = { key: SortKey; label: string };

type Facets = {
  categories: string[];
  sizes: PrintSizeCode[];
  orients: Orientation[];
  colors: PosterColor[];
};
const NO_FACETS: Facets = { categories: [], sizes: [], orients: [], colors: [] };
const facetCount = (f: Facets) => f.categories.length + f.sizes.length + f.orients.length + f.colors.length;

// Reads the URL into the applied facets. It uses the search params, so it
// sits in its own Suspense boundary and the grid stays prerendered.
// `sizeKeys` is a comma-joined string so the effect's dependency is stable.
function ParamSync({ sizeKeys, onFacets }: { sizeKeys: string; onFacets: (f: Facets) => void }) {
  const params = useSearchParams();
  const kategori = params.get("kategori") ?? "";
  const boyut = params.get("boyut") ?? "";
  const yon = params.get("yon") ?? "";
  const renk = params.get("renk") ?? "";
  useEffect(() => {
    onFacets({
      categories: kategori.split(",").filter(Boolean),
      sizes: boyut.split(",").filter((s) => sizeKeys.split(",").includes(s)) as PrintSizeCode[],
      orients: yon.split(",").flatMap((s) => (ORIENT_BY_SLUG[s] ? [ORIENT_BY_SLUG[s]] : [])),
      colors: renk.split(",").flatMap((s) => (COLOR_BY_SLUG[s] ? [COLOR_BY_SLUG[s]] : [])),
    });
  }, [kategori, boyut, yon, renk, sizeKeys, onFacets]);
  return null;
}

type Columns = 3 | 4 | 6;
const GRID_COLS: Record<Columns, string> = {
  3: "md:grid-cols-3",
  4: "md:grid-cols-3 xl:grid-cols-4",
  6: "md:grid-cols-4 xl:grid-cols-6",
};

const tl = (n: number) => `${n.toLocaleString("tr-TR")} TL`;

function toggle<T>(list: T[], key: T): T[] {
  return list.includes(key) ? list.filter((k) => k !== key) : [...list, key];
}

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`h-5 w-5 shrink-0 text-text/70 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
    >
      <path d="M10 3v14M3 10h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

// One accordion row of the drawer.
function Facet({
  label,
  count,
  open,
  onToggle,
  children,
}: {
  label: string;
  count?: number;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-5 text-left text-[16px] text-text"
      >
        <span>
          {label}
          {count ? <span className="ml-2 text-[13px] text-text/50">{count}</span> : null}
        </span>
        <PlusIcon open={open} />
      </button>
      {open && <div className="pb-6">{children}</div>}
    </div>
  );
}

function Check({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      onClick={onClick}
      className="flex w-full items-center gap-3 py-2 text-left text-[15px] text-text"
    >
      <span
        className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition ${
          on ? "border-text bg-text text-bg" : "border-text/30 bg-transparent"
        }`}
      >
        {on && (
          <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
            <path d="M2.5 6.5l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      {label}
    </button>
  );
}

// Page numbers under the grid, as real links: "‹ 1 2 3 … 15 ›". The
// current page, its neighbours, the first and the last are shown; the
// rest collapse into an ellipsis.
const ALL_PAGES = 20;

function Pagination({ page, pages, basePath, labels }: { page: number; pages: number; basePath: string; labels: FilterLabels }) {
  // Every page number is a link (the longest listing has 15 pages), so any
  // page is one click from any other and no poster sits deep in the site.
  // A listing longer than ALL_PAGES falls back to first, last and neighbours.
  const numbers: (number | "…")[] = [];
  for (let n = 1; n <= pages; n++) {
    if (pages <= ALL_PAGES || n === 1 || n === pages || Math.abs(n - page) <= 2) numbers.push(n);
    else if (numbers[numbers.length - 1] !== "…") numbers.push("…");
  }
  const arrow = (dir: "prev" | "next") => {
    const target = dir === "prev" ? page - 1 : page + 1;
    const label = dir === "prev" ? labels.prevPage : labels.nextPage;
    const icon = (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path d={dir === "prev" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"} />
      </svg>
    );
    const cls = "flex h-10 w-10 items-center justify-center rounded-full transition-colors";
    return target < 1 || target > pages ? (
      <span className={`${cls} text-text/25`} aria-hidden="true">
        {icon}
      </span>
    ) : (
      <Link href={pagePath(basePath, target)} aria-label={label} className={`${cls} text-text hover:bg-card`}>
        {icon}
      </Link>
    );
  };
  return (
    <nav aria-label={labels.pagination} className="mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-1 text-[14px] tabular-nums">
      {arrow("prev")}
      {numbers.map((n, i) =>
        n === "…" ? (
          <span key={`e${i}`} className="w-8 text-center text-text/40">
            …
          </span>
        ) : n === page ? (
          <span key={n} aria-current="page" className="flex h-10 min-w-10 items-center justify-center rounded-full bg-text px-3 text-bg">
            {n}
          </span>
        ) : (
          <Link key={n} href={pagePath(basePath, n)} className="flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-text transition-colors hover:bg-card">
            {n}
          </Link>
        ),
      )}
      {arrow("next")}
    </nav>
  );
}

export default function PostersFilter({
  items,
  options,
  sortOptions,
  locale,
  labels,
  themeOrder,
  galleryToggle = false,
  basePath,
  page = 1,
  seeAll,
  eagerTiles = 0,
}: {
  items: FilterItem[];
  options: FilterOptions;
  sortOptions: SortOption[];
  locale: string;
  labels: FilterLabels;
  /** Theme order for the default view (a category page has one theme). */
  themeOrder?: readonly string[];
  /** Show the 3 / 4 / 6 column switcher (room pages). */
  galleryToggle?: boolean;
  /** The listing's first page, already localized; page n lives at `${basePath}/${n}`. */
  basePath: string;
  /** The page this route renders in the default (unfiltered) view. */
  page?: number;
  /** A one-page listing: the default view shows its first page and this
   *  link (already localized) instead of page numbers. */
  seeAll?: { href: string; label: string };
  /** Posters on the first screen, loaded at once (pages with no photo on top). */
  eagerTiles?: number;
}) {
  const [applied, setApplied] = useState<Facets>(NO_FACETS);
  const [draft, setDraft] = useState<Facets>(NO_FACETS);
  const [sort, setSort] = useState<SortKey>(sortOptions[0]?.key ?? "featured");
  const [draftSort, setDraftSort] = useState<SortKey>(sort);
  const [open, setOpen] = useState(false);
  const [openFacet, setOpenFacet] = useState<string | null>(null);
  const [columns, setColumns] = useState<Columns>(4);
  const sizeKeys = options.sizes.map((s) => s.key).join(",");

  // Lock body scroll and wire Escape while the drawer is open.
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

  const openDrawer = () => {
    setDraft(applied);
    setDraftSort(sort);
    setOpen(true);
  };

  const apply = () => {
    setApplied(draft);
    setSort(draftSort);
    setOpen(false);
    const url = new URL(window.location.href);
    const set = (k: string, v: string[]) => (v.length ? url.searchParams.set(k, v.join(",")) : url.searchParams.delete(k));
    set("kategori", draft.categories);
    set("boyut", draft.sizes);
    set("yon", draft.orients.map((o) => ORIENT_SLUG[o]));
    set("renk", draft.colors.map((c) => POSTER_COLOR_SLUG[c]));
    window.history.replaceState(null, "", url);
  };

  const matches = (it: FilterItem, f: Facets) =>
    (f.categories.length === 0 || f.categories.includes(it.category)) &&
    (f.sizes.length === 0 || it.sizes.some((s) => f.sizes.includes(s))) &&
    (f.orients.length === 0 || f.orients.includes(it.landscape ? "landscape" : "portrait")) &&
    (f.colors.length === 0 || it.colors.some((c) => f.colors.includes(c)));

  const visible = sortItems(items.filter((it) => matches(it, applied)), sort, locale, themeOrder);
  const draftVisible = items.filter((it) => matches(it, draft)).length;
  // The default view is paged on its own routes; a filtered or re-sorted
  // list shows every match on this one.
  const paged = facetCount(applied) === 0 && sort === (sortOptions[0]?.key ?? "featured");
  const pages = paged && !seeAll ? pageCount(visible.length) : 1;
  const shown = paged ? pageSlice(visible, seeAll ? 1 : page) : visible;
  // One grid in list order: landscape and portrait posters sit side by
  // side, each centred in the same 4:5 box so the rows stay level.
  const grid = `grid grid-cols-2 ${GRID_COLS[columns]} gap-x-4 gap-y-8 md:gap-y-12 items-start`;

  const tile = (p: FilterItem, index: number) => (
    <li key={p.slug} className="group relative">
      <Link href={p.href} className="block">
        <div
          data-no-save
          className="relative aspect-[4/5] rounded-[16px] bg-card overflow-hidden flex items-center justify-center"
        >
          <FramedPoster
            slug={p.slug}
            alt={p.alt}
            eager={index < eagerTiles}
            sizes="(max-width: 640px) 40vw, 300px"
            landscape="w-[78%]"
            className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h3 className="text-[16px] md:text-[17px] font-medium tracking-[-0.01em] text-text">{p.title}</h3>
          <p className="shrink-0 text-[13px] md:text-[14px] text-text/70 tabular-nums whitespace-nowrap">
            {tl(p.fromPrice)}
            {labels.from}
          </p>
        </div>
        <p className="mt-1 text-[13px] md:text-[14px] text-text-muted leading-snug">{p.tileCaption}</p>
      </Link>
      <QuickAddButton slug={p.slug} title={p.title} sizes={p.sizes} />
    </li>
  );

  const facet = (key: string) => ({ open: openFacet === key, onToggle: () => setOpenFacet((cur) => (cur === key ? null : key)) });

  return (
    <div className="mt-head">
      <Suspense fallback={null}>
        <ParamSync sizeKeys={sizeKeys} onFacets={setApplied} />
      </Suspense>

      {/* Filter · count · view bar */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-border py-3">
        <div className="justify-self-start">
          <button
            type="button"
            onClick={openDrawer}
            className="flex items-center gap-2 text-[13px] sm:text-[14px] font-medium text-text transition-colors hover:opacity-70"
          >
            {/* Three centred lines, long to short. */}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M2 5h14M5 9h8M7 13h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            {labels.button}
            {facetCount(applied) > 0 ? ` (${facetCount(applied)})` : ""}
          </button>
        </div>

        <div className="justify-self-center whitespace-nowrap text-[13px] sm:text-[14px] font-bold text-text underline underline-offset-4">
          {visible.length} {labels.countSuffix}
        </div>

        <div className="justify-self-end flex items-center gap-3">
          {galleryToggle && (
            <div className="hidden md:flex items-center gap-2 text-[13px] text-text/60">
              <span>{labels.gallery}</span>
              <div className="flex rounded-[6px] border border-border overflow-hidden">
                {([3, 4, 6] as Columns[]).map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={columns === n}
                    onClick={() => setColumns(n)}
                    className={`h-8 w-9 text-[13px] tabular-nums transition-colors ${
                      columns === n ? "bg-text text-bg" : "text-text hover:bg-surface"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              openDrawer();
              setOpenFacet("sort");
            }}
            className="flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-text transition-colors hover:opacity-70"
          >
            {sortOptions.find((o) => o.key === sort)?.label}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="text-text-muted">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <p className="mt-head text-[14px] text-text-muted">{labels.empty}</p>
      ) : (
        <div className="mt-8">
          <ul className={grid}>{shown.map(tile)}</ul>
          {pages > 1 && (
            <Pagination page={page} pages={pages} basePath={basePath} labels={labels} />
          )}
          {paged && seeAll && visible.length > shown.length && (
            <div className="mt-10 md:mt-12 flex justify-center">
              <Link href={seeAll.href} className="btn-pill btn-outline h-[42px] px-9 text-[12px] md:h-16 md:px-14 md:text-[18px] font-normal">
                {seeAll.label}
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Drawer */}
      {open && (
        <div className="fixed inset-0 z-50">
          <button type="button" aria-label={labels.close} onClick={() => setOpen(false)} className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-bg shadow-2xl">
            <header className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="text-[18px] font-medium tracking-[-0.01em] text-text">{labels.title}</h2>
              <button type="button" onClick={() => setOpen(false)} aria-label={labels.close} className="text-text/70 transition-colors hover:text-text">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6">
              <Facet label={labels.sortSection} {...facet("sort")}>
                {sortOptions.map((o) => {
                  const on = o.key === draftSort;
                  return (
                    <button
                      key={o.key}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setDraftSort(o.key)}
                      className="flex w-full items-center gap-3 py-2 text-left text-[15px] text-text"
                    >
                      <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${on ? "border-text" : "border-text/30"}`}>
                        {on && <span className="h-2 w-2 rounded-full bg-text" />}
                      </span>
                      {o.label}
                    </button>
                  );
                })}
              </Facet>

              {options.categories && (
                <Facet label={labels.categorySection} count={draft.categories.length} {...facet("category")}>
                  {options.categories.map((c) => (
                    <Check
                      key={c.key}
                      on={draft.categories.includes(c.key)}
                      label={c.label}
                      onClick={() => setDraft((d) => ({ ...d, categories: toggle(d.categories, c.key) }))}
                    />
                  ))}
                </Facet>
              )}

              <Facet label={labels.sizeSection} count={draft.sizes.length} {...facet("size")}>
                {options.sizes.map((s) => (
                  <Check
                    key={s.key}
                    on={draft.sizes.includes(s.key)}
                    label={s.label}
                    onClick={() => setDraft((d) => ({ ...d, sizes: toggle(d.sizes, s.key) }))}
                  />
                ))}
              </Facet>

              <Facet label={labels.orientSection} count={draft.orients.length} {...facet("orient")}>
                {(["portrait", "landscape"] as const).map((o) => (
                  <Check
                    key={o}
                    on={draft.orients.includes(o)}
                    label={o === "portrait" ? labels.portrait : labels.landscape}
                    onClick={() => setDraft((d) => ({ ...d, orients: toggle(d.orients, o) }))}
                  />
                ))}
              </Facet>

              <Facet label={labels.colorSection} count={draft.colors.length} {...facet("color")}>
                <div className="grid grid-cols-5 gap-3 pt-1">
                  {options.colors.map((opt) => {
                    const on = draft.colors.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setDraft((d) => ({ ...d, colors: toggle(d.colors, opt.key) }))}
                        className="flex flex-col items-center gap-2 text-[12px] text-text/70"
                      >
                        <span
                          className={`block h-9 w-9 rounded-full ring-1 ring-black/10 ${on ? "outline outline-2 outline-offset-2 outline-text" : ""}`}
                          style={{ background: opt.swatch }}
                        />
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </Facet>
            </div>

            <footer className="grid grid-cols-2 gap-3 border-t border-border p-4">
              <button
                type="button"
                onClick={() => {
                  setDraft(NO_FACETS);
                  setDraftSort(sortOptions[0]?.key ?? "featured");
                }}
                className="btn-pill h-12 border border-border text-[14px] text-text transition-colors hover:border-text"
              >
                {labels.clear}
              </button>
              <button type="button" onClick={apply} className="btn-pill btn-accent h-12 text-[14px]">
                {draftVisible} {labels.apply}
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
