"use client";

import { useEffect, useRef, useState } from "react";
import { useWall } from "@/lib/store";
import { LAYOUTS } from "@/lib/layouts";
import Sidebar from "@/components/Sidebar";
import CanvasWall from "@/components/CanvasWall";
import PropertiesPanel from "@/components/PropertiesPanel";

// Row height = canvas_col_width × this ratio. Sidebar / CanvasWall /
// PropertiesPanel all stretch to this height, so all three cards stay the
// same height. The wall inside the canvas is aspect-fitted to wall.width /
// wall.height (cm) with a gutter on every side, so this ratio only
// controls how tall the embed FRAME feels — the wall itself self-sizes.
const EMBED_ROW_HEIGHT_RATIO = 0.957;

// Sidebar + CanvasWall + PropertiesPanel — three columns at a shared height
// derived from the canvas column's width. The scale pill / tooltip renders
// inside the canvas card itself (CanvasWall handles it), so this wrapper has
// no toolbar row of its own anymore.
export default function EmbeddedApp() {
  const { items, loadDesign } = useWall();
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

  // Seed the landing-page tool on first mount. Priority:
  //   1) URL ?template={slug} — explicit deep link from the templates
  //      page (or external link). Pre-populates with the matching
  //      LAYOUTS seed, then cleans the URL so refresh doesn't re-seed
  //      over the visitor's edits.
  //   2) Default — drop the 5-frame curated composition (mirrors PRESETS
  //      "Curated" in src/lib/layouts.ts) so the visitor lands on a
  //      populated wall rather than blank.
  // Guarded on items.length so neither path overwrites anything already
  // placed (e.g. via an upstream share-hash route on Landing.tsx).
  const seededRef = useRef(false);
  useEffect(() => {
    if (seededRef.current) return;
    if (items.length > 0) {
      seededRef.current = true;
      return;
    }
    seededRef.current = true;

    const params = new URLSearchParams(window.location.search);
    const templateSlug = params.get("template");
    if (templateSlug && LAYOUTS[templateSlug]) {
      loadDesign(LAYOUTS[templateSlug]);
      const url = new URL(window.location.href);
      url.searchParams.delete("template");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
      return;
    }

    // Default curated composition. Coords are stored as IMAGE positions
    // (item.x / item.y = print top-left; item.width / item.height = print
    // size). Frame + mat (off = 7) extend OUTWARD from these on every
    // side, so each item.x = the matching outer x in the preset + 7
    // (and width = outer width − 14). See layouts.ts → PRESETS.single
    // for the design rationale.
    const baseStyle = {
      rotation: 0,
      frameColor: "#1A1A1A",
      frameWidth: 3,
      matColor: "#FFFFFF",
      matWidth: 4,
    } as const;
    loadDesign({
      wall: { width: 400, height: 250 },
      wallColor: "#FFFFFF",
      items: [
        // F1 — left floor-anchored tall portrait
        { ...baseStyle, x: 57, y: 30, width: 66, height: 170 },
        // F2/F3 — middle column: portrait + square stack
        { ...baseStyle, x: 167, y: 30, width: 66, height: 96 },
        { ...baseStyle, x: 167, y: 150, width: 66, height: 50 },
        // F4/F5 — right column: same portrait + square stack
        { ...baseStyle, x: 277, y: 30, width: 66, height: 96 },
        { ...baseStyle, x: 277, y: 150, width: 66, height: 50 },
      ],
    });
  }, [items.length, loadDesign]);

  return (
    <div className="rounded-xl bg-surface border border-border p-3 md:p-4 shadow-sm">
      <div
        className="w-full flex flex-col md:flex-row gap-3 md:gap-4 items-stretch md:min-h-0"
        style={rowHeight ? { height: rowHeight } : undefined}
      >
        <Sidebar />
        <div ref={canvasColRef} className="flex md:flex-1 md:min-w-0">
          <CanvasWall embed />
        </div>
        <PropertiesPanel />
      </div>
    </div>
  );
}
