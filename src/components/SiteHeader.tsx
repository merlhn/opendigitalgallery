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

  // Nav links carry their own pathname (or null for placeholders). The active
  // route gets pure-white text; inactive links use a softer 70% white so the
  // active item stands out without an underline or pill chip.
  const navLinks: { href: string; match: string | null; label: string }[] = [
    { href: "/", match: "/", label: t("landingNavHome") },
    { href: "#", match: null, label: t("landingNavPosters") },
    { href: "#", match: null, label: t("landingNavCurations") },
    { href: "/app", match: "/app", label: t("landingNavWallDesigner") },
  ];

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
    <header className="sticky top-0 z-50 shrink-0 bg-bg pt-2.5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center gap-2 md:gap-4">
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

        <div className="hidden md:block flex-1" />

        {/* Centred nav pill — same h-11 as Sign in / Sign up so the three
            groups sit on the exact same visual baseline. */}
        <nav className="hidden md:flex h-[33px] items-center gap-1 rounded-full bg-text px-1.5 text-[13px]">
          {navLinks.map((link, i) => {
            const isActive = link.match !== null && pathname === link.match;
            const className = `px-3 py-1 rounded-full font-normal transition-colors ${
              isActive ? "text-bg" : "text-bg/70 hover:text-bg"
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

        <div className="hidden md:block flex-1" />

        <a
          href="#"
          className="ml-auto md:ml-0 inline-flex h-[20px] px-2 md:px-3 items-center rounded-full shrink-0 border border-border-strong bg-transparent hover:bg-bg hover:border-text text-text text-[9px] md:text-[11px] font-bold transition-colors whitespace-nowrap"
        >
          {t("landingNavSignIn")}
        </a>
        <a
          href="#"
          className="inline-flex h-[20px] px-2 md:px-3 items-center rounded-full shrink-0 bg-text hover:bg-text/85 text-bg text-[9px] md:text-[11px] font-bold transition-colors whitespace-nowrap"
        >
          {t("landingNavSignUp")}
        </a>
      </div>

      {/* Mobile dropdown — opens under the header bar with the same nav
          links plus the auth CTAs that are otherwise hidden on small
          viewports. Closes on link click via the pathname effect above. */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link, i) => {
              const isActive = link.match !== null && pathname === link.match;
              const className = `px-3 py-2.5 rounded-lg text-[14px] font-semibold transition-colors ${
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
