// Poster sets (/set-olustur): pick 2 to 5 posters, the set's discount
// grows with its size. The discount is taken off the print and the
// digital file; a frame is always full price.

import { FRAME_SIZES } from "./frames";
import { DIGITAL_PRICE, PRINT_PRICES, printSizeCm, type PrintSizeCode } from "./printPrices";

export const BUNDLE_TIERS = [
  { size: 2, percent: 10 },
  { size: 3, percent: 15 },
  { size: 4, percent: 20 },
  { size: 5, percent: 25 },
] as const;

export const BUNDLE_MIN = BUNDLE_TIERS[0].size;
export const BUNDLE_MAX = BUNDLE_TIERS[BUNDLE_TIERS.length - 1].size;

export const bundlePercent = (size: number) => BUNDLE_TIERS.find((t) => t.size === size)?.percent ?? 0;

export type BundleType = "digital" | "print" | "framed";

export type BundleLine = {
  slug: string;
  type: BundleType;
  /** Print size; unused for the digital file. */
  size: PrintSizeCode;
  /** Frame finish hex; used when framed. */
  frameColor: string;
};

const framePrice = (code: PrintSizeCode) => {
  const { short, long } = printSizeCm(code);
  return FRAME_SIZES.find((f) => f.w === short && f.h === long)?.price ?? 0;
};

/** A line's list price and its price in a set with `percent` off. */
export function bundleLinePrice(line: Pick<BundleLine, "type" | "size">, percent: number) {
  const discounted = line.type === "digital" ? DIGITAL_PRICE : PRINT_PRICES[line.size];
  const frame = line.type === "framed" ? framePrice(line.size) : 0;
  return {
    list: discounted + frame,
    now: Math.round(discounted * (1 - percent / 100)) + frame,
    frame,
  };
}
