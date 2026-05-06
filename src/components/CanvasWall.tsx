"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useWall } from "@/lib/store";
import { useT } from "@/lib/settings";
import { computeSnap, type Guide, type SpacingLabel } from "@/lib/snap";
import type { WallItem } from "@/lib/types";
import FramedItem from "./FramedItem";

const WALL_NOISE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.05 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
)}`;

const PX_PER_CM_REF = 96 / 2.54;

// Distance (in px) between every wall-edge dimension label and its corresponding
// edge. Top, right, (and any future bottom/left) dimension labels share this so
// the layout stays symmetrical — change once, all sides update.
const DIM_LABEL_OFFSET = 10;

export type ScaleInfo = { barLabel: string; ratioDenom: number; barPx: number };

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
    uploads,
    placeOnWall,
    pasteItem,
  } = useWall();

  // In-app clipboard for Cmd+C / Cmd+D. Holds a snapshot (no id) of the
  // copied item, with x/y already offset so the next paste lands offset
  // from the original; subsequent pastes cascade by another +24 cm.
  const clipboardRef = useRef<Omit<WallItem, "id"> | null>(null);

  const wallRef = useRef<HTMLDivElement | null>(null);
  // Used ONLY by the toolbar's "1:N" ratio text. Wall layout is unaffected.
  const [wallPxWidth, setWallPxWidth] = useState<number | null>(null);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [spacingLabels, setSpacingLabels] = useState<SpacingLabel[]>([]);
  const [draggingId, setDraggingId] = useState<string | null>(null);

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
      cb({ barLabel, ratioDenom, barPx });
    } else {
      cb(null);
    }
  }, [barLabel, ratioDenom, barPx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const inField =
        !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA");

      const mod = e.metaKey || e.ctrlKey;

      // Cmd/Ctrl+C — snapshot the selected item into the in-app clipboard.
      // We let the browser keep its native copy when nothing is selected
      // (so the user can copy text outside the canvas as usual).
      if (mod && !e.shiftKey && !e.altKey && e.key === "c") {
        if (inField) return;
        if (!selectedId) return;
        const item = items.find((it) => it.id === selectedId);
        if (!item) return;
        e.preventDefault();
        // Stripping id; offset so the first paste isn't on top of original.
        const { id: _omit, ...snap } = item;
        void _omit;
        clipboardRef.current = { ...snap, x: snap.x + 24, y: snap.y + 24 };
        return;
      }

      // Cmd/Ctrl+V — paste the clipboard. We hijack only when we have
      // something to paste so a stray Cmd+V over the canvas without a
      // prior Cmd+C still falls through to native (e.g. into an input).
      if (mod && !e.shiftKey && !e.altKey && e.key === "v") {
        if (inField) return;
        const snap = clipboardRef.current;
        if (!snap) return;
        e.preventDefault();
        const x = Math.max(0, Math.min(wall.width - snap.width, snap.x));
        const y = Math.max(0, Math.min(wall.height - snap.height, snap.y));
        pasteItem({ ...snap, x, y });
        // Cascade subsequent pastes by another +24 so they don't stack.
        clipboardRef.current = { ...snap, x: snap.x + 24, y: snap.y + 24 };
        return;
      }

      if (!selectedId) return;
      if (inField) return;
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
  }, [selectedId, removeItem, selectItem, items, updateItem, wall.width, wall.height, pasteItem]);

  const onWallPointerDown = (e: React.PointerEvent) => {
    if (e.target === e.currentTarget) selectItem(null);
  };

  // Drag-drop from the Sidebar uploads grid. Sidebar sets dataTransfer to
  // "upload:<id>"; we resolve that to an Upload, convert the drop's clientX/Y
  // to wall cm coordinates, and place the item centred on the cursor.
  const onWallDragOver = (e: React.DragEvent) => {
    if (viewOnly) return;
    if (!e.dataTransfer.types.includes("text/plain")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const onWallDrop = (e: React.DragEvent) => {
    if (viewOnly) return;
    const data = e.dataTransfer.getData("text/plain");
    if (!data.startsWith("upload:")) return;
    const id = data.slice("upload:".length);
    const upload = uploads.find((u) => u.id === id);
    const el = wallRef.current;
    if (!upload || !el) return;
    e.preventDefault();
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pxPerCm = rect.width / wall.width;
    const cmX = (e.clientX - rect.left) / pxPerCm;
    const cmY = (e.clientY - rect.top) / pxPerCm;
    const ratio =
      upload.naturalWidth && upload.naturalHeight
        ? upload.naturalWidth / upload.naturalHeight
        : 1;
    const w = 50;
    const h = Math.max(10, Math.round(w / ratio));
    placeOnWall({
      src: upload.src,
      width: w,
      height: h,
      name: upload.name,
      naturalWidth: upload.naturalWidth,
      naturalHeight: upload.naturalHeight,
      x: Math.round(cmX - w / 2),
      y: Math.round(cmY - h / 2),
    });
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
        className="@container/card rounded-3xl border border-border relative overflow-hidden flex items-center justify-center"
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
        }}
      >
        <div
          ref={wallRef}
          onPointerDown={onWallPointerDown}
          onDragOver={onWallDragOver}
          onDrop={onWallDrop}
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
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

        {/* Bottom toolbar.
            - Full-screen /app: spans the canvas width with three evenly spaced
              groups (measurements toggle / progress / share) via
              justify-between.
            - Embed: just the measurements toggle on the bottom-left; the scale
              visualisation now lives BELOW the canvas (rendered by the
              embedder) and the Open Full Screen CTA sits in the bottom-right
              corner of the canvas. */}
        <div
          className={`absolute bottom-3 left-3 z-10 pointer-events-auto flex items-center ${
            embed ? "" : "right-3 justify-between"
          }`}
        >
          <button
            onClick={toggleMeasurements}
            className={`h-7 flex items-center gap-2 rounded-full px-3 text-[11px] font-semibold transition-colors ${
              showMeasurements
                ? "bg-text text-bg"
                : "bg-surface text-text-muted hover:text-text"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M3 7l18 0M3 7l0 10M21 7l0 10M3 17l18 0M7 7l0 4M11 7l0 6M15 7l0 4M19 7l0 6" strokeLinecap="round" />
            </svg>
            <span className="hidden @[640px]/card:inline">{showMeasurements ? t("hideMeasurements") : t("showMeasurements")}</span>
          </button>

          {/* Right cluster — Clear wall (B&W) + Share (filled) sit together
              at the bottom-right with matching pill geometry so they read
              as a paired action group. */}
          {!embed && !viewOnly && (
            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  onClick={() => setConfirmClearOpen(true)}
                  className="h-7 flex items-center gap-2 rounded-full px-3 text-[11px] font-semibold bg-surface text-text-muted hover:text-text transition-colors"
                  title={t("clearWall")}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 6h16M9 6V4h6v2M7 6l1 14h8l1-14M10 10v6M14 10v6" />
                  </svg>
                  <span className="hidden @[640px]/card:inline">{t("clearWall")}</span>
                </button>
              )}
              {onShareOpen && (
                <button
                  onClick={onShareOpen}
                  className="h-7 flex items-center gap-2 rounded-full px-3 text-[11px] font-semibold bg-text hover:bg-text/85 text-bg transition-colors"
                  title={t("share")}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
                  </svg>
                  <span className="hidden @[640px]/card:inline">{t("share")}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Embed-only: Open Full Screen CTA pinned to the bottom-right corner
            of the canvas. Snapshots the in-progress design into
            sessionStorage so /app picks it up editable on mount. */}
        {embed && (
          <Link
            href="/app"
            onClick={() => {
              try {
                sessionStorage.setItem(
                  "design-wall:transfer",
                  JSON.stringify({ wall, wallColor, items, uploads })
                );
              } catch {}
            }}
            className="absolute bottom-3 right-3 z-10 pointer-events-auto inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-text hover:bg-text/85 text-bg text-[11px] font-semibold transition-colors"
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

        {/* Drag-drop hint — appears when the user has uploads but no items
            yet, nudging them to drag a thumbnail onto the wall. Decorative
            only (pointer-events-none) so the wall stays a valid drop zone. */}
        {items.length === 0 && uploads.length > 0 && !viewOnly && (
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="flex flex-col items-center gap-2 text-text-muted/70">
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.4}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="14" rx="2" />
                <path d="M3 14l5-5 5 5 3-3 5 5" />
                <circle cx="9" cy="8" r="1.5" />
                <path d="M12 19v3M9 21h6" />
              </svg>
              <p className="text-xs font-semibold">{t("dragImageHint")}</p>
            </div>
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
        <div className="w-full shrink-0 flex items-center justify-between gap-4 px-1 min-h-7">
          {barPx != null && ratioDenom != null ? (
            <div className="h-7 shrink-0 flex items-center gap-3 bg-surface/90 backdrop-blur border border-border rounded-full px-3 text-[11px] font-semibold text-text-muted whitespace-nowrap">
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
            <p className="min-w-0 text-[10px] text-text-muted/80 leading-snug">
              <span className="block">
                {t("scaleExplanation1")}{" "}
                <strong className="font-semibold">{barLabel}</strong>
                {t("scaleExplanation2")}
              </span>
              <span className="block">
                1:{ratioDenom}
                {t("scaleExplanation3")}{" "}
                <strong className="font-semibold">{ratioDenom} {t("scaleExplanation4")}</strong>
              </span>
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
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
      else if (e.key === "Enter") onConfirm();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel, onConfirm]);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    const focusables = modalRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocusRef.current?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface rounded-2xl border border-border max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-border">
          <h2 id={titleId} className="text-base font-bold text-text">{t("clearWallTitle")}</h2>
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
