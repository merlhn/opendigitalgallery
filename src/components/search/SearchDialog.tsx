"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useT } from "@/lib/settings";
import { localePath, type TranslationKey } from "@/lib/i18n";
import { POSTERS, localizedPoster, type Poster, type PosterColor } from "@/lib/posters";
import { CATEGORY_NAME_KEY, FEATURED_POSTER_SLUGS } from "@/lib/collections";
import { posterTile } from "@/components/marketing";

const MAX_RESULTS = 24;

// Case- and accent-insensitive, Turkish-aware: "ŞEHİR", "sehir" and
// "Şehir" all match.
function fold(s: string): string {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

const colorKey = (c: PosterColor) => `postersFilterColor${c[0].toUpperCase()}${c.slice(1)}` as TranslationKey;

// Search window opened from the header's magnifier: a field on top and
// posters below — the featured ones before typing, matches after. A
// centred panel on wider screens, the whole screen on phones.
export default function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // One searchable string per poster: title, caption, category, colours.
  const index = useMemo(
    () =>
      POSTERS.map((p) => {
        const text = localizedPoster(p, locale);
        return {
          poster: p,
          title: fold(text.title),
          rest: fold([text.tileCaption, p.title, t(CATEGORY_NAME_KEY[p.category]), ...p.colors.map((c) => t(colorKey(c)))].join(" ")),
        };
      }),
    [locale, t],
  );

  const featured = useMemo(
    () => FEATURED_POSTER_SLUGS.map((slug) => POSTERS.find((p) => p.slug === slug)).filter((p): p is Poster => Boolean(p)),
    [],
  );

  const q = fold(deferred.trim());
  const results = useMemo(() => {
    if (!q) return null;
    const words = q.split(/\s+/);
    // Title matches first, then the rest, each in catalog order.
    const hits = index.filter((e) => words.every((w) => e.title.includes(w) || e.rest.includes(w)));
    const inTitle = hits.filter((e) => words.every((w) => e.title.includes(w)));
    const others = hits.filter((e) => !inTitle.includes(e));
    return [...inTitle, ...others].map((e) => e.poster);
  }, [q, index]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Focus after the panel becomes visible.
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(id);
    };
  }, [open, onClose]);

  if (!open) return null;

  const shown = results ?? featured;
  const postersHref = localePath(locale, "/posters");

  return (
    <div className="fixed inset-0 z-[60]">
      <div onClick={onClose} className="absolute inset-0 bg-black/40" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("searchOpen")}
        className="absolute inset-0 md:inset-auto md:left-1/2 md:top-[8vh] md:-translate-x-1/2 md:w-[min(1040px,calc(100vw-48px))] md:max-h-[84vh] bg-white md:rounded-[20px] flex flex-col overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]"
      >
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            inputRef.current?.blur();
          }}
          className="shrink-0 flex items-center gap-3 h-16 md:h-[72px] px-4 md:px-6 border-b border-black/[0.07]"
        >
          <SearchIcon className="h-5 w-5 shrink-0 text-text/60" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            enterKeyHint="search"
            autoComplete="off"
            className="min-w-0 flex-1 h-full bg-transparent text-[17px] md:text-[18px] outline-none placeholder:text-text/40 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="shrink-0 text-[14px] text-text/60 hover:text-text px-2 h-9"
            >
              {t("postersFilterClear")}
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t("searchClose")}
            className="-mr-2 h-10 w-10 shrink-0 grid place-items-center rounded-full hover:bg-text/5 transition-colors"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </form>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 md:px-8 pt-5 md:pt-7 pb-8">
          <p className="text-[13px] text-text/55" aria-live="polite">
            {results ? t("searchResults").replace("{n}", String(results.length)) : t("searchSuggested")}
          </p>

          {results && results.length === 0 ? (
            <div className="py-14 text-center">
              <p className="text-[17px] font-medium">{t("searchNone").replace("{q}", deferred.trim())}</p>
              <p className="mt-2 text-[14px] text-text/65">{t("searchNoneBody")}</p>
              <Link href={postersHref} onClick={onClose} className="mt-6 btn-pill btn-accent h-11 px-8 text-[15px]">
                {t("searchAll")}
              </Link>
            </div>
          ) : (
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 gap-y-6 md:gap-x-6 md:gap-y-8">
              {shown.slice(0, MAX_RESULTS).map((p) => {
                const text = localizedPoster(p, locale);
                return (
                  <li key={p.slug}>
                    <Link href={localePath(locale, `/posters/${p.slug}`)} onClick={onClose} className="group block text-center">
                      <div className="aspect-[4/5] rounded-[10px] bg-card grid place-items-center">
                        <Image
                          src={posterTile(p.slug)}
                          alt=""
                          width={360}
                          height={504}
                          sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, 220px"
                          className="max-h-[80%] max-w-[76%] w-auto h-auto shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:-translate-y-0.5"
                        />
                      </div>
                      <p className="mt-3 text-[15px] md:text-[16px] font-medium leading-snug truncate">{text.title}</p>
                      <p className="mt-0.5 text-[13px] md:text-[14px] text-text/60 truncate">{t(CATEGORY_NAME_KEY[p.category])}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          {results && results.length > MAX_RESULTS && (
            <div className="mt-8 flex justify-center">
              <Link href={postersHref} onClick={onClose} className="btn-pill btn-outline h-11 px-8 text-[15px]">
                {t("searchAll")}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  );
}

export function AccountIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 20c.9-3.6 3.8-5.5 7.25-5.5s6.35 1.9 7.25 5.5H4.75Z" />
    </svg>
  );
}
