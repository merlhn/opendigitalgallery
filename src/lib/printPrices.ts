// Poster prices (TL): the digital file, and prints by size. Every poster is printed at some of
// these five sizes (which ones: posterPrintSizes.ts). A framed poster is
// the print plus the /cerceveler frame of the same size, so its price is
// the two added up.

import { FRAME_SIZES } from "./frames";

export type PrintSizeCode = "21x30" | "30x40" | "40x50" | "50x70" | "60x90";

/** The digital file, the same for every poster. */
export const DIGITAL_PRICE = 350;

/** Print prices, smallest size first. */
export const PRINT_PRICES: Record<PrintSizeCode, number> = {
  "21x30": 790,
  "30x40": 945,
  "40x50": 1350,
  "50x70": 1995,
  "60x90": 3900,
};

/** Short and long side (cm) of a size code. */
export function printSizeCm(code: PrintSizeCode): { short: number; long: number } {
  const [short, long] = code.split("x").map(Number);
  return { short, long };
}

/** The print plus the frame of the same size. */
export function framedPrice(code: PrintSizeCode): number {
  const { short, long } = printSizeCm(code);
  const frame = FRAME_SIZES.find((f) => f.w === short && f.h === long);
  if (!frame) throw new Error(`printPrices.ts: no frame for ${code}`);
  return PRINT_PRICES[code] + frame.price;
}
