"use client";

// Form building blocks shared by the WhatsApp order pages (/ozel-istek,
// /fotografini-bastir): chip radio groups, labelled fields and the FAQ band.

export const inputClass =
  "w-full h-12 rounded-[14px] bg-card px-4 text-[16px] outline-none ring-1 ring-transparent focus:ring-accent transition-shadow placeholder:text-text/40";

export function Chips({
  name,
  options,
  value,
  onChange,
  swatches,
}: {
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  // Optional colour dot shown before an option's label (keyed by option).
  swatches?: Record<string, string>;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = value === o;
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o)}
            className={`h-10 rounded-full px-4 text-[14px] font-medium transition-colors inline-flex items-center gap-2 ${
              active ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
            }`}
          >
            {swatches?.[o] && (
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-full ring-1 ring-black/10"
                style={{ background: swatches[o] }}
              />
            )}
            {o}
          </button>
        );
      })}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[15px] font-medium">{label}</span>
        {hint && <span className="text-[13px] text-text/50">{hint}</span>}
      </div>
      <div className="mt-2.5">{children}</div>
    </div>
  );
}

export function FaqSection({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mt-20 md:mt-28 bg-card py-20 md:py-28">
      <h2 className="display text-center text-[32px] md:text-[56px]">Sıkça sorulan sorular</h2>
      <div className="mt-12 max-w-[896px] mx-auto px-4 flex flex-col gap-5">
        {items.map(({ q, a }) => (
          <details key={q} className="faq group rounded-[24px] bg-white">
            <summary className="flex items-center justify-between gap-6 cursor-pointer px-6 py-[26px] text-[16px] md:text-[18px] font-semibold tracking-[-0.01em]">
              {q}
              <svg viewBox="0 0 16 16" className="faq-chevron h-4 w-4 shrink-0 text-accent transition-transform" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 6l4.5 4.5L12.5 6" />
              </svg>
            </summary>
            <p className="px-6 pb-6 -mt-1 text-[16px] leading-relaxed text-text/80 max-w-[760px]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
