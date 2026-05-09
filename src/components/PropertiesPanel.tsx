"use client";

import { useWall } from "@/lib/store";
import { useT, type TranslationKey } from "@/lib/settings";
import type { WallItem } from "@/lib/types";

const FRAME_DEFAULT_COLOR = "#1A1A1A";

export default function PropertiesPanel() {
  const {
    items,
    selectedId,
    aspectLocked,
    viewOnly,
    updateItem,
    removeItem,
    setAspectLocked,
    addFrame,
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
      <aside className="hidden md:flex w-60 shrink-0 bg-surface border border-border rounded-xl p-4 flex-col gap-4">
        <h3 className="text-xs font-medium text-text truncate leading-none shrink-0">
          {t("imageEditorHeading")}
        </h3>
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
          <p className="text-xs text-text-muted">
            {t("noSelectionDesc")}
          </p>
          <div className="w-full flex flex-col items-stretch gap-1.5 mt-2">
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
              <span>{t("noSelectionAddFrame")}</span>
            </button>
            <p className="text-[11px] text-text-muted/80 leading-snug">
              {t("noSelectionAddFrameHint")}
            </p>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-full md:w-60 shrink-0 bg-surface border border-border rounded-lg md:rounded-xl p-3 md:p-4 flex flex-col gap-3 md:gap-4 overflow-y-auto thin-scroll md:max-h-none max-h-[40vh]">
      <div className="flex items-center justify-between gap-2 shrink-0 h-6">
        <h3 className="text-xs font-medium text-text truncate leading-none">
          {t("imageEditorHeading")}
        </h3>
      </div>
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xs font-bold tracking-wider uppercase text-text-muted">
            {t("imageHeading")}
          </h3>
          <p
            className="text-sm font-semibold text-text mt-0.5 truncate max-w-[150px]"
            title={item.name || (item.src ? t("imageFallback") : t("emptyFrameLabel"))}
          >
            {item.name || (item.src ? t("imageFallback") : t("emptyFrameLabel"))}
          </p>
        </div>
        <div className="flex gap-1">
          <IconBtn label={t("delete")} onClick={() => removeItem(item.id)}>
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
              <path d="M4 6h12M8 6V4h4v2M6 6l1 11h6l1-11" />
            </svg>
          </IconBtn>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-end">
        <label className="flex flex-col gap-1.5">
          <span className="text-[11px] text-text-muted">{t("widthCm")}</span>
          <input
            type="number"
            value={Math.round(item.width)}
            onChange={(e) => updateSize("width", Number(e.target.value) || 0)}
            className="w-full bg-bg border border-border rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-text"
          />
        </label>
        <button
          onClick={() => setAspectLocked(!aspectLocked)}
          title={aspectLocked ? t("aspectLockedTitle") : t("aspectUnlockedTitle")}
          className={`mb-0.5 grid place-items-center h-9 w-9 rounded border transition-colors ${
            aspectLocked
              ? "border-accent bg-accent/10 text-accent hover:bg-accent/15"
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
        <label className="flex flex-col gap-1.5">
          <span className="text-[11px] text-text-muted">{t("heightCm")}</span>
          <input
            type="number"
            value={Math.round(item.height)}
            onChange={(e) => updateSize("height", Number(e.target.value) || 0)}
            className="w-full bg-bg border border-border rounded px-2.5 py-1.5 text-sm focus:outline-none focus:border-text"
          />
        </label>
      </div>

      {item.src ? (
        <PrintQualityRow item={item} />
      ) : (
        <p className="text-[11px] text-text-muted/80 leading-snug bg-bg border border-border rounded px-3 py-2">
          {t("emptyFrameHint")}
        </p>
      )}

      <div className="pt-2 border-t border-border">
        {item.frameWidth === 0 && item.matWidth === 0 ? (
          <button
            onClick={() =>
              updateItem(item.id, { frameWidth: 2, matWidth: 2 })
            }
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded border border-dashed border-border-strong hover:border-text bg-bg/50 hover:bg-bg text-sm font-semibold text-text-muted hover:text-text transition-colors"
          >
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
            >
              <rect x="3" y="3" width="14" height="14" rx="1.5" />
              <rect x="6.5" y="6.5" width="7" height="7" rx="0.5" />
            </svg>
            <span>{t("addFrame")}</span>
          </button>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold tracking-wider uppercase text-text-muted">
                {t("frameHeading")}
              </h4>
              <button
                onClick={() =>
                  updateItem(item.id, { frameWidth: 0, matWidth: 0 })
                }
                className="text-[11px] font-semibold text-text-muted hover:text-text transition-colors"
                title={t("removeFrame")}
              >
                {t("remove")}
              </button>
            </div>

            <div>
              <p className="text-[11px] text-text-muted mb-2">{t("frameColor")}</p>
              <div className="flex gap-2 flex-wrap">
                <ColorSwatch
                  color={FRAME_DEFAULT_COLOR}
                  selected={item.frameColor === FRAME_DEFAULT_COLOR}
                  onClick={() =>
                    updateItem(item.id, { frameColor: FRAME_DEFAULT_COLOR })
                  }
                />
                <ColorPickerSwatch
                  color={item.frameColor}
                  onChange={(c) => updateItem(item.id, { frameColor: c })}
                />
              </div>
            </div>

            <div>
              <p className="text-[11px] text-text-muted mb-2">{t("frameMaterial")}</p>
              <button className="w-full flex items-center px-3 py-2 rounded border border-text bg-bg text-left cursor-default">
                <span className="text-xs font-medium text-text">{t("wood")}</span>
              </button>
            </div>

            <Row label={`${t("frameWidth")}: ${item.frameWidth} cm`}>
              <input
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={item.frameWidth}
                onChange={(e) =>
                  updateItem(item.id, { frameWidth: Number(e.target.value) })
                }
                className="w-full"
              />
            </Row>

            <div>
              <p className="text-[11px] text-text-muted mb-2">{t("matting")}</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    if (item.matWidth === 0)
                      updateItem(item.id, { matWidth: 2, matColor: "#FFFFFF" });
                    else
                      updateItem(item.id, { matColor: "#FFFFFF" });
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded border text-left transition-colors ${
                    item.matWidth > 0
                      ? "border-text bg-bg"
                      : "border-border hover:border-border-strong"
                  }`}
                >
                  <span className="h-5 w-5 rounded-full bg-white border border-border-strong shrink-0" />
                  <span className="text-xs font-medium text-text">{t("matWhite")}</span>
                </button>
                <button
                  onClick={() => updateItem(item.id, { matWidth: 0 })}
                  className={`flex items-center gap-2 px-3 py-2 rounded border text-left transition-colors ${
                    item.matWidth === 0
                      ? "border-text bg-bg"
                      : "border-border hover:border-border-strong"
                  }`}
                >
                  <span className="h-5 w-5 rounded-full border border-border-strong shrink-0 relative overflow-hidden">
                    <span
                      className="absolute top-1/2 left-0 right-0 h-px bg-border-strong"
                      style={{ transform: "translateY(-0.5px) rotate(-45deg)" }}
                    />
                  </span>
                  <span className="text-xs font-medium text-text">{t("matNone")}</span>
                </button>
              </div>
            </div>

            {item.matWidth > 0 && (
              <Row label={`${t("matWidth")}: ${item.matWidth} cm`}>
                <input
                  type="range"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={item.matWidth}
                  onChange={(e) =>
                    updateItem(item.id, { matWidth: Number(e.target.value) })
                  }
                  className="w-full"
                />
              </Row>
            )}
          </div>
        )}
      </div>

    </aside>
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
  const dpi = natW > 0 && item.width > 0 ? Math.round((natW / item.width) * 2.54) : 0;
  const known = dpi > 0;
  const tone =
    dpi >= 150 ? "text-text-muted" : dpi >= 100 ? "text-amber-600" : "text-red-600";

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-text-muted">{t("effectiveDpi")}</span>
        {known && (
          <span className="text-sm font-bold font-mono text-text leading-none">
            {dpi}
          </span>
        )}
      </div>
      <p className={`text-[11px] leading-snug ${known ? tone : "text-text-muted"}`}>
        {known ? t(dpiQualityKey(dpi)) : t("dpiUnknown")}
      </p>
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

function IconBtn({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className="h-8 w-8 grid place-items-center text-text-muted hover:text-text hover:bg-bg rounded transition-colors"
    >
      {children}
    </button>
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
