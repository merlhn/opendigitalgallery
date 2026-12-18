import fs from "node:fs";
import path from "node:path";
import type { LifestyleSlot } from "./lifestyle";

// Server only (reads the filesystem at render/build time). A slot's photo
// comes as a day/night pair: <name>-gunduz.webp and <name>-gece.webp under
// public/lifestyle. A plain <name>.webp counts as the day photo. Null while
// no day photo exists.
export type LifestyleSrcs = { day: string; night: string | null };

export function lifestyleSrcs(slot: LifestyleSlot): LifestyleSrcs | null {
  const base = slot.file.replace(/\.webp$/, "");
  const exists = (f: string) => fs.existsSync(path.join(process.cwd(), "public", "lifestyle", f));
  const day = exists(`${base}-gunduz.webp`) ? `${base}-gunduz.webp` : exists(slot.file) ? slot.file : null;
  if (!day) return null;
  const night = exists(`${base}-gece.webp`) ? `${base}-gece.webp` : null;
  return { day: `/lifestyle/${day}`, night: night ? `/lifestyle/${night}` : null };
}

/** The day photo's URL, for share images and the like. */
export const lifestyleSrc = (slot: LifestyleSlot): string | null => lifestyleSrcs(slot)?.day ?? null;
