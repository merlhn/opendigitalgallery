"use client";

import { useWall } from "@/lib/store";
import { useT, type TranslationKey } from "@/lib/settings";
import type { WallItem } from "@/lib/types";
import { PRESETS } from "@/lib/layouts";
import { displayValue, formatLength, unitToCm } from "@/lib/units";

const FRAME_DEFAULT_COLOR = "#1A1A1A";

type PropertiesPanelProps = {
  // Optional collapse toggle — mirror of the Sidebar's. When `collapsed`
  // is true the aside snaps to width 0 (md+ only; the stacked mobile
  // layout is unaffected). Deliberately instant, no width animation —
  // Figma-style panel toggling. The collapsed-state strip lives in the
  // parent layout (App), same as the Library's.
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
};

export default function PropertiesPanel({
  collapsed = false,
  onToggleCollapsed,
}: PropertiesPanelProps = {}) {
  const {
    items,
    selectedId,
    aspectLocked,
    viewOnly,
    unit,
    updateItem,
    setAspectLocked,
    addFrame,
    addItems,
    removeItem,
  } = useWall();
  const t = useT();
  const item = items.find((i) => i.id === selectedId) ?? null;

  if (viewOnly) return null;

  const updateSize = (key: "width" | "height", value: number) => {
    if (!item) return;
    const v = Math.max(10, value);
    if (aspectLocked && item.width > 0 && item.height > 0) {
      const aspect = item.width / item.height;
      if (key === "width") {
        updateItem(item.id, {
          width: v,
          height: Math.max(10, Math.round(v / aspect)),
        });
      } else {
        updateItem(item.id, {
          width: Math.max(10, Math.round(v * aspect)),
          height: v,
        });
      }
    } else {
      updateItem(item.id, { [key]: v });
    }
  };

  if (!item) {
    return (
      <aside
        className={`hidden md:flex shrink-0 bg-surface border rounded-xl flex-col gap-4 overflow-hidden border-l-[0.5px] border-l-[var(--color-border-tertiary)] ${
          collapsed
            ? "md:w-0 md:p-0 md:border-transparent md:-ml-3"
            : "md:w-60 md:p-4 border-border"
        }`}
      >
        <div className="flex items-center justify-between gap-2 shrink-0 h-6">
          <h3 className="text-base font-bold text-text truncate leading-none">
            {t("imageEditorHeading")}
          </h3>
          <CollapseButton onClick={onToggleCollapsed} />
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-semibold text-text">
              {t("editorPresetTitle")}
            </p>
            <p className="text-xs text-text-muted mt-1">
              {t("editorPresetSubtitle")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <PresetCard
              label={t("presetSingle")}
              onClick={() => addItems(PRESETS.single)}
              preview={<PreviewSingle />}
            />
            <PresetCard
              label={t("presetSideBySide")}
              onClick={() => addItems(PRESETS.sideBySide)}
              preview={<PreviewSideBySide />}
            />
            <PresetCard
              label={t("presetStack")}
              onClick={() => addItems(PRESETS.stack)}
              preview={<PreviewStack />}
            />
            <PresetCard
              label={t("presetGrid")}
              onClick={() => addItems(PRESETS.grid)}
              preview={<PreviewGrid />}
            />
            <PresetCard
              label={t("presetTriptych")}
              onClick={() => addItems(PRESETS.triptych)}
              preview={<PreviewTriptych />}
            />
            <PresetCard
              label={t("presetAsymmetric")}
              onClick={() => addItems(PRESETS.asymmetric)}
              preview={<PreviewAsymmetric />}
            />
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <div>
              <p className="text-sm font-semibold text-text">
                {t("editorDesignTitle")}
              </p>
              <p className="text-xs text-text-muted mt-1">
                {t("editorDesignSubtitle")}
              </p>
            </div>
            <button
              onClick={addFrame}
              className="w-full inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-text text-bg text-[13px] font-bold hover:bg-text/85 transition-colors"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
              >
                <rect x="3" y="3" width="14" height="14" rx="1.5" />
                <rect x="6.5" y="6.5" width="7" height="7" rx="0.5" />
              </svg>
              <span>{t("orAddEmptyFrame")}</span>
            </button>
          </div>
        </div>
      </aside>
    );
  }

  const onRotate = (e: React.MouseEvent) => {
    const delta = e.shiftKey ? -90 : 90;
    updateItem(item.id, {
      rotation: ((item.rotation + delta) % 360 + 360) % 360,
    });
  };

  const onFlip = () => {
    updateItem(item.id, { flipH: !item.flipH });
  };

  // step is in cm — callers convert from the active display unit so an
  // arrow press moves by 1 whole unit (1 cm or 1 in) regardless of mode.
  const nudge = (axis: "x" | "y", direction: 1 | -1, step: number) => {
    updateItem(item.id, { [axis]: item[axis] + direction * step });
  };

  return (
    <aside
      className={`w-full shrink-0 bg-surface border border-border p-3 rounded-lg md:rounded-xl flex flex-col gap-4 overflow-y-auto thin-scroll md:max-h-none max-h-[40vh] border-l-[0.5px] border-l-[var(--color-border-tertiary)] ${
        collapsed
          ? "md:w-0 md:p-0 md:border-transparent md:-ml-3 md:overflow-hidden"
          : "md:w-60 md:p-4"
      }`}
    >
      <div className="flex items-center justify-between gap-2 shrink-0 h-6">
        <h3 className="text-base font-bold text-text truncate leading-none">
          {t("imageEditorHeading")}
        </h3>
        <CollapseButton onClick={onToggleCollapsed} />
      </div>

      <p
        className="text-xs font-semibold text-text truncate"
        title={item.name || (item.src ? t("imageFallback") : t("emptyFrameLabel"))}
      >
        {item.name || (item.src ? t("imageFallback") : t("emptyFrameLabel"))}
      </p>

      {/* PRINT QUALITY — Effective DPI + resolution warning, wrapped
          in a labeled section so the readout reads as a discrete
          quality check (alongside SIZE / FRAME) rather than a stray
          stat under the filename. */}
      {item.src && (
        <div className="flex flex-col gap-2">
          <SectionLabel>{t("propsPrintQualityLabel")}</SectionLabel>
          <PrintQualityRow item={item} />
        </div>
      )}

      {/* SIZE — W [link] H */}
      <div className="flex flex-col gap-2">
        <SectionLabel>{`${t("propsSizeLabel")} (${unit.toUpperCase()})`}</SectionLabel>
        <div className="flex items-center gap-2">
          <PrefixedNumberInput
            prefix="W"
            value={displayValue(item.width, unit)}
            step={unit === "cm" ? 1 : 0.1}
            onChange={(v) => updateSize("width", unitToCm(v, unit))}
          />
          <button
            onClick={() => setAspectLocked(!aspectLocked)}
            title={t("propsAspectLink")}
            className={`shrink-0 grid place-items-center h-8 w-8 rounded border transition-colors ${
              aspectLocked
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-text-muted hover:text-text hover:bg-bg"
            }`}
          >
            <svg
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
            >
              {aspectLocked ? (
                <>
                  <path d="M7 5H5a3 3 0 0 0 0 6h2" />
                  <path d="M9 11h2a3 3 0 0 0 0-6H9" />
                  <line x1="6" y1="8" x2="10" y2="8" />
                </>
              ) : (
                <>
                  <path d="M7 5H5a3 3 0 0 0 0 6h1.5" />
                  <path d="M9.5 11H11a3 3 0 0 0 0-6H9" />
                </>
              )}
            </svg>
          </button>
          <PrefixedNumberInput
            prefix="H"
            value={displayValue(item.height, unit)}
            step={unit === "cm" ? 1 : 0.1}
            onChange={(v) => updateSize("height", unitToCm(v, unit))}
          />
        </div>
        {/* Outer total readout — only relevant when there's chrome
            around the print. Shows the actual wall footprint so the
            user can visualise what they'll hang, separate from the
            print size they're paying for. */}
        {(item.frameWidth > 0 || item.matWidth > 0) && (
          <p className="text-[11px] text-text-muted leading-tight">
            <span className="font-medium">{t("propsOuterTotal")}:</span>{" "}
            <span className="tabular-nums">
              {displayValue(
                item.width + 2 * (item.frameWidth + item.matWidth),
                unit
              )}
              {" × "}
              {displayValue(
                item.height + 2 * (item.frameWidth + item.matWidth),
                unit
              )}
              {` ${unit}`}
            </span>
          </p>
        )}
      </div>

      {/* POSITION — X Y */}
      <div className="flex flex-col gap-2">
        <SectionLabel>{`${t("propsPositionLabel")} (${unit.toUpperCase()})`}</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          <PrefixedNumberInput
            prefix="X"
            value={displayValue(item.x, unit)}
            step={unit === "cm" ? 1 : 0.1}
            onChange={(v) => updateItem(item.id, { x: unitToCm(v, unit) })}
            onArrow={(dir, big) => nudge("x", dir, unitToCm((big ? 10 : 1) * (unit === "ft" ? 0.1 : 1), unit))}
          />
          <PrefixedNumberInput
            prefix="Y"
            value={displayValue(item.y, unit)}
            step={unit === "cm" ? 1 : 0.1}
            onChange={(v) => updateItem(item.id, { y: unitToCm(v, unit) })}
            onArrow={(dir, big) => nudge("y", dir, unitToCm((big ? 10 : 1) * (unit === "ft" ? 0.1 : 1), unit))}
          />
        </div>
      </div>

      {/* Rotate / Flip — equal-width outlined action buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onRotate}
          title={t("propsRotateTooltip")}
          className="h-8 inline-flex items-center justify-center gap-1.5 rounded border border-border hover:border-text bg-bg/40 hover:bg-bg text-xs font-medium text-text transition-colors"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d="M11.5 5.5a4.5 4.5 0 1 0 1 4.5" />
            <path d="M12.5 2.5v3h-3" />
          </svg>
          <span>{t("propsRotate")}</span>
        </button>
        <button
          onClick={onFlip}
          title={t("propsFlipTooltip")}
          className={`h-8 inline-flex items-center justify-center gap-1.5 rounded border text-xs font-medium transition-colors ${
            item.flipH
              ? "border-accent bg-accent/10 text-accent"
              : "border-border hover:border-text bg-bg/40 hover:bg-bg text-text"
          }`}
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 2v12" />
            <path d="M3 5l3-2v10l-3-2z" />
            <path d="M13 5l-3-2v10l3-2z" />
          </svg>
          <span>{t("propsFlip")}</span>
        </button>
      </div>

      {/* FRAME — palette + width slider */}
      <div className="flex flex-col gap-2 pt-2 border-t border-border">
        <SectionLabel>{t("propsFrameLabel")}</SectionLabel>
        <div className="grid grid-cols-8 gap-1">
          {FRAME_PALETTE.map((color) => (
            <Swatch
              key={color}
              color={color}
              selected={item.frameColor.toUpperCase() === color.toUpperCase()}
              onClick={() => updateItem(item.id, { frameColor: color })}
            />
          ))}
        </div>
        <SliderRow
          label={t("propsFrameWidth")}
          value={item.frameWidth}
          valueLabel={formatLength(item.frameWidth, unit)}
          min={0}
          max={10}
          step={0.5}
          onChange={(v) => updateItem(item.id, { frameWidth: v })}
        />
      </div>

      {/* MAT — palette + width slider (0 = no mat) */}
      <div className="flex flex-col gap-2">
        <SectionLabel>{t("propsMatLabel")}</SectionLabel>
        <div className="grid grid-cols-6 gap-1">
          {MAT_PALETTE.map((color) => (
            <Swatch
              key={color}
              color={color}
              selected={item.matColor.toUpperCase() === color.toUpperCase()}
              onClick={() => updateItem(item.id, { matColor: color })}
            />
          ))}
        </div>
        <SliderRow
          label={t("propsMatWidth")}
          value={item.matWidth}
          valueLabel={formatLength(item.matWidth, unit)}
          min={0}
          max={10}
          step={0.5}
          onChange={(v) => updateItem(item.id, { matWidth: v })}
        />
      </div>
    </aside>
  );
}

// Frame chrome palette — 8 colors per spec: black, white, dark espresso,
// medium brown, tan, beige, light gray, dark gray. Material variants
// are encoded by the chosen tone (wood vs neutral) — there's no
// separate "material" control in this iteration.
const FRAME_PALETTE = [
  "#1A1A1A",
  "#FFFFFF",
  "#3B2A1F",
  "#8B5A3C",
  "#C9A179",
  "#D9C7AB",
  "#C4C4C4",
  "#4A4A4A",
];

// Mat palette — 6 neutrals from white to black for pairing with the
// frame chrome. "No mat" is achieved via Mat width = 0 (no separate
// toggle).
const MAT_PALETTE = [
  "#FFFFFF",
  "#F5EDDB",
  "#E8DBC5",
  "#C9BFAF",
  "#4A5560",
  "#1A1A1A",
];

// Collapse-to-strip toggle in the panel header — mirror of the Library's.
// md+ only: the stacked mobile layout has no strip to collapse into.
function CollapseButton({ onClick }: { onClick?: () => void }) {
  if (!onClick) return null;
  return (
    <button
      onClick={onClick}
      className="hidden md:grid h-6 w-6 place-items-center rounded-[2px] text-text-muted hover:text-text hover:bg-bg transition-colors shrink-0"
      aria-label="Collapse panel"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 3v18" />
      </svg>
    </button>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-[10px] font-semibold uppercase text-text-muted"
      style={{ letterSpacing: "0.05em" }}
    >
      {children}
    </p>
  );
}

// Compact prefixed number input — single-line h-8 box with an inline
// W / H / X / Y prefix. Custom keydown handler to wire the spec's
// arrow / shift-arrow nudge contract for X/Y inputs.
function PrefixedNumberInput({
  prefix,
  value,
  step = 1,
  onChange,
  onArrow,
}: {
  prefix: string;
  value: number;
  step?: number;
  onChange: (v: number) => void;
  onArrow?: (direction: 1 | -1, big: boolean) => void;
}) {
  return (
    <label className="flex-1 min-w-0 h-8 flex items-center px-2 rounded border border-border bg-bg gap-1.5 focus-within:border-text transition-colors">
      <span className="text-[11px] font-semibold text-text-muted">{prefix}</span>
      <input
        type="number"
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        onKeyDown={(e) => {
          if (!onArrow) return;
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
            onArrow(e.key === "ArrowUp" ? 1 : -1, e.shiftKey);
          }
        }}
        className="w-full min-w-0 bg-transparent outline-none text-sm font-medium tabular-nums"
      />
    </label>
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
      onClick={onClick}
      style={{ background: color }}
      className={`aspect-square w-full rounded transition-all ${
        selected
          ? "ring-2 ring-accent ring-inset"
          : "ring-[0.5px] ring-border-strong hover:ring-text"
      }`}
      aria-pressed={selected}
      title={color}
    />
  );
}

function SliderRow({
  label,
  value,
  valueLabel,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs text-text-muted">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 min-w-0"
        />
        <div className="h-7 w-[52px] shrink-0 rounded border border-border bg-bg grid place-items-center text-[11px] font-medium tabular-nums text-text">
          {valueLabel}
        </div>
      </div>
    </div>
  );
}

// Effective print DPI = source-image pixels ÷ printed width × 2.54 (cm→in).
// We surface this live in the panel so the user can shrink an item until the
// DPI clears the "wall distance" threshold without leaving the editor.
function dpiQualityKey(dpi: number): TranslationKey {
  if (dpi >= 250) return "dpiQualityGood";
  if (dpi >= 150) return "dpiQualityWall";
  if (dpi >= 100) return "dpiQualityWarn";
  return "dpiQualityBad";
}

function PrintQualityRow({ item }: { item: WallItem }) {
  const t = useT();
  const natW = item.naturalWidth ?? 0;
  const dpi =
    natW > 0 && item.width > 0 ? Math.round((natW / item.width) * 2.54) : 0;
  // Score on a 0–100 scale where 300 DPI is the reference (= 100). Higher
  // resolutions cap at 100 — the goal is "good enough for a sharp print",
  // not a chase for unbounded detail.
  const score = dpi > 0 ? Math.min(100, Math.round((dpi / 300) * 100)) : 0;
  const known = dpi > 0;
  const tone =
    dpi >= 150
      ? "text-text-muted"
      : dpi >= 100
        ? "text-amber-600"
        : "text-red-600";

  return (
    <div className="flex flex-col gap-1.5">
      {known ? (
        <>
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold font-mono text-text leading-none tabular-nums">
                {score}
              </span>
              <span className="text-xs text-text-muted">/ 100</span>
            </div>
            <span className="text-[11px] text-text-muted tabular-nums">
              {dpi} DPI
            </span>
          </div>
          <p className={`text-[11px] leading-snug ${tone}`}>
            {t(dpiQualityKey(dpi))}
          </p>
        </>
      ) : (
        <p className="text-[11px] leading-snug text-text-muted">
          {t("dpiUnknown")}
        </p>
      )}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[11px] text-text-muted">{label}</span>
      {children}
    </label>
  );
}

function ColorSwatch({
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
      onClick={onClick}
      className={`h-7 w-7 rounded-full border transition-all ${
        selected
          ? "border-text scale-110 ring-2 ring-text/20"
          : "border-border hover:border-border-strong"
      }`}
      style={{ background: color }}
      title={color}
    />
  );
}

function ColorPickerSwatch({
  color,
  onChange,
}: {
  color: string;
  onChange: (c: string) => void;
}) {
  return (
    <label
      className="h-7 w-7 rounded-full border border-border-strong overflow-hidden cursor-pointer relative"
      title="Custom color"
    >
      <span
        className="absolute inset-0"
        style={{
          background:
            "conic-gradient(from 0deg, #ef4444, #f59e0b, #84cc16, #06b6d4, #6366f1, #ec4899, #ef4444)",
        }}
      />
      <input
        type="color"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
    </label>
  );
}

// One layout-preset tile in the editor's empty state. The preview slot
// is a tiny abstract diagram of the layout shape, label sits below.
function PresetCard({
  label,
  onClick,
  preview,
}: {
  label: string;
  onClick: () => void;
  preview: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col gap-2 p-3 rounded border border-border hover:border-text bg-bg/40 hover:bg-bg transition-colors group"
    >
      <div className="aspect-[4/3] w-full bg-bg/60 rounded grid place-items-center p-2">
        {preview}
      </div>
      <span className="text-[11px] font-semibold text-text">{label}</span>
    </button>
  );
}

// Tiny SVG-ish previews for the four presets. Built with plain divs so
// they pick up the theme colours and stay crisp at any zoom.
function previewBlock(extra?: string) {
  return `bg-text-muted/30 rounded-[1px] ${extra ?? ""}`;
}
function PreviewSingle() {
  // Mini diagram for the "Curated" 5-frame gallery wall preset.
  // Outer-rect coordinates expressed as percentages of the 400 × 250
  // cm wall so the mini and the full-size layout stay proportional.
  // Source values live in layouts.ts → PRESETS.single.
  return (
    <div className="relative w-full h-full">
      <div className={`${previewBlock()} absolute`} style={{ left: "12.5%", top: "9.2%", width: "20%", height: "73.6%" }} />
      <div className={`${previewBlock()} absolute`} style={{ left: "40%", top: "9.2%", width: "20%", height: "44%" }} />
      <div className={`${previewBlock()} absolute`} style={{ left: "40%", top: "57.2%", width: "20%", height: "25.6%" }} />
      <div className={`${previewBlock()} absolute`} style={{ left: "67.5%", top: "9.2%", width: "20%", height: "44%" }} />
      <div className={`${previewBlock()} absolute`} style={{ left: "67.5%", top: "57.2%", width: "20%", height: "25.6%" }} />
    </div>
  );
}
function PreviewSideBySide() {
  return (
    <div className="w-full h-full flex items-center justify-center gap-1.5">
      <div className={`${previewBlock()} h-3/4 w-2/5`} />
      <div className={`${previewBlock()} h-3/4 w-2/5`} />
    </div>
  );
}
function PreviewStack() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-1">
      <div className={`${previewBlock()} h-2/5 w-3/4`} />
      <div className={`${previewBlock()} h-2/5 w-3/4`} />
    </div>
  );
}
function PreviewGrid() {
  return (
    <div className="w-3/4 h-3/4 grid grid-cols-2 grid-rows-2 gap-1">
      <div className={previewBlock()} />
      <div className={previewBlock()} />
      <div className={previewBlock()} />
      <div className={previewBlock()} />
    </div>
  );
}
function PreviewTriptych() {
  return (
    <div className="w-full h-full flex items-center justify-center gap-1">
      <div className={`${previewBlock()} h-1/2 w-1/4`} />
      <div className={`${previewBlock()} h-1/2 w-1/4`} />
      <div className={`${previewBlock()} h-1/2 w-1/4`} />
    </div>
  );
}
function PreviewAsymmetric() {
  return (
    <div className="w-full h-full flex items-center justify-center gap-1.5">
      <div className={`${previewBlock()} w-2/5 h-3/4`} />
      <div className="flex flex-col gap-1 w-1/4 h-3/4">
        <div className={`${previewBlock()} flex-1`} />
        <div className={`${previewBlock()} flex-1`} />
        <div className={`${previewBlock()} flex-1`} />
      </div>
    </div>
  );
}
