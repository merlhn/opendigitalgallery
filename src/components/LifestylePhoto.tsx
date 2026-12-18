import DayNightImage from "@/components/DayNightImage";
import { lifestyleSrcs } from "@/lib/lifestyle.server";
import type { Aspect, LifestyleSlot } from "@/lib/lifestyle";

// A lifestyle photo slot (lib/lifestyle.ts). With the files in place it is
// the photo (day, and the night version after dark), cropped to `aspect`
// (the slot's own unless overridden). Without them: in development a
// labelled placeholder that says which files go here and what they should
// show; in production the `fallback`, or nothing.
export default function LifestylePhoto({
  slot,
  aspect,
  sizes,
  priority,
  className = "",
  fallback = null,
}: {
  slot: LifestyleSlot;
  aspect?: Aspect;
  sizes: string;
  priority?: boolean;
  className?: string;
  fallback?: React.ReactNode;
}) {
  const srcs = lifestyleSrcs(slot);
  const ratio = (aspect ?? slot.aspect).replace("/", " / ");
  if (srcs) {
    return (
      <div className={`relative overflow-hidden rounded-[16px] bg-card ${className}`} style={{ aspectRatio: ratio }}>
        <DayNightImage day={srcs.day} night={srcs.night} alt={slot.alt} sizes={sizes} priority={priority} />
      </div>
    );
  }
  if (process.env.NODE_ENV === "production") return <>{fallback}</>;
  return (
    <div
      className={`relative overflow-hidden rounded-[16px] bg-card ring-1 ring-inset ring-dashed ring-text/20 grid place-items-center p-6 text-center ${className}`}
      style={{ aspectRatio: ratio }}
      aria-hidden="true"
    >
      <div className="max-w-[420px]">
        <p className="text-[11px] uppercase tracking-[0.08em] text-text/45">Mekân fotoğrafı · {aspect ?? slot.aspect}</p>
        <p className="mt-1.5 text-[13px] font-medium text-text/70 break-all">lifestyle/{slot.file.replace(/\.webp$/, "")}-gunduz.webp · -gece.webp</p>
        <p className="mt-2 text-[12px] leading-[1.5] text-text/50">{slot.brief}</p>
      </div>
    </div>
  );
}
