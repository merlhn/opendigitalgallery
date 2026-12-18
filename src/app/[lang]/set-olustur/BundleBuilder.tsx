"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import FramedPoster from "@/components/FramedPoster";
import { BUNDLE_MAX, BUNDLE_MIN, BUNDLE_TIERS, bundleLinePrice, bundlePercent, type BundleLine, type BundleType } from "@/lib/bundle";
import { whatsappLink } from "@/lib/contact";
import { DEFAULT_FRAME_HEX, FRAMES, priceLabel } from "@/lib/frames";
import type { Locale } from "@/lib/i18n";
import { PRINT_PRICES, type PrintSizeCode } from "@/lib/printPrices";
import type { PosterColor } from "@/lib/posters";
import type { FilterItem, FilterOptions } from "../posters/PostersFilter";

const SITE = "https://opendigitalgallery.com";
const KEY = "odg-bundle";
const STEP = 24;
const TYPES: { key: BundleType; label: string }[] = [
  { key: "print", label: "Baskı" },
  { key: "framed", label: "Çerçeveli" },
  { key: "digital", label: "Dijital" },
];
const TYPE_LABEL: Record<BundleType, string> = { print: "Poster baskı", framed: "Çerçeveli tablo", digital: "Dijital dosya" };
const sizeLabel = (code: PrintSizeCode) => `${code.replace("x", " × ")} cm`;

// A menu in the site's own style: a white pill that opens a rounded list.
// The browser's select would open the system menu, which looks foreign here.
// The list is placed against the window, not the row, because the rows sit
// in a scrolling box that would cut it off; it opens upwards when there is
// no room below, and closes when anything scrolls.
//
// tone "panel" is the white pill on the grey set panel. tone "filter" is the
// outlined pill above the poster grid: it shows the facet's name until a
// value is picked ("" is its "all" option) and turns black once one is.
function Dropdown<T extends string>({ label, value, options, onChange, tone = "panel", placeholder }: {
  label: string;
  value: T;
  options: { value: T; label: string; swatch?: string }[];
  onChange: (value: T) => void;
  tone?: "panel" | "filter";
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<CSSProperties>({});
  const ref = useRef<HTMLDivElement>(null);
  const toggle = () => {
    if (open) return setOpen(false);
    const r = ref.current!.getBoundingClientRect();
    const height = options.length * 36 + 8;
    const below = window.innerHeight - r.bottom - 14;
    const above = r.top - 14;
    // Downwards while a fair part of the list fits there (a long list
    // scrolls); upwards only when the button sits near the bottom.
    const up = below < Math.min(height, 220) && above > below;
    setPlace({
      // Against the button's nearer edge, so a menu on the right stays in the window.
      ...(r.left > window.innerWidth / 2 ? { right: window.innerWidth - r.right } : { left: r.left }),
      minWidth: r.width,
      maxHeight: Math.min(height, up ? above : below),
      ...(up ? { bottom: window.innerHeight - r.top + 6 } : { top: r.bottom + 6 }),
    });
    setOpen(true);
  };
  useEffect(() => {
    if (!open) return;
    // The list's own scroll (a long list in a short window) keeps it open.
    const close = (e: Event) => { if (!(e.target instanceof Node && ref.current?.contains(e.target))) setOpen(false); };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const current = options.find((o) => o.value === value);
  const picked = tone === "filter" && value !== "";
  const dot = (o: { swatch?: string }, onDark: boolean) =>
    o.swatch && <span aria-hidden className={`h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-inset ${onDark ? "ring-white/50" : "ring-black/15"}`} style={{ backgroundColor: o.swatch }} />;
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        onClick={toggle}
        className={`inline-flex items-center justify-between gap-2 rounded-full whitespace-nowrap text-[13px] font-medium transition-colors ${
          tone === "panel"
            ? "h-9 min-w-[108px] sm:min-w-[128px] bg-white pl-3.5 sm:pl-4 pr-3 text-text hover:bg-white/70"
            : `h-10 border pl-4 pr-3.5 ${picked ? "border-text bg-text text-white" : "border-border bg-white text-text hover:border-text"}`
        }`}
      >
        <span className="inline-flex items-center gap-2">
          {picked && current && dot(current, true)}
          {tone === "filter" && !picked ? placeholder : current?.label}
        </span>
        <svg aria-hidden viewBox="0 0 12 12" className={`h-3 w-3 shrink-0 opacity-60 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>
      {open && (
        <ul role="listbox" aria-label={label} style={place} className="fixed z-[80] overflow-y-auto overscroll-contain thin-scroll rounded-[12px] bg-white p-1 shadow-[0_12px_32px_-12px_rgba(10,10,10,0.28)] ring-1 ring-black/[0.06]">
          {options.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value}>
              <button
                type="button"
                onClick={() => { onChange(o.value); setOpen(false); }}
                className={`flex h-9 w-full items-center gap-2 rounded-[8px] px-3 text-left text-[13px] whitespace-nowrap transition-colors ${
                  o.value === value ? "bg-text text-white font-medium" : "text-text hover:bg-card"
                }`}
              >
                {dot(o, o.value === value)}
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
const lower = (s: string) => s.toLocaleLowerCase("tr");

type Saved = { size: number; lines: BundleLine[] };

// The set builder: a searchable poster grid and the set panel. The set
// (its size and lines) is kept in localStorage; the order goes out as one
// WhatsApp message, like the cart's.
export default function BundleBuilder({
  locale,
  items,
  options,
}: {
  locale: Locale;
  items: FilterItem[];
  /** Theme, colour and size lists for the three filter menus. */
  options: FilterOptions;
}) {
  const [size, setSize] = useState<number>(BUNDLE_MIN);
  const [lines, setLines] = useState<BundleLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState("");
  // The three filters above the grid; "" is "all".
  const [category, setCategory] = useState("");
  const [color, setColor] = useState<PosterColor | "">("");
  const [printSize, setPrintSize] = useState<PrintSizeCode | "">("");
  const filtered = category !== "" || color !== "" || printSize !== "";
  const [limit, setLimit] = useState(STEP);
  // Phones: the poster list opens as a full-screen sheet from an empty slot
  // or the bottom bar, and closes itself once the set is full.
  const [picking, setPicking] = useState(false);
  useEffect(() => {
    if (!picking || window.innerWidth >= 1024) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [picking]);

  const bySlug = useMemo(() => new Map(items.map((p) => [p.slug, p])), [items]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Saved | null;
      if (saved && Array.isArray(saved.lines)) {
        const valid = saved.lines.filter((l) => bySlug.has(l.slug) && l.size in PRINT_PRICES).slice(0, BUNDLE_MAX);
        setLines(valid);
        setSize(Math.min(BUNDLE_MAX, Math.max(BUNDLE_MIN, Number(saved.size) || BUNDLE_MIN, valid.length)));
      }
    } catch {}
    setLoaded(true);
  }, [bySlug]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ size, lines } satisfies Saved));
    } catch {}
  }, [loaded, size, lines]);

  const full = lines.length === size;
  const percent = full ? bundlePercent(size) : 0;
  const offer = bundlePercent(size);
  const missing = size - lines.length;
  useEffect(() => {
    if (lines.length > 0 && lines.length === size) setPicking(false);
  }, [lines.length, size]);
  const priced = lines.map((l) => bundleLinePrice(l, percent));
  const list = priced.reduce((s, p) => s + p.list, 0);
  const now = priced.reduce((s, p) => s + p.now, 0);

  const add = (p: FilterItem) => {
    if (lines.some((l) => l.slug === p.slug)) return;
    // A full set grows to the next size instead of refusing the poster.
    if (lines.length >= size) {
      if (size >= BUNDLE_MAX) return;
      setSize(size + 1);
    }
    // With the size filter on, the poster goes in at that size.
    const preferred: PrintSizeCode =
      printSize && p.sizes.includes(printSize) ? printSize : p.sizes.includes("50x70") ? "50x70" : p.sizes[p.sizes.length - 1];
    setLines([...lines, { slug: p.slug, type: "print", size: preferred, frameColor: DEFAULT_FRAME_HEX }]);
  };
  const remove = (slug: string) => setLines(lines.filter((l) => l.slug !== slug));
  const patch = (slug: string, change: Partial<BundleLine>) => setLines(lines.map((l) => (l.slug === slug ? { ...l, ...change } : l)));
  const pickSize = (n: number) => {
    setSize(n);
    if (lines.length > n) setLines(lines.slice(0, n));
  };

  const shown = useMemo(() => {
    const q = lower(query.trim());
    return items.filter(
      (p) =>
        (!category || p.category === category) &&
        (!color || p.colors.includes(color)) &&
        (!printSize || p.sizes.includes(printSize)) &&
        (!q || lower(p.title).includes(q) || lower(p.tileCaption).includes(q)),
    );
  }, [items, query, category, color, printSize]);

  const message = () => {
    const out = [`Merhaba, ${size}'li poster seti istiyorum (%${offer} set indirimi):`, ""];
    lines.forEach((l, i) => {
      const p = bySlug.get(l.slug)!;
      const price = priced[i];
      const frame = l.type === "framed" ? `, ${FRAMES.find((f) => f.hex === l.frameColor)?.name ?? ""} çerçeve` : "";
      const detail = l.type === "digital" ? "" : `, ${sizeLabel(l.size)}`;
      out.push(`${i + 1}. ${p.title} · ${TYPE_LABEL[l.type]}${detail}${frame} · ${priceLabel(price.now)}`);
      out.push(`   ${SITE}${p.href}`);
    });
    out.push("", `Liste fiyatı: ${priceLabel(list)}`, `Set fiyatı: ${priceLabel(now)}`);
    if (lines.some((l) => l.type !== "digital")) out.push("", "Kargo ve teslim bilgisini iletebilir misiniz?");
    out.push("", "Teşekkürler.");
    return out.join("\n");
  };

  // Height left for the two columns under the header: from where the grid
  // starts (or the sticky line, once it is reached) to the bottom of the
  // window. Each column scrolls inside that height.
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const top = Math.max(el.getBoundingClientRect().top + parseFloat(getComputedStyle(el).paddingTop), 128);
      el.style.setProperty("--pane-h", `${Math.max(window.innerHeight - top, 320)}px`);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(measure); };
    // Until the columns reach the sticky line, a scroll over them moves the
    // page, so the heading slides away and the columns get the full height
    // before they start scrolling on their own.
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY <= 0 || window.innerWidth < 1024) return;
      const gap = el.getBoundingClientRect().top + parseFloat(getComputedStyle(el).paddingTop) - 128;
      if (gap <= 1) return;
      e.preventDefault();
      window.scrollBy(0, Math.min(e.deltaY, gap));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const pill = (active: boolean) =>
    `h-8 rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-colors inline-flex items-center justify-center ${
      active ? "bg-text text-white" : "bg-white text-text hover:bg-text/10"
    }`;

  return (
    <div ref={gridRef} style={{ "--pane-h": "calc(100svh - 8rem)" } as CSSProperties} className="mt-6 md:mt-8 border-t border-border pt-6 md:pt-8 grid gap-x-10 gap-y-10 pb-16 lg:pb-0 lg:grid-cols-[minmax(0,1.39fr)_minmax(0,1fr)] lg:items-start">
      {/* The set panel: first on phones. On wide screens both columns stay
          in view and scroll on their own; the panel keeps its total and
          buttons pinned under the scrolling list, clear of the help button. */}
      <aside id="set" aria-label="Setin" className="scroll-mt-32 lg:order-2 lg:sticky lg:top-32 lg:flex lg:max-h-[calc(var(--pane-h)-5.5rem)] lg:flex-col rounded-[16px] bg-card p-4 md:p-6">
        <h2 className="text-[17px] md:text-[18px] font-medium tracking-[-0.01em]">
          Setin <span className="text-text/50 tabular-nums">{lines.length}/{size}</span>
        </h2>
        <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Set büyüklüğü">
          {BUNDLE_TIERS.map((tier) => (
            <button
              key={tier.size}
              type="button"
              aria-pressed={size === tier.size}
              onClick={() => pickSize(tier.size)}
              className={`rounded-[12px] border px-1 py-2 text-center whitespace-nowrap transition-colors ${
                size === tier.size ? "border-text bg-text text-white" : "border-transparent bg-white text-text hover:border-text"
              }`}
            >
              <span className="block text-[13px] min-[360px]:text-[14px] font-medium">{tier.size} poster</span>
              <span className={`block text-[12px] ${size === tier.size ? "text-white/80" : "text-accent"}`}>%{tier.percent}<span className="max-[359px]:hidden"> indirim</span></span>
            </button>
          ))}
        </div>

        <div className="mt-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto thin-scroll lg:-mr-3 lg:pr-3">
        <ul className="border-t border-text/10">
          {lines.map((l, i) => {
            const p = bySlug.get(l.slug)!;
            const price = priced[i];
            return (
              <li key={l.slug} className="flex gap-3.5 border-b border-text/10 py-3">
                <div data-no-save className="relative h-[68px] w-[54px] shrink-0 flex items-center justify-center">
                  <FramedPoster slug={p.slug} alt={p.alt} quality={60} sizes="72px" landscape="w-full" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[15px] font-medium leading-snug">{p.title}</p>
                    <button type="button" onClick={() => remove(l.slug)} className="shrink-0 text-[13px] text-text/60 underline underline-offset-4 hover:text-text">
                      Çıkar
                    </button>
                  </div>
                  {/* Type and size in two menus side by side; frame colour as pills. */}
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <Dropdown
                      label={`${p.title}: ürün türü`}
                      value={l.type}
                      options={TYPES.map((ty) => ({ value: ty.key, label: ty.label }))}
                      onChange={(v) => patch(l.slug, { type: v })}
                    />
                    {l.type !== "digital" && (
                      <Dropdown
                        label={`${p.title}: boyut`}
                        value={l.size}
                        options={p.sizes.map((code) => ({ value: code, label: sizeLabel(code) }))}
                        onChange={(v) => patch(l.slug, { size: v })}
                      />
                    )}
                    <p className="ml-auto text-right text-[14px] tabular-nums whitespace-nowrap">
                      {percent > 0 && <span className="mr-2 text-text/50 line-through">{priceLabel(price.list)}</span>}
                      <span className="font-medium">{priceLabel(price.now)}</span>
                    </p>
                  </div>
                  {l.type === "framed" && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5" role="group" aria-label={`${p.title}: çerçeve rengi`}>
                      {FRAMES.map((f) => (
                        <button key={f.hex} type="button" aria-pressed={l.frameColor === f.hex} onClick={() => patch(l.slug, { frameColor: f.hex })} className={`${pill(l.frameColor === f.hex)} gap-1.5`}>
                          <span aria-hidden className={`h-3 w-3 shrink-0 rounded-full ring-1 ${l.frameColor === f.hex ? "ring-white/50" : "ring-black/15"}`} style={{ backgroundColor: f.hex }} />
                          {f.name}
                        </button>
                      ))}
                      <span className="self-center text-[12px] text-text/60">çerçeve {priceLabel(price.frame)} dahil</span>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
          {Array.from({ length: Math.max(0, missing) }, (_, i) => (
            <li key={`empty-${i}`} className="border-b border-text/10 py-3">
              <div className="hidden lg:flex items-center gap-3.5">
                <div className="h-[68px] w-[54px] shrink-0 rounded-[8px] border border-dashed border-text/30" />
                <p className="text-[14px] text-text/60">Boş yer. Listeden bir poster ekle.</p>
              </div>
              <button type="button" onClick={() => setPicking(true)} className="lg:hidden flex w-full items-center gap-3.5 rounded-[12px] bg-white p-3 text-left">
                <span className="flex h-[68px] w-[54px] shrink-0 items-center justify-center rounded-[8px] border border-dashed border-text/30 text-[12px] font-medium text-text/60">+ Ekle</span>
                <span>
                  <span className="block text-[15px] font-medium">Boş yer</span>
                  <span className="block text-[13px] text-text/60">Poster ekle, %{offer} indirimi aç</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        </div>

        <div className="lg:shrink-0 lg:border-t lg:border-text/10">
        <dl className="mt-4 lg:mt-3 space-y-0.5 tabular-nums">
          {/* The discount row comes with the first poster, with what it covers
              in brackets; the amount joins it once the set is full. */}
          {lines.length > 0 && (
            <div className={`flex items-start justify-between gap-4 text-[13px] ${percent > 0 ? "text-accent" : "text-text/60"}`}>
              <dt className="min-w-0">
                Set indirimi, %{offer}{" "}
                <span className="text-[12px] text-text/60">(İndirim baskı ve dijital dosya fiyatına uygulanır; çerçeve fiyatı aynı kalır.)</span>
              </dt>
              {percent > 0 && <dd className="shrink-0 whitespace-nowrap">-{priceLabel(list - now)}</dd>}
            </div>
          )}
          <div className="flex items-baseline justify-between text-[17px] font-medium">
            <dt>Toplam</dt>
            <dd>
              {percent > 0 && <span className="mr-2 text-[14px] font-normal text-text/50 line-through">{priceLabel(list)}</span>}
              {priceLabel(now)}
            </dd>
          </div>
        </dl>

        {full ? (
          <a href={whatsappLink(message())} target="_blank" rel="noopener noreferrer" className="btn-pill btn-accent mt-3 max-lg:hidden! h-11 w-full text-[14px]">
            Seti WhatsApp&apos;tan iste
          </a>
        ) : (
          <p className="mt-3 hidden lg:flex h-11 w-full items-center justify-center rounded-full bg-text/10 px-4 text-center text-[14px] text-text/70">
            {missing} poster daha ekle, %{offer} indirimi aç
          </p>
        )}
        </div>
      </aside>

      {/* The posters to pick from. */}
      <section aria-label="Posterler" className={`${picking ? "fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-white px-4 pb-10" : "hidden"} lg:block lg:inset-auto lg:z-auto lg:px-0 lg:pb-0 lg:order-1 min-w-0 lg:sticky lg:top-32 lg:max-h-[calc(var(--pane-h)-1rem)] lg:overflow-y-auto thin-scroll lg:pr-3`}>
        <div className="lg:hidden sticky top-0 z-10 -mx-4 bg-white px-4 pb-3 pt-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-medium tracking-[-0.01em]">Posterini seç</h2>
            <button type="button" onClick={() => setPicking(false)} className="btn-pill h-9 bg-text px-5 text-[13px] font-medium text-white">Tamam</button>
          </div>
          <p className="mt-3 rounded-[12px] bg-card px-4 py-2.5 text-center text-[13px] font-medium" aria-live="polite">
            {missing > 0 ? `${lines.length}/${size} seçildi. ${missing} poster daha ekle, %${offer} indirimi aç.` : `Setin tamam, %${percent} indirim uygulandı.`}
          </p>
        </div>
        {/* Search, then the three filters as menus on one row. */}
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(STEP);
            }}
            placeholder="Poster ya da sanatçı ara"
            aria-label="Poster ya da sanatçı ara"
            className="h-10 w-full sm:w-[240px] rounded-full border border-border bg-white px-4 text-[14px] outline-none focus:border-text"
          />
          <Dropdown
            tone="filter"
            label="Tema"
            placeholder="Tema"
            value={category}
            options={[{ value: "", label: "Tüm temalar" }, ...(options.categories ?? []).map((c) => ({ value: c.key, label: c.label }))]}
            onChange={(v) => {
              setCategory(v);
              setLimit(STEP);
            }}
          />
          <Dropdown
            tone="filter"
            label="Renk"
            placeholder="Renk"
            value={color}
            options={[{ value: "" as PosterColor | "", label: "Tüm renkler" }, ...options.colors.map((c) => ({ value: c.key as PosterColor | "", label: c.label, swatch: c.swatch }))]}
            onChange={(v) => {
              setColor(v);
              setLimit(STEP);
            }}
          />
          <Dropdown
            tone="filter"
            label="Boyut"
            placeholder="Boyut"
            value={printSize}
            options={[{ value: "" as PrintSizeCode | "", label: "Tüm boyutlar" }, ...options.sizes.map((o) => ({ value: o.key as PrintSizeCode | "", label: o.label }))]}
            onChange={(v) => {
              setPrintSize(v);
              setLimit(STEP);
            }}
          />
          {filtered && (
            <button
              type="button"
              onClick={() => {
                setCategory("");
                setColor("");
                setPrintSize("");
                setLimit(STEP);
              }}
              className="h-10 px-2 text-[13px] text-text/60 underline underline-offset-4 hover:text-text"
            >
              Temizle
            </button>
          )}
        </div>
        {(filtered || query.trim() !== "") && shown.length > 0 && (
          <p className="mt-3 text-[13px] text-text/60 tabular-nums" aria-live="polite">{shown.length} poster</p>
        )}

        {shown.length === 0 ? (
          <p className="mt-10 text-[15px] text-text/60">Bu seçime uyan poster yok.</p>
        ) : (
          <ul className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 md:gap-y-10">
            {shown.slice(0, limit).map((p) => {
              const inSet = lines.some((l) => l.slug === p.slug);
              const closed = !inSet && lines.length >= BUNDLE_MAX;
              return (
                <li key={p.slug} className="flex flex-col">
                  {/* The add button sits on the picture and shows on hover; touch
                      screens have no hover, so there it is always visible. */}
                  <div data-no-save className="group relative aspect-[4/5] rounded-[16px] bg-card overflow-hidden flex items-center justify-center">
                    <div className={`flex h-full w-full items-center justify-center transition-opacity ${inSet ? "opacity-60" : ""}`}>
                      <FramedPoster slug={p.slug} alt={p.alt} quality={70} sizes="(max-width: 640px) 40vw, 260px" landscape="w-[78%]" className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)]" />
                    </div>
                    <button
                      type="button"
                      disabled={closed}
                      onClick={() => (inSet ? remove(p.slug) : add(p))}
                      aria-label={inSet ? `${p.title}: setten çıkar` : closed ? "Set dolu" : `${p.title}: sete ekle`}
                      className={`absolute bottom-2.5 right-2.5 hidden lg:inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium shadow-[0_6px_18px_-6px_rgba(10,10,10,0.35)] transition-opacity focus-visible:opacity-100 ${
                        inSet ? "bg-text text-white" : `bg-white text-text [@media(hover:hover)]:opacity-0 group-hover:opacity-100 ${closed ? "text-text/40" : "hover:bg-text hover:text-white"}`
                      }`}
                    >
                      {!closed && (
                        <svg aria-hidden viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                          {inSet ? <path d="M2.5 6h7" /> : <path d="M6 2.5v7M2.5 6h7" />}
                        </svg>
                      )}
                      {inSet ? "Çıkar" : closed ? "Set dolu" : "Ekle"}
                    </button>
                  </div>
                  <Link href={p.href} className="mt-3 block text-[15px] font-medium tracking-[-0.01em] hover:text-accent transition-colors">
                    {p.title}
                  </Link>
                  <p className="mt-0.5 mb-3 lg:mb-0 text-[13px] text-text-muted leading-snug">{p.tileCaption}</p>
                  <button
                    type="button"
                    disabled={closed}
                    onClick={() => (inSet ? remove(p.slug) : add(p))}
                    className={`lg:hidden! btn-pill mt-auto h-10 w-full shrink-0 text-[13px] font-medium ${
                      inSet ? "border border-text text-text" : closed ? "bg-text/10 text-text/40" : "bg-text text-white"
                    }`}
                  >
                    {inSet ? "Setten çıkar" : closed ? "Set dolu" : "+ Ekle"}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {shown.length > limit && (
          <button type="button" onClick={() => setLimit(limit + STEP)} className="btn-pill mt-10 h-12 px-7 border border-border text-[14px] text-text transition-colors hover:border-text">
            Daha fazla göster ({shown.length - limit})
          </button>
        )}
      </section>

      {/* Phones: one bar at the bottom carries the next step: add what is
          missing, then send the set. */}
      {full ? (
        <a href={whatsappLink(message())} target="_blank" rel="noopener noreferrer" className="lg:hidden fixed left-4 right-20 bottom-4 z-40 flex h-12 items-center justify-center rounded-full bg-accent px-3 text-[13px] min-[360px]:text-[14px] font-medium whitespace-nowrap text-white shadow-lg">
          <span className="max-[359px]:hidden">Seti&nbsp;</span>WhatsApp&apos;tan iste · {priceLabel(now)}
        </a>
      ) : (
        <button type="button" onClick={() => setPicking(true)} className="lg:hidden fixed left-4 right-20 bottom-4 z-40 flex h-12 items-center justify-center rounded-full bg-text px-3 text-[13px] min-[360px]:text-[14px] font-medium whitespace-nowrap text-white shadow-lg">
          {missing} poster ekle, %{offer} indirimi aç
        </button>
      )}
    </div>
  );
}
