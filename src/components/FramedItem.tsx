"use client";

import { memo, useRef, useState, type RefObject } from "react";
import type { WallItem } from "@/lib/types";
import { useWall } from "@/lib/store";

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

function shiftColor(hex: string, amount: number): string {
  const h = hex.startsWith("#") ? hex.slice(1) : hex;
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  const clamp = (c: number) => Math.max(0, Math.min(255, c));
  const r = clamp(((n >> 16) & 0xff) + amount);
  const g = clamp(((n >> 8) & 0xff) + amount);
  const b = clamp((n & 0xff) + amount);
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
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
  wallWidth: number;
  wallHeight: number;
  wallElementRef: RefObject<HTMLDivElement | null>;
  showMeasurements?: boolean;
  aspectLocked?: boolean;
  readOnly?: boolean;
  onSelect: () => void;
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
  // move.
  const { beginGesture, endGesture } = useWall();
  const fw = item.frameWidth;
  const mw = item.matWidth;
  // off = total frame chrome thickness on a single side (frame + mat).
  // The image (print) is item.width × item.height; the rendered outer
  // rect grows by 2·off in each dimension because the chrome is added
  // OUTSIDE the print, never cropping into it.
  const off = fw + mw;
  const imageW = item.width;
  const imageH = item.height;
  const outerW = imageW + 2 * off;
  const outerH = imageH + 2 * off;
  // Mat outer = image + 2·mw (frame edge → mat outer = fw inset).
  const matW = imageW + 2 * mw;
  const matH = imageH + 2 * mw;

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

  // Position and size of the rendered outer rect (frame + mat + image)
  // as % of wall. item.x / item.y mark the IMAGE top-left, so the outer
  // rect starts `off` cm above-and-left of that and is 2·off larger in
  // each dimension. wall fills its container, so percentages map
  // directly to pixels on screen.
  const itemPctLeft = ((item.x - off) / wallWidth) * 100;
  const itemPctTop = ((item.y - off) / wallHeight) * 100;
  const itemPctWidth = (outerW / wallWidth) * 100;
  const itemPctHeight = (outerH / wallHeight) * 100;

  // Internal layers (mat / image) sized as % of OUTER. Mat sits inset
  // by fw (frame thickness); the image fills the mat opening, inset by
  // off (= fw + mw) from the outer edges.
  const matPctLeft = (fw / outerW) * 100;
  const matPctTop = (fw / outerH) * 100;
  const matPctWidth = (matW / outerW) * 100;
  const matPctHeight = (matH / outerH) * 100;
  const innerPctLeft = (off / outerW) * 100;
  const innerPctTop = (off / outerH) * 100;
  const innerPctWidth = (imageW / outerW) * 100;
  const innerPctHeight = (imageH / outerH) * 100;

  // Frame profile (bevel) — gradient simulating top-left highlight, bottom-right shadow.
  const frameLight = shiftColor(item.frameColor, 26);
  const frameDark = shiftColor(item.frameColor, -38);
  const frameBg = `linear-gradient(135deg, ${frameLight} 0%, ${item.frameColor} 48%, ${frameDark} 100%)`;

  // Directional 3-layer drop shadow simulating frame physically lifted off the wall.
  const fwUnit = Math.max(0.5, fw);
  const k = lifted ? 1.4 : 1;
  const contact = `0 ${0.18 * fwUnit * k}px ${0.5 * fwUnit * k}px rgba(0,0,0,0.42)`;
  const ambient = `${0.3 * k}px ${(0.7 + 0.3 * fwUnit) * k}px ${(2 + 1.3 * fwUnit) * k}px rgba(0,0,0,${0.2 + 0.03 * k})`;
  const cast = `${(0.9 + 0.25 * fwUnit) * k}px ${(2.2 + 1 * fwUnit) * k}px ${(7 + 3.2 * fwUnit) * k}px rgba(0,0,0,${0.13 + 0.02 * k})`;
  const bevel =
    "inset 0.35px 0.35px 0 rgba(255,255,255,0.28), inset -0.22px -0.22px 0 rgba(0,0,0,0.42), inset 0 0 0.4px rgba(255,255,255,0.1)";
  const itemShadow = `${contact}, ${ambient}, ${cast}, ${bevel}`;

  const begin = (e: React.PointerEvent, mode: Mode, handle?: Handle) => {
    if (readOnly) return;
    e.stopPropagation();
    onSelect();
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
        background: frameBg,
        boxShadow: itemShadow,
        outline: isSelected ? "1.5px solid #5B5FE9" : undefined,
        outlineOffset: 0,
        touchAction: "none",
        // Selected item floats above unselected ones so a drag (which
        // implies selection) renders on top of any frame it's being
        // dropped onto, instead of disappearing behind it.
        zIndex: isSelected ? 10 : 1,
      }}
      onPointerDown={(e) => begin(e, "drag")}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {mw > 0 && (
        <div
          className="absolute"
          style={{
            left: `${matPctLeft}%`,
            top: `${matPctTop}%`,
            width: `${matPctWidth}%`,
            height: `${matPctHeight}%`,
            background: item.matColor,
            boxShadow:
              "inset 0.55px 0.8px 1.6px rgba(0,0,0,0.3), inset 0.2px 0.3px 0.6px rgba(0,0,0,0.18), inset -0.2px -0.2px 0.5px rgba(0,0,0,0.08)",
          }}
        />
      )}
      {item.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.src}
          alt=""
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
      ) : (
        // Empty-frame placeholder — flat white surface, no pattern or icon.
        // The frame chrome (frame + mat) is the only visual cue.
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
      {/* Glass reflection */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `${innerPctLeft}%`,
          top: `${innerPctTop}%`,
          width: `${innerPctWidth}%`,
          height: `${innerPctHeight}%`,
          background:
            "linear-gradient(125deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 30%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.02) 80%, rgba(255,255,255,0.07) 100%)",
          mixBlendMode: "screen",
        }}
      />
      {mw > 0 && (
        <div
          className="absolute pointer-events-none"
          style={{
            left: `${innerPctLeft}%`,
            top: `${innerPctTop}%`,
            width: `${innerPctWidth}%`,
            height: `${innerPctHeight}%`,
            boxShadow:
              "inset 0.4px 0.6px 1.2px rgba(0,0,0,0.38), inset 0.15px 0.2px 0.4px rgba(0,0,0,0.22), inset 0 0 0 0.18px rgba(0,0,0,0.22)",
          }}
        />
      )}

      {showMeasurements && (
        <>
          {/* Width dashed line — marks the IMAGE top edge (frame chrome
              extends OUTSIDE the print, so the measurement reads the
              print's width, not the outer rect's). Shifted 10 px UP
              from the image top so the cluster doesn't crowd the
              print, and so it stays clear of the OUTER cluster which
              now lives along the bottom edge. */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: `${innerPctLeft}%`,
              width: `${innerPctWidth}%`,
              top: `${innerPctTop}%`,
              marginTop: -16,
              height: 0,
              borderTop: "1.25px dashed var(--text)",
              opacity: 0.5,
            }}
          />
          {/* Width left/right ticks — at the image left/right edges */}
          <div
            className="absolute pointer-events-none bg-text/50"
            style={{
              left: `${innerPctLeft}%`,
              top: `${innerPctTop}%`,
              marginTop: -20,
              width: 1.25,
              height: 8,
            }}
          />
          <div
            className="absolute pointer-events-none bg-text/50"
            style={{
              left: `${innerPctLeft + innerPctWidth}%`,
              top: `${innerPctTop}%`,
              marginTop: -20,
              width: 1.25,
              height: 8,
            }}
          />
          {/* Width label — centred above image top edge */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: `${innerPctLeft + innerPctWidth / 2}%`,
              top: `${innerPctTop}%`,
              marginTop: -24,
              transform: `translate(-50%, -100%) rotate(${-item.rotation}deg)`,
              transformOrigin: "bottom center",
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
            {Math.round(item.width)} cm
          </div>

          {/* Height dashed line — marks the IMAGE right edge. Shifted
              10 px RIGHT of the image right so the cluster keeps
              breathing room against the print and stays clear of the
              OUTER cluster on the left edge. */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: `${innerPctTop}%`,
              height: `${innerPctHeight}%`,
              left: `${innerPctLeft + innerPctWidth}%`,
              marginLeft: 16,
              width: 0,
              borderLeft: "1.25px dashed var(--text)",
              opacity: 0.5,
            }}
          />
          {/* Height top/bottom ticks — at the image top/bottom edges */}
          <div
            className="absolute pointer-events-none bg-text/50"
            style={{
              top: `${innerPctTop}%`,
              left: `${innerPctLeft + innerPctWidth}%`,
              marginLeft: 12,
              width: 8,
              height: 1.25,
            }}
          />
          <div
            className="absolute pointer-events-none bg-text/50"
            style={{
              top: `${innerPctTop + innerPctHeight}%`,
              left: `${innerPctLeft + innerPctWidth}%`,
              marginLeft: 12,
              width: 8,
              height: 1.25,
            }}
          />
          {/* Height label — centred to the right of image right edge */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: `${innerPctTop + innerPctHeight / 2}%`,
              left: `${innerPctLeft + innerPctWidth}%`,
              marginLeft: 24,
              transform: `translateY(-50%) rotate(${-item.rotation}deg)`,
              transformOrigin: "left center",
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
            {Math.round(item.height)} cm
          </div>

          {/* OUTER CLUSTER — frame + mat dimensions, mirrored to the
              opposite sides of the print measurements: width markings
              run along the BOTTOM edge, height markings along the LEFT
              edge. Splitting the two sets across opposite axes prevents
              overlap when the chrome is thin and lets the user read
              both at a glance. Outlined light-pill treatment so the
              print measurement (top + right, filled dark pill) stays
              visually primary. */}
          {off > 0 && (
            <>
              {/* Outer width dashed line at outer BOTTOM edge */}
              <div
                className="absolute pointer-events-none"
                style={{
                  left: 0,
                  right: 0,
                  top: "100%",
                  marginTop: 6,
                  height: 0,
                  borderTop: "1.25px dashed var(--text)",
                  opacity: 0.3,
                }}
              />
              <div
                className="absolute pointer-events-none bg-text/30"
                style={{ left: 0, top: "100%", marginTop: 2, width: 1.25, height: 8 }}
              />
              <div
                className="absolute pointer-events-none bg-text/30"
                style={{ right: 0, top: "100%", marginTop: 2, width: 1.25, height: 8 }}
              />
              {/* Outer width label — outlined pill, sits below outer bottom */}
              <div
                className="absolute pointer-events-none"
                style={{
                  left: "50%",
                  top: "100%",
                  marginTop: 14,
                  transform: `translate(-50%, 0) rotate(${-item.rotation}deg)`,
                  transformOrigin: "top center",
                  padding: "3px 8px",
                  background: "var(--bg)",
                  color: "var(--text)",
                  fontSize: 10,
                  fontWeight: 600,
                  borderRadius: 999,
                  whiteSpace: "nowrap",
                  letterSpacing: "0.01em",
                  border: "1px solid var(--text)",
                }}
              >
                {Math.round(item.width + 2 * off)} cm
              </div>

              {/* Outer height dashed line at outer LEFT edge */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: 0,
                  bottom: 0,
                  left: 0,
                  marginLeft: -6,
                  width: 0,
                  borderLeft: "1.25px dashed var(--text)",
                  opacity: 0.3,
                }}
              />
              <div
                className="absolute pointer-events-none bg-text/30"
                style={{ top: 0, left: 0, marginLeft: -10, width: 8, height: 1.25 }}
              />
              <div
                className="absolute pointer-events-none bg-text/30"
                style={{ bottom: 0, left: 0, marginLeft: -10, width: 8, height: 1.25 }}
              />
              {/* Outer height label — outlined pill, sits to the LEFT
                  of outer left edge */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: "50%",
                  left: 0,
                  marginLeft: -14,
                  transform: `translate(-100%, -50%) rotate(${-item.rotation}deg)`,
                  transformOrigin: "right center",
                  padding: "3px 8px",
                  background: "var(--bg)",
                  color: "var(--text)",
                  fontSize: 10,
                  fontWeight: 600,
                  borderRadius: 999,
                  whiteSpace: "nowrap",
                  letterSpacing: "0.01em",
                  border: "1px solid var(--text)",
                }}
              >
                {Math.round(item.height + 2 * off)} cm
              </div>
            </>
          )}
        </>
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
    prev.wallWidth === next.wallWidth &&
    prev.wallHeight === next.wallHeight &&
    prev.wallElementRef === next.wallElementRef &&
    prev.showMeasurements === next.showMeasurements &&
    prev.aspectLocked === next.aspectLocked &&
    prev.readOnly === next.readOnly
  );
});
