import Image from "next/image";
import { getPoster, posterAlt, posterImage } from "@/lib/posters";

// A poster shown in the black frame of the framed product, drawn like the
// product page's 3D preview: a 1 cm moulding around a 50 × 70 cm print (2 %
// of the sheet's shorter side) in the black frame colour (#292929, lib/frames.ts), and the shadow the mouldings
// cast on the print set back behind them. The frame sits outside the
// sheet, so the whole poster stays visible. Styles: .poster-frame in
// globals.css.
//
// The box is sized by `portrait` or `landscape` (a height or a width; the
// poster's own aspect ratio gives the other side). `className` carries the
// rest (shadow, hover).
export default function FramedPoster({
  slug,
  alt,
  sizes,
  quality,
  className = "",
  portrait = "h-[80%]",
  landscape = "w-[84%]",
}: {
  slug: string;
  /** Left out: the poster's own alt text. "" marks the image as decoration. */
  alt?: string;
  sizes: string;
  quality?: number;
  className?: string;
  portrait?: string;
  landscape?: string;
}) {
  const px = getPoster(slug)?.digitalPixels ?? { width: 2, height: 3 };
  return (
    <span
      className={`poster-frame ${px.width > px.height ? landscape : portrait} ${className}`}
      style={{ aspectRatio: `${px.width} / ${px.height}` }}
    >
      <Image src={posterImage(slug, "tile")} alt={alt ?? posterAlt(slug)} fill sizes={sizes} quality={quality} draggable={false} className="object-cover" />
    </span>
  );
}
