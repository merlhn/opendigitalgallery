"use client";

import { useEffect, useState } from "react";
import { preload } from "react-dom";
import { addToCart, openCart } from "@/lib/cart";
import { CartIcon } from "@/components/cart/CartDrawer";
import { GOOGLE_RATING } from "@/lib/reviews";
import type { Poster, PosterText } from "@/lib/posters";
import { localePath, type Locale } from "@/lib/i18n";
import { posterHeroFile, posterHeroSrcSet } from "@/lib/posters";
import { posterHandoffQuery } from "@/lib/posterHandoff";
import { VARIANT_KIND, VARIANT_PARAM } from "@/lib/merchantSchema";
import EstimatedDelivery from "@/components/EstimatedDelivery";
import PosterPreview3D from "./PosterPreview3D";
import { DEFAULT_FRAME_COLOR, FRAME_FINISHES, preloadWoodImages, woodSwatchUrl } from "./frameFinish";
import { priceLabel } from "@/lib/frames";
import { DIGITAL_PRICE } from "@/lib/printPrices";

// Frame finishes (the four frames of /cerceveler) live in frameFinish.ts;
// names go into the swatch pills and the cart.
const FRAME_PALETTE = FRAME_FINISHES;

// The framed product: a 1 cm moulding around the print, the opening as
// long as the chosen size's long side and in the poster's own proportions,
// 4.2 cm deep. The print sits 2 cm
// back from the frame's front face and the backing board 1.2 cm inside its
// back edge, so the frame reads deep from the front and from behind
// without a thick side. Only the finish is chosen; there is no mat. The
// page opens on the framed product.
const FRAME_MOULDING_CM = 1;
const FRAME_DEPTH_CM = 4.2;
const PRINT_RECESS_CM = 2;
const BOARD_INSET_CM = 1.2;
// The poster is drawn ~48vw wide on phones and tablets and at most ~420px
// on desktop. It is also the WebGL texture, so phones get some headroom
// (66vw) to stay sharp when turned.
const HERO_SIZES = "(max-width: 767px) 66vw, (max-width: 1023px) 50vw, 420px";

// Size buttons on phones, in sixths of the row: five go 3 + 2, four go 2 + 2,
// so no button is left alone on a row.
function phoneSpan(n: number, count: number) {
  if (count === 1) return "col-span-6";
  return count === 3 || (count === 5 && n < 3) ? "col-span-2" : "col-span-3";
}

type ProductType = "digital" | "print" | "framed";

// Reference height for the bare print — the preview fits it to the stage,
// so only the proportions matter; the width follows the source aspect
// ratio (no letterbox, no crop).
const REFERENCE_H = 70; // cm

// UI copy for the customizer chrome (labels, tabs, buttons, notices). The
// poster's editorial text (title/description/alt) arrives pre-localized via
// the `text` prop; this table covers everything else rendered in here.
const UI = {
  tr: {
    rating: `Google'da ${GOOGLE_RATING.score.toLocaleString("tr-TR", { minimumFractionDigits: 1 })} puan • ${GOOGLE_RATING.count} değerlendirme`,
    typeLabel: "Tür",
    typeDigital: "Dijital",
    typePrint: "Baskı",
    typeFramed: "Çerçeveli",
    noticeDigital:
      "Siparişin, posterin yüksek çözünürlüklü dijital dosyasını teslim eder; istediğin boyutta kişisel baskı için 24 saat içinde e-postayla gönderilir.",
    noticeMadeToOrder: "Seçtiğin boyutta, siparişe özel basılır. Sepete ekle ve siparişini WhatsApp'tan tamamla.",
    sizeLabel: "Boyut (cm)",
    framedPriceNote: "Fiyata aynı boyuttaki ahşap çerçeve dahil.",
    digitalPixelsLabel: "Dijital sürüm pikselleri",
    frameColour: "Çerçeve rengi",
    noFrame: "Çerçeve yok",
    noFrameShort: "Yok",
    addToCart: "Sepete ekle",
    seeOnWall: "Duvarında gör",
  },
} as const;

export default function PosterCustomizer({
  poster,
  locale,
  text,
}: {
  poster: Poster;
  locale: Locale;
  text: PosterText;
}) {
  const ui = UI[locale];
  // Fetch the poster early, as the page's main image. Browsers without
  // AVIF skip this hint and find the WebP file in the markup.
  preload(posterHeroFile(poster.slug, 828, "avif"), {
    as: "image",
    type: "image/avif",
    imageSrcSet: posterHeroSrcSet(poster.slug, "avif"),
    imageSizes: HERO_SIZES,
    fetchPriority: "high",
  });
  const [type, setType] = useState<ProductType>("framed");
  const [frameWidth, setFrameWidth] = useState<number>(FRAME_MOULDING_CM);
  const [frameColor, setFrameColor] = useState<string>(DEFAULT_FRAME_COLOR);
  // Print size: 50 × 70 when the poster has it, else its largest.
  const [sizeIndex, setSizeIndex] = useState<number>(() => Math.max(0, poster.sizes.findIndex((s) => s.code === "50x70")));
  const size = poster.sizes[sizeIndex];

  // Source aspect → preview frame proportions. The reference height stays
  // at REFERENCE_H and the width is derived; a landscape poster (Jour de
  // Fête) gets the same frame turned on its side.
  const sourceAspect = poster.digitalPixels.width / poster.digitalPixels.height;
  const REFERENCE_W = REFERENCE_H * sourceAspect;
  const landscape = sourceAspect > 1;

  // A link from a shopping listing names its variant (?urun=baski&boyut=30x40,
  // lib/merchantSchema): open with it picked. Read after mount, since the
  // page itself is static.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const kind = q.get(VARIANT_PARAM.kind);
    const at = poster.sizes.findIndex((s) => s.code === q.get(VARIANT_PARAM.size));
    if (at >= 0) setSizeIndex(at);
    if (kind === VARIANT_KIND.print) {
      setType("print");
      setFrameWidth(0);
    } else if (kind === VARIANT_KIND.framed) {
      setType("framed");
      setFrameWidth(FRAME_MOULDING_CM);
    }
  }, [poster.sizes]);

  // Type switch — Framed is the fixed frame; Digital and
  // Print are bare (no chrome).
  // No-op when the same tab is clicked (preserve any tweaks the user
  // made on the current type).
  const handleTypeChange = (next: ProductType) => {
    if (next === type) return;
    setType(next);
    setFrameWidth(next === "framed" ? FRAME_MOULDING_CM : 0);
  };

  // Outer size in cm: the frame when framed, else the bare print at the
  // reference height. PosterPreview3D fits it to the stage. The frame's
  // opening takes the poster's own proportions at the chosen size's long
  // side, so the whole poster shows and nothing is cropped, as in the
  // framed tiles across the site.
  const framed = frameWidth > 0;
  const openLong = Math.max(size.widthCm, size.heightCm);
  const frameW = (landscape ? openLong : openLong * sourceAspect) + 2 * FRAME_MOULDING_CM;
  const frameH = (landscape ? openLong / sourceAspect : openLong) + 2 * FRAME_MOULDING_CM;
  const outerW = framed ? frameW : REFERENCE_W;
  const outerH = framed ? frameH : REFERENCE_H;

  // Wall designer with this poster at the chosen size and frame.
  const designerHref = `${localePath(locale, "/app")}${posterHandoffQuery({
    slug: poster.slug,
    frameColor,
    frameWidth,
    sizeIndex,
  })}`;
  const price = type === "digital" ? DIGITAL_PRICE : type === "framed" ? size.framedPrice : size.price;

  return (
    // Square media and an info column at 640 : 464, like a product
    // gallery: the poster stays large and the choices sit close to it.
    // On wide screens the square stops growing once it fills the screen's
    // height (with its view strip), and centres in its column.
    <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,640fr)_minmax(0,464fr)] gap-8 lg:gap-16 xl:gap-24 items-start">
      {/* Square 3D stage with a strip of view thumbnails under it. */}
      <div className="lg:sticky lg:top-32 w-full lg:max-w-[calc(100svh-240px)] lg:mx-auto">
          <PosterPreview3D
            artAspect={sourceAspect}
            framed={framed}
            outerW={outerW}
            outerH={outerH}
            mouldingCm={frameWidth}
            depthCm={FRAME_DEPTH_CM}
            recessCm={PRINT_RECESS_CM}
            boardInsetCm={BOARD_INSET_CM}
            frameColor={frameColor}
            label={`${text.title}: döndürmek için sürükle`}
            image={
              // Pre-built AVIF / WebP files (no on-demand resize). It is
              // also the WebGL texture, read from the chosen file.
              <picture className="block h-full w-full">
                <source type="image/avif" srcSet={posterHeroSrcSet(poster.slug, "avif")} sizes={HERO_SIZES} />
                <source type="image/webp" srcSet={posterHeroSrcSet(poster.slug, "webp")} sizes={HERO_SIZES} />
                {/* eslint-disable-next-line @next/next/no-img-element -- static pre-built files */}
                <img
                  src={posterHeroFile(poster.slug, 828, "webp")}
                  alt={text.alt}
                  width={1000}
                  height={1500}
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  // Framed: fills the opening, like the 3D print.
                  className={`w-full h-full block ${framed ? "object-cover" : "object-contain"}`}
                />
              </picture>
            }
          />
      </div>

      <aside>
        {/* One line of real proof above the name. */}
        <p className="text-[13px] text-accent">{ui.rating}</p>
        <h1 className="display mt-1 text-[39px] md:text-[47px] leading-[1]">
          {/* A work with a Turkish name leads with it; the original title
              follows in parentheses on a smaller line of the same H1. */}
          {text.knownAs && text.knownAs !== text.title ? (
            <>
              {text.knownAs}{" "}
              <span className="block mt-2 text-[17px] md:text-[19px] leading-snug tracking-[-0.01em] text-text/65">({text.title})</span>
            </>
          ) : (
            text.title
          )}
        </h1>
        <p className="mt-3 text-[15px] leading-[1.55] text-text">
          {text.description}
        </p>
        {/* Digital has one price; Print and Framed are priced by size. */}
        <p className="mt-5 text-[28px] font-medium tracking-[-0.02em] tabular-nums" aria-live="polite">
          {priceLabel(price)}
        </p>

        <ControlBlock label={ui.typeLabel} className="mt-6">
          <div className="grid grid-cols-3 gap-2">
            <TypeTab
              active={type === "digital"}
              onClick={() => handleTypeChange("digital")}
              label={ui.typeDigital}
            />
            <TypeTab
              active={type === "print"}
              onClick={() => handleTypeChange("print")}
              label={ui.typePrint}
            />
            <TypeTab
              active={type === "framed"}
              onClick={() => handleTypeChange("framed")}
              label={ui.typeFramed}
            />
          </div>
          {/* Same box for every type; only the message changes — Digital
              states the delivery promise, Print and Framed say they are made
              to order and finished over WhatsApp. */}
          <p className="mt-2 flex items-start gap-2.5 rounded-[12px] border border-border px-4 py-2.5 text-[13px] leading-[1.45] text-text/80">
            <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 9v4.5M10 6.4v.1" />
            </svg>
            {type === "digital" ? ui.noticeDigital : ui.noticeMadeToOrder}
          </p>
        </ControlBlock>

        {/* Digital shows the master file's pixel size; Print and Framed
            pick one of the poster's print sizes, each with its price. */}
        {type === "digital" && (
          <div className="mt-5 flex items-baseline justify-between gap-4">
            <p className="text-[16px] font-medium tracking-[-0.03em]">{ui.digitalPixelsLabel}</p>
            <p className="text-[16px] tabular-nums">
              {poster.digitalPixels.width.toLocaleString()} × {poster.digitalPixels.height.toLocaleString()} px
            </p>
          </div>
        )}

        {type !== "digital" && (
          <ControlBlock label={ui.sizeLabel} labelClassName="text-[16px]" className="mt-5">
            {/* Phones: at most three a row (phoneSpan), so size and price
                stay readable. One row from sm up. */}
            <div className="grid grid-cols-6 gap-2 sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none">
              {/* Smallest first, as on the frame pages; i stays the index
                  into poster.sizes (largest first). */}
              {poster.sizes.map((s, i) => ({ s, i })).reverse().map(({ s, i }, n) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setSizeIndex(i)}
                  aria-pressed={i === sizeIndex}
                  aria-label={`${s.label}, ${priceLabel(type === "framed" ? s.framedPrice : s.price)}`}
                  className={`rounded-[12px] px-1 py-3 text-center transition-colors sm:col-span-1 ${
                    phoneSpan(n, poster.sizes.length)
                  } ${
                    i === sizeIndex ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
                  }`}
                >
                  <span className="block text-[16px] sm:text-[15px] leading-tight font-medium whitespace-nowrap">{s.widthCm} × {s.heightCm}</span>
                  <span className={`mt-1 block text-[14px] sm:text-[13px] leading-tight tabular-nums whitespace-nowrap ${i === sizeIndex ? "text-white/70" : "text-text/60"}`}>
                    {priceLabel(type === "framed" ? s.framedPrice : s.price)}
                  </span>
                </button>
              ))}
            </div>
            {type === "framed" && <p className="mt-2 text-[13px] text-text/60">{ui.framedPriceNote}</p>}
          </ControlBlock>
        )}

        {/* Frame finish. A colour pick implies a framed product and flips
            the type to Framed; "none" goes back to Print. The frame comes
            in the chosen size. */}
        <ControlBlock label={ui.frameColour} labelClassName="text-[16px]" className="mt-5">
          {/* One row on every screen: on phones the pills share the width
              in proportion to their labels, so five fit side by side. */}
          <div
            className="flex items-center gap-1 sm:gap-1.5 [&>button]:flex-auto sm:[&>button]:flex-none"
            // The full wood tiles (for the 3D frame) load when the visitor
            // reaches for the colours, not with the page.
            onPointerEnter={preloadWoodImages}
            onFocusCapture={preloadWoodImages}
            onTouchStart={preloadWoodImages}
          >
            <NonePill
              active={frameWidth === 0}
              onClick={() => {
                setFrameWidth(0);
                if (type === "framed") setType("print");
              }}
              label={ui.noFrame}
              shortLabel={ui.noFrameShort}
            />
            {FRAME_PALETTE.map((color) => (
              <FinishPill
                key={color.hex}
                color={color.hex}
                texture={woodSwatchUrl(color)}
                name={color.name}
                selected={
                  frameWidth > 0 &&
                  frameColor.toUpperCase() === color.hex.toUpperCase()
                }
                onClick={() => {
                  setFrameColor(color.hex);
                  setFrameWidth(FRAME_MOULDING_CM);
                  if (type !== "framed") setType("framed");
                }}
              />
            ))}
          </div>
        </ControlBlock>

        {/* Print and Framed are made to order and shipped. */}
        {type !== "digital" && <EstimatedDelivery className="mt-5" />}

        {/* Stacked full width: side by side, the narrow column squeezed the
            labels and their icons. */}
        <div className="mt-6 grid grid-cols-1 gap-2">
          {/* Adds this choice to the cart and opens it; the order itself
              is sent from the cart over WhatsApp. */}
          <button
            type="button"
            onClick={() => {
              addToCart({
                slug: poster.slug,
                type,
                size: type === "digital" ? undefined : size.code,
                frameColor: framed ? frameColor : undefined,
              });
              openCart();
            }}
            className="btn-pill btn-accent h-[52px] w-full px-4 text-[16px] font-normal gap-2"
          >
            <CartIcon className="h-[18px] w-[18px] shrink-0" />
            {ui.addToCart}
          </button>
          {/* Opens the wall designer in a new tab. It needs a tablet or
              desktop screen, so phones don't get it. */}
          <div className="hidden md:block">
            <a
              href={designerHref}
              target="_blank"
              rel="noopener"
              className="btn-pill btn-outline h-[52px] w-full px-4 text-[16px] font-normal gap-2"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="1.5" />
                <rect x="8" y="6.5" width="8" height="11" />
              </svg>
              {ui.seeOnWall}
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ----------------------------- subcomponents ------------------------------ */

// Section label + control, in the reference's 20px "Quantity:" style.
function ControlBlock({
  label,
  children,
  className,
  labelClassName = "text-[18px]",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
  labelClassName?: string;
}) {
  return (
    <div className={className ?? "mt-5"}>
      <p className={`${labelClassName} font-medium tracking-[-0.03em]`}>
        {label}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

// Option card: grey 16px card, accent ring when chosen.
function TypeTab({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`w-full min-h-[64px] rounded-[16px] bg-card px-2 py-2.5 flex items-center justify-center text-center transition-shadow ${
        active ? "ring-2 ring-inset ring-accent" : "hover:ring-1 hover:ring-inset hover:ring-text/20"
      }`}
    >
      <span className="text-[16px] leading-tight">{label}</span>
    </button>
  );
}

// Same chip style as the request forms (formParts Chips).
function pillClass(active: boolean): string {
  return `h-9 rounded-full px-2 min-[360px]:px-2.5 sm:px-4 text-[13px] sm:text-[14px] font-medium whitespace-nowrap transition-colors inline-flex items-center justify-center ${
    active ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
  }`;
}

function NonePill({
  active,
  onClick,
  label,
  shortLabel,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  shortLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={pillClass(active)}
    >
      {/* Phones get the short form so the five pills fit in one row. */}
      <span className="max-sm:hidden">{label}</span>
      <span aria-hidden="true" className="hidden max-sm:inline">{shortLabel}</span>
    </button>
  );
}

// A frame finish as a named pill, with a dot of its colour.
// The swatch shows the frame's own wood tile (the 3D frame's texture), so
// it reads exactly like the frame; the flat colour shows while it loads.
function FinishPill({
  color,
  texture,
  name,
  selected,
  onClick,
}: {
  color: string;
  texture?: string;
  name: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected} className={`${pillClass(selected)} gap-1.5 sm:gap-2 sm:pl-3`}>
      <span
        aria-hidden="true"
        className={`h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 rounded-full ring-1 ${selected ? "ring-white/50" : "ring-black/15"}`}
        style={{ backgroundColor: color, backgroundImage: texture ? `url(${texture})` : undefined, backgroundSize: "100% 100%" }}
      />
      {name}
    </button>
  );
}
