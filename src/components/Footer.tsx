"use client";

import { Fragment, useEffect, useState } from "react";
import { useT, type TranslationKey } from "@/lib/settings";
import LangToggle from "@/components/LangToggle";

// Links that sit on the LEFT of the dark banner, separated by " - ".
const LEFT_LINKS: { href: string; key: TranslationKey }[] = [
  { href: "#", key: "footerPrivacyPolicy" },
  { href: "#", key: "footerTermsOfUse" },
  { href: "#", key: "footerContact" },
  { href: "#", key: "footerShareFeedback" },
];

export default function Footer() {
  const t = useT();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="hidden md:block text-[12px] bg-text text-bg/70">
      {/* Single-row footer at every viewport. The centre brand line is hidden
          below `lg` so legal links + language switcher always fit without
          wrapping; nothing is allowed to break onto a second line. */}
      <div className="px-4 md:px-7 py-3 flex items-center justify-between gap-4">
        {/* LEFT: legal / info links separated by " - " */}
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          {LEFT_LINKS.map((link, i) => (
            <Fragment key={link.key}>
              {i > 0 && <span className="text-bg/30">-</span>}
              <a href={link.href} className="whitespace-nowrap hover:text-bg transition-colors">
                {t(link.key)}
              </a>
            </Fragment>
          ))}
        </nav>

        {/* CENTRE: brand line — hidden below lg so the row never wraps. */}
        <div className="hidden lg:flex items-center gap-3 whitespace-nowrap">
          <span className="font-medium text-bg">opendigitalgallery</span>
          <span className="text-bg/30">|</span>
          <span>A visual playground for your wall</span>
          <span className="text-bg/30">|</span>
          <span className="tabular-nums">{time || " "}</span>
        </div>

        {/* RIGHT: language switcher */}
        <div className="shrink-0 flex items-center">
          <LangToggle />
        </div>
      </div>
    </footer>
  );
}
