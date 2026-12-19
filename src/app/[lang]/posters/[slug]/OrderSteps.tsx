// "Sipariş nasıl ilerler" on every poster page, under the product details.
// Type only, one hairline row per step, like the steps on /app. No delivery
// times here: those live in lib/productInfo.

const STEPS: { title: string; body: string }[] = [
  { title: "Sepete ekle", body: "Türü, boyutu ve çerçeve rengini seçip posteri sepete ekle." },
  {
    title: "WhatsApp'ta onayla",
    body: "Sepetin tek mesaj olarak WhatsApp'a gider; ödemeyi ve teslimatı orada konuşuruz.",
  },
  { title: "Kapına gelsin", body: "Posterin basılı ya da çerçeveli olarak kapına gelir, kargo ücretsiz. Dijital dosya e-postana gönderilir." },
];

export default function OrderSteps() {
  return (
    <section className="mt-section" aria-labelledby="order-steps">
      <h2 id="order-steps" className="display text-balance text-[32px] md:text-[56px]">
        Sipariş nasıl ilerler
      </h2>
      <ol className="mt-head border-t border-text/10">
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            className="grid gap-x-6 gap-y-1 py-4 border-b border-text/10 grid-cols-[1.5rem_1fr] md:grid-cols-[1.5rem_minmax(0,14rem)_1fr] text-[15px] leading-relaxed"
          >
            <span aria-hidden="true" className="text-text/55 tabular-nums">{i + 1}</span>
            <h3 className="font-semibold">{step.title}</h3>
            <p className="col-start-2 md:col-start-3 text-text/70">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
