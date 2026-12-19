import { preload } from "react-dom";
import { HOME_HERO, HOME_HERO_WIDTHS } from "@/lib/posterVariants";

const SIZES = "(min-width: 768px) 50vw, 100vw";
const srcSet = (format: "avif" | "webp") => HOME_HERO_WIDTHS.map((w) => `/hero/${HOME_HERO}-${w}.${format} ${w}w`).join(", ");
const FALLBACK = `/hero/${HOME_HERO}-828.webp`;

// The home page's main photo, from pre-built files (npm run image-variants)
// and preloaded, so it shows as early as it can.
export default function HomeHeroPhoto({ alt }: { alt: string }) {
  preload(FALLBACK, { as: "image", type: "image/avif", imageSrcSet: srcSet("avif"), imageSizes: SIZES, fetchPriority: "high" });
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={SIZES} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={SIZES} />
      {/* eslint-disable-next-line @next/next/no-img-element -- static pre-built files */}
      <img
        src={FALLBACK}
        alt={alt}
        fetchPriority="high"
        decoding="async"
        // Keeps the top of the frame in view.
        style={{ objectPosition: "50% 26%" }}
        className="absolute inset-0 h-full w-full object-cover text-transparent"
      />
    </picture>
  );
}
