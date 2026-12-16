"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/settings";
import { useWall } from "@/lib/store";
import { POSTER_CATEGORY_ORDER, type PosterCategory, posterImage } from "@/lib/posters";
import { CATEGORY_DESC_KEY, CATEGORY_NAME_KEY } from "@/lib/collections";
import Logo from "@/components/Logo";

// Collections shown as cards in the "Posterler" menu; the rest are listed
// as text links under them.
const FEATURED: PosterCategory[] = ["film-posters", "music", "cities-travel", "abstract-art"];
// Two uncropped posters per featured card — picked to differ from the
// landing page's collection covers so the menu doesn't repeat them.
const MENU_POSTERS: Record<string, [string, string]> = {
  "film-posters": ["jules-and-jim", "tragedy-of-macbeth"],
  music: ["brubeck-and-basie", "montreux-jazz-festival-10th"],
  "cities-travel": ["sketch-of-manhattan", "lure-of-the-underground"],
  "abstract-art": ["max-bill", "colorful-energy"],
};
const MORE = POSTER_CATEGORY_ORDER.filter((c) => !FEATURED.includes(c));

// Sticky floating header: a white pill that hovers over the page with the
// logo and text nav. On desktop, "Posterler" opens a collections menu that
// grows the pill into a card (hover or click; Escape / outside click close).
export default function SiteHeader({
  overlay = false,
}: {
  // Pages whose hero pulls itself up under the header: the pill is frosted
  // glass over the hero while the page is at the top.
  overlay?: boolean;
} = {}) {
  const t = useT();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  // Slides out of view while scrolling down, back in on any scroll up.
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);

  const openShop = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setShopOpen(true);
  };
  const scheduleCloseShop = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setShopOpen(false), 160);
  };
  const { wall, wallColor, items, uploads } = useWall();

  // Nav links.
  const navLinks: { href: string; match: string; label: string }[] = [
    { href: "/", match: "/", label: t("landingNavHome") },
    { href: "/posters", match: "/posters", label: t("landingNavPosters") },
    { href: "/fotografini-bastir", match: "/fotografini-bastir", label: t("navPhotoPrint") },
    { href: "/hediye", match: "/hediye", label: t("navGifts") },
    { href: "/ozel-istek", match: "/ozel-istek", label: t("navCustom") },
    { href: "/isletmeler", match: "/isletmeler", label: t("navBusiness") },
    { href: "/app", match: "/app", label: t("landingNavWallDesigner") },
  ];

  const isActiveLink = (match: string) => {
    if (match === "/" || match === "/app") return pathname === match;
    return pathname.startsWith(match);
  };

  // Snapshot in-progress wall state so /app can resume editing it on mount.
  const onNavLinkClick = (href: string) => {
    if (href !== "/app" || pathname === "/app") return;
    try {
      sessionStorage.setItem(
        "design-wall:transfer",
        JSON.stringify({ wall, wallColor, items, uploads })
      );
    } catch {}
  };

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
    setShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!shopOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShopOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setShopOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [shopOpen]);


  useEffect(() => {
    let lastY = window.scrollY;
    setAtTop(lastY < 10);
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y < 10);
      const dy = y - lastY;
      // Ignore tiny jitters (trackpads, iOS bounce) so it doesn't flicker.
      if (Math.abs(dy) < 8) return;
      setHidden(dy > 0 && y > 120);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Never hide while a menu is open or the header holds keyboard focus.
  const tucked = hidden && !menuOpen && !shopOpen;

  return (
    <header
      className={`sticky top-0 z-50 shrink-0 px-2 md:px-[var(--gutter)] pt-2 md:pt-4 pb-2 pointer-events-none transition-transform duration-300 ease-out motion-reduce:transition-none focus-within:translate-y-0 ${
        tucked ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Fixed-height slot: the card below is absolutely positioned so the
          opening menu floats over the page instead of pushing it down. */}
      <div className="relative pointer-events-auto h-[60px] md:h-[62px]">
        <div
          ref={wrapRef}
          onMouseLeave={scheduleCloseShop}
          // 31px radius = a pill at the 62px row height; the same radius
          // rounds the card's corners when the menu opens. As on the
          // reference: no pill at the top of a page (frosted glass over a
          // hero), a solid white pill with a soft shadow once scrolled.
          className={`absolute inset-x-0 top-0 rounded-[31px] transition-[background-color,box-shadow] duration-300 ${
            menuOpen || shopOpen
              ? "bg-white shadow-[0_18px_50px_rgba(10,10,10,0.14)]"
              : !atTop || !overlay
                ? // Pages without a hero (product, legal): the solid pill
                  // from the top, as other pages show it once scrolled.
                  "bg-white shadow-[0_0_24px_rgba(0,0,0,0.08)]"
                : "bg-white/60 backdrop-blur-[12px]"
          }`}
        >
        <div className="h-[60px] md:h-[62px] flex items-center gap-2 md:gap-5 lg:gap-[30px] pl-4 pr-2 md:pl-6 md:pr-3">
          <Link
            href="/"
            className="flex items-center gap-2 min-w-0"
            aria-label="opendigitalgallery"
          >
            <Logo size={28} />
            <span className="font-bold text-text text-[15px] md:text-[17px] lg:text-[20px] tracking-[-0.03em] whitespace-nowrap">
              opendigitalgallery
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-3.5 lg:gap-5 xl:gap-7 text-[14px] lg:text-[16px] xl:text-[18px] text-[#181818] whitespace-nowrap">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.match);
              const isDesigner = link.href === "/app";
              if (link.href === "/posters") {
                return (
                  <button
                    key={link.href}
                    type="button"
                    aria-expanded={shopOpen}
                    aria-controls="posters-menu"
                    onMouseEnter={openShop}
                    onClick={() => setShopOpen((v) => !v)}
                    className={`inline-flex items-center gap-1 transition-colors ${
                      isActive || shopOpen ? "" : "hover:opacity-70"
                    }`}
                  >
                    {link.label}
                    <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 transition-transform ${shopOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </button>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={scheduleCloseShop}
                  onClick={() => onNavLinkClick(link.href)}
                  aria-current={isActive ? "page" : undefined}
                  // Six links don't fit at tablet width; the logo already links home.
                  className={`${link.href === "/" ? "hidden lg:inline " : ""}${
                    isDesigner
                      ? "text-accent hover:text-accent-hover transition-colors"
                      : `transition-opacity ${isActive ? "" : "hover:opacity-70"}`
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label="Menü"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden ml-auto h-10 w-10 grid place-items-center rounded-full text-text hover:bg-text/5 transition-colors"
          >
            <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
        </div>

        {shopOpen && (
          <div id="posters-menu" onMouseEnter={openShop} className="hidden md:block px-6 pb-6 pt-1">
            <ul className="grid grid-cols-4 gap-4">
              {FEATURED.map((c) => (
                <li key={c}>
                  <Link href={`/posters/c/${c}`} className="group block">
                    <div className="aspect-[4/3] rounded-[16px] bg-card flex items-center justify-center gap-[6%] overflow-hidden">
                      {MENU_POSTERS[c].map((slug) => (
                        <Image
                          key={slug}
                          src={posterImage(slug, "tile")}
                          alt=""
                          width={300}
                          height={430}
                          sizes="140px"
                          className="h-[80%] w-auto shadow-[0_6px_18px_rgba(10,10,10,0.18)] transition-transform duration-500 group-hover:-translate-y-1"
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-[17px] font-medium tracking-[-0.01em] text-text">
                      {t(CATEGORY_NAME_KEY[c])}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-text/65 line-clamp-2">
                      {t(CATEGORY_DESC_KEY[c])}
                    </p>
                    <span className="mt-1.5 inline-block text-[13px] font-medium text-accent group-hover:text-accent-hover">
                      {t("landingCollectionsCta")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-8">
              <Link href="/posters" className="btn-pill btn-outline h-11 px-8 text-[15px] shrink-0">
                {t("landingPostersViewAll")}
              </Link>
              <div className="flex items-center gap-5 text-[14px] min-w-0">
                <span className="text-text/50 whitespace-nowrap">{t("headerMoreCollections")}</span>
                {MORE.map((c) => (
                  <Link key={c} href={`/posters/c/${c}`} className="font-medium text-text/80 hover:text-accent whitespace-nowrap transition-colors">
                    {t(CATEGORY_NAME_KEY[c])}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
        </div>

        {/* Mobile dropdown — a floating card under the pill. */}
        {menuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-full mt-2 rounded-3xl bg-white shadow-[0_12px_40px_rgba(10,10,10,0.12)] ring-1 ring-black/[0.04] p-2">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = isActiveLink(link.match);
                const row = (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      onNavLinkClick(link.href);
                      setMenuOpen(false);
                    }}
                    className={`block px-4 py-3 rounded-2xl text-[16px] font-medium transition-colors ${
                      link.href === "/app"
                        ? "text-accent"
                        : isActive
                          ? "text-text bg-card"
                          : "text-text/70 hover:bg-card/60 hover:text-text"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
                if (link.href !== "/posters") return row;
                return (
                  <div key={link.href}>
                    {row}
                    <ul className="grid grid-cols-2 gap-x-2 px-2 pb-2">
                      {POSTER_CATEGORY_ORDER.map((c) => (
                        <li key={c}>
                          <Link
                            href={`/posters/c/${c}`}
                            onClick={() => setMenuOpen(false)}
                            className="block px-2 py-2 rounded-xl text-[14px] text-text/65 hover:bg-card transition-colors"
                          >
                            {t(CATEGORY_NAME_KEY[c])}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
