"use client";

import PosterPicture from "@/components/PosterPicture";
import { posterSlugOfPath } from "@/lib/posters";
import { useEffect, useRef, useState } from "react";

// Interactive 3D deep box frame, built with CSS 3D transforms (no images,
// no WebGL). Drag to turn it; preset buttons show the front, an angled
// view, the side (to read the depth) and the back (hanger and stand).
//
// All geometry is in centimetres and scaled to fit the container.

export type FrameSize = "25x25" | "21x30";
export type FrameColor = "black" | "white";

// Measurements of the frame we use, with its own white mat:
// - w × h: nominal size = the insert/mat that fills the frame
// - outer: outside of the frame
// - win: the mat opening (the visible part of the photo)
// - print: the printed photo, 0.5 cm wider than the opening on every side so
//   its edge sits under the mat
type Cm = { w: number; h: number };
export const FRAME_SPECS: Record<FrameSize, Cm & { outer: Cm; win: Cm; print: Cm }> = {
  "25x25": { w: 25, h: 25, outer: { w: 27, h: 27 }, win: { w: 12, h: 12 }, print: { w: 13, h: 13 } },
  "21x30": { w: 21, h: 30, outer: { w: 23, h: 32 }, win: { w: 12, h: 17 }, print: { w: 13, h: 18 } },
};

const FACE_CM = 1; // moulding width seen from the front ((outer − nominal) / 2)
const DEPTH_CM = 4.5; // box depth
const RECESS_CM = 3.4; // how far the mat sits behind the front face

const PALETTE: Record<FrameColor, { face: string; top: string; bottom: string; left: string; right: string; innerTop: string; innerSide: string; innerBottom: string; back: string; backEnd: string; stand: string }> = {
  black: {
    face: "#1d1d1d",
    top: "#2e2e2e",
    bottom: "#111111",
    left: "#181818",
    right: "#242424",
    innerTop: "#0d0d0d",
    innerSide: "#1a1a1a",
    innerBottom: "#2b2b2b",
    back: "#202020",
    backEnd: "#121212",
    stand: "linear-gradient(#2c2c2c, #191919)",
  },
  white: {
    face: "#f6f6f4",
    top: "#ffffff",
    bottom: "#d9d8d4",
    left: "#e6e5e1",
    right: "#efeeeb",
    innerTop: "#cfcec9",
    innerSide: "#e4e3df",
    innerBottom: "#f3f2ef",
    back: "#ECEBE7",
    backEnd: "#D9D8D3",
    stand: "linear-gradient(#E4E3DF, #D2D1CC)",
  },
};

export type View = "front" | "angle" | "side" | "back";
const VIEWS: Record<View, { rx: number; ry: number; label: string }> = {
  front: { rx: 0, ry: 0, label: "Önden" },
  angle: { rx: -10, ry: -32, label: "Açılı" },
  side: { rx: -4, ry: -78, label: "Yandan" },
  back: { rx: -8, ry: 150, label: "Arkadan" },
};

type Props = {
  size: FrameSize;
  color: FrameColor;
  photoUrl: string | null;
  /** background-position of the photo inside the window, in % */
  pos?: { x: number; y: number };
  initialView?: View;
  className?: string;
  /** Shown in the window when there is no photo. */
  placeholder?: React.ReactNode;
  /** Natural pixel size of the photo; needed to pan it in crop mode. */
  photoSize?: { w: number; h: number };
  onPosChange?: (p: { x: number; y: number }) => void;
  /** Crop mode: the frame turns to the front and dragging pans the photo. */
  adjusting?: boolean;
  onAdjustingChange?: (v: boolean) => void;
  /** Display-only: fixed angle, no drag and no controls (e.g. hero compositions). */
  still?: { rx: number; ry: number };
  /** Classes for the outer wrapper (e.g. absolute placement in a composition). */
  rootClassName?: string;
};

export default function BoxFrame3D({
  size,
  color,
  photoUrl,
  pos = { x: 50, y: 50 },
  initialView = "angle",
  className = "h-[420px] md:h-[520px]",
  placeholder,
  photoSize,
  onPosChange,
  adjusting = false,
  onAdjustingChange,
  still,
  rootClassName = "",
}: Props) {
  const spec = FRAME_SPECS[size];
  const pal = PALETTE[color];

  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [rot, setRot] = useState(still ?? { rx: VIEWS[initialView].rx, ry: VIEWS[initialView].ry });
  const [view, setView] = useState<View | null>(initialView);
  const [dragging, setDragging] = useState(false);
  // "Sürükle" hint over the photo; shown each time crop mode opens until the first drag.
  const [panned, setPanned] = useState(false);
  const [lastAdjusting, setLastAdjusting] = useState(adjusting);
  if (adjusting !== lastAdjusting) {
    setLastAdjusting(adjusting);
    setPanned(false);
  }
  const drag = useRef<{ x: number; y: number; rx: number; ry: number; px: number; py: number } | null>(null);
  const posterSlug = photoUrl ? posterSlugOfPath(photoUrl) : undefined;
  const canPan = adjusting && !!photoUrl && !!photoSize && !!onPosChange;

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, rx: rot.rx, ry: rot.ry, px: pos.x, py: pos.y };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (adjusting) {
      if (!canPan || !s) return;
      if (!panned) setPanned(true);
      // Pan the photo inside the window (background-size: cover).
      const winW = spec.win.w * s;
      const winH = spec.win.h * s;
      const k = Math.max(winW / photoSize!.w, winH / photoSize!.h);
      const overX = photoSize!.w * k - winW;
      const overY = photoSize!.h * k - winH;
      const clamp = (v: number) => Math.max(0, Math.min(100, v));
      onPosChange!({
        x: overX > 1 ? clamp(d.px - ((e.clientX - d.x) / overX) * 100) : 50,
        y: overY > 1 ? clamp(d.py - ((e.clientY - d.y) / overY) * 100) : 50,
      });
      return;
    }
    const ry = d.ry + (e.clientX - d.x) * 0.45;
    const rx = Math.max(-40, Math.min(40, d.rx - (e.clientY - d.y) * 0.3));
    setRot({ rx, ry });
    setView(null);
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const goTo = (v: View) => {
    // Take the shortest way round to the preset angle.
    const target = VIEWS[v].ry;
    const turns = Math.round((rot.ry - target) / 360);
    setRot({ rx: VIEWS[v].rx, ry: target + turns * 360 });
    setView(v);
  };

  // Outer size of the frame, in cm.
  const W = spec.w + 2 * FACE_CM;
  const H = spec.h + 2 * FACE_CM;
  const D = DEPTH_CM;
  const F = FACE_CM;
  const R = RECESS_CM;
  const s = box.w && box.h ? Math.min((box.w * 0.62) / W, (box.h * 0.74) / H) : 0;
  // In crop mode show the front, keeping the current number of full turns
  // so the frame doesn't spin all the way round to get there.
  const shown = adjusting ? { rx: 0, ry: Math.round(rot.ry / 360) * 360 } : rot;

  const face = (
    key: string,
    w: number,
    h: number,
    transform: string,
    style: React.CSSProperties = {},
    children?: React.ReactNode,
  ) => (
    <div
      key={key}
      className="absolute left-1/2 top-1/2"
      style={{
        // 1px overlap so neighbouring faces leave no hairline seam
        // (anti-aliased edges otherwise let the back panel show through).
        width: w * s + 1,
        height: h * s + 1,
        marginLeft: (-w * s - 1) / 2,
        marginTop: (-h * s - 1) / 2,
        transform,
        ...style,
      }}
    >
      {children}
    </div>
  );
  const px = (cm: number) => `${cm * s}px`;
  const zFront = px(D / 2);
  const zInner = px(D / 2 - R / 2);
  const zMat = px(D / 2 - R);

  return (
    <div className={`flex flex-col ${rootClassName}`}>
      <div
        ref={boxRef}
        className={`relative select-none ${
          still ? "" : `touch-none ${adjusting ? "cursor-move" : dragging ? "cursor-grabbing" : "cursor-grab"}`
        } ${className}`}
        style={{ perspective: "1600px" }}
        {...(still
          ? {}
          : {
              onPointerDown,
              onPointerMove,
              onPointerUp,
              onPointerCancel: onPointerUp,
            })}
        role="group"
        aria-label={`${spec.w} × ${spec.h} cm ${color === "black" ? "siyah" : "beyaz"} derin çerçeve, beyaz paspartu`}
      >
        {canPan && !panned && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-sm"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3" />
            </svg>
            Fotoğrafı sürükle
          </div>
        )}
        {/* Contact shadow on the "floor". */}
        {s > 0 && (
          <div
            aria-hidden="true"
            className="absolute left-1/2 rounded-[50%] bg-black/25 blur-xl"
            style={{
              width: W * s * 0.9,
              height: 22,
              marginLeft: (-W * s * 0.9) / 2,
              top: `calc(50% + ${(H * s) / 2 + 18}px)`,
            }}
          />
        )}
        {s > 0 && (
          <div
            // The 3D faces take no pointer events: the drag surface underneath
            // handles rotation, and the mat (which sits behind this element's
            // z=0 plane) can still expose clickable content via pointer-events-auto.
            className="absolute inset-0 pointer-events-none"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${shown.rx}deg) rotateY(${shown.ry}deg)`,
              transition: dragging ? "none" : "transform 900ms cubic-bezier(.2,.7,.2,1)",
            }}
          >
            {/* Front moulding */}
            {face("f-top", W, F, `translate3d(0, ${px(-(H / 2 - F / 2))}, ${zFront})`, { background: pal.face })}
            {face("f-bottom", W, F, `translate3d(0, ${px(H / 2 - F / 2)}, ${zFront})`, { background: pal.face })}
            {face("f-left", F, H - 2 * F, `translate3d(${px(-(W / 2 - F / 2))}, 0, ${zFront})`, { background: pal.face })}
            {face("f-right", F, H - 2 * F, `translate3d(${px(W / 2 - F / 2)}, 0, ${zFront})`, { background: pal.face })}

            {/* Outer sides */}
            {face("o-top", W, D, `translate3d(0, ${px(-H / 2)}, 0) rotateX(90deg)`, { background: pal.top })}
            {face("o-bottom", W, D, `translate3d(0, ${px(H / 2)}, 0) rotateX(-90deg)`, { background: pal.bottom })}
            {face("o-left", D, H, `translate3d(${px(-W / 2)}, 0, 0) rotateY(-90deg)`, { background: pal.left })}
            {face("o-right", D, H, `translate3d(${px(W / 2)}, 0, 0) rotateY(90deg)`, { background: pal.right })}

            {/* Inner walls between the front face and the mat */}
            {face("i-top", spec.w, R, `translate3d(0, ${px(-spec.h / 2)}, ${zInner}) rotateX(90deg)`, {
              background: `linear-gradient(to bottom, ${pal.innerTop}, ${pal.innerSide})`,
            })}
            {face("i-bottom", spec.w, R, `translate3d(0, ${px(spec.h / 2)}, ${zInner}) rotateX(-90deg)`, {
              background: pal.innerBottom,
            })}
            {face("i-left", R, spec.h, `translate3d(${px(-spec.w / 2)}, 0, ${zInner}) rotateY(90deg)`, {
              background: pal.innerSide,
            })}
            {face("i-right", R, spec.h, `translate3d(${px(spec.w / 2)}, 0, ${zInner}) rotateY(-90deg)`, {
              background: pal.innerSide,
            })}

            {/* Mat with the photo window, recessed behind the glass */}
            {face(
              "mat",
              spec.w,
              spec.h,
              `translate3d(0, 0, ${zMat})`,
              {
                background: "#FBFBF9",
                boxShadow:
                  "inset 0 14px 18px -12px rgba(0,0,0,0.38), inset 12px 0 16px -12px rgba(0,0,0,0.22), inset -6px 0 12px -10px rgba(0,0,0,0.12)",
              },
              <div
                className="absolute left-1/2 top-1/2 overflow-hidden bg-[#E9E8E5]"
                style={{
                  width: spec.win.w * s,
                  height: spec.win.h * s,
                  marginLeft: (-spec.win.w * s) / 2,
                  marginTop: (-spec.win.h * s) / 2,
                  backgroundImage: photoUrl && !posterSlug ? `url(${photoUrl})` : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: `${pos.x}% ${pos.y}%`,
                  // Bevelled mat cut: a thin light edge and a soft inner shade;
                  // an accent outline while the crop is being adjusted.
                  boxShadow: adjusting
                    ? "0 0 0 2px var(--accent), inset 0 2px 5px rgba(0,0,0,0.18)"
                    : "0 0 0 1.5px #ffffff, 0 0 0 2.5px rgba(0,0,0,0.07), inset 0 2px 5px rgba(0,0,0,0.18)",
                }}
              >
                {/* One of our posters as the sample photo: its pre-built files at
                    the size drawn, with the window's inner shade on top. */}
                {posterSlug && (
                  <>
                    <PosterPicture
                      slug={posterSlug}
                      alt=""
                      sizes={`${Math.max(1, Math.ceil(spec.win.w * s))}px`}
                      style={{ objectPosition: `${pos.x}% ${pos.y}%` }}
                    />
                    <span className="absolute inset-0" style={{ boxShadow: "inset 0 2px 5px rgba(0,0,0,0.18)" }} />
                  </>
                )}
                {!photoUrl && placeholder}
              </div>,
            )}

            {/* Glass, just behind the front face */}
            {face("glass", spec.w, spec.h, `translate3d(0, 0, ${px(D / 2 - 0.25)})`, {
              background:
                "linear-gradient(118deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.16) 42%, rgba(255,255,255,0) 54%, rgba(255,255,255,0.07) 70%, rgba(255,255,255,0) 80%)",
              pointerEvents: "none",
            })}

            {/* Back panel with hanger, turn clips and stand */}
            {face(
              "back",
              W,
              H,
              `translate3d(0, 0, ${px(-D / 2)}) rotateY(180deg)`,
              {
                background: `linear-gradient(160deg, ${pal.back}, ${pal.backEnd})`,
                transformStyle: "preserve-3d",
                boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.05)",
              },
              <>
                {/* Sawtooth hanger */}
                <div
                  className="absolute left-1/2 rounded-[2px]"
                  style={{
                    top: px(1.6),
                    width: px(3.4),
                    height: px(0.8),
                    marginLeft: px(-1.7),
                    background: "linear-gradient(#b9b9b9, #6f6f6f)",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.5)",
                  }}
                />
                {/* Turn clips */}
                {[
                  { left: "18%", top: px(0.5) },
                  { left: "78%", top: px(0.5) },
                  { left: "18%", bottom: px(0.5) },
                  { left: "78%", bottom: px(0.5) },
                ].map((p, i) => (
                  <div
                    key={i}
                    className="absolute rounded-[1px] bg-[#5a5a5a]"
                    style={{ ...p, width: px(0.9), height: px(0.45) }}
                  />
                ))}
                {/* Fold-out stand, hinged at its top edge */}
                <div
                  className="absolute left-1/2"
                  style={{
                    top: `${42}%`,
                    width: px(Math.min(6, W * 0.24)),
                    height: px(H * 0.5),
                    marginLeft: px(-Math.min(6, W * 0.24) / 2),
                    transformOrigin: "top center",
                    transform: "rotateX(24deg)",
                    background: pal.stand,
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.06)",
                  }}
                />
              </>,
            )}
          </div>
        )}
      </div>

      {still ? null : adjusting ? (
        <div className="mt-4 flex flex-col items-center gap-3">
          <p className="text-[14px] text-text/70">Fotoğrafı sürükleyerek kadrajı ayarla.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => onPosChange?.({ x: 50, y: 50 })}
              className="h-[25px] rounded-full px-3 text-[12px] font-medium bg-card text-text hover:bg-[#E9E8E5] transition-colors"
            >
              Ortala
            </button>
            <button
              type="button"
              onClick={() => {
                onAdjustingChange?.(false);
                goTo("angle");
              }}
              className="h-[25px] rounded-full px-3.5 text-[12px] font-medium bg-text text-white"
            >
              Tamam
            </button>
          </div>
        </div>
      ) : (
        <div role="group" aria-label="Görünüm" className="mt-4 flex flex-wrap justify-center gap-1.5">
          {(Object.keys(VIEWS) as View[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => goTo(v)}
              aria-pressed={view === v}
              className={`h-[25px] rounded-full px-3 text-[12px] font-medium transition-colors ${
                view === v ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
              }`}
            >
              {VIEWS[v].label}
            </button>
          ))}
          {photoUrl && photoSize && onAdjustingChange && (
            <button
              type="button"
              onClick={() => onAdjustingChange(true)}
              className="h-[25px] rounded-full px-3 text-[12px] font-medium text-accent bg-card hover:bg-[#E9E8E5] transition-colors"
            >
              Kadrajı ayarla
            </button>
          )}
        </div>
      )}
    </div>
  );
}
