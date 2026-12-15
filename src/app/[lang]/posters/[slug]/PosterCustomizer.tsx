"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { sendGAEvent } from "@next/third-parties/google";
import { whatsappLink } from "@/lib/contact";
import type { Poster, PosterText } from "@/lib/posters";
import { localePath, type Locale } from "@/lib/i18n";
import { posterImage } from "@/lib/posters";
import { posterHandoffQuery } from "@/lib/posterHandoff";

// shiftColor — lightens / darkens a hex colour by adding `amount` to
// each RGB channel. Mirrors the helper in src/components/FramedItem.tsx
// so the frame chrome bevel reads identical to what the wall designer
// renders for the same frameColor input.
function shiftColor(hex: string, amount: number): string {
  const h = hex.startsWith("#") ? hex.slice(1) : hex;
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  const clamp = (c: number) => Math.max(0, Math.min(255, c));
  const r = clamp(((n >> 16) & 0xff) + amount);
  const g = clamp(((n >> 8) & 0xff) + amount);
  const b = clamp((n & 0xff) + amount);
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

// Frame palette — curated subset of the wall designer's PropertiesPanel
// palette (FramedItem.tsx). Trimmed to 4 finishes that read as actual
// picture-frame chromes (matte black, white, dark walnut/espresso,
// medium oak/brown); the broader tan/beige/grey tones offered in the
// wall designer were dropped here because they read as muted backdrops
// rather than frame finishes when previewed solo on a poster.
const FRAME_PALETTE = [
  "#1A1A1A",
  "#FFFFFF",
  "#3B2A1F",
  "#8B5A3C",
] as const;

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

// Stage dimensions — sized so the preview's bottom edge lands inside
// a 1280 × 800 viewport without overflow (the right column's footer
// copy may extend below the fold; the image stays fully visible).
const STAGE_W = 420;
const STAGE_H = 630;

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
    frameThickness: "Çerçeve kalınlığı",
    matColour: "Paspartu rengi",
    matThickness: "Paspartu genişliği",
    noFrame: "Çerçeve yok",
    noMat: "Paspartu yok",
    order: "Sipariş için iletişime geç",
    seeOnWall: "Duvarında gör",
    backToPosters: "Tüm posterlere dön",
    frameThicknessAria: "Santimetre cinsinden çerçeve kalınlığı",
    matThicknessAria: "Santimetre cinsinden paspartu genişliği",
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
  const [frameColor, setFrameColor] = useState<string>(FRAME_PALETTE[0]);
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

  // Type switch — Framed comes with a default 2 cm frame + 3 cm mat;
  // Digital and Print are bare (no chrome). The user can still adjust
  // every value after the switch — the click only seeds the defaults.
  // No-op when the same tab is clicked (preserve any tweaks the user
  // made on the current type).
  const handleTypeChange = (next: ProductType) => {
    if (next === type) return;
    setType(next);
    if (next === "framed") {
      setFrameWidth(2);
      setMatWidth(3);
    } else {
      setFrameWidth(0);
      setMatWidth(0);
    }
  };

  // Display geometry — scale the framed footprint to fit the stage. Uses
  // the REFERENCE size so size selection doesn't change visual scale.
  const { displayOuterW, displayOuterH } = useMemo(() => {
    const off = frameWidth + matWidth;
    const outerW = REFERENCE_W + 2 * off;
    const outerH = REFERENCE_H + 2 * off;
    const s = Math.min(STAGE_W / outerW, STAGE_H / outerH);
    return {
      displayOuterW: outerW * s,
      displayOuterH: outerH * s,
    };
  }, [frameWidth, matWidth, REFERENCE_W]);

  // Padding percentages — frame % is relative to frame block width;
  // mat % is relative to mat block width (= frame content area).
  const outerW = REFERENCE_W + 2 * (frameWidth + matWidth);
  const matBlockW = REFERENCE_W + 2 * matWidth;
  const framePct = outerW > 0 ? (frameWidth / outerW) * 100 : 0;
  const matPct = matBlockW > 0 ? (matWidth / matBlockW) * 100 : 0;

  // Depth recipe — ported from FramedItem.tsx. Bevel gradient,
  // multi-layer drop shadow, mat directional inset, and inner well
  // recess. Magnitudes scale with `fwUnit` (= frame thickness in cm,
  // floored at 0.5) and a global SHADOW_K multiplier tuned for the
  // poster preview's larger render scale relative to a wall-designer
  // frame.
  const SHADOW_K = 3;
  const frameLight = shiftColor(frameColor, 26);
  const frameDark = shiftColor(frameColor, -38);
  const frameBg = `linear-gradient(135deg, ${frameLight} 0%, ${frameColor} 48%, ${frameDark} 100%)`;
  const fwUnit = Math.max(0.5, frameWidth);
  const contact = `0 ${0.18 * fwUnit * SHADOW_K}px ${0.5 * fwUnit * SHADOW_K}px rgba(0,0,0,0.42)`;
  const ambient = `${0.3 * SHADOW_K}px ${(0.7 + 0.3 * fwUnit) * SHADOW_K}px ${(2 + 1.3 * fwUnit) * SHADOW_K}px rgba(0,0,0,0.23)`;
  const cast = `${(0.9 + 0.25 * fwUnit) * SHADOW_K}px ${(2.2 + 1 * fwUnit) * SHADOW_K}px ${(7 + 3.2 * fwUnit) * SHADOW_K}px rgba(0,0,0,0.15)`;
  const bevel = `inset ${0.35 * SHADOW_K}px ${0.35 * SHADOW_K}px 0 rgba(255,255,255,0.28), inset ${-0.22 * SHADOW_K}px ${-0.22 * SHADOW_K}px 0 rgba(0,0,0,0.42), inset 0 0 ${0.4 * SHADOW_K}px rgba(255,255,255,0.1)`;
  const frameBoxShadow = `${contact}, ${ambient}, ${cast}, ${bevel}`;

  // Mat directional inset (light from upper-left).
  const matInsetShadow = `inset ${0.55 * SHADOW_K}px ${0.8 * SHADOW_K}px ${1.6 * SHADOW_K}px rgba(0,0,0,0.3), inset ${0.2 * SHADOW_K}px ${0.3 * SHADOW_K}px ${0.6 * SHADOW_K}px rgba(0,0,0,0.18), inset ${-0.2 * SHADOW_K}px ${-0.2 * SHADOW_K}px ${0.5 * SHADOW_K}px rgba(0,0,0,0.08)`;

  // Inner well recess — image set back into mat opening.
  const innerWellShadow = `inset ${0.4 * SHADOW_K}px ${0.6 * SHADOW_K}px ${1.2 * SHADOW_K}px rgba(0,0,0,0.38), inset ${0.15 * SHADOW_K}px ${0.2 * SHADOW_K}px ${0.4 * SHADOW_K}px rgba(0,0,0,0.22), inset 0 0 0 ${0.18 * SHADOW_K}px rgba(0,0,0,0.22)`;

  const whatsappHref = useMemo(() => {
    const lines = [
      `Merhaba,`,
      ``,
      `"${text.title}" posterini (${typeLabel(type)}) sipariş etmek istiyorum.`,
      ``,
      `Seçimlerim:`,
      `- Tür: ${typeLabel(type)}`,
      `- Boyut: ${size.label}`,
      frameWidth > 0
        ? `- Çerçeve: ${frameColor}, ${frameWidth.toFixed(1)} cm`
        : `- Çerçeve: yok`,
      matWidth > 0
        ? `- Paspartu: ${matColor}, ${matWidth.toFixed(1)} cm`
        : `- Paspartu: yok`,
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
    frameColor,
    frameWidth,
    matColor,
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
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-[420px_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
      {/* Preview wrapper — caps at 400px and anchors the frame block to
          the top of its grid cell so the frame's upper edge aligns with
          the right column's "Poster" eyebrow.

          Depth recipe mirrors src/components/FramedItem.tsx so a poster
          rendered here reads with the same realism as one composed on
          the wall designer: frame bevel gradient + 4-layer drop shadow
          + directional mat inset + inner well recess + glass reflection
          overlay. Shadow magnitudes are scaled to the 400-wide preview
          (about 2.5× the typical wall-designer frame display size). */}
      <div
        data-no-save
        className="relative w-full max-w-[420px] mx-auto lg:mx-0"
      >
        <div
          style={{
            width: `${(displayOuterW / STAGE_W) * 100}%`,
            aspectRatio: `${displayOuterW} / ${displayOuterH}`,
            background: frameWidth > 0 ? frameBg : "transparent",
            padding: `${framePct}%`,
            boxSizing: "border-box",
            boxShadow:
              frameWidth > 0
                ? frameBoxShadow
                : "0 8px 24px -12px rgba(0,0,0,0.35)",
            transition: "padding 140ms ease, box-shadow 200ms ease",
          }}
        >
          <div
            className="relative w-full h-full"
            style={{
              backgroundColor: matWidth > 0 ? matColor : "transparent",
              padding: `${matPct}%`,
              boxSizing: "border-box",
              boxShadow: matWidth > 0 ? matInsetShadow : "none",
              transition: "padding 140ms ease, box-shadow 200ms ease, background-color 140ms ease",
            }}
          >
            <div className="relative w-full h-full">
              <Image
                src={posterImage(poster.slug, "hero")}
                alt={text.alt}
                width={1000}
                height={1500}
                priority
                fetchPriority="high"
                quality={70}
                sizes="(max-width: 640px) 92vw, 420px"
                draggable={false}
                className="w-full h-full object-contain block"
              />
              {/* Glass reflection — only when there's a frame to imply
                  glazing; bare print / digital previews skip the sheen. */}
              {frameWidth > 0 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 30%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.02) 80%, rgba(255,255,255,0.07) 100%)",
                    mixBlendMode: "screen",
                  }}
                />
              )}
              {/* Inner well recess — print set back into mat opening. */}
              {matWidth > 0 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ boxShadow: innerWellShadow }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Controls — H1 + description span the full column width so the
          right-side whitespace next to the frame is used; the interactive
          controls below cap at 360px so type tabs / swatches / sliders
          stay compact and don't stretch awkwardly. */}
      <aside className="lg:sticky lg:top-8">
        <p className="text-[14px] font-medium text-text/55">
          {ui.eyebrow}
        </p>
        <h1 className="display mt-2 text-[34px] md:text-[48px]">
          {text.title}
        </h1>
        <p className="mt-[15px] text-[13px] md:text-[14px] leading-relaxed text-text/80">
          {text.description}
        </p>

        {/* Product type — Type ControlBlock sits outside the controls
            max-width cap so the "Coming soon" notice can render to the
            right of the tab grid (instead of below it) and use the
            column's full width when Print or Framed is selected.
            mt-3.5 (14px) trims 10px off the default mt-6 to pull the
            section closer to the description above it. */}
        <ControlBlock label={ui.typeLabel} className="mt-3.5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:gap-4">
            <div className="grid grid-cols-3 gap-2 lg:shrink-0 lg:w-[360px]">
              <TypeTab
                active={type === "digital"}
                onClick={() => handleTypeChange("digital")}
                label={ui.typeDigital}
                sub={ui.availableNow}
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
            {/* Status / info notice next to the type tabs. Same box +
                soft-red text for every type; only the message changes —
                Digital communicates the delivery promise, Print and
                Framed flag the inquiry-only status. */}
            <p className="text-[10px] leading-snug text-rose-700 bg-neutral-100 border border-neutral-200 rounded-md px-3 py-2 lg:py-0 lg:h-[50px] lg:flex-1 lg:flex lg:items-center">
              {isAvailable ? ui.noticeDigital : ui.noticeInquiry}
            </p>
          </div>
        </ControlBlock>

        <div className="max-w-[480px]">

        {/* Row 2 — Size for physical products (Print + Framed) shows
            the cm size selector. Digital shows the native pixel
            dimensions of the master file the licensee will receive,
            since selecting a "print size" for a file doesn't make
            sense. mt-2.5 keeps the uniform 10px row spacing. */}
        {type === "digital" ? (
          <ControlBlock label={ui.digitalPixelsLabel} className="mt-5">
            <p className="text-[13px] font-semibold text-text tabular-nums">
              {poster.digitalPixels.width.toLocaleString()} ×{" "}
              {poster.digitalPixels.height.toLocaleString()} px
            </p>
          </ControlBlock>
        ) : (
          <ControlBlock label={ui.sizeLabel} className="mt-5">
            <ul className="flex flex-wrap gap-2">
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
          </ControlBlock>
        )}

        {/* Frame + mat options — always visible. Type click seeds the
            defaults (Framed: 2cm/3cm; Digital & Print: 0/0) and the
            user can adjust either independently from here. Preview
            chrome turns on/off based on the actual slider values, not
            on type. */}
        <>
            {/* Frame + Mat — two columns side-by-side on sm+. Left column
                groups Frame colour over Frame thickness; right column
                groups Mat colour over Mat thickness. Stacks vertically on
                mobile (each control block one after another). */}
            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-[64px]">
              {/* Frame column */}
              <div className="flex-1 min-w-0 flex flex-col gap-5">
                <div>
                  <p className="text-[14px] font-medium text-text/55">
                    {ui.frameColour}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {/* "No frame" pill — active when frameWidth === 0.
                        Cascade: also clears the mat (no frame to hold it)
                        and, if the current type is Framed, drops it to
                        Print so the product type and the visual state
                        stay consistent. */}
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
                        key={color}
                        color={color}
                        selected={
                          frameWidth > 0 &&
                          frameColor.toUpperCase() === color.toUpperCase()
                        }
                        onClick={() => {
                          setFrameColor(color);
                          // Picking a frame colour implies a framed
                          // product. Enable the frame (if off) and seed
                          // the mat at the canonical 3 cm if it's still
                          // at zero, then flip the product type to
                          // Framed so the metadata and the preview stay
                          // in sync.
                          if (frameWidth === 0) setFrameWidth(2);
                          if (matWidth === 0) setMatWidth(3);
                          if (type !== "framed") setType("framed");
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-text/55">
                    {ui.frameThickness}
                  </p>
                  <div className="mt-3">
                    <SliderRow
                      value={frameWidth}
                      min={0}
                      max={10}
                      step={0.5}
                      onChange={setFrameWidth}
                      ariaLabel={ui.frameThicknessAria}
                    />
                  </div>
                </div>
              </div>
              {/* Mat column */}
              <div className="flex-1 min-w-0 flex flex-col gap-5">
                <div>
                  <p className="text-[14px] font-medium text-text/55">
                    {ui.matColour}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {/* "No mat" pill — active when matWidth === 0. */}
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
                          // Selecting a mat colour implies a framed
                          // product. Enable the mat (if off), seed the
                          // canonical frame (matte black 2 cm) only if
                          // we're transitioning from no-frame so any
                          // existing frame customisation is preserved,
                          // and switch the product type to Framed.
                          if (matWidth === 0) setMatWidth(3);
                          if (frameWidth === 0) {
                            setFrameColor(FRAME_PALETTE[0]);
                            setFrameWidth(2);
                          }
                          if (type !== "framed") setType("framed");
                        }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-text/55">
                    {ui.matThickness}
                  </p>
                  <div className="mt-3">
                    <SliderRow
                      value={matWidth}
                      min={0}
                      max={10}
                      step={0.5}
                      onChange={setMatWidth}
                      ariaLabel={ui.matThicknessAria}
                    />
                  </div>
                </div>
              </div>
            </div>
        </>

        <div className="mt-5 flex flex-col gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              sendGAEvent("event", "product_page_whatsapp_click", {
                poster_slug: poster.slug,
                product_type: type,
                size: size.label,
              })
            }
            className="btn-pill btn-accent h-14 px-8 text-[16px]"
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
          <div className="hidden md:flex flex-col">
            <a
              href={designerHref}
              target="_blank"
              rel="noopener"
              onClick={() =>
                sendGAEvent("event", "product_page_see_on_wall_click", {
                  poster_slug: poster.slug,
                  product_type: type,
                  size: size.label,
                })
              }
              className="btn-pill btn-outline h-14 px-8 text-[16px] gap-2"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="1.5" />
                <rect x="8" y="6.5" width="8" height="11" />
              </svg>
              {ui.seeOnWall}
            </a>
          </div>
          <Link
            href={localePath(locale, "/posters")}
            className="inline-flex items-center justify-center gap-2 h-[36px] text-[12px] font-semibold text-text-muted hover:text-text transition-colors"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
            {ui.backToPosters}
          </Link>
        </div>


        </div>
      </aside>
    </div>
  );
}

/* ----------------------------- subcomponents ------------------------------ */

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
    <div className={className ?? "mt-6"}>
      <p className="text-[14px] font-medium text-text/55">
        {label}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function TypeTab({
  active,
  onClick,
  label,
  sub,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  sub: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        "w-full h-[50px] rounded-lg border text-left px-3 py-1.5 transition-colors",
        active
          ? "border-text bg-text/5"
          : "border-border bg-surface hover:border-text",
      ].join(" ")}
    >
      <div className="text-[13px] font-bold text-text leading-tight">
        {label}
      </div>
      <div className="mt-0.5 text-[11px] text-zinc-600 leading-tight">
        {sub}
      </div>
    </button>
  );
}

function pillClass(active: boolean): string {
  return [
    "inline-flex items-center h-7 px-3 rounded-full border text-[12px] transition-colors",
    active
      ? "border-accent bg-accent text-white"
      : "border-border bg-surface text-text/85 hover:border-text",
  ].join(" ");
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
      className={`h-6 px-2.5 rounded text-[11px] font-semibold transition-all ${
        active
          ? "bg-accent text-white"
          : "bg-surface text-text-muted ring-[0.5px] ring-border-strong hover:ring-text"
      }`}
    >
      {label}
    </button>
  );
}

function Swatch({
  color,
  selected,
  onClick,
}: {
  color: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      title={color}
      style={{ background: color }}
      className={`h-6 w-6 rounded transition-all ${
        selected
          ? "ring-2 ring-accent ring-inset"
          : "ring-[0.5px] ring-border-strong hover:ring-text"
      }`}
    />
  );
}

function SliderRow({
  value,
  min,
  max,
  step,
  onChange,
  ariaLabel,
}: {
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  ariaLabel: string;
}) {
  // Filled-portion gradient — uses theme CSS vars so the slider tone
  // matches the rest of the customizer. Rendered as a 4-px-tall stripe
  // centred vertically in the 11-px-tall input box.
  const fillPct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <div className="flex items-center gap-2">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={ariaLabel}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          backgroundImage: `linear-gradient(to right, var(--color-text) 0%, var(--color-text) ${fillPct}%, var(--color-border) ${fillPct}%, var(--color-border) 100%)`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "100% 2px",
        }}
        className="flex-1 min-w-0 h-[11px] appearance-none cursor-pointer bg-transparent rounded-full border-0 outline-none focus:outline-none
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-[11px]
          [&::-webkit-slider-thumb]:h-[11px]
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-text
          [&::-webkit-slider-thumb]:border-0
          [&::-webkit-slider-thumb]:cursor-pointer
          [&::-moz-range-thumb]:appearance-none
          [&::-moz-range-thumb]:w-[11px]
          [&::-moz-range-thumb]:h-[11px]
          [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:bg-text
          [&::-moz-range-thumb]:border-0
          [&::-moz-range-thumb]:cursor-pointer
          [&::-moz-range-track]:bg-transparent
          [&::-moz-range-track]:border-0
          [&::-moz-range-track]:h-[2px]"
      />
      <div className="h-7 w-[60px] shrink-0 rounded border border-border bg-bg grid place-items-center text-[11px] font-medium tabular-nums text-text">
        {value.toFixed(1)} cm
      </div>
    </div>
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
