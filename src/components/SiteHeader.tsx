"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BUNDLE_TIERS } from "@/lib/bundle";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/settings";
import { useWall } from "@/lib/store";
import { DirectoryPanel, type DirectoryKey, MegaMenuPanel, useMegaMenus } from "@/components/header/MegaMenu";
import Logo from "@/components/Logo";
import CartDrawer, { CartIcon } from "@/components/cart/CartDrawer";
import SearchDialog, { AccountIcon, SearchIcon } from "@/components/search/SearchDialog";
import { onOpenCart, useCart } from "@/lib/cart";

// Fixed header: a full-width white bar that stays at the top of the page.
// On desktop every nav item opens a preview panel under the bar on hover or
// focus (Escape / outside click / leaving the header close it; clicking the
// item goes to its page); on phones a menu button opens the links under it.
const DIRECTORIES: string[] = ["shop", "theme", "color", "gift"] satisfies DirectoryKey[];

export default function SiteHeader() {
  const t = useT();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  // Which nav item's panel is open (its `panel`), desktop only.
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const megaMenus = useMegaMenus();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openSearch = () => {
    setMenuOpen(false);
    setOpenMenu(null);
    setSearchOpen(true);
  };
  const cartCount = useCart().reduce((n, it) => n + it.qty, 0);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<number | null>(null);
  // The desktop panel is centred on the nav's items and 20 % wider than
  // them, not the page's width. Measured when a panel
  // opens and on resize.
  const [panelBox, setPanelBox] = useState<{ left: number; width: number } | null>(null);

  const keepMenu = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };
  const showMenu = (panel: string) => {
    keepMenu();
    setOpenMenu(panel);
  };
  const scheduleCloseMenu = () => {
    keepMenu();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 160);
  };
  const { wall, wallColor, items, uploads } = useWall();

  useEffect(() => {
    if (!openMenu) return;
    const measure = () => {
      const nav = navRef.current;
      const wrap = wrapRef.current;
      if (!nav || !wrap) return;
      const n = nav.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      // A fifth wider than the nav, the extra split evenly on both sides.
      setPanelBox({ left: n.left - w.left - n.width * 0.1, width: n.width * 1.2 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [openMenu]);

  // Nav links. `panel` names the desktop panel the item opens: a directory
  // (shop, themes, colours, gifts) or, for the others, its page's cards.
  // Tema and Renk have no page of their own; they open the listing's
  // categories and its filterable list.
  const navLinks: { href: string; match: string; label: string; panel: string }[] = [
    { href: "/posters", match: "/posters", label: t("landingNavPosters"), panel: "shop" },
    { href: "/kategoriler", match: "/posters/c/", label: t("navTheme"), panel: "theme" },
    { href: "/posters#tum-posterler", match: "", label: t("navColor"), panel: "color" },
    { href: "/hediye", match: "/hediye", label: t("navGifts"), panel: "gift" },
    { href: "/cerceveler", match: "/cerceveler", label: "Çerçeveler" },
    { href: "/fotografini-bastir", match: "/fotografini-bastir", label: t("navPhotoPrint") },
    { href: "/ozel-istek", match: "/ozel-istek", label: t("navCustom") },
    { href: "/isletmeler", match: "/isletmeler", label: t("navBusiness") },
    { href: "/app", match: "/app", label: t("landingNavWallDesigner") },
  ].map((l) => ({ panel: l.href, ...l }));

  const isActiveLink = (match: string) => {
    if (!match) return false;
    if (match === "/" || match === "/app") return pathname === match;
    // The categories page and each category page belong to Tema.
    if (match === "/posters") return pathname.startsWith(match) && !pathname.startsWith("/posters/c/");
    if (match === "/posters/c/") return pathname.startsWith(match) || pathname === "/kategoriler";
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
    setOpenMenu(null);
    setCartOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // "Sepete ekle" on a product page opens the cart.
  useEffect(
    () =>
      onOpenCart(() => {
        setMenuOpen(false);
        setOpenMenu(null);
        setCartOpen(true);
      }),
    [],
  );

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [openMenu]);


  return (
    <header ref={wrapRef} onMouseLeave={scheduleCloseMenu} className="sticky top-0 z-50 shrink-0 bg-white border-b border-black/[0.07]">
        {/* Announcement band, on every page: the set discount. */}
        <Link href="/set-olustur" className="group flex h-8 items-center justify-center gap-2 bg-[var(--brand-red)] px-3 text-[12px] min-[360px]:text-[13px] whitespace-nowrap text-white">
          <span className="md:hidden">Poster setinde %{BUNDLE_TIERS[0].percent}–%{BUNDLE_TIERS[BUNDLE_TIERS.length - 1].percent} indirim</span>
          <span className="max-md:hidden">Poster seti oluştur: {BUNDLE_TIERS.map((t) => `${t.size} posterde %${t.percent}`).join(", ")} indirim.</span>
          <span className="font-medium underline underline-offset-4 decoration-white/50 group-hover:decoration-white">Seti oluştur</span>
        </Link>
        {/* From 1280px: logo, the nav in the middle of the bar, then
            search, account and cart. Narrower screens have no room for the
            nav next to the icons, so they get the menu button with the
            wordmark beside it, and the same three icons on the right. */}
        <div className="site-container h-16 md:h-20 flex items-center gap-4 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          {/* Below 1280px: menu button first, at the far left. */}
          <button
            type="button"
            aria-label="Menü"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="xl:hidden -ml-2 -mr-4 h-10 w-10 shrink-0 grid place-items-center rounded-full text-text hover:bg-text/5 transition-colors"
          >
            <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              {menuOpen ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" />
              )}
            </svg>
          </button>
          <Link
            href="/"
            onMouseEnter={scheduleCloseMenu}
            className="flex items-center gap-2 min-w-0 xl:min-w-max justify-self-start"
            aria-label="opendigitalgallery"
          >
            {/* Below 1280px the wordmark alone, right next to the menu button. */}
            <span className="hidden xl:contents">
              <Logo size={25} />
            </span>
            <span className="font-logo font-bold text-text text-[14px] min-[360px]:text-[15px] md:text-[17px] lg:text-[20px] xl:text-[18px] tracking-[-0.03em] whitespace-nowrap">
              opendigitalgallery
            </span>
          </Link>

          <nav ref={navRef} className="hidden xl:flex items-center gap-8 text-[14.5px] text-[#181818] whitespace-nowrap">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.match);
              const isOpen = openMenu === link.panel;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => showMenu(link.panel)}
                  onFocus={() => showMenu(link.panel)}
                  onClick={() => {
                    onNavLinkClick(link.href);
                    setOpenMenu(null);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  // Underline marks the item whose panel is open.
                  className={`relative py-2 transition-opacity after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-text after:transition-transform after:origin-left ${
                    isOpen ? "after:scale-x-100" : "after:scale-x-0"
                  } ${isActive || isOpen ? "" : "hover:opacity-70"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: search, account, then the cart with a count; all three
              in accent blue, evenly spaced. */}
          <div onMouseEnter={scheduleCloseMenu} className="ml-auto xl:ml-0 -mr-2 justify-self-end flex items-center">
          <button
            type="button"
            aria-label={t("searchOpen")}
            onClick={openSearch}
            className="h-10 w-10 grid place-items-center rounded-full text-accent hover:bg-accent/10 transition-colors"
          >
            <SearchIcon className="h-[22px] w-[22px] xl:h-5 xl:w-5" />
          </button>
          {/* Accounts come later; for now the icon only holds the place. */}
          <button
            type="button"
            aria-label={t("accountSoon")}
            title={t("accountSoon")}
            className="h-10 w-10 grid place-items-center rounded-full text-accent hover:bg-accent/10 transition-colors cursor-default"
          >
            <AccountIcon className="h-[22px] w-[22px] xl:h-5 xl:w-5" />
          </button>
          <button
            type="button"
            aria-label={cartCount > 0 ? `${t("cartOpen")} (${cartCount})` : t("cartOpen")}
            aria-expanded={cartOpen}
            onClick={() => {
              setMenuOpen(false);
              setOpenMenu(null);
              setCartOpen(true);
            }}
            className="relative h-10 w-10 grid place-items-center rounded-full text-accent hover:bg-accent/10 transition-colors"
          >
            <CartIcon className="h-[22px] w-[22px] xl:h-5 xl:w-5" />
            {cartCount > 0 && (
              <span className="absolute top-[3px] right-[1px] min-w-[17px] h-[17px] px-[4px] rounded-full bg-accent text-white text-[10.5px] font-semibold leading-[17px] text-center tabular-nums ring-2 ring-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>
          </div>
        </div>

        {openMenu && (DIRECTORIES.includes(openMenu) || megaMenus[openMenu]) && (
          <div
            onMouseEnter={keepMenu}
            className="hidden xl:block absolute top-full bg-white border border-t-0 border-black/[0.07] rounded-b-[16px] shadow-[0_18px_40px_-18px_rgba(10,10,10,0.18)]"
            style={panelBox ? { left: panelBox.left, width: panelBox.width } : { left: 0, right: 0 }}
          >
            {DIRECTORIES.includes(openMenu) ? (
              <DirectoryPanel key={openMenu} panel={openMenu as DirectoryKey} onLinkClick={() => setOpenMenu(null)} />
            ) : (
              <MegaMenuPanel
                key={openMenu}
                menu={megaMenus[openMenu]}
                onLinkClick={(href) => {
                  onNavLinkClick(href);
                  setOpenMenu(null);
                }}
              />
            )}
          </div>
        )}

        {/* Phones: the links in a panel under the bar. */}
        {menuOpen && (
          <div className="xl:hidden absolute inset-x-0 top-full bg-white border-b border-black/[0.07] shadow-[0_18px_40px_-18px_rgba(10,10,10,0.18)] px-2 pb-3 pt-1 max-h-[calc(100svh-96px)] overflow-y-auto">
            <nav className="flex flex-col gap-1">
              {/* Tema and Renk are desktop-only menus. */}
              {navLinks.filter((link) => link.panel !== "theme" && link.panel !== "color").map((link) => {
                // Without Tema, category pages fall under Mağaza here.
                const isActive = link.panel === "shop" ? pathname.startsWith("/posters") : isActiveLink(link.match);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      onNavLinkClick(link.href);
                      setMenuOpen(false);
                    }}
                    className={`block px-4 py-3 rounded-2xl text-[16px] font-medium transition-colors ${
                      isActive ? "text-text bg-card" : "text-text/70 hover:bg-card/60 hover:text-text"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
        <CartDrawer open={cartOpen} onClose={closeCart} />
        {/* Mounted only while open, so every search starts empty. */}
        {searchOpen && <SearchDialog open onClose={closeSearch} />}
    </header>
  );
}
