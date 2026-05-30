"use client";

import { useEffect, useRef, useState } from "react";
import { useWall } from "@/lib/store";
import { LAYOUTS } from "@/lib/layouts";
import { POSTERS, localizedPoster } from "@/lib/posters";
import { useLocale } from "@/lib/settings";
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
// Default composition — a triptych of three of our own posters, framed AND
// dropped into the Library, so a fresh visitor lands on a finished, editable
// gallery wall (and can swap in their own prints). Three 2:3 portraits at
// 88×132 cm with 22 cm gaps, centred on the 400×250 wall: outer footprint is
// 102×146 (frame+mat off = 7), so outer x sits at 25 / 149 / 273 and outer y
// at 52 — i.e. image x at 32 / 156 / 280, image y at 59.
const DEFAULT_TRIPTYCH = [
  { slug: "punch-drunk-love", x: 32 },
  { slug: "new-york-book-country", x: 156 },
  { slug: "max-bill", x: 280 },
];
const DEFAULT_FRAME = {
  rotation: 0,
  frameColor: "#1A1A1A",
  frameWidth: 3,
  matColor: "#FFFFFF",
  matWidth: 4,
} as const;

export default function EmbeddedApp() {
  const { items, loadDesign } = useWall();
  const locale = useLocale();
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
  //   2) Default — drop the three-poster triptych (DEFAULT_TRIPTYCH) into
  //      both the wall and the Library so the visitor lands on a finished,
  //      populated gallery wall rather than blank frames.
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

    // Default triptych of our own posters — framed on the wall and mirrored
    // into the Library. Coords are IMAGE positions (item.x / item.y = print
    // top-left; item.width / item.height = print size in cm); frame + mat
    // (off = 7) extend OUTWARD on every side. hero.jpg renders crisply on
    // the wall; digitalPixels feeds the real print-resolution DPI readout.
    const seeds = DEFAULT_TRIPTYCH.map((slot) => ({
      slot,
      poster: POSTERS.find((p) => p.slug === slot.slug),
    })).filter((e) => e.poster);
    loadDesign({
      wall: { width: 400, height: 250 },
      wallColor: "#FFFFFF",
      items: seeds.map(({ slot, poster }) => ({
        ...DEFAULT_FRAME,
        src: `/posters/${poster!.slug}/hero.jpg`,
        name: localizedPoster(poster!, locale).title,
        x: slot.x,
        y: 59,
        width: 88,
        height: 132,
        naturalWidth: poster!.digitalPixels.width,
        naturalHeight: poster!.digitalPixels.height,
      })),
      uploads: seeds.map(({ poster }) => ({
        src: `/posters/${poster!.slug}/hero.jpg`,
        name: localizedPoster(poster!, locale).title,
        naturalWidth: poster!.digitalPixels.width,
        naturalHeight: poster!.digitalPixels.height,
      })),
    });
  }, [items.length, loadDesign, locale]);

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
