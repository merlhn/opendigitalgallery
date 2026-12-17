"use client";

import { useState } from "react";
import { preload } from "react-dom";
import { addToCart, openCart } from "@/lib/cart";
import { CartIcon } from "@/components/cart/CartDrawer";
import { GOOGLE_RATING } from "@/lib/reviews";
import type { Poster, PosterText } from "@/lib/posters";
import { localePath, type Locale } from "@/lib/i18n";
import { posterHeroFile, posterHeroSrcSet } from "@/lib/posters";
import { posterHandoffQuery } from "@/lib/posterHandoff";
import EstimatedDelivery from "@/components/EstimatedDelivery";
import PosterPreview3D from "./PosterPreview3D";
import { DEFAULT_FRAME_COLOR, FRAME_FINISHES, FRAME_OUTER_H_CM, FRAME_OUTER_W_CM } from "./frameFinish";

// Frame finishes (light brown oak, walnut, black) live in frameFinish.ts;
// names go into the swatch pills and the cart.
const FRAME_PALETTE = FRAME_FINISHES;

// The framed product is one fixed frame: 52 × 72 cm outside, a 1 cm
// moulding around a 50 × 70 cm print, 4.2 cm deep, with the print set 1 cm
// back from the frame's front face. Only the finish is chosen; there is
// no mat.
const FRAME_MOULDING_CM = 1;
const FRAME_DEPTH_CM = 4.2;
const PRINT_RECESS_CM = 1;
// The poster is drawn ~48vw wide on phones and tablets and at most ~420px
// on desktop. It is also the WebGL texture, so phones get some headroom
// (66vw) to stay sharp when turned.
const HERO_SIZES = "(max-width: 767px) 66vw, (max-width: 1023px) 50vw, 420px";

type ProductType = "digital" | "print" | "framed";

// Reference height — the preview pane anchors every poster at this cm
// height; the width is derived from the source aspect ratio so the
// frame's proportions always match the artwork (no letterbox, no crop).
// Size pills capture order intent only — toggling between 60 × 90 and
// 40 × 60 doesn't change the on-screen scale.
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
    availableNow: "Hemen mevcut",
    comingSoon: "Yakında",
    noticeDigital:
      "Siparişin, posterin yüksek çözünürlüklü dijital dosyasını teslim eder; istediğin boyutta kişisel baskı için 24 saat içinde e-postayla gönderilir.",
    noticeInquiry:
      "Yalnızca talep üzerine. Yapılandırmanı paylaş; fiyat ve teslim süresini e-postayla iletelim.",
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
  const [type, setType] = useState<ProductType>("digital");
  const [frameWidth, setFrameWidth] = useState<number>(0);
  const [frameColor, setFrameColor] = useState<string>(DEFAULT_FRAME_COLOR);

  const isAvailable = type === "digital";

  // Source aspect → preview frame proportions. The reference height stays
  // at REFERENCE_H and the width is derived; a landscape poster (Jour de
  // Fête) gets the same frame turned on its side.
  const sourceAspect = poster.digitalPixels.width / poster.digitalPixels.height;
  const REFERENCE_W = REFERENCE_H * sourceAspect;
  const landscape = sourceAspect > 1;

  // Type switch — Framed is the fixed frame; Digital and
  // Print are bare (no chrome).
  // No-op when the same tab is clicked (preserve any tweaks the user
  // made on the current type).
  const handleTypeChange = (next: ProductType) => {
    if (next === type) return;
    setType(next);
    setFrameWidth(next === "framed" ? FRAME_MOULDING_CM : 0);
  };

  // Outer size in cm: the fixed frame when framed, else the bare print
  // at the reference height. PosterPreview3D fits it to the stage.
  const framed = frameWidth > 0;
  const frameW = landscape ? FRAME_OUTER_H_CM : FRAME_OUTER_W_CM;
  const frameH = landscape ? FRAME_OUTER_W_CM : FRAME_OUTER_H_CM;
  const outerW = framed ? frameW : REFERENCE_W;
  const outerH = framed ? frameH : REFERENCE_H;

  // Wall designer with this poster and the current frame choice. No size
  // is chosen on the site, so it starts at the catalog's largest (index 0).
  const designerHref = `${localePath(locale, "/app")}${posterHandoffQuery({
    slug: poster.slug,
    frameColor,
    frameWidth,
  })}`;

  return (
    // Square media (~640px) and a ~464px info column, like a product
    // gallery: the poster stays large and the choices sit close to it.
    <div className="mt-5 md:mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,640fr)_minmax(0,464fr)] gap-8 lg:gap-16 xl:gap-24 items-start">
      {/* Square 3D stage with a strip of view thumbnails under it. */}
      <div className="lg:sticky lg:top-24">
          <PosterPreview3D
            artAspect={sourceAspect}
            framed={framed}
            outerW={outerW}
            outerH={outerH}
            mouldingCm={frameWidth}
            depthCm={FRAME_DEPTH_CM}
            recessCm={PRINT_RECESS_CM}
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
          {text.title}
        </h1>
        <p className="mt-3 text-[15px] leading-[1.55] text-text">
          {text.description}
        </p>

        <ControlBlock label={ui.typeLabel} className="mt-6">
          <div className="grid grid-cols-3 gap-2">
            <TypeTab
              active={type === "digital"}
              onClick={() => handleTypeChange("digital")}
              label={ui.typeDigital}
              sub={ui.availableNow}
              available
            />
            <TypeTab
              active={type === "print"}
              onClick={() => handleTypeChange("print")}
              label={ui.typePrint}
              sub={ui.comingSoon}
            />
            <TypeTab
              active={type === "framed"}
              onClick={() => handleTypeChange("framed")}
              label={ui.typeFramed}
              sub={ui.comingSoon}
            />
          </div>
          {/* Same box for every type; only the message changes — Digital
              states the delivery promise, Print and Framed flag that they
              are request-only. */}
          <p className="mt-2 flex items-start gap-2.5 rounded-[12px] border border-border px-4 py-2.5 text-[13px] leading-[1.45] text-text/80">
            <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 9v4.5M10 6.4v.1" />
            </svg>
            {isAvailable ? ui.noticeDigital : ui.noticeInquiry}
          </p>
        </ControlBlock>

        {/* Digital shows the master file's pixel size. Print and Framed
            have no size choice on the site. */}
        {type === "digital" && (
          <div className="mt-5 flex items-baseline justify-between gap-4">
            <p className="text-[16px] font-medium tracking-[-0.03em]">{ui.digitalPixelsLabel}</p>
            <p className="text-[16px] tabular-nums">
              {poster.digitalPixels.width.toLocaleString()} × {poster.digitalPixels.height.toLocaleString()} px
            </p>
          </div>
        )}

        {/* Frame finish. A colour pick implies a framed product and flips
            the type to Framed; "none" goes back to Print. The frame size
            is fixed. */}
        <ControlBlock label={ui.frameColour} labelClassName="text-[16px]" className="mt-5">
          {/* One row on every screen: pills share the width on phones. */}
          <div className="flex items-center gap-1 sm:gap-1.5 [&>button]:flex-1 sm:[&>button]:flex-none">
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
              addToCart({ slug: poster.slug, type, frameColor: framed ? frameColor : undefined });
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

// Option card: grey 16px card, accent ring and check badge when chosen.
function TypeTab({
  active,
  onClick,
  label,
  sub,
  available = false,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  sub: string;
  available?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative w-full min-h-[64px] rounded-[16px] bg-card px-2 py-2.5 flex flex-col items-center justify-center gap-1.5 text-center transition-shadow ${
        active ? "ring-2 ring-inset ring-accent" : "hover:ring-1 hover:ring-inset hover:ring-text/20"
      }`}
    >
      {active && (
        <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 grid place-items-center h-5 w-5 rounded-full bg-accent text-white">
          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
      )}
      <span className="text-[16px] leading-tight">{label}</span>
      <span
        className={`whitespace-nowrap rounded px-1.5 py-0.5 text-[11px] md:text-[12px] leading-none ${
          available ? "bg-accent text-white" : "bg-black/[0.06] text-text/60"
        }`}
      >
        {sub}
      </span>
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
      {/* The narrowest phones get the short form so the row fits. */}
      <span className="max-[359px]:hidden">{label}</span>
      <span aria-hidden="true" className="hidden max-[359px]:inline">{shortLabel}</span>
    </button>
  );
}

// A frame finish as a named pill, with a dot of its colour.
function FinishPill({
  color,
  name,
  selected,
  onClick,
}: {
  color: string;
  name: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} aria-pressed={selected} className={`${pillClass(selected)} gap-1.5 sm:gap-2 sm:pl-3`}>
      <span
        aria-hidden="true"
        className={`h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 rounded-full ring-1 ${selected ? "ring-white/50" : "ring-black/15"}`}
        style={{ background: color }}
      />
      {name}
    </button>
  );
}
