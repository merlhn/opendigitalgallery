"use client";

import { useEffect, useState } from "react";
import type { Upload } from "@/lib/store";

type Props = {
  upload: Upload | null;
  onClose: () => void;
  onAdd: (
    src: string,
    width: number,
    height: number,
    name: string
  ) => void;
};

const PRESETS = [
  { dpi: 300, label: "En iyi", desc: "Yakından (≤50 cm) bakılan fotoğraf / sanat baskısı", recommended: false },
  { dpi: 275, label: "Çok iyi", desc: "Yüksek kaliteli baskı", recommended: false },
  { dpi: 250, label: "İyi", desc: "Kaliteli profesyonel baskı", recommended: false },
  { dpi: 200, label: "Standart", desc: "Duvar mesafesinde (1-2 m) net görünen poster", recommended: true },
  { dpi: 150, label: "Büyük", desc: "Uzak mesafede (3+ m) bakılan büyük poster", recommended: false },
];

function dpiQuality(dpi: number) {
  if (dpi >= 250)
    return {
      label: "Yakından bakılsa bile net (≤50 cm)",
      tone: "good",
    };
  if (dpi >= 150)
    return {
      label: "Duvar mesafesinde net (1-2 m)",
      tone: "good",
    };
  if (dpi >= 100)
    return {
      label: "Sadece uzaktan kabul edilebilir (3+ m)",
      tone: "warn",
    };
  return {
    label: "Yetersiz · pikseller fark edilir",
    tone: "bad",
  };
}

export default function UploadDetailsModal({ upload, onClose, onAdd }: Props) {
  const [width, setWidth] = useState(50);

  useEffect(() => {
    if (!upload) return;
    if (upload.naturalWidth) {
      // Default to 200 DPI — wall-art viewing-distance standard.
      setWidth(Math.max(5, Math.round((upload.naturalWidth / 200) * 2.54)));
    } else {
      setWidth(50);
    }
  }, [upload?.id, upload?.naturalWidth]);

  // Close on Escape
  useEffect(() => {
    if (!upload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [upload, onClose]);

  if (!upload) return null;

  const naturalW = upload.naturalWidth ?? 0;
  const naturalH = upload.naturalHeight ?? 0;
  const aspect = naturalH > 0 ? naturalW / naturalH : 1;
  const height = Math.max(5, Math.round(width / aspect));
  const effectiveDPI =
    width > 0 && naturalW > 0 ? Math.round((naturalW / width) * 2.54) : 0;
  const quality = dpiQuality(effectiveDPI);

  const presetSizes =
    naturalW && naturalH
      ? PRESETS.map((p) => ({
          ...p,
          w: Math.round((naturalW / p.dpi) * 2.54),
          h: Math.round((naturalH / p.dpi) * 2.54),
        }))
      : [];

  // Determine the simplest aspect ratio of the image. If the GCD-reduced
  // form has small numbers, use it directly. Otherwise, snap to the closest
  // common print ratio so suggested sizes are easy to remember.
  const ratio = (() => {
    if (!naturalW || !naturalH) return null;
    const gcd = (x: number, y: number): number =>
      y === 0 ? x : gcd(y, x % y);
    const g = gcd(naturalW, naturalH);
    let a = naturalW / g;
    let b = naturalH / g;
    if (a > 16 || b > 16) {
      const r = naturalW / naturalH;
      const candidates: Array<[number, number]> =
        naturalW < naturalH
          ? [
              [1, 1],
              [4, 5],
              [3, 4],
              [5, 7],
              [2, 3],
              [3, 5],
              [4, 7],
              [9, 16],
            ]
          : [
              [1, 1],
              [5, 4],
              [4, 3],
              [7, 5],
              [3, 2],
              [5, 3],
              [7, 4],
              [16, 9],
            ];
      let best = candidates[0];
      let minDiff = Infinity;
      for (const [ca, cb] of candidates) {
        const diff = Math.abs(ca / cb - r);
        if (diff < minDiff) {
          minDiff = diff;
          best = [ca, cb];
        }
      }
      a = best[0];
      b = best[1];
    }
    return { a, b };
  })();

  // Generate up to 2 nice cm-multiple suggestions. Prefer multipliers that
  // produce widths in the 15–60 cm range and divisible by 5 when possible.
  const ratioExamples = (() => {
    if (!ratio) return [] as string[];
    const out: string[] = [];
    for (let m = 1; m <= 30 && out.length < 2; m++) {
      const w = m * ratio.a;
      const h = m * ratio.b;
      const small = Math.min(w, h);
      const big = Math.max(w, h);
      if (small >= 15 && big <= 100 && w % 5 === 0) {
        out.push(`${w}×${h}`);
      }
    }
    return out;
  })();

  const handleAdd = () => {
    onAdd(upload.src, width, height, upload.name);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface rounded-2xl border border-border max-w-3xl w-full shadow-2xl max-h-[92vh] overflow-y-auto thin-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-3.5 border-b border-border">
          <h2 className="text-base font-bold text-text truncate" title={upload.name}>
            {upload.name || "Görsel detayları"}
          </h2>
          <button
            onClick={onClose}
            className="h-7 w-7 grid place-items-center rounded-full text-text-muted hover:text-text hover:bg-bg transition-colors"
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

        {/* Top: image + summary */}
        <section className="px-6 py-4 grid grid-cols-[170px_1fr] gap-5 items-start">
          <div className="aspect-square bg-bg rounded-lg border border-border overflow-hidden grid place-items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={upload.src}
              alt=""
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <div className="flex flex-col gap-2.5 min-w-0">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-text-muted font-bold mb-1">
                Piksel
              </p>
              <p className="text-sm font-semibold leading-tight">
                {naturalW > 0
                  ? `${naturalW} × ${naturalH} px`
                  : "Bilinmiyor"}
                {ratio && (
                  <span className="text-text-muted font-normal">
                    {" · "}
                    {ratio.a}:{ratio.b} oran
                  </span>
                )}
              </p>
            </div>

            {ratio && ratioExamples.length > 0 && (
              <p className="text-[12px] text-text-muted leading-relaxed">
                Bu görsel{" "}
                <strong className="text-text font-semibold">
                  {ratio.a}×{ratio.b}
                </strong>{" "}
                oranının katlarında kırpılmadan basılır — örn.{" "}
                <strong className="text-text font-semibold">
                  {ratioExamples.join(", ")} cm
                </strong>
                . Farklı oranlarda (örn. 13×29) görsel kırpılarak basılır.
              </p>
            )}
          </div>
        </section>

        {/* Wall size + DPI — primary action area, visually distinctive */}
        <section className="px-6 py-4 bg-accent/[0.05] border-y border-accent/20">
          <div className="flex items-baseline gap-2 mb-2.5">
            <h3 className="text-[11px] uppercase tracking-wider text-accent font-bold">
              Duvardaki ölçü
            </h3>
            <span className="text-[11px] text-text-muted">
              · Görsel duvarda bu ölçüde gözükecek
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 items-end">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-text-muted font-semibold">
                Genişlik (cm)
              </span>
              <input
                type="number"
                min={5}
                max={500}
                value={width}
                onChange={(e) =>
                  setWidth(
                    Math.max(5, Math.min(500, Number(e.target.value) || 0))
                  )
                }
                className="bg-surface border border-border-strong rounded-lg px-3 py-2 text-sm font-bold focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[11px] text-text-muted font-semibold">
                Yükseklik (cm)
              </span>
              <input
                type="number"
                value={height}
                readOnly
                className="bg-surface/50 border border-border rounded-lg px-3 py-2 text-sm font-bold text-text-muted cursor-not-allowed"
              />
            </label>
            {effectiveDPI > 0 && (
              <div className="flex flex-col gap-1">
                <span className="text-[11px] text-text-muted font-semibold">
                  Etkin DPI
                </span>
                <div className="flex items-baseline gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
                  <span className="text-base font-bold font-mono leading-none">
                    {effectiveDPI}
                  </span>
                  <span
                    className={`text-[11px] truncate ${
                      quality.tone === "good"
                        ? "text-text-muted"
                        : quality.tone === "warn"
                          ? "text-amber-600"
                          : "text-red-600"
                    }`}
                  >
                    {quality.label.split(" — ")[0]}
                  </span>
                </div>
              </div>
            )}
          </div>

          {effectiveDPI > 0 && (
            <p className="text-[10.5px] text-text-muted mt-2 font-mono">
              {naturalW} ÷ {width} × 2.54 = {effectiveDPI} DPI
              <span className="ml-2 not-italic font-sans">
                · {quality.label}
              </span>
            </p>
          )}
        </section>

        {/* Print presets — secondary helpers */}
        {presetSizes.length > 0 && (
          <section className="px-6 py-4">
            <div className="flex items-baseline justify-between mb-2 gap-3">
              <h3 className="text-[11px] uppercase tracking-wider text-text-muted font-bold">
                Önerilen baskı ölçüleri
              </h3>
              <p className="text-[11px] text-text-muted">
                Yüksek DPI = daha yakından net görünür
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              {presetSizes.map((p) => {
                const active = Math.abs(width - p.w) <= 1;
                return (
                  <button
                    key={p.dpi}
                    onClick={() => setWidth(p.w)}
                    className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border text-left transition-colors ${
                      active
                        ? "border-text bg-bg"
                        : "border-border hover:border-border-strong"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <p className="text-[13px] font-bold">{p.label}</p>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-text-muted">
                        {p.dpi} DPI
                      </span>
                      {p.recommended && (
                        <span className="text-[9px] uppercase tracking-wider font-bold text-accent bg-accent/10 px-1.5 py-0.5 rounded-full">
                          Önerilen
                        </span>
                      )}
                      <span className="text-[11.5px] text-text-muted truncate hidden sm:inline">
                        · {p.desc}
                      </span>
                    </div>
                    <p className="text-[13px] font-mono font-semibold whitespace-nowrap">
                      {p.w} × {p.h} cm
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <footer className="flex justify-end gap-2 px-6 py-3.5 border-t border-border">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-text-muted hover:text-text rounded-full hover:bg-bg transition-colors"
          >
            İptal
          </button>
          <button
            onClick={handleAdd}
            className="px-5 py-2 text-sm font-bold text-bg bg-text hover:bg-text/85 rounded-full transition-colors"
          >
            Duvara ekle
          </button>
        </footer>
      </div>
    </div>
  );
}
