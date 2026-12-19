import LinkLine from "@/components/seo/LinkLine";
import type { Locale } from "@/lib/i18n";
import { getPoster, localizedPoster } from "@/lib/posters";
import type { PosterStory as Story } from "@/lib/posterStories";

// "Poster hakkında": the long read of a product page (lib/posterStories),
// between the buy block and the product details. Type only, no card: the
// künye as one line, the paragraphs in two columns on wide screens, then
// the posters that go with this one.
export default function PosterStory({ story, locale }: { story: Story; locale: Locale }) {
  const pairs = story.pairs.flatMap((slug) => {
    const p = getPoster(slug);
    return p ? [{ href: `/posters/${slug}`, label: localizedPoster(p, locale).title }] : [];
  });
  return (
    <section className="mt-section" aria-labelledby="poster-story">
      <h2 id="poster-story" className="display text-balance text-[32px] md:text-[56px]">
        Poster hakkında
      </h2>
      <dl className="mt-head flex flex-wrap gap-x-8 gap-y-2 border-y border-text/10 py-4 text-[14px] md:text-[15px]">
        {story.kunye.map(([label, value]) => (
          <div key={label} className="flex gap-2">
            <dt className="text-text/55">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 md:mt-8 md:columns-2 gap-x-12 text-[15px] md:text-[16px] leading-[1.65] text-text/80">
        {story.paragraphs.map((p) => (
          <p key={p.slice(0, 40)} className="mb-4 break-inside-avoid">
            {p}
          </p>
        ))}
      </div>
      <LinkLine label="Bu posterle iyi gider" links={pairs} locale={locale} className="mt-2" />
    </section>
  );
}
