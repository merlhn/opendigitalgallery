import { preload } from "react-dom";
import { posterHeroFile, posterHeroSrcSet, posterTileSrcSet } from "@/lib/posters";

// A poster's image from its pre-built AVIF / WebP files (lib/posterVariants),
// filling its positioned parent. They are static files on the CDN, so the
// first visitor doesn't wait for a resize as with next/image.
//
// Loads lazily. `priority` is for the page's main image: it is preloaded.
// `eager` is for images on the first screen that aren't the main one.
export default function PosterPicture({
  slug,
  kind = "tile",
  alt,
  sizes,
  priority = false,
  eager = false,
  fetchPriority,
  className = "absolute inset-0 h-full w-full object-cover",
  style,
  width,
  height,
}: {
  slug: string;
  /** "tile": cards and thumbnails. "hero": page-wide art. */
  kind?: "tile" | "hero";
  alt: string;
  sizes: string;
  priority?: boolean;
  eager?: boolean;
  fetchPriority?: "high" | "low";
  className?: string;
  style?: React.CSSProperties;
  width?: number;
  height?: number;
}) {
  const srcSet = kind === "tile" ? posterTileSrcSet : posterHeroSrcSet;
  const avif = srcSet(slug, "avif");
  const fallback = posterHeroFile(slug, kind === "tile" ? 640 : 828, "webp");
  if (priority) {
    // Browsers without AVIF skip this hint and find the WebP in the markup.
    preload(fallback, { as: "image", type: "image/avif", imageSrcSet: avif, imageSizes: sizes, fetchPriority: "high" });
  }
  return (
    <picture>
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(slug, "webp")} sizes={sizes} />
      {/* loading comes before src: some browsers start the request at src. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- static pre-built files */}
      <img
        loading={priority || eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : fetchPriority}
        decoding="async"
        src={fallback}
        alt={alt}
        width={width}
        height={height}
        draggable={false}
        className={`text-transparent ${className}`}
        style={style}
      />
    </picture>
  );
}
