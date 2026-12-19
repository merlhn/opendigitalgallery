"use client";

import { memo, useRef, useState, type RefObject } from "react";
import type { WallItem } from "@/lib/types";
import { useWall } from "@/lib/store";
import { displayValue, formatLength } from "@/lib/units";
import { posterHeroFile, posterSlugOfPath } from "@/lib/posters";
import { canonicalFrameHex } from "@/lib/frames";
import { WOOD_TILE_CM, frameFinish, woodTextureUrl } from "@/app/[lang]/posters/[slug]/frameFinish";

type Handle = "tl" | "tr" | "bl" | "br";
const SIGN: Record<Handle, [number, number]> = {
  tl: [-1, -1],
  tr: [1, -1],
  bl: [-1, 1],
  br: [1, 1],
};

function rot(x: number, y: number, deg: number) {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return { x: x * c - y * s, y: x * s + y * c };
}

type Mode = "drag" | "resize" | "rotate";

type Start = {
  mx: number;
  my: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  mode: Mode;
  handle?: Handle;
  // Captured at pointerdown — wall's px-per-cm and viewport offset.
  // Avoids re-measurement during the drag.
  pxPerCm: number;
  wallLeft: number;
  wallTop: number;
};

type Props = {
  item: WallItem;
  isSelected: boolean;
  // True only while THIS item is being actively dragged. Elevates the
  // item above its siblings for the duration of the drag so it renders
  // over the frame it's being dropped onto. Deliberately NOT tied to
  // selection: a statically selected frame must stay at base z-order,
  // otherwise it occludes neighbors' measurement labels that happen to
  // extend over it (labels live inside each item's stacking context).
  isDragging?: boolean;
  wallWidth: number;
  wallHeight: number;
  wallElementRef: RefObject<HTMLDivElement | null>;
  showMeasurements?: boolean;
  aspectLocked?: boolean;
  readOnly?: boolean;
  // additive = true when the pointerdown carried Shift — the parent
  // toggles the item in/out of a multi-selection instead of replacing it.
  onSelect: (additive?: boolean) => void;
  onChange: (patch: Partial<WallItem>) => void;
  onDragMove?: (
    id: string,
    candidate: { x: number; y: number; width: number; height: number }
  ) => { x: number; y: number };
  // Called when a drag (move) gesture finishes. The id + final cm
  // coordinates + the starting (pre-drag) coordinates let the parent
  // decide whether to transfer the image into an empty frame the dragged
  // item now overlaps, or swap images with a filled frame and snap the
  // source back to its start position.
  onDragEnd?: (params: {
    id: string;
    x: number;
    y: number;
    startX: number;
    startY: number;
    width: number;
    height: number;
  }) => void;
};

function FramedItem({
  item,
  isSelected,
  isDragging = false,
  wallWidth,
  wallHeight,
  wallElementRef,
  showMeasurements = false,
  aspectLocked = true,
  readOnly = false,
  onSelect,
  onChange,
  onDragMove,
  onDragEnd,
}: Props) {
  // Pulled from the store so drag / resize / rotate gestures collapse
  // into a single undo step instead of firing an undo entry per pointer
  // move. `unit` drives the measurement pill formatting.
  const { beginGesture, endGesture, unit } = useWall();
  const fw = item.frameWidth;
  // off = frame thickness on a single side. The image (print) is
  // item.width × item.height; the rendered outer rect grows by 2·off in
  // each dimension because the frame is added OUTSIDE the print, never
  // cropping into it.
  const off = fw;
  const imageW = item.width;
  const imageH = item.height;
  const outerW = imageW + 2 * off;
  const outerH = imageH + 2 * off;

  const startRef = useRef<Start | null>(null);
  // requestAnimationFrame throttling for pointermove. Modern devices fire
  // pointer events at 120+ Hz; without this each event triggers a render
  // and the dragged item visibly stutters. We capture the latest pointer
  // position into a ref and process at most once per frame.
  const pendingMoveRef = useRef<{
    clientX: number;
    clientY: number;
    shiftKey: boolean;
    pointerId: number;
    target: HTMLElement;
  } | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const lifted = hovered || isSelected;

  // Position and size of the rendered outer rect (frame + image)
  // as % of wall. item.x / item.y mark the IMAGE top-left, so the outer
  // rect starts `off` cm above-and-left of that and is 2·off larger in
  // each dimension. wall fills its container, so percentages map
  // directly to pixels on screen.
  const itemPctLeft = ((item.x - off) / wallWidth) * 100;
  const itemPctTop = ((item.y - off) / wallHeight) * 100;
  const itemPctWidth = (outerW / wallWidth) * 100;
  const itemPctHeight = (outerH / wallHeight) * 100;

  // The image sized as % of OUTER, inset by the frame on every side.
  const innerPctLeft = (off / outerW) * 100;
  const innerPctTop = (off / outerH) * 100;
  const innerPctWidth = (imageW / outerW) * 100;
  const innerPctHeight = (imageH / outerH) * 100;

  // The frame is drawn like the product page's framed poster: the wood
  // tile of the finish (the swatch colour under it while it loads, and at
  // sizes where the grain is under a pixel), with the shadow the mouldings
  // cast on the print set back behind them (.poster-frame in globals.css:
  // 4.4 % of the print's shorter side from the top, 3.52 % from the left,
  // 1.76 % from the right and bottom). Walls saved before the frame
  // colours changed render in today's colours.
  const frameColor = canonicalFrameHex(item.frameColor);
  const finish = frameFinish(frameColor);
  const frameStyle: React.CSSProperties =
    fw > 0
      ? {
          backgroundColor: frameColor,
          backgroundImage: finish ? `url(${woodTextureUrl(finish)})` : undefined,
          backgroundSize: `${(WOOD_TILE_CM.along / outerW) * 100}% ${(WOOD_TILE_CM.across / outerH) * 100}%`,
        }
      : { backgroundColor: "transparent" };
  const shorter = Math.min(imageW, imageH);
  const shadowTop = ((0.044 * shorter) / imageH) * 100;
  const shadowLeft = ((0.0352 * shorter) / imageW) * 100;
  const shadowRight = ((0.0176 * shorter) / imageW) * 100;
  const shadowBottom = ((0.0176 * shorter) / imageH) * 100;
  const mouldingShadow = [
    `linear-gradient(to bottom, rgba(0,0,0,0.3), transparent) top / 100% ${shadowTop}% no-repeat`,
    `linear-gradient(to right, rgba(0,0,0,0.2), transparent) left / ${shadowLeft}% 100% no-repeat`,
    `linear-gradient(to left, rgba(0,0,0,0.06), transparent) right / ${shadowRight}% 100% no-repeat`,
    `linear-gradient(to top, rgba(0,0,0,0.06), transparent) bottom / 100% ${shadowBottom}% no-repeat`,
  ].join(", ");

  // Directional 3-layer drop shadow simulating frame physically lifted off the wall.
  const fwUnit = Math.max(0.5, fw);
  const k = lifted ? 1.4 : 1;
  const contact = `0 ${0.18 * fwUnit * k}px ${0.5 * fwUnit * k}px rgba(0,0,0,0.42)`;
  const ambient = `${0.3 * k}px ${(0.7 + 0.3 * fwUnit) * k}px ${(2 + 1.3 * fwUnit) * k}px rgba(0,0,0,${0.2 + 0.03 * k})`;
  const cast = `${(0.9 + 0.25 * fwUnit) * k}px ${(2.2 + 1 * fwUnit) * k}px ${(7 + 3.2 * fwUnit) * k}px rgba(0,0,0,${0.13 + 0.02 * k})`;
  const itemShadow = `${contact}, ${ambient}, ${cast}`;

  const begin = (e: React.PointerEvent, mode: Mode, handle?: Handle) => {
    if (readOnly) return;
    e.stopPropagation();
    onSelect(mode === "drag" ? e.shiftKey : undefined);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const wallEl = wallElementRef.current;
    const r = wallEl?.getBoundingClientRect();
    const pxPerCm = r && r.width > 0 ? r.width / wallWidth : 1;
    startRef.current = {
      mx: e.clientX,
      my: e.clientY,
      x: item.x,
      y: item.y,
      w: item.width,
      h: item.height,
      rot: item.rotation,
      mode,
      handle,
      pxPerCm,
      wallLeft: r?.left ?? 0,
      wallTop: r?.top ?? 0,
    };
    // Start an undo gesture so every pointermove inside the drag /
    // resize / rotate collapses into a single undo entry that snapshots
    // the pre-gesture state once.
    beginGesture();
  };

  // Inner update — runs at most once per animation frame, reading the
  // most recent pointer snapshot from pendingMoveRef. Same math as
  // before, just no longer tied to the raw pointermove cadence.
  const flushPendingMove = () => {
    rafIdRef.current = null;
    const ev = pendingMoveRef.current;
    if (!ev) return;
    pendingMoveRef.current = null;
    const s = startRef.current;
    if (!s) return;
    if (!ev.target.hasPointerCapture(ev.pointerId)) return;

    if (s.mode === "drag") {
      const dx = (ev.clientX - s.mx) / s.pxPerCm;
      const dy = (ev.clientY - s.my) / s.pxPerCm;
      let nx = s.x + dx;
      let ny = s.y + dy;
      if (onDragMove && !ev.shiftKey) {
        const adjusted = onDragMove(item.id, {
          x: nx,
          y: ny,
          width: s.w,
          height: s.h,
        });
        nx = adjusted.x;
        ny = adjusted.y;
      }
      onChange({ x: nx, y: ny });
      return;
    }

    if (s.mode === "resize" && s.handle) {
      const [sx, sy] = SIGN[s.handle];
      const dx = (ev.clientX - s.mx) / s.pxPerCm;
      const dy = (ev.clientY - s.my) / s.pxPerCm;
      const local = rot(dx, dy, -s.rot);
      let newW = Math.max(10, s.w + sx * local.x);
      let newH = Math.max(10, s.h + sy * local.y);
      // Aspect lock: keep original w/h ratio. Shift overrides → free resize.
      if (aspectLocked && !ev.shiftKey && s.w > 0 && s.h > 0) {
        const aspect = s.w / s.h;
        const wChange = Math.abs(newW - s.w) / s.w;
        const hChange = Math.abs(newH - s.h) / s.h;
        if (wChange >= hChange) {
          newH = Math.max(10, newW / aspect);
          if (newH === 10) newW = newH * aspect;
        } else {
          newW = Math.max(10, newH * aspect);
          if (newW === 10) newH = newW / aspect;
        }
      }
      const cx = s.x + s.w / 2;
      const cy = s.y + s.h / 2;
      const aOld = rot((-sx * s.w) / 2, (-sy * s.h) / 2, s.rot);
      const aWallX = cx + aOld.x;
      const aWallY = cy + aOld.y;
      const aNew = rot((-sx * newW) / 2, (-sy * newH) / 2, s.rot);
      onChange({
        x: aWallX - aNew.x - newW / 2,
        y: aWallY - aNew.y - newH / 2,
        width: newW,
        height: newH,
      });
      return;
    }

    if (s.mode === "rotate") {
      const mx = (ev.clientX - s.wallLeft) / s.pxPerCm;
      const my = (ev.clientY - s.wallTop) / s.pxPerCm;
      const cx = s.x + s.w / 2;
      const cy = s.y + s.h / 2;
      const angle = (Math.atan2(my - cy, mx - cx) * 180) / Math.PI + 90;
      onChange({ rotation: angle });
    }
  };

  const move = (e: React.PointerEvent) => {
    const s = startRef.current;
    if (!s) return;
    const el = e.currentTarget as HTMLElement;
    if (!el.hasPointerCapture(e.pointerId)) return;
    // Always overwrite with the latest pointer snapshot. The next frame
    // will pick this up — older queued events are silently dropped, which
    // is what we want for fluid drag tracking.
    pendingMoveRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      shiftKey: e.shiftKey,
      pointerId: e.pointerId,
      target: el,
    };
    if (rafIdRef.current != null) return;
    rafIdRef.current = requestAnimationFrame(flushPendingMove);
  };

  const end = (e: React.PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    // Drop any frame still queued from a pointermove so the post-gesture
    // state isn't overwritten by a late update.
    if (rafIdRef.current != null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    pendingMoveRef.current = null;
    const startSnap = startRef.current;
    startRef.current = null;
    if (startSnap?.mode === "drag") {
      onDragEnd?.({
        id: item.id,
        x: item.x,
        y: item.y,
        startX: startSnap.x,
        startY: startSnap.y,
        width: item.width,
        height: item.height,
      });
    }
    if (startSnap) endGesture();
  };

  const posterSlug = item.src ? posterSlugOfPath(item.src) : undefined;

  const handleProps = {
    onPointerMove: move,
    onPointerUp: end,
    onPointerCancel: end,
  };

  const cornerStyle = (h: Handle): React.CSSProperties => {
    const [sx, sy] = SIGN[h];
    const SIZE = 14;
    return {
      position: "absolute",
      left: `${sx === -1 ? 0 : 100}%`,
      top: `${sy === -1 ? 0 : 100}%`,
      width: SIZE,
      height: SIZE,
      marginLeft: -SIZE / 2,
      marginTop: -SIZE / 2,
      background: "#FFFFFF",
      border: "1.5px solid #5B5FE9",
      borderRadius: 3,
      cursor: sx === sy ? "nwse-resize" : "nesw-resize",
      touchAction: "none",
      zIndex: 2,
      boxSizing: "border-box",
    };
  };

  return (
    <div
      className={`absolute select-none ${
        readOnly ? "" : "cursor-grab active:cursor-grabbing"
      }`}
      style={{
        left: `${itemPctLeft}%`,
        top: `${itemPctTop}%`,
        width: `${itemPctWidth}%`,
        height: `${itemPctHeight}%`,
        transform: `rotate(${item.rotation}deg)${item.flipH ? " scaleX(-1)" : ""}`,
        transformOrigin: "center center",
        transition: "box-shadow 160ms ease",
        ...frameStyle,
        boxShadow: itemShadow,
        outline: isSelected ? "1.5px solid #5B5FE9" : undefined,
        outlineOffset: 0,
        touchAction: "none",
        // Elevated only WHILE DRAGGING so the moved frame renders on top
        // of any frame it's being dropped onto. A merely-selected item
        // stays at base z-order — elevating it would hide neighbors'
        // measurement labels behind it (each label lives inside its own
        // item's stacking context and can't out-stack a higher sibling).
        zIndex: isDragging ? 10 : 1,
      }}
      onPointerDown={(e) => begin(e, "drag")}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {item.src ? (
        // Our posters show their pre-built AVIF / WebP files; item.src stays
        // hero.jpg for the PDF. 1080 stays sharp when the wall is zoomed in.
        // An uploaded photo has no slug and shows as it is.
        <picture>
          {posterSlug && (
            <>
              <source type="image/avif" srcSet={posterHeroFile(posterSlug, 1080, "avif")} />
              <source type="image/webp" srcSet={posterHeroFile(posterSlug, 1080, "webp")} />
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.name ?? ""}
            draggable={false}
            className="absolute pointer-events-none"
            style={{
              left: `${innerPctLeft}%`,
              top: `${innerPctTop}%`,
              width: `${innerPctWidth}%`,
              height: `${innerPctHeight}%`,
              objectFit: "cover",
              display: "block",
            }}
          />
        </picture>
      ) : (
        // Empty-frame placeholder — flat white surface, no pattern or icon.
        // The frame is the only visual cue.
        <div
          className="absolute pointer-events-none"
          style={{
            left: `${innerPctLeft}%`,
            top: `${innerPctTop}%`,
            width: `${innerPctWidth}%`,
            height: `${innerPctHeight}%`,
            background: "#FFFFFF",
          }}
        />
      )}
      {fw > 0 && (
        // The mouldings' shadow on the print.
        <div
          className="absolute pointer-events-none"
          style={{
            left: `${innerPctLeft}%`,
            top: `${innerPctTop}%`,
            width: `${innerPctWidth}%`,
            height: `${innerPctHeight}%`,
            background: mouldingShadow,
          }}
        />
      )}

      {showMeasurements && (
        // Single consolidated size badge — one "W × H unit" pill per
        // frame, straddling the bottom edge of the outer rect. Because
        // the badge stays within its own frame's horizontal footprint,
        // tightly packed frames can never produce colliding or occluded
        // measurements (which the old per-dimension side labels did).
        // The counter-flip wrapper cancels the root's scaleX(-1) on
        // flipped items; the pill itself counter-rotates so the text
        // stays upright at any rotation.
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transform: item.flipH ? "scaleX(-1)" : undefined }}
        >
          <div
            className="absolute"
            style={{
              left: "50%",
              top: "100%",
              transform: `translate(-50%, -50%) rotate(${-item.rotation}deg) scale(0.8)`,
              padding: "3px 8px",
              background: "var(--text)",
              color: "var(--bg)",
              fontSize: 10,
              fontWeight: 600,
              borderRadius: 999,
              whiteSpace: "nowrap",
              letterSpacing: "0.01em",
            }}
          >
            {displayValue(item.width, unit)} × {formatLength(item.height, unit)}
          </div>
        </div>
      )}

      {isSelected && !readOnly && (
        <>
          {(["tl", "tr", "bl", "br"] as Handle[]).map((h) => (
            <div
              key={h}
              style={cornerStyle(h)}
              onPointerDown={(e) => begin(e, "resize", h)}
              {...handleProps}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default memo(FramedItem, (prev, next) => {
  return (
    prev.item === next.item &&
    prev.isSelected === next.isSelected &&
    prev.isDragging === next.isDragging &&
    prev.wallWidth === next.wallWidth &&
    prev.wallHeight === next.wallHeight &&
    prev.wallElementRef === next.wallElementRef &&
    prev.showMeasurements === next.showMeasurements &&
    prev.aspectLocked === next.aspectLocked &&
    prev.readOnly === next.readOnly
  );
});
