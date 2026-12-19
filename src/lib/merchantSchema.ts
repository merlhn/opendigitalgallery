// Shipping facts for the Product schema and the Merchant Center feed, from
// the same numbers the product pages print (lib/productInfo), so the pages
// and the structured data cannot disagree.
import { PREP_DAYS, SHIPPING_DAYS } from "@/lib/productInfo";

/** Shipping inside Turkey costs nothing (decided 18 December 2026). */
export const SHIPPING_PRICE_TRY = 0;

/**
 * No returns (decided 18 December 2026): an order damaged or lost in
 * transit is replaced, nothing is taken back.
 */
export const RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "TR",
  returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
} as const;

export const SHIPPING_DETAILS = {
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: SHIPPING_PRICE_TRY, currency: "TRY" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "TR" },
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    // Made to order: up to PREP_DAYS before it ships, then the courier.
    handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: PREP_DAYS, unitCode: "DAY" },
    transitTime: { "@type": "QuantitativeValue", minValue: SHIPPING_DAYS.tr[0], maxValue: SHIPPING_DAYS.tr[1], unitCode: "DAY" },
  },
} as const;

/* ------------------------------ variant links ----------------------------- */

// A product page sells several variants (print or framed, five sizes). The
// feed and the Offer schema give each its own address, the page's URL plus
// these parameters, and the page opens with that variant picked, so the
// price a shopper lands on is the price in the listing. The canonical URL
// stays the bare page.
export const VARIANT_PARAM = { kind: "urun", size: "boyut" } as const;
export const VARIANT_KIND = { print: "baski", framed: "cerceveli" } as const;

/** "?urun=baski&boyut=50x70" */
export const posterVariantQuery = (kind: keyof typeof VARIANT_KIND, sizeCode: string) =>
  `?${VARIANT_PARAM.kind}=${VARIANT_KIND[kind]}&${VARIANT_PARAM.size}=${sizeCode}`;

/** "?boyut=50x70" (frame pages: the size only). */
export const frameVariantQuery = (w: number, h: number) => `?${VARIANT_PARAM.size}=${w}x${h}`;
