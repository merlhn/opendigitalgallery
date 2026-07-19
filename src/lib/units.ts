// Display-unit helpers. The wall model is ALWAYS cm internally — every
// item/wall dimension in the store stays metric. The user-facing unit
// ("cm" | "in") only affects formatting and input parsing at the UI edge.

export type Unit = "cm" | "in" | "ft";

export const CM_PER_IN = 2.54;
export const CM_PER_FT = 30.48;

function cmPerUnit(unit: Unit): number {
  return unit === "cm" ? 1 : unit === "in" ? CM_PER_IN : CM_PER_FT;
}

// cm → display-unit numeric value (unrounded).
export function cmToUnit(cm: number, unit: Unit): number {
  return cm / cmPerUnit(unit);
}

// Display-unit numeric value (as typed by the user) → cm for the store.
export function unitToCm(value: number, unit: Unit): number {
  return value * cmPerUnit(unit);
}

// Numeric display value: whole cm, inches to 1 decimal, feet to 2
// decimals (a foot is coarse — 0.1 ft is already 3 cm). Trailing zeros
// drop naturally since this returns a number ("24", not "24.0").
export function displayValue(cm: number, unit: Unit): number {
  if (unit === "cm") return Math.round(cm);
  const scale = unit === "in" ? 10 : 100;
  return Math.round(cmToUnit(cm, unit) * scale) / scale;
}

// "100 cm" / "39.4 in" — value + unit suffix.
export function formatLength(cm: number, unit: Unit): string {
  return `${displayValue(cm, unit)} ${unit}`;
}
