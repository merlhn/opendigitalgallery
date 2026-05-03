"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useWall } from "@/lib/store";
import { useT } from "@/lib/settings";
import { computeSnap, type Guide, type SpacingLabel } from "@/lib/snap";
import FramedItem from "./FramedItem";
import ProgressSteps from "./ProgressSteps";

const WALL_NOISE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
)}`;

const PX_PER_CM_REF = 96 / 2.54;

// Distance (in px) between every wall-edge dimension label and its corresponding
// edge. Top, right, (and any future bottom/left) dimension labels share this so
// the layout stays symmetrical — change once, all sides update.
const DIM_LABEL_OFFSET = 10;

export type ScaleInfo = { barLabel: string; ratioDenom: number };

type CanvasWallProps = {
  // When true, the bottom toolbar row (scale pill + explanation) collapses
  // INTO the canvas as an absolute-positioned overlay, the height-reservation
  // for that row is dropped (canvas fills the available space tighter), and
  // the canvas is centred vertically when the container is taller than the
  // wall's aspect allows. Used by the embedded landing-page preview where the
  // tool sits inside a constrained card.
  embed?: boolean;
  // Fires whenever the bar/ratio is recomputed (i.e. the canvas resizes).
  // Embedders can use this to render the scale explanation OUTSIDE the canvas
  // — the values aren't otherwise reachable since wallPxWidth is a DOM
  // measurement private to this component.
  onScaleChange?: (info: ScaleInfo | null) => void;
  // When provided (full-screen /app only — the embedded landing preview
  // doesn't pass this), a Share button appears in the canvas top-right that
  // calls back to open the share modal hosted in the parent.
  onShareOpen?: () => void;
};

export default function CanvasWall({
  embed = false,
  onScaleChange,
  onShareOpen,
}: CanvasWallProps) {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const t = useT();

  const {
    wall,
    wallColor,
    items,
    selectedId,
    showMeasurements,
    aspectLocked,
    viewOnly,
    selectItem,
    updateItem,
    removeItem,
    toggleMeasurements,
    setUploadMenuOpen,
    clearAll,
    setWallSize,
  } = useWall();

  const wallRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  // Used ONLY by the toolbar's "1:N" ratio text. Wall layout is unaffected.
  const [wallPxWidth, setWallPxWidth] = useState<number | null>(null);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [spacingLabels, setSpacingLabels] = useState<SpacingLabel[]>([]);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);

  const ZOOM_LEVELS = [0.5, 0.75, 1, 1.25, 1.5, 2, 3];
  const zoomIn = () => {
    const next = ZOOM_LEVELS.find((z) => z > zoom + 0.001);
    if (next) setZoom(next);
  };
  const zoomOut = () => {
    const next = [...ZOOM_LEVELS].reverse().find((z) => z < zoom - 0.001);
    if (next) setZoom(next);
  };
  const zoomReset = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  };

  // Reset / clamp pan when zoom changes
  useEffect(() => {
    if (zoom <= 1) {
      setPanX(0);
      setPanY(0);
      return;
    }
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const maxX = (rect.width * (zoom - 1)) / 2;
    const maxY = (rect.height * (zoom - 1)) / 2;
    setPanX((px) => Math.max(-maxX, Math.min(maxX, px)));
    setPanY((py) => Math.max(-maxY, Math.min(maxY, py)));
  }, [zoom]);

  // Wheel / trackpad pan when zoomed in
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const onWheel = (e: WheelEvent) => {
      if (zoom <= 1) return;
      e.preventDefault();
      const rect = card.getBoundingClientRect();
      const maxX = (rect.width * (zoom - 1)) / 2;
      const maxY = (rect.height * (zoom - 1)) / 2;
      setPanX((px) => Math.max(-maxX, Math.min(maxX, px - e.deltaX)));
      setPanY((py) => Math.max(-maxY, Math.min(maxY, py - e.deltaY)));
    };
    card.addEventListener("wheel", onWheel, { passive: false });
    return () => card.removeEventListener("wheel", onWheel);
  }, [zoom]);

  // Drag-pan on empty card area when zoomed (cursor: grab)
  const panStart = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const onCardPointerDown = (e: React.PointerEvent) => {
    // Only start pan if the click is on the card itself, not items / buttons.
    if (e.target !== e.currentTarget) return;
    if (zoom <= 1) return;
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    panStart.current = { x: e.clientX, y: e.clientY, px: panX, py: panY };
  };
  const onCardPointerMove = (e: React.PointerEvent) => {
    const s = panStart.current;
    if (!s) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const maxX = (rect.width * (zoom - 1)) / 2;
    const maxY = (rect.height * (zoom - 1)) / 2;
    setPanX(
      Math.max(-maxX, Math.min(maxX, s.px + (e.clientX - s.x)))
    );
    setPanY(
      Math.max(-maxY, Math.min(maxY, s.py + (e.clientY - s.y)))
    );
  };
  const onCardPointerUp = (e: React.PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    panStart.current = null;
  };

  // Re-derive wall.width from the card's actual pixel aspect on every resize.
  // wall.height is the fixed reference (cm); wall.width = (cardW / cardH) ×
  // wall.height. Items keep their cm coordinates — only their on-screen
  // percentages shift as the wall reflows. We read the latest wall via a ref
  // so the effect doesn't reattach the observer every time the value updates.
  const wallStateRef = useRef(wall);
  wallStateRef.current = wall;
  useEffect(() => {
    const el = wallRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setWallPxWidth(rect.width);
      if (rect.width <= 0 || rect.height <= 0) return;
      const cur = wallStateRef.current;
      const nextWidth = Math.max(
        1,
        Math.round((rect.width / rect.height) * cur.height)
      );
      if (nextWidth !== cur.width) {
        setWallSize({ width: nextWidth, height: cur.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [setWallSize]);

  const ratioDenom =
    wallPxWidth && wallPxWidth > 0
      ? Math.max(1, Math.round((PX_PER_CM_REF * wall.width) / wallPxWidth))
      : null;
  const barCm = wall.width >= 400 ? 100 : wall.width >= 200 ? 50 : 25;
  const barLabel = barCm >= 100 ? `${barCm / 100} m` : `${barCm} cm`;
  const barPx =
    wallPxWidth && wallPxWidth > 0 ? (barCm / wall.width) * wallPxWidth : null;

  // Push scale info out via the callback so embedders can render the
  // explanation outside the canvas. Use a ref for the callback to avoid
  // re-firing the effect when the consumer doesn't memoise it.
  const onScaleChangeRef = useRef(onScaleChange);
  onScaleChangeRef.current = onScaleChange;
  useEffect(() => {
    const cb = onScaleChangeRef.current;
    if (!cb) return;
    if (barPx != null && ratioDenom != null) {
      cb({ barLabel, ratioDenom });
    } else {
      cb(null);
    }
  }, [barLabel, ratioDenom, barPx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!selectedId) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        removeItem(selectedId);
        return;
      }
      if (e.key === "Escape") {
        selectItem(null);
        return;
      }
      // Arrow nudge: 1 cm, Shift = 5 cm
      const isArrow =
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown";
      if (!isArrow) return;
      const item = items.find((it) => it.id === selectedId);
      if (!item) return;
      e.preventDefault();
      const step = e.shiftKey ? 5 : 1;
      let dx = 0;
      let dy = 0;
      if (e.key === "ArrowLeft") dx = -step;
      else if (e.key === "ArrowRight") dx = step;
      else if (e.key === "ArrowUp") dy = -step;
      else if (e.key === "ArrowDown") dy = step;
      const nx = Math.max(
        -item.width / 2,
        Math.min(wall.width - item.width / 2, item.x + dx)
      );
      const ny = Math.max(
        -item.height / 2,
        Math.min(wall.height - item.height / 2, item.y + dy)
      );
      updateItem(selectedId, { x: nx, y: ny });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, removeItem, selectItem, items, updateItem, wall.width, wall.height]);

  const onWallPointerDown = (e: React.PointerEvent) => {
    if (e.target === e.currentTarget) selectItem(null);
  };

  const onItemDragMove = (
    id: string,
    candidate: { x: number; y: number; width: number; height: number }
  ) => {
    const others = items
      .filter((it) => it.id !== id)
      .map((it) => ({ x: it.x, y: it.y, width: it.width, height: it.height }));
    const result = computeSnap(candidate, others, wall);
    setGuides(result.guides);
    setSpacingLabels(result.labels);
    if (draggingId !== id) setDraggingId(id);
    return { x: result.x, y: result.y };
  };

  const onItemDragEnd = () => {
    setGuides([]);
    setSpacingLabels([]);
    setDraggingId(null);
  };

  // In embed mode the toolbar lives inside the canvas as an overlay, so we
  // don't reserve any vertical space for it under the card.
  const toolbarReserve = embed ? "0px" : "52px";

  return (
    <div className="flex-1 min-w-0 flex flex-col min-h-0">
      <div
        className={`flex-1 min-h-0 flex flex-col items-center min-w-0 gap-2 ${
          embed ? "justify-center" : "justify-start"
        }`}
        style={{ containerType: "size" }}
      >
      <div
        ref={cardRef}
        onPointerDown={onCardPointerDown}
        onPointerMove={onCardPointerMove}
        onPointerUp={onCardPointerUp}
        onPointerCancel={onCardPointerUp}
        className="rounded-3xl border border-border relative overflow-hidden flex items-center justify-center"
        style={{
          // Card fills the container's full width; height = container height
          // minus the toolbar reserve (52 px in default mode, 0 in embed mode
          // where the toolbar overlays the canvas). The wall's cm dimensions
          // are no longer locked to a fixed aspect — wall.width is recomputed
          // from this card's pixel aspect via the ResizeObserver above so it
          // always matches the rendered shape, with wall.height as the fixed
          // reference.
          width: "100cqw",
          height: `calc(100cqh - ${toolbarReserve})`,
          backgroundColor: wallColor,
          backgroundImage: `radial-gradient(ellipse at 28% 22%, rgba(255,255,255,0.55) 0%, rgba(0,0,0,0.04) 70%, rgba(0,0,0,0.08) 100%), url("${WALL_NOISE}")`,
          backgroundSize: "100% 100%, 220px 220px",
          backgroundRepeat: "no-repeat, repeat",
          boxShadow:
            "0 18px 48px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 0 0 0.5px rgba(0,0,0,0.05)",
          cursor: zoom > 1 ? (panStart.current ? "grabbing" : "grab") : "default",
        }}
      >
        <div
          ref={wallRef}
          onPointerDown={onWallPointerDown}
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
            transformOrigin: "center center",
            transition: panStart.current ? "none" : "transform 160ms ease-out",
          }}
        >
          {items.map((item) => (
            <FramedItem
              key={item.id}
              item={item}
              isSelected={selectedId === item.id}
              wallWidth={wall.width}
              wallHeight={wall.height}
              wallElementRef={wallRef}
              showMeasurements={showMeasurements && draggingId === null}
              aspectLocked={aspectLocked}
              readOnly={viewOnly}
              onSelect={() => selectItem(item.id)}
              onChange={(patch) => updateItem(item.id, patch)}
              onDragMove={onItemDragMove}
              onDragEnd={onItemDragEnd}
            />
          ))}

          {/* Smart guides — drawn over items, under handles */}
          {guides.map((g, i) =>
            g.axis === "x" ? (
              <div
                key={`g${i}`}
                className="absolute pointer-events-none"
                style={{
                  left: `${(g.at / wall.width) * 100}%`,
                  top: `${(g.from / wall.height) * 100}%`,
                  width: 1,
                  height: `${((g.to - g.from) / wall.height) * 100}%`,
                  background: "#FF3B5C",
                  marginLeft: -0.5,
                  zIndex: 5,
                }}
              />
            ) : (
              <div
                key={`g${i}`}
                className="absolute pointer-events-none"
                style={{
                  top: `${(g.at / wall.height) * 100}%`,
                  left: `${(g.from / wall.width) * 100}%`,
                  height: 1,
                  width: `${((g.to - g.from) / wall.width) * 100}%`,
                  background: "#FF3B5C",
                  marginTop: -0.5,
                  zIndex: 5,
                }}
              />
            )
          )}

          {/* Spacing labels — arrow + cm pill between adjacent items */}
          {spacingLabels.map((lbl, i) => (
            <SpacingLabelEl
              key={`l${i}`}
              label={lbl}
              wallWidth={wall.width}
              wallHeight={wall.height}
            />
          ))}

          {/* Width dimension along the top edge of the wall.
              Visual top edge sits DIM_LABEL_OFFSET px inside wall_top. */}
          <div
            className="absolute pointer-events-none flex items-center gap-2 text-[10px] font-semibold text-text-muted"
            style={{
              top: DIM_LABEL_OFFSET,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            <span style={{ width: 22, height: 1, background: "currentColor", opacity: 0.35 }} />
            <span>{wall.width} cm</span>
            <span style={{ width: 22, height: 1, background: "currentColor", opacity: 0.35 }} />
          </div>

          {/* Height dimension along the right edge of the wall.
              Uses writing-mode:vertical-rl so the bbox is naturally vertical —
              that way `right: DIM_LABEL_OFFSET` puts the visual right edge
              exactly DIM_LABEL_OFFSET px inside wall_right, mirroring the top
              label. (A rotate(90deg) would offset the visual edge by half the
              text length and break the symmetry.) */}
          <div
            className="absolute pointer-events-none flex items-center gap-2 text-[10px] font-semibold text-text-muted"
            style={{
              right: DIM_LABEL_OFFSET,
              top: "50%",
              transform: "translateY(-50%)",
              writingMode: "vertical-rl",
            }}
          >
            <span style={{ width: 1, height: 22, background: "currentColor", opacity: 0.35 }} />
            <span>{wall.height} cm</span>
            <span style={{ width: 1, height: 22, background: "currentColor", opacity: 0.35 }} />
          </div>
        </div>

        {/* Bottom-left controls: measurements toggle + zoom */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 z-10 pointer-events-auto">
        <button
          onClick={toggleMeasurements}
          className={`flex items-center gap-2 backdrop-blur border rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
            showMeasurements
              ? "bg-text text-bg border-text"
              : "bg-surface/90 border-border text-text-muted hover:text-text"
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="M3 7l18 0M3 7l0 10M21 7l0 10M3 17l18 0M7 7l0 4M11 7l0 6M15 7l0 4M19 7l0 6" strokeLinecap="round" />
          </svg>
          <span>{showMeasurements ? t("hideMeasurements") : t("showMeasurements")}</span>
        </button>

        {/* Zoom controls */}
        <div className="flex items-center bg-surface/90 backdrop-blur border border-border rounded-full overflow-hidden text-[11px] font-semibold text-text-muted">
          <button
            onClick={zoomOut}
            disabled={zoom <= ZOOM_LEVELS[0] + 0.001}
            className="h-7 w-7 grid place-items-center hover:bg-bg hover:text-text transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Uzaklaştır"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M3 8h10" />
            </svg>
          </button>
          <button
            onClick={zoomReset}
            className="px-2 h-7 hover:bg-bg hover:text-text transition-colors tabular-nums min-w-[42px]"
            title="Sıfırla"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={zoomIn}
            disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1] - 0.001}
            className="h-7 w-7 grid place-items-center hover:bg-bg hover:text-text transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            title="Yakınlaştır"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M3 8h10M8 3v10" />
            </svg>
          </button>
        </div>

        {/* Embed-only: scale pill sits inline with the measurements + zoom
            controls so the bottom-left toolbar is one continuous group with
            uniform gap-2 spacing across every pill. */}
        {embed && barPx != null && ratioDenom != null && (
          <div className="flex items-center gap-3 bg-surface/90 backdrop-blur border border-border rounded-full px-3 py-1.5 text-[11px] font-semibold text-text-muted whitespace-nowrap">
            <div className="flex items-center gap-1.5">
              <div className="relative" style={{ width: barPx, height: 7 }}>
                <span className="absolute left-0 top-0 bottom-0 w-px bg-current" />
                <span className="absolute right-0 top-0 bottom-0 w-px bg-current" />
                <span className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-current" />
              </div>
              <span>{barLabel}</span>
            </div>
            <span className="opacity-40">·</span>
            <span>1:{ratioDenom}</span>
          </div>
        )}

        {/* Embed-only: Open Full Screen sits in the same flex row so the gap
            between every pill is uniform (gap-2). */}
        {embed && (
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-text hover:bg-text/85 text-bg text-[11px] font-semibold transition-colors"
          >
            {t("landingHeaderCta")}
            <svg
              viewBox="0 0 16 16"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        )}

        </div>

        {/* Top-right action group — Share (full-screen /app only) and Add
            (whenever the canvas has items). Bundled in a flex row so they
            never overlap. */}
        {((onShareOpen && !embed && !viewOnly) ||
          (items.length > 0 && !viewOnly)) && (
          <div className="absolute top-3 right-3 flex items-center gap-2 z-10 pointer-events-auto">
            {onShareOpen && !embed && !viewOnly && (
              <button
                onClick={onShareOpen}
                className="h-9 px-3.5 flex items-center gap-1.5 rounded-full bg-text hover:bg-text/85 text-bg text-[11px] font-bold transition-colors"
                title={t("share")}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
                </svg>
                <span>{t("share")}</span>
              </button>
            )}
            {items.length > 0 && !viewOnly && (
              <button
                onClick={() => setUploadMenuOpen(true)}
                className="h-10 w-10 grid place-items-center rounded-full bg-text hover:bg-text/85 text-bg shadow-lg transition-colors"
                title={t("addImage")}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Progress steps — canvas bottom-centre, in /app full-screen only.
            Sits on the same vertical line as the bottom-left toolbar (zoom +
            measurements toggle) at `bottom-3`. */}
        {!embed && !viewOnly && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 pointer-events-auto">
            <ProgressSteps />
          </div>
        )}

        {/* "Duvarı temizle" — canvas top-left (only when items exist) */}
        {items.length > 0 && !viewOnly && (
          <button
            onClick={() => setConfirmClearOpen(true)}
            className="absolute top-3 left-3 px-3 py-1.5 text-[11px] font-semibold text-text-muted hover:text-text bg-surface/90 backdrop-blur border border-border rounded-full transition-colors pointer-events-auto z-10"
          >
            {t("clearWall")}
          </button>
        )}


        {items.length === 0 && !viewOnly && (
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <button
              onClick={() => setUploadMenuOpen(true)}
              className="flex flex-col items-center gap-1.5 pointer-events-auto group"
            >
              <span className="grid place-items-center h-8 w-8 rounded-full bg-text text-bg shadow-lg group-hover:bg-text/85 transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
              <span className="text-xs font-semibold text-text-muted group-hover:text-text transition-colors">
                {t("newUpload")}
              </span>
            </button>
          </div>
        )}

        {confirmClearOpen && (
          <ConfirmClearModal
            count={items.length}
            onCancel={() => setConfirmClearOpen(false)}
            onConfirm={() => {
              clearAll();
              setConfirmClearOpen(false);
            }}
          />
        )}
      </div>

      {/* Default-mode scale toolbar row — sits flush under the card. In embed
          mode the scale pill is rendered inside the card instead, and this
          external row is skipped entirely so nothing pushes the card up. */}
      {!embed && (
        <div className="w-full shrink-0 flex items-center justify-between gap-4 px-1 min-h-[36px]">
          {barPx != null && ratioDenom != null ? (
            <div className="shrink-0 flex items-center gap-3 bg-surface/90 backdrop-blur border border-border rounded-full px-3 py-1.5 text-[11px] font-semibold text-text-muted whitespace-nowrap">
              <div className="flex items-center gap-1.5">
                <div className="relative" style={{ width: barPx, height: 7 }}>
                  <span className="absolute left-0 top-0 bottom-0 w-px bg-current" />
                  <span className="absolute right-0 top-0 bottom-0 w-px bg-current" />
                  <span className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-current" />
                </div>
                <span>{barLabel}</span>
              </div>
              <span className="opacity-40">·</span>
              <span>1:{ratioDenom}</span>
            </div>
          ) : (
            <span />
          )}
          {barPx != null && ratioDenom != null ? (
            <p className="min-w-0 flex-1 text-[10px] text-text-muted/80 leading-snug text-right">
              {t("scaleExplanation1")} <strong className="font-semibold">{barLabel}</strong>{t("scaleExplanation2")}
              {" "}
              <span className="opacity-70">·</span>{" "}
              1:{ratioDenom}{t("scaleExplanation3")} <strong className="font-semibold">{ratioDenom} {t("scaleExplanation4")}</strong>
            </p>
          ) : (
            <span />
          )}
        </div>
      )}
      </div>
    </div>
  );
}

function ConfirmClearModal({
  count,
  onCancel,
  onConfirm,
}: {
  count: number;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const t = useT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
      else if (e.key === "Enter") onConfirm();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel, onConfirm]);

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        className="bg-surface rounded-2xl border border-border max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-border">
          <h2 className="text-base font-bold text-text">{t("clearWallTitle")}</h2>
        </header>
        <div className="px-6 py-5">
          <p className="text-sm text-text-muted leading-relaxed">
            {t("clearWallDesc1")} <strong className="text-text font-semibold">{count}</strong>
            {t("clearWallDesc2")}
          </p>
        </div>
        <footer className="flex justify-end gap-2 px-6 py-4 border-t border-border">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold text-text-muted hover:text-text rounded-full hover:bg-bg transition-colors"
          >
            {t("cancel")}
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2 text-sm font-bold text-bg bg-text hover:bg-text/85 rounded-full transition-colors"
          >
            {t("clear")}
          </button>
        </footer>
      </div>
    </div>
  );
}

function SpacingLabelEl({
  label,
  wallWidth,
  wallHeight,
}: {
  label: SpacingLabel;
  wallWidth: number;
  wallHeight: number;
}) {
  const isHorizontal = label.axis === "h";
  const left = Math.min(label.startX, label.endX);
  const top = Math.min(label.startY, label.endY);
  const width = Math.abs(label.endX - label.startX);
  const height = Math.abs(label.endY - label.startY);
  return (
    <>
      {/* Connector line */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `${(left / wallWidth) * 100}%`,
          top: `${(top / wallHeight) * 100}%`,
          width: isHorizontal ? `${(width / wallWidth) * 100}%` : 1,
          height: isHorizontal ? 1 : `${(height / wallHeight) * 100}%`,
          background: "#FF3B5C",
          marginLeft: isHorizontal ? 0 : -0.5,
          marginTop: isHorizontal ? -0.5 : 0,
          zIndex: 5,
        }}
      />
      {/* Centered cm pill */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: `${((left + width / 2) / wallWidth) * 100}%`,
          top: `${((top + height / 2) / wallHeight) * 100}%`,
          transform: "translate(-50%, -50%)",
          padding: "2px 6px",
          background: "#FF3B5C",
          color: "#FFFFFF",
          fontSize: 10,
          fontWeight: 700,
          borderRadius: 999,
          whiteSpace: "nowrap",
          letterSpacing: "0.01em",
          zIndex: 6,
        }}
      >
        {label.cm} cm
      </div>
    </>
  );
}
