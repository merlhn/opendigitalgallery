"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { useT, type TranslationKey } from "@/lib/settings";

type ColumnLink = { href: string; key: TranslationKey };

const COL_GUIDES: ColumnLink[] = [
  { href: "/guides/how-to-plan-a-gallery-wall", key: "footerNavGuidePlanGalleryWall" },
  { href: "/guides/gallery-wall-frames", key: "footerNavGuideFrames" },
];

const COL_IDEAS: ColumnLink[] = [
  { href: "/ideas/gallery-wall-above-couch", key: "footerNavIdeaAboveCouch" },
  { href: "/ideas/gallery-wall-above-bed", key: "footerNavIdeaAboveBed" },
  { href: "/ideas/living-room-gallery-wall", key: "footerNavIdeaLivingRoom" },
  { href: "/ideas/bedroom-gallery-wall", key: "footerNavIdeaBedroom" },
  { href: "/ideas/staircase-gallery-wall", key: "footerNavIdeaStaircase" },
];

const COL_STYLES: ColumnLink[] = [
  { href: "/styles/vintage-gallery-wall", key: "footerNavStyleVintage" },
  { href: "/styles/mirror-gallery-wall", key: "footerNavStyleMirror" },
];

const COL_TEMPLATES: ColumnLink[] = [
  { href: "/templates/gallery-wall-layouts", key: "footerNavTemplateLayouts" },
];

const LEGAL_LINKS: { href: string; key: TranslationKey }[] = [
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
    <footer className="hidden md:block bg-text text-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-7 pt-14 pb-10">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7">
                <svg
                  viewBox="0 0 426 476"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M243.808 178.03C254.962 156.288 286.038 156.288 297.192 178.03L382.751 344.806C392.993 364.77 378.496 388.5 356.059 388.5H184.941C162.504 388.5 148.007 364.77 158.249 344.806L243.808 178.03Z"
                    fill="#FFC700"
                  />
                  <path
                    d="M18 30V358.291C18 388.747 58.1336 399.823 73.754 373.677L269.885 45.3862C281.832 25.3895 267.424 0 244.131 0H48C31.4315 0 18 13.4314 18 30Z"
                    fill="#1E32C9"
                  />
                  <path
                    d="M187.483 389H48.2472C26.017 389 11.5084 365.667 21.3418 345.73L183.611 16.7297C188.664 6.48597 199.095 0 210.517 0H349.753C371.983 0 386.492 23.3332 376.658 43.2703L214.389 372.27C209.336 382.514 198.905 389 187.483 389Z"
                    fill="#F61C10"
                  />
                </svg>
              </div>
              <span className="font-bold text-bg text-[15px] tracking-tight">
                opendigitalgallery
              </span>
            </div>
            <p className="mt-4 text-[13px] text-bg/60 leading-relaxed max-w-[260px]">
              {t("footerBrandTagline")}
            </p>
            <div className="mt-8">
              <h3 className="text-[12px] text-bg/50">Email</h3>
              <a
                href="mailto:opendigitalgallery@gmail.com"
                className="mt-2 block text-[14px] text-bg hover:text-bg/80 transition-colors"
              >
                opendigitalgallery@gmail.com
              </a>
            </div>
          </div>
          <div className="col-span-6 lg:col-span-2">
            <FooterColumn
              heading={t("footerNavGuidesHeading")}
              links={COL_GUIDES.map((l) => ({ href: l.href, label: t(l.key) }))}
            />
          </div>
          <div className="col-span-6 lg:col-span-2">
            <FooterColumn
              heading={t("footerNavIdeasHeading")}
              links={COL_IDEAS.map((l) => ({ href: l.href, label: t(l.key) }))}
            />
          </div>
          <div className="col-span-6 lg:col-span-2">
            <FooterColumn
              heading={t("footerNavStylesHeading")}
              links={COL_STYLES.map((l) => ({ href: l.href, label: t(l.key) }))}
            />
          </div>
          <div className="col-span-6 lg:col-span-2">
            <FooterColumn
              heading={t("footerNavTemplatesHeading")}
              links={COL_TEMPLATES.map((l) => ({ href: l.href, label: t(l.key) }))}
            />
          </div>
        </div>
      </div>
      <div className="border-t border-bg/10">
        <div className="relative max-w-7xl mx-auto px-4 md:px-7 py-3 flex items-center gap-4 text-[12px] text-bg/70">
          <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
            {LEGAL_LINKS.map((link, i) => (
              <Fragment key={link.key}>
                {i > 0 && <span className="text-bg/30">-</span>}
                <a
                  href={link.href}
                  className="whitespace-nowrap hover:text-bg transition-colors"
                >
                  {t(link.key)}
                </a>
              </Fragment>
            ))}
          </nav>

          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-3 whitespace-nowrap">
            <span className="font-medium text-bg">opendigitalgallery</span>
            <span className="text-bg/30">|</span>
            <span>{t("footerBrandTagline")}</span>
            <span className="text-bg/30">|</span>
            <span className="tabular-nums">{time || " "}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold text-bg">{heading}</h3>
      <ul className="mt-[9px] space-y-[6px]">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              prefetch={false}
              className="text-[11px] text-bg/60 hover:text-bg transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
