"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/settings";
import { useWall } from "@/lib/store";
import Logo from "@/components/Logo";

// Sticky page header used by both / (landing) and /app. Always dark — the
// logo sits on the far left, a pill-shaped nav floats in the centre with
// white text, and the right edge has the auth CTAs (accent-coloured Sign up).
export default function SiteHeader() {
  const t = useT();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { wall, wallColor, items, uploads } = useWall();

  // Nav links — Wall Designer maps to /app, the rest are content
  // routes (or placeholders for future pages). Active match uses the
  // FIRST matching segment so /guides/* highlights "Guides" etc.
  const navLinks: { href: string; match: string | null; label: string }[] = [
    { href: "/", match: "/", label: t("landingNavHome") },
    {
      href: "/services/gallery-wall-design",
      match: "/services/gallery-wall-design",
      label: t("landingNavDesignService"),
    },
    { href: "/app", match: "/app", label: t("landingNavWallDesigner") },
  ];

  const isActiveLink = (match: string | null) => {
    if (!match) return false;
    // "/" and "/app" need exact match — otherwise pathname.startsWith("/")
    // matches every route and "Home" always reads as active.
    if (match === "/" || match === "/app") return pathname === match;
    return pathname.startsWith(match);
  };

  // When the user clicks "Wall Designer" from landing, snapshot the
  // in-progress wall state into sessionStorage so /app can resume editing
  // it on mount. No-op when already on /app to avoid double-loading.
  const onNavLinkClick = (href: string) => {
    if (href !== "/app" || pathname === "/app") return;
    try {
      sessionStorage.setItem(
        "design-wall:transfer",
        JSON.stringify({ wall, wallColor, items, uploads })
      );
    } catch {}
  };

  // Esc closes the mobile menu; route changes auto-close it via the effect
  // below since pathname is in the dep list.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 shrink-0 bg-bg pt-2.5 border-b-[0.5px] border-b-[var(--color-border-tertiary)]">
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center gap-2 md:gap-4">
        {/* Mobile-only hamburger — sits to the left of the logo and toggles
            the dropdown nav defined further down in this header. */}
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
          href="/"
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
              isActive
                ? "bg-bg/15 text-bg"
                : "text-bg/70 hover:text-bg"
            }`;
            return link.href.startsWith("#") ? (
              <a key={i} href={link.href} className={className}>
                {link.label}
              </a>
            ) : (
              <Link
                key={i}
                href={link.href}
                onClick={() => onNavLinkClick(link.href)}
                className={className}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right-side cluster — share + "Save design" only show on the
            Wall Designer route (/app); the profile avatar stays visible
            everywhere. All are visual placeholders for now. Hidden on
            mobile (the dropdown nav covers parity). */}
        <div className="hidden md:flex items-center gap-2 ml-auto">
          {pathname === "/app" && (
            <>
              <button
                type="button"
                aria-label={t("navShare")}
                title={t("navShare")}
                className="h-8 w-8 grid place-items-center rounded-md border border-border text-text-muted hover:text-text hover:bg-bg transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 4v12" />
                  <path d="M7 9l5-5 5 5" />
                  <path d="M5 20h14" />
                </svg>
              </button>
              <button
                type="button"
                className="h-8 inline-flex items-center px-4 rounded-md bg-text text-bg text-[13px] font-semibold hover:bg-text/85 transition-colors"
              >
                {t("navSaveDesign")}
              </button>
            </>
          )}
          <button
            type="button"
            aria-label={t("navProfile")}
            title={t("navProfile")}
            className="h-8 w-8 grid place-items-center rounded-full border border-border text-text-muted hover:text-text hover:bg-bg transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c0-3.5 3.13-6 7-6s7 2.5 7 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown — opens under the header bar with the same nav
          links plus the auth CTAs that are otherwise hidden on small
          viewports. Closes on link click via the pathname effect above. */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link, i) => {
              const isActive = isActiveLink(link.match);
              const className = `px-3 py-2.5 rounded text-[14px] font-semibold transition-colors ${
                isActive ? "bg-text text-bg" : "text-text hover:bg-text/5"
              }`;
              return link.href.startsWith("#") ? (
                <a
                  key={i}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={className}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={i}
                  href={link.href}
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
          </nav>
        </div>
      )}
    </header>
  );
}
