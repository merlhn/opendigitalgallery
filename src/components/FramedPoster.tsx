import PosterPicture from "@/components/PosterPicture";
import { getPoster, posterAlt } from "@/lib/posters";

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
  eager,
  className = "",
  portrait = "h-[80%]",
  landscape = "w-[84%]",
}: {
  slug: string;
  /** Left out: the poster's own alt text. "" marks the image as decoration. */
  alt?: string;
  sizes: string;
  /** On the first screen: load at once, ahead of the rest. */
  eager?: boolean;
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
      <PosterPicture slug={slug} alt={alt ?? posterAlt(slug)} sizes={sizes} eager={eager} fetchPriority={eager ? "high" : undefined} />
    </span>
  );
}
