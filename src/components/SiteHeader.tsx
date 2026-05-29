"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT, useLocale } from "@/lib/settings";
import { useWall } from "@/lib/store";
import Logo from "@/components/Logo";

// Sticky page header used by both / (landing) and /app. The logo sits on the
// far left, a pill-shaped nav floats in the centre, and the right edge holds
// the language switcher.
export default function SiteHeader() {
  const t = useT();
  const locale = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const { wall, wallColor, items, uploads } = useWall();

  // Base path with any /tr prefix stripped, so links and the switcher reason
  // about the unprefixed route ("/posters", not "/tr/posters").
  const basePath =
    locale === "tr" ? pathname.replace(/^\/tr(?=\/|$)/, "") || "/" : pathname;

  // Prefix an unprefixed route for the active locale ("/" -> "/tr").
  const localized = (href: string) => {
    if (locale !== "tr") return href;
    return href === "/" ? "/tr" : `/tr${href}`;
  };

  // Nav links — every route now has a Turkish version, so the same set shows
  // in both locales (hrefs get localized below).
  const navLinks: { href: string; match: string; label: string }[] = [
    { href: "/", match: "/", label: t("landingNavHome") },
    { href: "/posters", match: "/posters", label: t("landingNavPosters") },
    {
      href: "/services/gallery-wall-design",
      match: "/services/gallery-wall-design",
      label: t("landingNavDesignService"),
    },
    { href: "/app", match: "/app", label: t("landingNavWallDesigner") },
  ];

  const isActiveLink = (match: string) => {
    if (match === "/" || match === "/app") return basePath === match;
    return basePath.startsWith(match);
  };

  // Language switcher targets — every route is bilingual, so just toggle the
  // /tr prefix on the current base path.
  const enHref = basePath;
  const trHref = basePath === "/" ? "/tr" : `/tr${basePath}`;

  // Snapshot in-progress wall state so /app can resume editing it on mount.
  const onNavLinkClick = (href: string) => {
    if (href !== "/app" || basePath === "/app") return;
    try {
      sessionStorage.setItem(
        "design-wall:transfer",
        JSON.stringify({ wall, wallColor, items, uploads })
      );
    } catch {}
  };

  useEffect(() => {
    if (!menuOpen && !langOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, langOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [pathname]);

  // Close the language dropdown on outside click.
  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [langOpen]);

  return (
    <header className="sticky top-0 z-50 shrink-0 bg-bg pt-2.5 border-b-[0.5px] border-b-[var(--color-border-tertiary)]">
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center gap-2 md:gap-4">
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden h-[28px] w-[28px] grid place-items-center rounded-full text-text hover:bg-text/5 transition-colors -ml-1"
        >
          <svg viewBox="0 0 20 20" className="h-[28px] w-[28px]" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
            {menuOpen ? (
              <path d="M5 5l10 10M15 5L5 15" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" />
            )}
          </svg>
        </button>

        <Link
          href={localized("/")}
          className="flex h-[28px] md:h-[33px] items-center gap-1.5 md:gap-2.5 min-w-0"
        >
          <Logo size={28} />
          <span className="font-bold text-text text-[12.5px] md:text-[15px] leading-tight tracking-tight whitespace-nowrap">
            opendigitalgallery
          </span>
        </Link>

        <nav className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[33px] items-center gap-0.5 rounded-full bg-text px-1 text-[13px]">
          {navLinks.map((link, i) => {
            const isActive = isActiveLink(link.match);
            const className = `px-3 py-1 rounded-full font-medium transition-colors ${
              isActive ? "bg-bg/15 text-bg" : "text-bg/70 hover:text-bg"
            }`;
            return (
              <Link
                key={i}
                href={localized(link.href)}
                onClick={() => onNavLinkClick(link.href)}
                className={className}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right-side cluster — language switcher. */}
        <div className="hidden md:flex items-center gap-2 ml-auto" ref={langRef}>
          <div className="relative">
            <button
              type="button"
              aria-label={t("languageLabel")}
              aria-expanded={langOpen}
              onClick={() => setLangOpen((v) => !v)}
              className="h-8 px-3 inline-flex items-center gap-1.5 rounded-full border border-border text-[13px] font-medium text-text-muted hover:text-text hover:bg-bg transition-colors"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
              </svg>
              <span className="uppercase">{locale}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-xl border border-border bg-bg shadow-lg overflow-hidden py-1">
                <Link
                  href={enHref}
                  className={`block px-3 py-2 text-[13px] transition-colors ${
                    locale === "en" ? "font-bold text-text bg-text/5" : "text-text-muted hover:text-text hover:bg-text/5"
                  }`}
                >
                  {t("languageEnglish")}
                </Link>
                <Link
                  href={trHref}
                  className={`block px-3 py-2 text-[13px] transition-colors ${
                    locale === "tr" ? "font-bold text-text bg-text/5" : "text-text-muted hover:text-text hover:bg-text/5"
                  }`}
                >
                  {t("languageTurkish")}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link, i) => {
              const isActive = isActiveLink(link.match);
              const className = `px-3 py-2.5 rounded text-[14px] font-semibold transition-colors ${
                isActive ? "bg-text text-bg" : "text-text hover:bg-text/5"
              }`;
              return (
                <Link
                  key={i}
                  href={localized(link.href)}
                  onClick={() => {
                    onNavLinkClick(link.href);
                    setMenuOpen(false);
                  }}
                  className={className}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-1 pt-2 border-t border-border flex gap-1">
              <Link
                href={enHref}
                className={`flex-1 text-center px-3 py-2 rounded text-[13px] font-semibold transition-colors ${
                  locale === "en" ? "bg-text text-bg" : "text-text hover:bg-text/5"
                }`}
              >
                {t("languageEnglish")}
              </Link>
              <Link
                href={trHref}
                className={`flex-1 text-center px-3 py-2 rounded text-[13px] font-semibold transition-colors ${
                  locale === "tr" ? "bg-text text-bg" : "text-text hover:bg-text/5"
                }`}
              >
                {t("languageTurkish")}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
