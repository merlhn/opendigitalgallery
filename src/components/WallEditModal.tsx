"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useT } from "@/lib/settings";

const PRESET_WHITE = "#FFFFFF";
const MIN_CM = 100;
const MAX_CM = 1000;

type Props = {
  open: boolean;
  initialColor: string;
  initialWidth: number;
  initialHeight: number;
  onCancel: () => void;
  onSave: (params: { color: string; width: number; height: number }) => void;
};

export default function WallEditModal({
  open,
  initialColor,
  initialWidth,
  initialHeight,
  onCancel,
  onSave,
}: Props) {
  const t = useT();
  const [color, setColor] = useState(initialColor);
  const [width, setWidth] = useState<string>(String(initialWidth));
  const [height, setHeight] = useState<string>(String(initialHeight));
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // Re-seed local state every time the modal opens so a cancel doesn't leak
  // half-typed values into the next session.
  useEffect(() => {
    if (!open) return;
    setColor(initialColor);
    setWidth(String(initialWidth));
    setHeight(String(initialHeight));
  }, [open, initialColor, initialWidth, initialHeight]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement;
    const focusables = modalRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  if (!open) return null;

  const widthNum = Number(width);
  const heightNum = Number(height);
  const widthValid =
    Number.isFinite(widthNum) && widthNum >= MIN_CM && widthNum <= MAX_CM;
  const heightValid =
    Number.isFinite(heightNum) && heightNum >= MIN_CM && heightNum <= MAX_CM;
  const canSave = widthValid && heightValid;

  const submit = () => {
    if (!canSave) return;
    onSave({
      color,
      width: Math.round(widthNum),
      height: Math.round(heightNum),
    });
  };

  const isWhitePreset = color.toUpperCase() === PRESET_WHITE;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface rounded-lg border border-border max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 id={titleId} className="text-base font-bold text-text">
            {t("editWallTitle")}
          </h2>
          <button
            onClick={onCancel}
            className="h-7 w-7 grid place-items-center rounded-full text-text-muted hover:text-text hover:bg-bg transition-colors"
            aria-label={t("cancel")}
          >
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="px-6 py-5 flex flex-col gap-5">
          <section className="flex flex-col gap-2">
            <span className="text-[11px] text-text-muted font-semibold uppercase tracking-wider">
              {t("editWallColor")}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setColor(PRESET_WHITE)}
                className={`flex items-center gap-2 px-3 h-10 rounded border text-xs font-semibold transition-colors ${
                  isWhitePreset
                    ? "border-text bg-bg"
                    : "border-border hover:border-text"
                }`}
              >
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ background: PRESET_WHITE }}
                />
                <span>{t("editWallColorWhite")}</span>
              </button>
              <label
                className={`flex items-center gap-2 px-3 h-10 rounded border text-xs font-semibold cursor-pointer transition-colors ${
                  isWhitePreset
                    ? "border-border hover:border-text"
                    : "border-text bg-bg"
                }`}
              >
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ background: color }}
                />
                <span>{t("editWallColorCustom")}</span>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value.toUpperCase())}
                  className="sr-only"
                />
              </label>
            </div>
          </section>

          <section className="flex flex-col gap-2">
            <span className="text-[11px] text-text-muted font-semibold uppercase tracking-wider">
              {t("editWallSize")}
            </span>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] text-text-muted font-medium">
                  {t("editWallWidthLabel")}
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={MIN_CM}
                  max={MAX_CM}
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && canSave) submit();
                  }}
                  className={`w-full bg-bg border rounded px-3 py-2 text-sm font-medium focus:outline-none focus:border-text ${
                    widthValid ? "border-border" : "border-red-500"
                  }`}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[11px] text-text-muted font-medium">
                  {t("editWallHeightLabel")}
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={MIN_CM}
                  max={MAX_CM}
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && canSave) submit();
                  }}
                  className={`w-full bg-bg border rounded px-3 py-2 text-sm font-medium focus:outline-none focus:border-text ${
                    heightValid ? "border-border" : "border-red-500"
                  }`}
                />
              </label>
            </div>
            <p className="text-[11px] text-text-muted/80 leading-snug">
              {MIN_CM}–{MAX_CM} cm
            </p>
          </section>
        </div>

        <footer className="flex justify-end gap-2 px-6 py-4 border-t border-border">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold text-text-muted hover:text-text rounded-full hover:bg-bg transition-colors"
          >
            {t("cancel")}
          </button>
          <button
            onClick={submit}
            disabled={!canSave}
            className="px-5 py-2 text-sm font-bold text-bg bg-text hover:bg-text/85 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t("save")}
          </button>
        </footer>
      </div>
    </div>
  );
}
