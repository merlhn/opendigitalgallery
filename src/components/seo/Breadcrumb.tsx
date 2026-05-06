import { Fragment } from "react";
import Link from "next/link";

const SITE_URL = "https://opendigitalgallery.com";

export type BreadcrumbItem = { name: string; href?: string };

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-[12px] text-text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <Fragment key={`${item.name}-${idx}`}>
                {idx > 0 && (
                  <span aria-hidden className="text-text-muted/50">
                    /
                  </span>
                )}
                <li>
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="hover:text-text transition-colors underline decoration-text-muted/30 underline-offset-4 hover:decoration-text"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <span className="text-text font-medium">{item.name}</span>
                  )}
                </li>
              </Fragment>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
