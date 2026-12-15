"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { whatsappLink } from "@/lib/contact";
import type { Poster, PosterText } from "@/lib/posters";
import { localePath, type Locale } from "@/lib/i18n";
import { posterImage } from "@/lib/posters";
import { posterHandoffQuery } from "@/lib/posterHandoff";
import PosterPreview3D from "./PosterPreview3D";
import { DEFAULT_FRAME_COLOR, FRAME_FINISHES, frameFinish } from "./frameFinish";

// Frame finishes (light brown oak, walnut, black) live in frameFinish.ts;
// names go into the order message and the swatch tooltips.
const FRAME_PALETTE = FRAME_FINISHES;
const frameColorName = (hex: string) => frameFinish(hex)?.name ?? hex;

// The framed product is one fixed frame: 52 × 72 cm outside, a 1 cm
// moulding around a 50 × 70 cm print, 3 cm deep, with the print set 1 cm
// back from the frame's front face. Only the finish and the mat are
// chosen; a mat, when picked, is a fixed 5 cm border inside the frame.
export const FRAME_OUTER_W_CM = 52;
export const FRAME_OUTER_H_CM = 72;
const FRAME_MOULDING_CM = 1;
const FRAME_DEPTH_CM = 3;
const PRINT_RECESS_CM = 1;
const MAT_CM = 5;
const FRAMED_SIZE_LABEL = "50 × 70 cm baskı · 52 × 72 cm çerçeve";

// Mat palette — white only for the current generation of poster prints.
// Future palette extensions land here and propagate automatically to the
// swatch row in the customizer.
const MAT_PALETTE = ["#FFFFFF"] as const;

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
    eyebrow: "Poster",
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
    sizeLabel: "Boyut",
    frameColour: "Çerçeve rengi",
    matColour: "Paspartu rengi",
    noFrame: "Çerçeve yok",
    noMat: "Paspartu yok",
    order: "Sipariş için iletişime geç",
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
  const [type, setType] = useState<ProductType>("digital");
  const [sizeIdx, setSizeIdx] = useState(0); // sizes[0] = largest
  const [frameWidth, setFrameWidth] = useState<number>(0);
  const [frameColor, setFrameColor] = useState<string>(DEFAULT_FRAME_COLOR);
  const [matWidth, setMatWidth] = useState<number>(0);
  const [matColor, setMatColor] = useState<string>(MAT_PALETTE[0]);

  const size = poster.sizes[sizeIdx];
  const isAvailable = type === "digital";

  // Source aspect → preview frame proportions. All posters in the
  // catalog are portrait; the reference height stays at REFERENCE_H and
  // the width is derived. If a future entry is landscape, this would
  // need to flip onto the longer side.
  const sourceAspect = poster.digitalPixels.width / poster.digitalPixels.height;
  const REFERENCE_W = REFERENCE_H * sourceAspect;

  // Type switch — Framed is the fixed frame with no mat; Digital and
  // Print are bare (no chrome).
  // No-op when the same tab is clicked (preserve any tweaks the user
  // made on the current type).
  const handleTypeChange = (next: ProductType) => {
    if (next === type) return;
    setType(next);
    if (next === "framed") {
      setFrameWidth(FRAME_MOULDING_CM);
      setMatWidth(0);
    } else {
      setFrameWidth(0);
      setMatWidth(0);
    }
  };

  // Outer size in cm: the fixed frame when framed, else the bare print
  // at the reference height. PosterPreview3D fits it to the stage.
  const framed = frameWidth > 0;
  const outerW = framed ? FRAME_OUTER_W_CM : REFERENCE_W;
  const outerH = framed ? FRAME_OUTER_H_CM : REFERENCE_H;

  const whatsappHref = useMemo(() => {
    const lines = [
      `Merhaba,`,
      ``,
      `"${text.title}" posterini (${typeLabel(type)}) sipariş etmek istiyorum.`,
      ``,
      `Seçimlerim:`,
      `- Tür: ${typeLabel(type)}`,
      `- Boyut: ${framed ? FRAMED_SIZE_LABEL : size.label}`,
      framed ? `- Çerçeve: ${frameColorName(frameColor)}` : `- Çerçeve: yok`,
      matWidth > 0 ? `- Paspartu: beyaz, ${MAT_CM} cm` : `- Paspartu: yok`,
    ];
    if (!isAvailable) {
      lines.push(``, `(Bu ürün türü henüz genel satışta değil — lütfen seçenekleri ve teslim süresini teyit eder misiniz?)`);
    }
    lines.push(``, `Fiyat ve kargo seçeneklerini iletebilir misiniz?`, ``, `Teşekkürler.`);
    const message = lines.join("\n");
    return whatsappLink(message);
  }, [
    text.title,
    type,
    size.label,
    isAvailable,
    framed,
    frameColor,
    matWidth,
  ]);

  // Wall designer with this poster and the current size/frame/mat choice.
  const designerHref = `${localePath(locale, "/app")}${posterHandoffQuery({
    slug: poster.slug,
    sizeIdx,
    frameColor,
    frameWidth,
    matColor,
    matWidth,
  })}`;

  return (
    <div className="mt-5 md:mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,544px)] gap-8 lg:gap-16 xl:gap-[92px] items-start">
      {/* Preview stage — a square grey panel like the reference product
          gallery; the framed poster is centred inside a 2:3 box sized to
          the stage height. Depth recipe mirrors src/components/FramedItem.tsx
          (frame bevel + drop shadow + mat inset + inner well + glass). */}
      <div className="lg:sticky lg:top-24">
        <div
          data-no-save
          className="relative aspect-square lg:aspect-auto lg:h-[min(calc(100svh-150px),calc((100vw-2*var(--gutter))*0.55))] rounded-[20px] bg-card grid place-items-center overflow-hidden"
        >
          <PosterPreview3D
            artAspect={sourceAspect}
            framed={framed}
            outerW={outerW}
            outerH={outerH}
            mouldingCm={frameWidth}
            depthCm={FRAME_DEPTH_CM}
            recessCm={PRINT_RECESS_CM}
            frameColor={frameColor}
            matCm={matWidth}
            matColor={matColor}
            label={`${text.title}: döndürmek için sürükle`}
            image={
              <Image
                src={posterImage(poster.slug, "hero")}
                alt={text.alt}
                width={1000}
                height={1500}
                priority
                fetchPriority="high"
                quality={80}
                sizes="(max-width: 1024px) 90vw, 640px"
                draggable={false}
                className="w-full h-full object-contain block"
              />
            }
          />
        </div>
      </div>

      <aside>
        <p className="text-[14px] text-accent">{ui.eyebrow}</p>
        <h1 className="display mt-1 text-[40px] md:text-[48px] leading-[1]">
          {text.title}
        </h1>
        <p className="mt-3 text-[16px] leading-[1.55] text-text">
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

        {/* Digital shows the master file's pixel size; Print and Framed
            pick a print size in cm. */}
        {type === "digital" ? (
          <div className="mt-5 flex items-baseline justify-between gap-4">
            <p className="text-[18px] font-medium tracking-[-0.03em]">{ui.digitalPixelsLabel}</p>
            <p className="text-[18px] tabular-nums">
              {poster.digitalPixels.width.toLocaleString()} × {poster.digitalPixels.height.toLocaleString()} px
            </p>
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className="text-[18px] font-medium tracking-[-0.03em]">{ui.sizeLabel}</p>
            {framed ? (
              // The framed product has one size.
              <p className="text-[16px] tabular-nums">{FRAMED_SIZE_LABEL}</p>
            ) : (
            <ul className="flex flex-wrap gap-1.5">
              {poster.sizes.map((s, i) => (
                <li key={s.label}>
                  <button
                    type="button"
                    onClick={() => setSizeIdx(i)}
                    aria-pressed={sizeIdx === i}
                    className={pillClass(sizeIdx === i)}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
            )}
          </div>
        )}

        {/* Frame and mat. A colour pick implies a framed product, so it
            seeds the defaults and flips the type to Framed; "none"
            cascades back. Two columns; the frame column sizes to its swatches so they
            never wrap. Frame size and mat width are fixed. */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-[auto_minmax(0,1fr)] gap-x-8 gap-y-5">
        <ControlBlock label={ui.frameColour} className="">
          <div className="flex flex-wrap items-center gap-1.5">
            <NonePill
              active={frameWidth === 0}
              onClick={() => {
                setFrameWidth(0);
                setMatWidth(0);
                if (type === "framed") setType("print");
              }}
              label={ui.noFrame}
            />
            {FRAME_PALETTE.map((color) => (
              <Swatch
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
        <ControlBlock label={ui.matColour} className="">
          <div className="flex flex-wrap items-center gap-1.5">
            <NonePill
              active={matWidth === 0}
              onClick={() => setMatWidth(0)}
              label={ui.noMat}
            />
            {MAT_PALETTE.map((color) => (
              <Swatch
                key={color}
                color={color}
                selected={
                  matWidth > 0 &&
                  matColor.toUpperCase() === color.toUpperCase()
                }
                onClick={() => {
                  setMatColor(color);
                  // Seed the canonical frame only when coming from no
                  // frame, so an existing frame choice is kept.
                  setMatWidth(MAT_CM);
                  if (frameWidth === 0) {
                    setFrameColor(DEFAULT_FRAME_COLOR);
                    setFrameWidth(FRAME_MOULDING_CM);
                  }
                  if (type !== "framed") setType("framed");
                }}
              />
            ))}
          </div>
        </ControlBlock>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-accent h-[52px] w-full px-4 text-[16px] font-normal gap-2"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-[18px] w-[18px]"
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            {ui.order}
          </a>
          {/* The wall designer needs a tablet/desktop screen (768 × 600), so
              phones don't get the link. Always opens in a new tab. */}
          <div className="hidden md:block">
            <a
              href={designerHref}
              target="_blank"
              rel="noopener"
              className="btn-pill btn-outline h-[52px] w-full px-4 text-[16px] font-normal gap-2"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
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
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className ?? "mt-5"}>
      <p className="text-[18px] font-medium tracking-[-0.03em]">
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
  return `h-9 rounded-full px-4 text-[14px] font-medium transition-colors inline-flex items-center ${
    active ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
  }`;
}

function NonePill({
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
      className={pillClass(active)}
    >
      {label}
    </button>
  );
}

function Swatch({
  color,
  name,
  selected,
  onClick,
}: {
  color: string;
  name?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={name ?? color}
      title={name ?? color}
      style={{ background: color }}
      className={`h-9 w-9 rounded-full transition-shadow ${
        selected
          ? "ring-2 ring-accent ring-offset-2"
          : "ring-1 ring-black/15 hover:ring-text/40"
      }`}
    />
  );
}

function typeLabel(t: ProductType): string {
  switch (t) {
    case "digital":
      return "Dijital lisans";
    case "print":
      return "Baskı";
    case "framed":
      return "Çerçeveli baskı";
  }
}
