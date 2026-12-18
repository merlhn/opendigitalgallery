"use client";

import { addToCart, openCart } from "@/lib/cart";
import type { PrintSizeCode } from "@/lib/printPrices";

// "Sepete ekle" on a poster card. It lies over the card's picture, in its
// bottom right corner, and shows when the pointer is on the card; touch
// screens have no hover, so there it is always visible, and on phones it is
// a quarter smaller so it covers less of the poster. The card itself is
// a link, so this is its sibling: the card's <li> needs `group relative`,
// and `landscape` must match the picture's shape (4:5, or 5:4 landscape).
//
// One click adds the poster as a print (50 × 70 cm, or its largest size when
// it is not sold at 50 × 70) and opens the cart, where the line can be seen.
export default function QuickAddButton({ slug, title, sizes, landscape = false }: {
  slug: string;
  title: string;
  /** The poster's print sizes. */
  sizes: PrintSizeCode[];
  landscape?: boolean;
}) {
  const size = sizes.includes("50x70") ? "50x70" : sizes[0];
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 ${landscape ? "aspect-[5/4]" : "aspect-[4/5]"}`}>
      <button
        type="button"
        aria-label={`${title}: sepete ekle`}
        onClick={() => {
          addToCart({ slug, type: "print", size });
          openCart();
        }}
        className="pointer-events-auto absolute bottom-2 right-2 md:bottom-2.5 md:right-2.5 inline-flex h-[27px] md:h-9 items-center gap-1 md:gap-1.5 rounded-full bg-white px-[9px] md:px-3 text-[10px] md:text-[13px] font-medium text-text shadow-[0_6px_18px_-6px_rgba(10,10,10,0.35)] transition-[opacity,background-color,color] hover:bg-text hover:text-white focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 group-hover:opacity-100"
      >
        {/* A bag with a plus. */}
        <svg aria-hidden viewBox="0 0 20 20" className="h-[13px] w-[13px] md:h-[17px] md:w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.5 17H5.2a1.5 1.5 0 0 1-1.5-1.7l1-8A1.5 1.5 0 0 1 6.2 6h7.6a1.5 1.5 0 0 1 1.5 1.3l.3 2.4" />
          <path d="M7.5 8V5.5a2.5 2.5 0 0 1 5 0V8" />
          <path d="M15 12.5v5M12.5 15h5" />
        </svg>
        Ekle
      </button>
    </div>
  );
}
