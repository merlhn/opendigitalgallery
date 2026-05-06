"use client";

import { Fragment, useEffect, useState } from "react";
import { useT, type TranslationKey } from "@/lib/settings";

// Links that sit on the LEFT of the dark banner, separated by " - ".
const LEFT_LINKS: { href: string; key: TranslationKey }[] = [
  { href: "/privacy", key: "footerPrivacyPolicy" },
  { href: "/terms", key: "footerTermsOfUse" },
  { href: "mailto:opendigitalgallery@gmail.com", key: "footerContact" },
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
      <div className="px-4 md:px-7 py-3 flex items-center justify-between gap-4">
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

        <div className="hidden lg:flex items-center gap-3 whitespace-nowrap">
          <span className="font-medium text-bg">opendigitalgallery</span>
          <span className="text-bg/30">|</span>
          <span>A visual playground for your wall</span>
          <span className="text-bg/30">|</span>
          <span className="tabular-nums">{time || " "}</span>
        </div>
      </div>
    </footer>
  );
}
