import LinkLine, { type PageLink } from "@/components/seo/LinkLine";
import type { Locale } from "@/lib/i18n";

// The closing line of a page: links to the pages a visitor is likely to
// want next. Sits above the footer, full width like the rest of the page.
export default function RelatedPages({
  links,
  label = "İlgili sayfalar",
  locale = "tr",
}: {
  links: PageLink[];
  label?: string;
  locale?: Locale;
}) {
  return (
    <nav aria-label={label} className="site-container pt-section pb-section">
      <div className="border-t border-text/10 pt-6">
        <LinkLine label={label} links={links} locale={locale} />
      </div>
    </nav>
  );
}
