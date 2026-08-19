"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { sendGAEvent } from "@next/third-parties/google";
import { useWall } from "@/lib/store";
import { useT } from "@/lib/settings";
import { computeSnap, type Guide, type SpacingLabel } from "@/lib/snap";
import { displayValue, formatLength, type Unit } from "@/lib/units";
import type { WallItem } from "@/lib/types";
import FramedItem from "./FramedItem";
import WallEditModal from "./WallEditModal";

const PX_PER_CM_REF = 96 / 2.54;

const ZOOM_MIN = 25;
const ZOOM_MAX = 300;
const ZOOM_STEP = 10;

// Distance (in px) between every wall-edge dimension label and its corresponding
// edge. Top, right, (and any future bottom/left) dimension labels share this so
// the layout stays symmetrical — change once, all sides update.
const DIM_LABEL_OFFSET = 10;

// Resize a frame so the IMAGE (print) inside matches the given source
// image's aspect ratio — i.e. the photo fills its slot without
// `object-fit: cover` cropping. Width is held constant; height is
// derived. With image-first sizing, item.width / item.height are the
// print dimensions directly, so we just match aspect on those values
// — frame and mat thickness sit OUTSIDE and don't affect the math.
function fitImageAspect(
  item: Pick<WallItem, "width">,
  naturalWidth: number | undefined,
  naturalHeight: number | undefined
): { width: number; height: number } | null {
  if (!naturalWidth || !naturalHeight) return null;
  const imgAspect = naturalWidth / naturalHeight;
  if (item.width <= 0) return null;
  return {
    width: item.width,
    height: Math.max(10, Math.round(item.width / imgAspect)),
  };
}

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
  const [wallEditOpen, setWallEditOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [zoom, setZoom] = useState(100);
  // Pan offset (screen pixels) applied to the zoom-scaled content layer
  // so the user can drag the wall around when zoomed in past 100 % to
  // reach areas the clip layer is hiding. Reset to (0, 0) whenever zoom
  // drops back to 100 % via the effect below.
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const panStartRef = useRef<{ panX: number; panY: number; mx: number; my: number } | null>(null);
  const t = useT();

  useEffect(() => {
    if (zoom <= 100) setPan({ x: 0, y: 0 });
  }, [zoom]);

  const {
    wall,
    wallColor,
    items,
    selectedId,
    selectedIds,
    showMeasurements,
    aspectLocked,
    viewOnly,
    unit,
    setUnit,
    selectItem,
    selectItems,
    toggleInSelection,
    updateItem,
    removeItem,
    duplicateItem,
    toggleMeasurements,
    setUploadMenuOpen,
    clearAll,
    setWallSize,
    setWallColor,
    uploads,
    placeOnWall,
    addItems,
    undo,
    beginGesture,
    endGesture,
  } = useWall();

  // In-app clipboard for Cmd+C / Cmd+V. Holds snapshots (no ids) of the
  // copied items — one or many — with x/y already offset so the next
  // paste lands offset from the originals; subsequent pastes cascade by
  // another +24 cm.
  const clipboardRef = useRef<Array<Omit<WallItem, "id">> | null>(null);

  const wallRef = useRef<HTMLDivElement | null>(null);
  // Inner layer that holds items + guides + spacing labels. Receives the
  // zoom transform so the wall (and its dim labels / zoom widget) stay put
  // while the content inside scales — matches Figma-style "viewport zoom".
  const wallContentRef = useRef<HTMLDivElement | null>(null);
  // Used ONLY by the toolbar's "1:N" ratio text. Wall layout is unaffected.
  const [wallPxWidth, setWallPxWidth] = useState<number | null>(null);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [spacingLabels, setSpacingLabels] = useState<SpacingLabel[]>([]);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  // Marquee (rubber-band) selection — started by dragging on empty wall
  // space at zoom ≤ 100 (zoomed-in drags pan instead). Coordinates in
  // wall cm; selection updates live as the rect sweeps items.
  const [marquee, setMarquee] = useState<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  } | null>(null);
  const marqueeStartRef = useRef<{ x: number; y: number } | null>(null);
  // Pre-drag positions of every item, captured when a drag starts, so a
  // group drag can move co-selected items by the dragged item's delta
  // without accumulating drift.
  const groupStartRef = useRef<Map<string, { x: number; y: number }> | null>(
    null
  );
  // Held state of the Option (Alt) key — while true and a frame is
  // selected, the canvas overlays Figma-style distance readouts from the
  // selected frame to its neighbors / the wall edges (see distanceLabels).
  const [altHeld, setAltHeld] = useState(false);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (e.key === "Alt") setAltHeld(true);
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.key === "Alt") setAltHeld(false);
    };
    // Cmd+Option+… app switches / mission control steal the keyup, so
    // also clear on window blur to avoid a stuck overlay.
    const onBlur = () => setAltHeld(false);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  // Measure the card's rendered pixel width — used by the scale-bar / 1:N
  // ratio readout below. The wall's cm dimensions are user-controlled (via
  // the Edit wall modal) and the card preserves wall.width / wall.height as
  // its CSS aspect ratio, so there is nothing to "derive" here — we just
  // need the live pixel size for the scale UI.
  useEffect(() => {
    const el = wallRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setWallPxWidth(rect.width);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ratioDenom =
    wallPxWidth && wallPxWidth > 0
      ? Math.max(1, Math.round((PX_PER_CM_REF * wall.width) / wallPxWidth))
      : null;
  // Scale bar — pick the LARGEST round unit whose rendered length stays
  // under a fixed px cap, so the pill keeps a compact, predictable
  // footprint and can never spread into the Edit wall / unit-toggle
  // clusters sharing the bottom row. Candidates are round values in the
  // active unit system (metric steps vs 1/2/3/6 ft).
  const BAR_MAX_PX = 140;
  const pxPerCmVisual =
    wallPxWidth && wallPxWidth > 0 ? wallPxWidth / wall.width : null;
  const barCandidates =
    unit === "ft"
      ? [30.48, 60.96, 91.44, 182.88]
      : unit === "in"
        ? [15.24, 30.48, 60.96, 91.44, 182.88]
        : [10, 25, 50, 100, 200, 500];
  const barCm = pxPerCmVisual
    ? (barCandidates.filter((c) => c * pxPerCmVisual <= BAR_MAX_PX).pop() ??
      barCandidates[0])
    : barCandidates[0];
  const barLabel =
    unit === "ft"
      ? `${Math.round(barCm / 30.48)} ft`
      : unit === "in"
        ? `${Math.round(barCm / 2.54)} in`
        : barCm >= 100
          ? `${barCm / 100} m`
          : `${barCm} cm`;
  const barPx = pxPerCmVisual ? barCm * pxPerCmVisual : null;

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

      // Cmd/Ctrl+Z — undo the last wall mutation. Skip if focus is in an
      // input so native field-level undo keeps working there.
      if (mod && !e.shiftKey && !e.altKey && e.key === "z") {
        if (inField) return;
        e.preventDefault();
        undo();
        return;
      }

      // Cmd/Ctrl+C — snapshot the whole selection (single or multi) into
      // the in-app clipboard. We let the browser keep its native copy
      // when nothing is selected (so the user can copy text outside the
      // canvas as usual).
      if (mod && !e.shiftKey && !e.altKey && e.key === "c") {
        if (inField) return;
        const sel = items.filter((it) => selectedIds.includes(it.id));
        if (sel.length === 0) return;
        e.preventDefault();
        // Stripping ids; offset so the first paste isn't on top of the
        // originals.
        clipboardRef.current = sel.map(({ id: _omit, ...snap }) => {
          void _omit;
          return { ...snap, x: snap.x + 24, y: snap.y + 24 };
        });
        return;
      }

      // Cmd/Ctrl+V — paste the clipboard. We hijack only when we have
      // something to paste so a stray Cmd+V over the canvas without a
      // prior Cmd+C still falls through to native (e.g. into an input).
      // Multi-item pastes shift as a GROUP to stay on the wall, so the
      // copied arrangement is preserved; the batch lands as one undo
      // step with every pasted frame selected.
      if (mod && !e.shiftKey && !e.altKey && e.key === "v") {
        if (inField) return;
        const snaps = clipboardRef.current;
        if (!snaps || snaps.length === 0) return;
        e.preventDefault();
        const minX = Math.min(...snaps.map((s) => s.x));
        const minY = Math.min(...snaps.map((s) => s.y));
        const maxX = Math.max(...snaps.map((s) => s.x + s.width));
        const maxY = Math.max(...snaps.map((s) => s.y + s.height));
        let dx = 0;
        let dy = 0;
        if (maxX > wall.width) dx = wall.width - maxX;
        if (minX + dx < 0) dx = -minX;
        if (maxY > wall.height) dy = wall.height - maxY;
        if (minY + dy < 0) dy = -minY;
        addItems(snaps.map((s) => ({ ...s, x: s.x + dx, y: s.y + dy })));
        // Cascade subsequent pastes by another +24 so they don't stack.
        clipboardRef.current = snaps.map((s) => ({
          ...s,
          x: s.x + 24,
          y: s.y + 24,
        }));
        return;
      }

      // Cmd/Ctrl+A — select every frame on the wall.
      if (mod && !e.shiftKey && !e.altKey && e.key === "a") {
        if (inField) return;
        if (items.length === 0) return;
        e.preventDefault();
        selectItems(items.map((it) => it.id));
        return;
      }

      if (selectedIds.length === 0) return;
      if (inField) return;
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        // Gesture-wrapped so a multi-delete is a single undo step.
        beginGesture();
        selectedIds.forEach((id) => removeItem(id));
        endGesture();
        return;
      }
      if (e.key === "Escape") {
        selectItem(null);
        return;
      }
      // Arrow nudge: 1 cm, Shift = 5 cm. Moves the whole selection;
      // each item clamps to the wall individually.
      const isArrow =
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown";
      if (!isArrow) return;
      e.preventDefault();
      const step = e.shiftKey ? 5 : 1;
      let dx = 0;
      let dy = 0;
      if (e.key === "ArrowLeft") dx = -step;
      else if (e.key === "ArrowRight") dx = step;
      else if (e.key === "ArrowUp") dy = -step;
      else if (e.key === "ArrowDown") dy = step;
      beginGesture();
      for (const id of selectedIds) {
        const item = items.find((it) => it.id === id);
        if (!item) continue;
        const nx = Math.max(
          -item.width / 2,
          Math.min(wall.width - item.width / 2, item.x + dx)
        );
        const ny = Math.max(
          -item.height / 2,
          Math.min(wall.height - item.height / 2, item.y + dy)
        );
        updateItem(id, { x: nx, y: ny });
      }
      endGesture();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId, selectedIds, removeItem, selectItem, selectItems, beginGesture, endGesture, items, updateItem, wall.width, wall.height, addItems, undo]);

  const onWallPointerDown = (e: React.PointerEvent) => {
    if (e.target === e.currentTarget) selectItem(null);
  };

  // Marquee helpers — shared between the wall content layer and the
  // surrounding card, so a rubber-band can START from the dotted studio
  // area outside the wall (the natural "sweep in from empty space"
  // gesture) as well as from empty wall space. All coordinates are wall
  // cm derived from the content layer's rect; points outside the wall
  // are legal for the anchor and clamped for the live corner.
  const beginMarquee = (e: React.PointerEvent) => {
    const inner = wallContentRef.current;
    if (!inner) return;
    const rect = inner.getBoundingClientRect();
    if (rect.width <= 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const pxPerCm = rect.width / wall.width;
    const x = (e.clientX - rect.left) / pxPerCm;
    const y = (e.clientY - rect.top) / pxPerCm;
    marqueeStartRef.current = { x, y };
    setMarquee({ x1: x, y1: y, x2: x, y2: y });
  };

  // Returns true when the event belonged to an active marquee (so the
  // caller can skip its own move handling, e.g. panning).
  const moveMarquee = (e: React.PointerEvent): boolean => {
    const el = e.currentTarget as HTMLElement;
    if (!el.hasPointerCapture(e.pointerId)) return false;
    const m = marqueeStartRef.current;
    if (!m) return false;
    const inner = wallContentRef.current;
    if (!inner) return true;
    const rect = inner.getBoundingClientRect();
    if (rect.width <= 0) return true;
    const pxPerCm = rect.width / wall.width;
    const x = Math.max(
      0,
      Math.min(wall.width, (e.clientX - rect.left) / pxPerCm)
    );
    const y = Math.max(
      0,
      Math.min(wall.height, (e.clientY - rect.top) / pxPerCm)
    );
    setMarquee({ x1: m.x, y1: m.y, x2: x, y2: y });
    // Live-select every item whose OUTER rect intersects the marquee —
    // matches what the user visually lassos.
    const L = Math.min(m.x, x);
    const R = Math.max(m.x, x);
    const T = Math.min(m.y, y);
    const B = Math.max(m.y, y);
    const ids = items
      .filter((it) => {
        const off = it.frameWidth + it.matWidth;
        return (
          it.x - off < R &&
          it.x + it.width + off > L &&
          it.y - off < B &&
          it.y + it.height + off > T
        );
      })
      .map((it) => it.id);
    if (
      ids.length !== selectedIds.length ||
      ids.some((v, i) => v !== selectedIds[i])
    ) {
      selectItems(ids);
    }
    return true;
  };

  const endMarquee = (e: React.PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    if (el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    marqueeStartRef.current = null;
    setMarquee(null);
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
    // Use the inner (scaled) content layer for cm math so drops land where
    // the user actually saw the cursor, including when zoom != 100. The
    // bounding rect of a transformed element is the rendered (scaled)
    // rect, so width / wall.width gives the correct visual px-per-cm.
    const inner = wallContentRef.current;
    if (!upload || !inner) return;
    e.preventDefault();
    const rect = inner.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pxPerCm = rect.width / wall.width;
    const cmX = (e.clientX - rect.left) / pxPerCm;
    const cmY = (e.clientY - rect.top) / pxPerCm;

    // Drop landed on an existing EMPTY frame? Fill it instead of creating
    // a new item. Topmost matching empty frame wins (later items render
    // above earlier ones).
    const targetFrame = [...items]
      .reverse()
      .find(
        (it) =>
          !it.src &&
          cmX >= it.x &&
          cmX <= it.x + it.width &&
          cmY >= it.y &&
          cmY <= it.y + it.height
      );
    if (targetFrame) {
      const fit = fitImageAspect(
        targetFrame,
        upload.naturalWidth,
        upload.naturalHeight
      );
      updateItem(targetFrame.id, {
        src: upload.src,
        name: upload.name,
        naturalWidth: upload.naturalWidth,
        naturalHeight: upload.naturalHeight,
        ...(fit ?? {}),
      });
      selectItem(targetFrame.id);
      return;
    }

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
    // Snap on OUTER rects (print + mat + frame) — the frame edge is what
    // the user sees and spaces against, so alignment guides and spacing
    // labels must measure it. This also keeps drag-time gap readouts
    // consistent with the Option-key distance overlay, which measures
    // outer edges too. `candidate` arrives in print coords from
    // FramedItem; convert out and back.
    const dragged = items.find((it) => it.id === id);
    const dragOff = dragged ? dragged.frameWidth + dragged.matWidth : 0;
    const outerCandidate = {
      x: candidate.x - dragOff,
      y: candidate.y - dragOff,
      width: candidate.width + 2 * dragOff,
      height: candidate.height + 2 * dragOff,
    };
    if (draggingId !== id) {
      setDraggingId(id);
      // First move event of this drag — freeze every item's position so
      // group members follow the dragged item's delta from a stable base.
      groupStartRef.current = new Map(
        items.map((it) => [it.id, { x: it.x, y: it.y }])
      );
    }
    // Dragging a member of a multi-selection moves the whole selection.
    const isGroupDrag = selectedIds.length > 1 && selectedIds.includes(id);
    const others = items
      .filter(
        (it) =>
          it.id !== id && !(isGroupDrag && selectedIds.includes(it.id))
      )
      .map((it) => {
        const off = it.frameWidth + it.matWidth;
        return {
          x: it.x - off,
          y: it.y - off,
          width: it.width + 2 * off,
          height: it.height + 2 * off,
        };
      });
    const result = computeSnap(outerCandidate, others, wall);
    setGuides(result.guides);
    setSpacingLabels(result.labels);
    const nx = result.x + dragOff;
    const ny = result.y + dragOff;
    if (isGroupDrag) {
      const start = groupStartRef.current?.get(id);
      if (start) {
        const dx = nx - start.x;
        const dy = ny - start.y;
        for (const sid of selectedIds) {
          if (sid === id) continue;
          const s0 = groupStartRef.current?.get(sid);
          if (s0) updateItem(sid, { x: s0.x + dx, y: s0.y + dy });
        }
      }
    }
    return { x: nx, y: ny };
  };

  const onItemDragEnd = (params?: {
    id: string;
    x: number;
    y: number;
    startX: number;
    startY: number;
    width: number;
    height: number;
  }) => {
    setGuides([]);
    setSpacingLabels([]);
    setDraggingId(null);
    groupStartRef.current = null;

    if (!params) return;
    // Group drags are pure moves — the drop-to-fill / swap semantics
    // below only apply to single-item drags.
    if (selectedIds.length > 1 && selectedIds.includes(params.id)) return;
    const { id, x, y, startX, startY, width, height } = params;
    const dragged = items.find((it) => it.id === id);
    // Only filled items (with src) initiate a frame interaction. Empty
    // frames dragged around just move; they don't transfer anything.
    if (!dragged || !dragged.src) return;

    // Find the topmost OTHER frame (filled or empty) whose bbox contains
    // the dragged item's centre. Topmost wins because later items render
    // above earlier ones.
    const cx = x + width / 2;
    const cy = y + height / 2;
    const target = [...items]
      .reverse()
      .find(
        (it) =>
          it.id !== id &&
          cx >= it.x &&
          cx <= it.x + it.width &&
          cy >= it.y &&
          cy <= it.y + it.height
      );
    if (!target) return;

    if (!target.src) {
      // Empty target → move the image in and remove the source item.
      // Resize the target's outer dimensions so its inner opening matches
      // the image's aspect (mat is honoured if present, frame edge if not).
      const fit = fitImageAspect(
        target,
        dragged.naturalWidth,
        dragged.naturalHeight
      );
      updateItem(target.id, {
        src: dragged.src,
        name: dragged.name,
        naturalWidth: dragged.naturalWidth,
        naturalHeight: dragged.naturalHeight,
        ...(fit ?? {}),
      });
      removeItem(id);
      selectItem(target.id);
      return;
    }

    // Filled target → SWAP images. The dragged item snaps back to its
    // pre-drag position with the target's image; the target stays put
    // with the dragged item's image. Frame chrome (color, width, mat,
    // size) of each slot is preserved.
    updateItem(id, {
      src: target.src,
      name: target.name,
      naturalWidth: target.naturalWidth,
      naturalHeight: target.naturalHeight,
      x: startX,
      y: startY,
    });
    updateItem(target.id, {
      src: dragged.src,
      name: dragged.name,
      naturalWidth: dragged.naturalWidth,
      naturalHeight: dragged.naturalHeight,
    });
    selectItem(target.id);
  };

  // The scale pill now lives INSIDE the card (anchored to the bottom-left
  // gutter), so neither mode reserves vertical space below for an external
  // toolbar row. Kept as a named constant so the wall's aspect-fit math
  // below stays readable.
  const toolbarReserve = "0px";

  // The scale pill keeps its OWN row pinned to the card's bottom edge,
  // below the corner clusters (zoom/Edit wall, units/measurements) that
  // hang 36 px under the wall. Reserving this as card padding-bottom
  // shifts the wall up so the bottom gutter always fits both rows
  // (48 px base gutter + this reserve). Without it, a height-limited
  // wall (e.g. a 13" laptop with both side panels collapsed) shrinks the
  // gutter to exactly 48 px, the clusters land on the pill's row, and
  // the centred pill collides with the Edit wall button.
  const PILL_ROW_RESERVE = 36;

  // Option-key distance readout — for the selected frame, one label per
  // direction: the gap to the nearest frame whose outer bbox overlaps the
  // perpendicular range, or to the wall edge when no such frame exists.
  // All boxes are OUTER rects (print + mat + frame) since that's the
  // visible edge the user is spacing against. Suppressed during drags —
  // the snap engine already renders its own spacing labels there.
  const distanceLabels = useMemo<SpacingLabel[]>(() => {
    if (!altHeld || !selectedId || draggingId !== null) return [];
    const sel = items.find((it) => it.id === selectedId);
    if (!sel) return [];
    const outerOf = (it: WallItem) => {
      const off = it.frameWidth + it.matWidth;
      return {
        left: it.x - off,
        right: it.x + it.width + off,
        top: it.y - off,
        bottom: it.y + it.height + off,
      };
    };
    type Outer = ReturnType<typeof outerOf>;
    const o = outerOf(sel);
    const others = items.filter((it) => it.id !== selectedId).map(outerOf);
    const hOverlap = (n: Outer) => n.bottom > o.top && n.top < o.bottom;
    const vOverlap = (n: Outer) => n.right > o.left && n.left < o.right;
    const midY = (n: Outer | null) =>
      n
        ? (Math.max(o.top, n.top) + Math.min(o.bottom, n.bottom)) / 2
        : (o.top + o.bottom) / 2;
    const midX = (n: Outer | null) =>
      n
        ? (Math.max(o.left, n.left) + Math.min(o.right, n.right)) / 2
        : (o.left + o.right) / 2;

    const labels: SpacingLabel[] = [];

    const leftN = others
      .filter((n) => hOverlap(n) && n.right <= o.left + 0.0001)
      .reduce<Outer | null>((b, n) => (b === null || n.right > b.right ? n : b), null);
    const leftFrom = leftN ? leftN.right : 0;
    if (o.left - leftFrom > 0.5) {
      const cy = midY(leftN);
      labels.push({
        axis: "h",
        cm: Math.round(o.left - leftFrom),
        startX: leftFrom,
        startY: cy,
        endX: o.left,
        endY: cy,
      });
    }

    const rightN = others
      .filter((n) => hOverlap(n) && n.left >= o.right - 0.0001)
      .reduce<Outer | null>((b, n) => (b === null || n.left < b.left ? n : b), null);
    const rightTo = rightN ? rightN.left : wall.width;
    if (rightTo - o.right > 0.5) {
      const cy = midY(rightN);
      labels.push({
        axis: "h",
        cm: Math.round(rightTo - o.right),
        startX: o.right,
        startY: cy,
        endX: rightTo,
        endY: cy,
      });
    }

    const topN = others
      .filter((n) => vOverlap(n) && n.bottom <= o.top + 0.0001)
      .reduce<Outer | null>((b, n) => (b === null || n.bottom > b.bottom ? n : b), null);
    const topFrom = topN ? topN.bottom : 0;
    if (o.top - topFrom > 0.5) {
      const cx = midX(topN);
      labels.push({
        axis: "v",
        cm: Math.round(o.top - topFrom),
        startX: cx,
        startY: topFrom,
        endX: cx,
        endY: o.top,
      });
    }

    const bottomN = others
      .filter((n) => vOverlap(n) && n.top >= o.bottom - 0.0001)
      .reduce<Outer | null>((b, n) => (b === null || n.top < b.top ? n : b), null);
    const bottomTo = bottomN ? bottomN.top : wall.height;
    if (bottomTo - o.bottom > 0.5) {
      const cx = midX(bottomN);
      labels.push({
        axis: "v",
        cm: Math.round(bottomTo - o.bottom),
        startX: cx,
        startY: o.bottom,
        endX: cx,
        endY: bottomTo,
      });
    }

    return labels;
  }, [altHeld, selectedId, draggingId, items, wall.width, wall.height]);

  return (
    <div className="flex-1 min-w-0 flex flex-col min-h-0">
      <div
        className={`flex-1 min-h-0 flex flex-col items-center min-w-0 gap-2 ${
          embed ? "justify-center" : "justify-start"
        }`}
        style={{ containerType: "size" }}
      >
      <div
        className="@container/card rounded-xl border border-border relative overflow-hidden flex items-center justify-center bg-bg"
        onPointerDown={(e) => {
          // Marquee can start from the dotted studio area around the
          // wall too — sweeping in from empty space is the natural way
          // to lasso frames near a wall edge.
          if (e.target !== e.currentTarget) return;
          selectItem(null);
          if (viewOnly || zoom > 100) return;
          beginMarquee(e);
        }}
        onPointerMove={(e) => {
          moveMarquee(e);
        }}
        onPointerUp={endMarquee}
        onPointerCancel={endMarquee}
        style={{
          // Card = canvas/studio. Always fills the full container regardless
          // of the wall's dimensions; carries a subtle dot-grid texture so
          // the studio surface is visually distinct from the (flat-white)
          // wall it surrounds.
          width: "100cqw",
          height: `calc(100cqh - ${toolbarReserve})`,
          // Keeps the flex-centred wall clear of the pill row at the very
          // bottom — see PILL_ROW_RESERVE above.
          paddingBottom: PILL_ROW_RESERVE,
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.09) 1.1px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          cursor: viewOnly || zoom > 100 ? "default" : "crosshair",
        }}
      >
        <div
          ref={wallRef}
          onPointerDown={onWallPointerDown}
          onDragOver={onWallDragOver}
          onDrop={onWallDrop}
          style={{
            position: "relative",
            // Wall = SAFE AREA. An inset rectangle drawn at the user's real
            // aspect ratio (wall.width / wall.height in cm), fit within the
            // card with a 48 px gutter on every side so the wall reads as
            // a bounded zone (not the whole canvas) AND the absolutely
            // positioned bottom toolbar (button h-7 = 28 + bottom-3 = 12
            // = 40 px footprint) never overlaps the wall edges. 100cqw /
            // 100cqh resolve to the OUTER container with `containerType:
            // size`, the same one the card uses; the formula gives the
            // largest aspect-fitted rect that fits inside cardMinusGutter.
            // The vertical budget additionally subtracts PILL_ROW_RESERVE
            // (mirroring the card's padding-bottom) so the scale pill's
            // dedicated bottom row never shares a band with the corner
            // clusters hanging below the wall.
            // The wall itself never scales — zoom only affects the inner
            // content layer (wallContentRef) so items grow/shrink while
            // the wall, dim labels, and zoom widget stay anchored.
            width: `min(calc(100cqw - 96px), calc((100cqh - ${toolbarReserve} - ${96 + PILL_ROW_RESERVE}px) * ${wall.width / wall.height}))`,
            height: `min(calc(100cqh - ${toolbarReserve} - ${96 + PILL_ROW_RESERVE}px), calc((100cqw - 96px) / ${wall.width / wall.height}))`,
            backgroundColor: wallColor,
            borderRadius: 16,
            // overflow:hidden lives on wallContentRef instead so dim
            // labels positioned with NEGATIVE offsets (above / right of
            // the wall) can render in the gutter without being clipped.
            boxShadow:
              "0 18px 48px rgba(0,0,0,0.1), inset 0 0 0 0.5px rgba(0,0,0,0.05)",
          }}
        >
          {/* Clip layer — un-transformed wrapper that holds the zoom-scaled
              content. overflow:hidden lives HERE rather than on the scaled
              layer because CSS clips at the element's pre-transform box;
              putting overflow on the scaled element would clip in its
              local (already-scaled) coordinate space and let visuals bleed
              past the wall edges in screen space. The dim labels remain
              siblings of this layer so their negative offsets still render
              in the gutter outside the clip. */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              borderRadius: "inherit",
            }}
          >
          {/* Inner content layer — receives the zoom transform. Items,
              guides and spacing labels live here so they scale together
              when the user zooms; the wall, dim labels and zoom widget
              outside this layer stay anchored at the wall edges. */}
          <div
            ref={wallContentRef}
            onPointerDown={(e) => {
              if (e.target !== e.currentTarget) return;
              selectItem(null);
              const el = e.currentTarget as HTMLElement;
              if (zoom > 100) {
                // Begin a pan gesture — only meaningful when zoomed in
                // past 100 % since the wall otherwise fits the viewport.
                el.setPointerCapture(e.pointerId);
                panStartRef.current = {
                  panX: pan.x,
                  panY: pan.y,
                  mx: e.clientX,
                  my: e.clientY,
                };
                setPanning(true);
                return;
              }
              if (viewOnly) return;
              beginMarquee(e);
            }}
            onPointerMove={(e) => {
              if (moveMarquee(e)) return;
              const el = e.currentTarget as HTMLElement;
              if (!el.hasPointerCapture(e.pointerId)) return;
              const s = panStartRef.current;
              if (!s) return;
              setPan({
                x: s.panX + (e.clientX - s.mx),
                y: s.panY + (e.clientY - s.my),
              });
            }}
            onPointerUp={(e) => {
              endMarquee(e);
              panStartRef.current = null;
              setPanning(false);
            }}
            onPointerCancel={(e) => {
              endMarquee(e);
              panStartRef.current = null;
              setPanning(false);
            }}
            style={{
              position: "absolute",
              inset: 0,
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})`,
              transformOrigin: "center center",
              cursor:
                zoom > 100
                  ? panning
                    ? "grabbing"
                    : "grab"
                  : viewOnly
                    ? "default"
                    : "crosshair",
            }}
          >
            {items.map((item) => (
              <FramedItem
                key={item.id}
                item={item}
                isSelected={selectedIds.includes(item.id)}
                isDragging={draggingId === item.id}
                wallWidth={wall.width}
                wallHeight={wall.height}
                wallElementRef={wallContentRef}
                showMeasurements={showMeasurements && draggingId === null}
                aspectLocked={aspectLocked}
                readOnly={viewOnly}
                onSelect={(additive) => {
                  if (additive) {
                    // Shift-click — toggle membership.
                    toggleInSelection(item.id);
                  } else if (!selectedIds.includes(item.id)) {
                    selectItem(item.id);
                  }
                  // Plain click on an already-selected item keeps the
                  // current (possibly multi) selection so a group drag
                  // can start from any member.
                }}
                onChange={(patch) => updateItem(item.id, patch)}
                onDragMove={onItemDragMove}
                onDragEnd={onItemDragEnd}
              />
            ))}

            {/* Marquee rect — dashed rubber-band over the wall while
                drag-selecting on empty space. */}
            {marquee && (
              <div
                className="absolute pointer-events-none"
                style={{
                  left: `${(Math.min(marquee.x1, marquee.x2) / wall.width) * 100}%`,
                  top: `${(Math.min(marquee.y1, marquee.y2) / wall.height) * 100}%`,
                  width: `${(Math.abs(marquee.x2 - marquee.x1) / wall.width) * 100}%`,
                  height: `${(Math.abs(marquee.y2 - marquee.y1) / wall.height) * 100}%`,
                  border: "1px dashed #5B5FE9",
                  background: "rgba(91,95,233,0.08)",
                  zIndex: 15,
                }}
              />
            )}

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
                unit={unit}
                wallWidth={wall.width}
                wallHeight={wall.height}
              />
            ))}

            {/* Option-key distance readout — selected frame → neighbors /
                wall edges. Same pill styling as drag spacing labels. */}
            {distanceLabels.map((lbl, i) => (
              <SpacingLabelEl
                key={`d${i}`}
                label={lbl}
                unit={unit}
                wallWidth={wall.width}
                wallHeight={wall.height}
              />
            ))}
          </div>
          </div>

          {/* Item action toolbar — floats INSIDE the wall at its top
              center when an item is selected. Carries the live size
              readout + rotate / flip / bring-forward / delete shortcuts
              so the user doesn't have to reach the side panel for the
              most common edits. Anchored inside (not in the gutter
              above) because the gutter is only 48 px when the wall is
              height-constrained — an above-the-wall toolbar gets
              clipped by the card's overflow-hidden there. */}
          {/* Multi-selection toolbar — count + bulk delete. Shown in
              place of the single-item toolbar when 2+ frames are
              selected (selectedId is null then, so they never race). */}
          {selectedIds.length > 1 && !viewOnly && (
            <div
              className="absolute top-2 left-1/2 z-20"
              style={{
                transform: "translateX(-50%) scale(0.86)",
                transformOrigin: "top center",
              }}
            >
              <div className="flex items-center gap-3 bg-surface border border-border rounded-full shadow-md h-10 px-4 text-[13px] font-semibold text-text whitespace-nowrap">
                <span className="tabular-nums">
                  {selectedIds.length} {t("selectedCountLabel")}
                </span>
                <span className="h-4 w-px bg-border" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    beginGesture();
                    selectedIds.forEach((id) => removeItem(id));
                    endGesture();
                  }}
                  title={t("delete")}
                  className="grid place-items-center h-7 w-7 rounded-full text-text hover:bg-bg transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {selectedId &&
            !viewOnly &&
            (() => {
              const sel = items.find((i) => i.id === selectedId);
              if (!sel) return null;
              return (
                <div
                  className="absolute top-2 left-1/2 z-20"
                  style={{
                    transform: "translateX(-50%) scale(0.9) scaleX(0.9) scaleY(0.95) scale(0.95) scaleY(0.95)",
                    transformOrigin: "top center",
                  }}
                >
                  <div className="flex items-center gap-3 bg-surface border border-border rounded-full shadow-md h-10 px-4 text-[13px] font-semibold text-text whitespace-nowrap">
                    <span className="tabular-nums">
                      {displayValue(sel.width, unit)} × {displayValue(sel.height, unit)} {unit}
                    </span>
                    <span className="h-4 w-px bg-border" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const delta = e.shiftKey ? -90 : 90;
                        updateItem(sel.id, {
                          rotation: ((sel.rotation + delta) % 360 + 360) % 360,
                        });
                      }}
                      title={t("propsRotate")}
                      className="grid place-items-center h-7 w-7 rounded-full text-text hover:bg-bg transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 12a8 8 0 1 1-3-6.2" />
                        <path d="M20 4v5h-5" />
                      </svg>
                    </button>
                    <span className="h-4 w-px bg-border" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateItem(sel.id, { flipH: !sel.flipH });
                      }}
                      title={t("propsFlip")}
                      className="grid place-items-center h-7 w-7 rounded-full text-text hover:bg-bg transition-colors"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 4l-3 4 3 4" />
                        <path d="M8 2v12" />
                        <path d="M11 4l3 4-3 4" />
                      </svg>
                    </button>
                    <span className="h-4 w-px bg-border" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        duplicateItem(sel.id);
                      }}
                      title="Duplicate"
                      className="grid place-items-center h-7 w-7 rounded-full text-text hover:bg-bg transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                    </button>
                    <span className="h-4 w-px bg-border" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeItem(sel.id);
                      }}
                      title={t("delete")}
                      className="grid place-items-center h-7 w-7 rounded-full text-text hover:bg-bg transition-colors"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })()}

          {/* Width dimension — sits in the gutter ABOVE the wall, with
              guide lines extending the full wall width on either side
              of the cm label. */}
          <div
            className="absolute pointer-events-none flex items-center gap-2 text-[10px] font-semibold text-text-muted"
            style={{
              top: -22,
              left: 0,
              right: 0,
            }}
          >
            <span className="flex-1" style={{ height: 1, background: "currentColor", opacity: 0.35 }} />
            <span>{formatLength(wall.width, unit)}</span>
            <span className="flex-1" style={{ height: 1, background: "currentColor", opacity: 0.35 }} />
          </div>

          {/* Height dimension — sits in the gutter to the RIGHT of the
              wall, vertical-rl writing mode so the bbox is naturally
              vertical and the guide lines extend the full wall height.
              `right: -22` parks it in the wall's right gutter (the
              48 px safe area around the wall keeps this clear of the
              card edge). */}
          <div
            className="absolute pointer-events-none flex items-center gap-2 text-[10px] font-semibold text-text-muted"
            style={{
              right: -22,
              top: 0,
              bottom: 0,
              writingMode: "vertical-rl",
            }}
          >
            <span className="flex-1" style={{ width: 1, background: "currentColor", opacity: 0.35 }} />
            <span>{formatLength(wall.height, unit)}</span>
            <span className="flex-1" style={{ width: 1, background: "currentColor", opacity: 0.35 }} />
          </div>

          {/* Bottom-left overlay — zoom widget + Edit wall, anchored to the
              wall's bottom-left corner. Both share one scale-0.72 wrapper
              so they stay visually balanced regardless of zoom level (the
              widgets themselves don't scale with the content layer). */}
          <div
            className="absolute -bottom-9 left-3 z-10 flex items-center gap-2"
            style={{ transform: "scale(0.86)", transformOrigin: "bottom left" }}
          >
            <div className="h-8 w-[135px] flex items-center justify-center gap-0.5 rounded-full bg-surface border border-border shadow-sm px-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((z) => Math.max(ZOOM_MIN, z - ZOOM_STEP));
                }}
                disabled={zoom <= ZOOM_MIN}
                className="h-6 w-6 grid place-items-center rounded-full text-text hover:bg-bg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label="Zoom out"
              >
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                  <path d="M3.5 8h9" />
                </svg>
              </button>
              <span className="text-[11px] font-semibold tabular-nums px-1.5 min-w-[3rem] text-center text-text">
                %{zoom}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom((z) => Math.min(ZOOM_MAX, z + ZOOM_STEP));
                }}
                disabled={zoom >= ZOOM_MAX}
                className="h-6 w-6 grid place-items-center rounded-full text-text hover:bg-bg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label="Zoom in"
              >
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                  <path d="M8 3.5v9M3.5 8h9" />
                </svg>
              </button>
              {/* Vertical separator + reset-to-100 % button. Direct
                  click snaps zoom back to 100; affordance is the four
                  corner brackets suggesting "fit / reset frame". */}
              <span className="h-3.5 w-px bg-border mx-0.5" />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoom(100);
                }}
                disabled={zoom === 100}
                className="h-6 w-6 grid place-items-center rounded-full text-text hover:bg-bg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                aria-label="Reset zoom to 100 %"
                title="Reset zoom"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 6V3h3" />
                  <path d="M13 6V3h-3" />
                  <path d="M3 10v3h3" />
                  <path d="M13 10v3h-3" />
                </svg>
              </button>
            </div>
            <button
              onClick={async (e) => {
                e.stopPropagation();
                if (exporting) return;
                setExporting(true);
                try {
                  // Dynamic import keeps jsPDF (and the canvas renderer)
                  // out of the editor bundle until first use.
                  const { exportWallPdf } = await import("@/lib/exportPdf");
                  await exportWallPdf({
                    wall,
                    wallColor,
                    items,
                    unit,
                    framesLabel: `${items.length} ${t("exportFrames")}`,
                  });
                  sendGAEvent("event", "export_pdf", {
                    frame_count: items.length,
                    unit,
                  });
                } finally {
                  setExporting(false);
                }
              }}
              disabled={exporting}
              className="h-8 flex items-center justify-center gap-2 rounded-full px-3 text-[11px] font-semibold bg-surface border border-border shadow-sm text-text hover:bg-bg transition-colors disabled:opacity-50 disabled:cursor-wait"
              title={t("exportPdf")}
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
                <path d="M12 3v12" />
                <path d="M7 10l5 5 5-5" />
                <path d="M4 19h16" />
              </svg>
              <span>{t("exportPdf")}</span>
            </button>
            {!viewOnly && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setWallEditOpen(true);
                }}
                className="h-8 w-[107px] flex items-center justify-center gap-2 rounded-full px-3 text-[11px] font-semibold bg-surface border border-border shadow-sm text-text hover:bg-bg transition-colors"
                title={t("editWall")}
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
                  <rect x="3" y="4" width="18" height="14" rx="2" />
                  <path d="M3 9h18M8 4v5" />
                </svg>
                <span>{t("editWall")}</span>
              </button>
            )}
          </div>

          {/* Bottom-right overlay — cm/in unit switch + Show measurements
              toggle, mirrored against the wall's bottom-right corner.
              Same scale (0.72) and transformOrigin so the visual height
              matches the bottom-left cluster. */}
          <div
            className="absolute -bottom-9 right-3 z-10 flex items-center gap-2"
            style={{ transform: "scale(0.86)", transformOrigin: "bottom right" }}
          >
            <div className="h-8 flex items-center gap-0.5 rounded-full bg-surface border border-border shadow-sm p-1">
              {(["cm", "in", "ft"] as Unit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setUnit(u);
                  }}
                  aria-pressed={unit === u}
                  className={`h-6 px-2.5 rounded-full text-[11px] font-bold leading-none transition-colors ${
                    unit === u
                      ? "bg-text text-bg"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleMeasurements();
              }}
              className={`h-8 w-[170px] flex items-center justify-center gap-2 rounded-full px-3 text-[11px] font-semibold transition-colors ${
                showMeasurements
                  ? "bg-text text-bg"
                  : "bg-surface border border-border shadow-sm text-text hover:bg-bg"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M3 7l18 0M3 7l0 10M21 7l0 10M3 17l18 0M7 7l0 4M11 7l0 6M15 7l0 4M19 7l0 6" strokeLinecap="round" />
              </svg>
              <span>{showMeasurements ? t("hideMeasurements") : t("showMeasurements")}</span>
            </button>
          </div>

          {/* Scale pill — anchored to the bottom-CENTER of the WALL, one
              row below the corner clusters (which hang 36 px under the
              wall edge, visually ending at 36 px). bottom: -72 puts the
              28 px pill at 44–72 px below the wall — a constant 8 px gap
              to the button row in EVERY layout. Card-anchored (its old
              home) it drifted to the card's far bottom whenever the wall
              was width-limited. PILL_ROW_RESERVE guarantees the bottom
              gutter always fits this row. The explanation text from the
              old external row appears as a hover tooltip on this pill. */}
          {barPx != null && ratioDenom != null && (
            <div
              className="absolute left-1/2 -translate-x-1/2 z-10 group"
              style={{ bottom: -72 }}
            >
            <div className="h-7 flex items-center gap-2 bg-surface/90 backdrop-blur border border-border rounded-full px-3 text-[11px] font-semibold text-text whitespace-nowrap cursor-help shadow-sm">
              <span
                style={{ width: barPx, height: 3, background: "currentColor", borderRadius: 1 }}
              />
              <span>{barLabel}</span>
              <span className="text-text-muted opacity-50">·</span>
              <span>scale 1 : {ratioDenom}</span>
            </div>
            <div
              role="tooltip"
              className="absolute bottom-full left-0 mb-2 z-50 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 bg-text text-bg text-[10px] leading-snug rounded-md shadow-lg w-[260px] px-3 py-2"
            >
              <p>
                {t("scaleExplanation1")}{" "}
                <strong className="font-semibold">{barLabel}</strong>
                {t("scaleExplanation2")}
              </p>
              <p className="mt-1">
                1:{ratioDenom}
                {t(
                  unit === "in"
                    ? "scaleExplanation3In"
                    : unit === "ft"
                      ? "scaleExplanation3Ft"
                      : "scaleExplanation3"
                )}{" "}
                <strong className="font-semibold">
                  {ratioDenom}{" "}
                  {t(
                    unit === "in"
                      ? "scaleExplanation4In"
                      : unit === "ft"
                        ? "scaleExplanation4Ft"
                        : "scaleExplanation4"
                  )}
                </strong>
              </p>
            </div>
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

        <WallEditModal
          open={wallEditOpen}
          unit={unit}
          initialColor={wallColor}
          initialWidth={wall.width}
          initialHeight={wall.height}
          onCancel={() => setWallEditOpen(false)}
          onSave={({ color, width, height }) => {
            setWallColor(color);
            setWallSize({ width, height });
            setWallEditOpen(false);
          }}
        />
      </div>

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
        className="bg-surface rounded-lg border border-border max-w-md w-full shadow-2xl"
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
  unit,
  wallWidth,
  wallHeight,
}: {
  label: SpacingLabel;
  unit: Unit;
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
        {formatLength(label.cm, unit)}
      </div>
    </>
  );
}
