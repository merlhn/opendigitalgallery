"use client";

import { useEffect, useRef, useState } from "react";
import { useWall } from "@/lib/store";
import { POSTERS, localizedPoster, posterImage } from "@/lib/posters";
import { useLocale } from "@/lib/settings";
import Sidebar from "@/components/Sidebar";
import CanvasWall from "@/components/CanvasWall";
import PropertiesPanel from "@/components/PropertiesPanel";
import { DEFAULT_FRAME_HEX } from "@/lib/frames";

// Row height: just tall enough for the wall plus its chrome, so the canvas
// has no empty band under the button rows. Sidebar / CanvasWall /
// PropertiesPanel all stretch to this height. CanvasWall fits the wall
// inside the card with a 48 px gutter on the sides and top, and 48 + 36 px
// at the bottom (the two button rows under the wall), so a width-limited
// wall needs (colWidth − 96) × h / w + 132 px. Capped at colWidth × 0.957
// (the old fixed ratio) for tall walls, which then fit by height instead,
// and floored so the side panels' content always fits.
const EMBED_ROW_HEIGHT_MAX_RATIO = 0.957;
const EMBED_CANVAS_CHROME_X = 96;
const EMBED_CANVAS_CHROME_Y = 132;
const EMBED_ROW_MIN_HEIGHT = 600;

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
  frameColor: DEFAULT_FRAME_HEX,
  frameWidth: 3,
  matColor: "#FFFFFF",
  matWidth: 4,
} as const;

export default function EmbeddedApp() {
  const { items, loadDesign, wall } = useWall();
  const locale = useLocale();
  const canvasColRef = useRef<HTMLDivElement | null>(null);
  const [colWidth, setColWidth] = useState<number | null>(null);
  useEffect(() => {
    const el = canvasColRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setColWidth(w);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const rowHeight =
    colWidth == null
      ? null
      : Math.max(
          EMBED_ROW_MIN_HEIGHT,
          Math.min(
            colWidth * EMBED_ROW_HEIGHT_MAX_RATIO,
            ((colWidth - EMBED_CANVAS_CHROME_X) * wall.height) / wall.width + EMBED_CANVAS_CHROME_Y,
          ),
        );

  // Seed the landing-page tool on first mount with the three-poster
  // triptych (DEFAULT_TRIPTYCH), into both the wall and the Library, so the
  // visitor lands on a finished, populated gallery wall rather than blank
  // frames. Guarded on items.length so it never overwrites anything already
  // placed (e.g. via an upstream share-hash route on Landing.tsx).
  const seededRef = useRef(false);
  useEffect(() => {
    if (seededRef.current) return;
    if (items.length > 0) {
      seededRef.current = true;
      return;
    }
    seededRef.current = true;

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
        src: posterImage(poster!.slug, "hero"),
        name: localizedPoster(poster!, locale).title,
        x: slot.x,
        y: 59,
        width: 88,
        height: 132,
        naturalWidth: poster!.digitalPixels.width,
        naturalHeight: poster!.digitalPixels.height,
      })),
      uploads: seeds.map(({ poster }) => ({
        src: posterImage(poster!.slug, "hero"),
        name: localizedPoster(poster!, locale).title,
        naturalWidth: poster!.digitalPixels.width,
        naturalHeight: poster!.digitalPixels.height,
      })),
    });
  }, [items.length, loadDesign, locale]);

  return (
    <div className="rounded-[20px] bg-card p-3 md:p-4">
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
