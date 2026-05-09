"use client";

import { useEffect, useRef, useState } from "react";
import { useWall } from "@/lib/store";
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

  // Default seed for the landing-page tool — when the embed first mounts
  // and the wall is still empty, drop three pre-placed empty portrait
  // frames in a row so the visitor lands on a populated wall they can
  // immediately see in action (drag, fill via Sidebar drops, frame
  // properties) rather than a blank surface. Frames are mat-less so the
  // print fills the opening edge-to-edge — keeps the seed visually
  // minimal until the user starts customising. Guarded on items.length
  // so it doesn't overwrite anything already placed.
  const seededRef = useRef(false);
  useEffect(() => {
    if (seededRef.current) return;
    if (items.length > 0) {
      seededRef.current = true;
      return;
    }
    seededRef.current = true;
    // Mirrors the "Curated" preset in src/lib/layouts.ts so the
    // landing-page tool opens with the same 6-frame salon-style
    // composition the user gets via the layout picker. Coords are
    // stored as IMAGE positions (item.x / item.y = print top-left;
    // item.width / item.height = print size). Frame + mat (off = 7)
    // extend OUTWARD from these on every side, so each item.x = the
    // matching outer x in the preset + 7 (and width = outer width −
    // 14). See layouts.ts → PRESETS.single for the design rationale.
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
        // F1 — left floor-to-ceiling portrait anchor
        { ...baseStyle, x: 70, y: 29, width: 56, height: 186 },
        // F2/F3 — middle column, portrait + square stack
        { ...baseStyle, x: 170, y: 45, width: 51, height: 96 },
        { ...baseStyle, x: 170, y: 165, width: 51, height: 50 },
        // F4/F5 — right column, portrait + landscape stack
        { ...baseStyle, x: 265, y: 35, width: 64, height: 128 },
        { ...baseStyle, x: 265, y: 187, width: 64, height: 28 },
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
