"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/settings";
import Logo from "@/components/Logo";

// Sticky page header used by both / (landing) and /app. Always dark — the
// logo sits on the far left, a pill-shaped nav floats in the centre with
// white text, and the right edge has the auth CTAs (accent-coloured Sign up).
export default function SiteHeader() {
  const t = useT();
  const pathname = usePathname();

  // Nav links carry their own pathname (or null for placeholders). The active
  // route gets pure-white text; inactive links use a softer 70% white so the
  // active item stands out without an underline or pill chip.
  const navLinks: { href: string; match: string | null; label: string }[] = [
    { href: "/", match: "/", label: t("landingNavHome") },
    { href: "#", match: null, label: t("landingNavPosters") },
    { href: "#", match: null, label: t("landingNavCurations") },
    { href: "/app", match: "/app", label: t("landingNavWallDesigner") },
  ];

  return (
    <header className="sticky top-0 z-50 shrink-0 bg-bg pt-2.5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center gap-4">
        <Link
          href="/"
          className="flex h-[33px] items-center gap-2.5 shrink-0 min-w-0"
        >
          <Logo size={33} />
          <span className="font-bold text-text text-[15px] leading-tight tracking-tight truncate">
            opendigitalgallery
          </span>
        </Link>

        <div className="flex-1" />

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
              <Link key={i} href={link.href} className={className}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex-1" />

        <a
          href="#"
          className="hidden sm:inline-flex h-[33px] px-4 items-center rounded-full border border-border-strong bg-transparent hover:bg-bg hover:border-text text-text text-[13px] font-bold transition-colors"
        >
          {t("landingNavSignIn")}
        </a>
        <a
          href="#"
          className="hidden sm:inline-flex h-[33px] px-4 items-center rounded-full bg-text hover:bg-text/85 text-bg text-[13px] font-bold transition-colors"
        >
          {t("landingNavSignUp")}
        </a>
      </div>
    </header>
  );
}
