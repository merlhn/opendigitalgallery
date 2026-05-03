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
  { href: "#", key: "footerChangeLog" },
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
    <footer className="text-[12px] bg-text text-bg/70">
      {/* 3-column grid on md+: left links, centred brand line, right CTA group.
          On mobile we stack into a column so nothing overflows. The grid 1fr
          columns guarantee the centre group stays truly centred regardless of
          how wide the side groups are. */}
      <div className="px-4 md:px-7 py-3 flex flex-col md:grid md:grid-cols-3 items-center gap-3 md:gap-x-4">
        {/* LEFT: legal / info links separated by " - " */}
        <nav className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1">
          {LEFT_LINKS.map((link, i) => (
            <Fragment key={link.key}>
              {i > 0 && <span className="text-bg/30">-</span>}
              <a href={link.href} className="hover:text-bg transition-colors">
                {t(link.key)}
              </a>
            </Fragment>
          ))}
        </nav>

        {/* CENTRE: brand line */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="font-medium text-bg">opendigitalgallery</span>
          <span className="text-bg/30">|</span>
          <span>A visual playground for your wall</span>
          <span className="text-bg/30">|</span>
          <span className="tabular-nums">{time || " "}</span>
        </div>

        {/* RIGHT: language switcher */}
        <div className="flex items-center justify-center md:justify-end">
          <LangToggle />
        </div>
      </div>
    </footer>
  );
}
