import type { Detail } from "@/lib/productInfo";

// "Ürün detayları": the bulleted card under a product (poster pages, frame
// pages). The facts themselves come from each page and lib/productInfo.
export default function ProductDetails({ details }: { details: Detail[] }) {
  return (
    <section className="mt-section" aria-labelledby="product-details">
      <h2 id="product-details" className="display text-balance text-[32px] md:text-[56px]">
        Ürün detayları
      </h2>
      {/* Spans the same width as the product section above; two columns
          on wide screens keep the lines a readable length. */}
      <div className="mt-head rounded-[20px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),0_18px_44px_-14px_rgba(0,0,0,0.14)] px-4 py-6 sm:px-6 md:px-10 md:py-10">
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3.5 md:gap-y-4">
          {details.map((d) => (
            <li key={d.title} className="flex gap-3 text-[15px] leading-relaxed">
              <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-text" />
              <p className="text-text/70">
                <span className="font-semibold text-text">{d.title}:</span> {d.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
