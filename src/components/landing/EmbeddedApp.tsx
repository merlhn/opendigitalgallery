"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/settings";
import Sidebar from "@/components/Sidebar";
import CanvasWall, { type ScaleInfo } from "@/components/CanvasWall";
import PropertiesPanel from "@/components/PropertiesPanel";

// Row height = canvas_col_width × this ratio. Sidebar / CanvasWall /
// PropertiesPanel all stretch to this height, so all three cards stay the
// same height. The wall inside the canvas is aspect-fitted to wall.width /
// wall.height (cm) with a gutter on every side, so this ratio only
// controls how tall the embed FRAME feels — the wall itself self-sizes.
const EMBED_ROW_HEIGHT_RATIO = 0.957;

// Holds the scale-info state pushed up from CanvasWall (since wallPxWidth is a
// DOM measurement that lives inside the component) and renders the scale
// explanation as a caption underneath the surface card.
export default function EmbeddedApp() {
  const t = useT();
  const [scaleInfo, setScaleInfo] = useState<ScaleInfo | null>(null);
  const canvasColRef = useRef<HTMLDivElement | null>(null);
  const [rowHeight, setRowHeight] = useState<number | null>(null);
  useEffect(() => {
    const el = canvasColRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setRowHeight(w * EMBED_ROW_HEIGHT_RATIO);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="rounded-xl bg-surface border border-border p-3 md:p-4 shadow-sm">
      <div
        className="w-full flex flex-col md:flex-row gap-3 md:gap-4 items-stretch md:min-h-0"
        style={rowHeight ? { height: rowHeight } : undefined}
      >
        <Sidebar />
        <div ref={canvasColRef} className="flex md:flex-1 md:min-w-0">
          <CanvasWall embed onScaleChange={setScaleInfo} />
        </div>
        <PropertiesPanel />
      </div>
      {/* Scale row — sits inside the same outer card as the canvas, with
          md spacers that mirror Sidebar/PropertiesPanel widths so the pill
          snaps to the canvas column's LEFT edge and the explanation prose
          snaps to its RIGHT edge. */}
      {scaleInfo && (
        <div className="flex w-full gap-3 md:gap-4 mt-3">
          {/* Left spacer mirrors Sidebar width (215px) so the scale pill
              snaps to the canvas column's left edge. */}
          <div className="hidden md:block md:w-[215px] shrink-0" aria-hidden />
          <div className="flex-1 min-w-0 flex flex-col md:flex-row items-center md:justify-between gap-3 text-[10px] md:text-[11px] text-text-muted/80">
            <div className="shrink-0 flex items-center gap-3 bg-surface border border-border rounded-full px-3 py-1.5 text-[11px] font-semibold text-text-muted whitespace-nowrap">
              <div className="flex items-center gap-1.5">
                <div
                  className="relative"
                  style={{ width: scaleInfo.barPx, height: 7 }}
                >
                  <span className="absolute left-0 top-0 bottom-0 w-px bg-current" />
                  <span className="absolute right-0 top-0 bottom-0 w-px bg-current" />
                  <span className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-current" />
                </div>
                <span>{scaleInfo.barLabel}</span>
              </div>
              <span className="opacity-40">·</span>
              <span>1:{scaleInfo.ratioDenom}</span>
            </div>
            <p className="leading-snug">
              <span className="block">
                {t("scaleExplanation1")}{" "}
                <strong className="font-semibold">{scaleInfo.barLabel}</strong>
                {t("scaleExplanation2")}
              </span>
              <span className="block">
                1:{scaleInfo.ratioDenom}
                {t("scaleExplanation3")}{" "}
                <strong className="font-semibold">
                  {scaleInfo.ratioDenom} {t("scaleExplanation4")}
                </strong>
              </span>
            </p>
          </div>
          <div className="hidden md:block md:w-60 shrink-0" aria-hidden />
        </div>
      )}
    </div>
  );
}
