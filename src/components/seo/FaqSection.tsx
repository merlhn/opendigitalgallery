import { Fragment } from "react";

export type FaqItem = { question: string; answer: string };

// Renders a visible Q&A section only. The FAQPage JSON-LD was removed —
// Google deprecated FAQ rich results in May 2026, so the markup no longer
// earns any search treatment. The questions stay as on-page content.
export default function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section className="mt-16">
      <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
        Frequently asked
      </h2>
      <dl className="mt-6 divide-y divide-border border-t border-border">
        {items.map((item, idx) => (
          <Fragment key={idx}>
            <div className="py-5">
              <dt className="text-[16px] font-bold text-text leading-snug">
                {item.question}
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-text/85">
                {item.answer}
              </dd>
            </div>
          </Fragment>
        ))}
      </dl>
    </section>
  );
}
