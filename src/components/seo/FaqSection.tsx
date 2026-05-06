import { Fragment } from "react";

export type FaqItem = { question: string; answer: string };

export default function FaqSection({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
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
    </>
  );
}
