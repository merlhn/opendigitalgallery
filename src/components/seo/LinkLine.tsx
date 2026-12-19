import { Fragment } from "react";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";

export type PageLink = { href: string; label: string };

// One line of in-text links to neighbouring pages ("Benzer sayfalar: a, b,
// c."), the way the category pages close their copy. Search engines follow
// these the same as any link; visitors get the next page to read.
export default function LinkLine({
  label,
  links,
  locale,
  className = "",
}: {
  label: string;
  links: PageLink[];
  locale: Locale;
  className?: string;
}) {
  if (links.length === 0) return null;
  return (
    <p className={`text-[14px] leading-[1.65] text-text/65 ${className}`}>
      {label}:{" "}
      {links.map((l, idx) => (
        <Fragment key={l.href}>
          {idx > 0 && ", "}
          <Link
            href={localePath(locale, l.href)}
            className="text-text underline decoration-text/30 underline-offset-4 hover:decoration-text"
          >
            {l.label}
          </Link>
        </Fragment>
      ))}
      .
    </p>
  );
}
