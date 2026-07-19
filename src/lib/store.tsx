"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { WallItem, WallSize } from "./types";
import type { Unit } from "./units";

export type Upload = {
  id: string;
  src: string;
  name: string;
  naturalWidth?: number;
  naturalHeight?: number;
};

type WallStore = {
  wall: WallSize;
  items: WallItem[];
  uploads: Upload[];
  // Multi-selection. `selectedId` stays as the SINGLE-selection view of
  // it (null when 0 or 2+ items are selected) so single-item consumers
  // (PropertiesPanel, item toolbar) keep working unchanged; group
  // operations (marquee select, group drag, bulk delete) read
  // `selectedIds`.
  selectedIds: string[];
  selectedId: string | null;
  wallColor: string;
  showMeasurements: boolean;
  aspectLocked: boolean;
  uploadMenuOpen: boolean;
  viewOnly: boolean;
  // Display unit for every measurement shown in the UI (inputs, pills,
  // dimension labels, scale bar). The model itself stays cm — see
  // lib/units.ts. Persisted to localStorage across sessions.
  unit: Unit;
  setUnit: (u: Unit) => void;
  setWallSize: (size: WallSize) => void;
  setWallColor: (color: string) => void;
  addItem: (src: string, naturalWidth?: number, naturalHeight?: number) => void;
  // Optional x/y in cm (top-left). When provided, skips the
  // center+overlap-avoidance auto-placement so drag-drop lands exactly
  // where the user dropped.
  placeOnWall: (params: {
    src: string;
    width: number;
    height: number;
    name?: string;
    naturalWidth?: number;
    naturalHeight?: number;
    x?: number;
    y?: number;
  }) => void;
  updateItem: (id: string, patch: Partial<WallItem>) => void;
  removeItem: (id: string) => void;
  duplicateItem: (id: string) => void;
  // Insert a full WallItem snapshot (frame, mat, rotation, size, position).
  // Used by Cmd+C / Cmd+D to paste an exact copy of a previously selected
  // item, which placeOnWall can't do because it strips frame/mat properties.
  pasteItem: (item: Omit<WallItem, "id">) => void;
  // Place an empty FRAME on the wall — a regular WallItem without a src.
  // Used by the "Add Frame" CTA in PropertiesPanel; the user can later
  // drag an upload onto the frame to fill it.
  addFrame: () => void;
  // Append a batch of items at their exact positions (no overlap
  // avoidance). Used by editor-preset cards in PropertiesPanel that
  // seed a small layout (single / side-by-side / stack / grid) in
  // one click. All inserts collapse into a single undo entry.
  addItems: (items: Array<Omit<WallItem, "id">>) => void;
  // Undo / gesture API. Atomic mutations snapshot state before mutating;
  // continuous interactions (item drag, future slider sweeps) wrap the
  // run in beginGesture/endGesture so a single Cmd+Z undoes the whole
  // gesture instead of every intermediate frame.
  undo: () => void;
  canUndo: boolean;
  beginGesture: () => void;
  endGesture: () => void;
  selectItem: (id: string | null) => void;
  // Replace the selection with an arbitrary set (marquee) or toggle one
  // id in/out of it (shift-click).
  selectItems: (ids: string[]) => void;
  toggleInSelection: (id: string) => void;
  bringForward: (id: string) => void;
  sendBackward: (id: string) => void;
  clearAll: () => void;
  addUpload: (params: {
    src: string;
    name: string;
    naturalWidth?: number;
    naturalHeight?: number;
  }) => void;
  removeUpload: (id: string) => void;
  renameUpload: (id: string, name: string) => void;
  toggleMeasurements: () => void;
  setAspectLocked: (v: boolean) => void;
  setUploadMenuOpen: (v: boolean) => void;
  setViewOnly: (v: boolean) => void;
  loadShared: (params: {
    wall: WallSize;
    wallColor: string;
    items: Array<Omit<WallItem, "id">>;
  }) => void;
  // Same as loadShared but stays editable. Used to transfer the in-progress
  // landing-page design over to /app so the user keeps their work without
  // hitting the read-only "viewing shared design" mode.
  loadDesign: (params: {
    wall: WallSize;
    wallColor: string;
    items: Array<Omit<WallItem, "id">>;
    uploads?: Array<Omit<Upload, "id">>;
  }) => void;
};

const WallContext = createContext<WallStore | null>(null);

const DEFAULT_WALL: WallSize = { width: 400, height: 250 };

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

type Snapshot = {
  items: WallItem[];
  wall: WallSize;
  wallColor: string;
  selectedIds: string[];
};

const HISTORY_LIMIT = 50;

export function WallProvider({ children }: { children: ReactNode }) {
  const [wall, setWall] = useState<WallSize>(DEFAULT_WALL);
  const [wallColor, setWallColor] = useState<string>("#FFFFFF");
  const [items, setItems] = useState<WallItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  // Single-selection view: only meaningful when exactly one item is
  // selected. Legacy setter shape kept for all single-select callers.
  const selectedId = selectedIds.length === 1 ? selectedIds[0] : null;
  const setSelectedId = useCallback((id: string | null) => {
    setSelectedIds(id ? [id] : []);
  }, []);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [aspectLocked, setAspectLocked] = useState(true);
  const [uploadMenuOpen, setUploadMenuOpen] = useState(false);
  const [viewOnly, setViewOnly] = useState(false);
  const [history, setHistory] = useState<Snapshot[]>([]);
  // Starts as "cm" on both server and client, then syncs from
  // localStorage after mount — reading storage in the initializer would
  // make the first client render differ from SSR (hydration mismatch).
  const [unit, setUnitState] = useState<Unit>("cm");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("design-wall:unit");
      if (stored === "in" || stored === "ft") setUnitState(stored);
    } catch {}
  }, []);

  const setUnit = useCallback((u: Unit) => {
    setUnitState(u);
    try {
      localStorage.setItem("design-wall:unit", u);
    } catch {}
  }, []);

  // Refs mirror the latest state values so gesture/snapshot capture can
  // read them without stale closures.
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const wallRef2 = useRef(wall);
  wallRef2.current = wall;
  const wallColorRef = useRef(wallColor);
  wallColorRef.current = wallColor;
  const selectedIdsRef = useRef(selectedIds);
  selectedIdsRef.current = selectedIds;
  // When inside a gesture (e.g. an in-progress item drag), updateItem
  // skips snapshotting so the entire gesture collapses into one undo.
  const gestureActiveRef = useRef(false);
  // Captures whether the gesture has already paid its one-time snapshot
  // cost — set to true on the first snapshot inside a gesture.
  const gestureSnapshotTakenRef = useRef(false);

  const captureSnapshot = useCallback((): Snapshot => ({
    items: itemsRef.current,
    wall: wallRef2.current,
    wallColor: wallColorRef.current,
    selectedIds: selectedIdsRef.current,
  }), []);

  const pushSnapshot = useCallback(() => {
    const snap = captureSnapshot();
    setHistory((prev) => {
      const next = [...prev, snap];
      return next.length > HISTORY_LIMIT
        ? next.slice(next.length - HISTORY_LIMIT)
        : next;
    });
  }, [captureSnapshot]);

  // Helper used by every mutating callback: snapshot once per gesture, or
  // every time when not inside a gesture.
  const snapshotForMutation = useCallback(() => {
    if (gestureActiveRef.current) {
      if (gestureSnapshotTakenRef.current) return;
      gestureSnapshotTakenRef.current = true;
    }
    pushSnapshot();
  }, [pushSnapshot]);

  const beginGesture = useCallback(() => {
    gestureActiveRef.current = true;
    gestureSnapshotTakenRef.current = false;
  }, []);

  const endGesture = useCallback(() => {
    gestureActiveRef.current = false;
    gestureSnapshotTakenRef.current = false;
  }, []);

  const undo = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      // Restore everything in one batch.
      setItems(last.items);
      setWall(last.wall);
      setWallColor(last.wallColor);
      setSelectedIds(last.selectedIds);
      // Cancel any in-progress gesture so the next mutation snapshots
      // again instead of being silently absorbed.
      gestureActiveRef.current = false;
      gestureSnapshotTakenRef.current = false;
      return prev.slice(0, -1);
    });
  }, []);

  const toggleMeasurements = useCallback(() => {
    setShowMeasurements((v) => !v);
  }, []);

  const addUpload = useCallback<WallStore["addUpload"]>(
    ({ src, name, naturalWidth, naturalHeight }) => {
      setUploads((prev) => [
        ...prev,
        { id: uid(), src, name, naturalWidth, naturalHeight },
      ]);
    },
    []
  );

  const removeUpload = useCallback<WallStore["removeUpload"]>((id) => {
    setUploads((prev) => prev.filter((u) => u.id !== id));
  }, []);

  // Look up the upload's src via a ref so the callback stays stable while
  // still seeing the current uploads list. Needed so we can cascade the new
  // name to any wall items already placed from this upload.
  const uploadsRef = useRef(uploads);
  uploadsRef.current = uploads;
  const renameUpload = useCallback<WallStore["renameUpload"]>((id, name) => {
    const target = uploadsRef.current.find((u) => u.id === id);
    setUploads((prev) =>
      prev.map((u) => (u.id === id ? { ...u, name } : u))
    );
    if (target) {
      setItems((prev) =>
        prev.map((it) => (it.src === target.src ? { ...it, name } : it))
      );
    }
  }, []);

  const addItem = useCallback<WallStore["addItem"]>(
    (src, naturalWidth, naturalHeight) => {
      snapshotForMutation();
      const ratio =
        naturalWidth && naturalHeight ? naturalWidth / naturalHeight : 3 / 4;
      const baseWidth = 50;
      const width = baseWidth;
      const height = Math.round(baseWidth / ratio);
      const id = uid();
      setItems((prev) => {
        const x = Math.max(10, wall.width / 2 - width / 2);
        const y = Math.max(10, wall.height / 2 - height / 2);
        return [
          ...prev,
          {
            id,
            src,
            x,
            y,
            width,
            height,
            rotation: 0,
            frameColor: "#1A1A1A",
            frameWidth: 0,
            matColor: "#FFFFFF",
            matWidth: 0,
          },
        ];
      });
      setSelectedId(id);
    },
    [wall.width, wall.height, snapshotForMutation]
  );

  const placeOnWall = useCallback<WallStore["placeOnWall"]>(
    ({ src, width, height, name, naturalWidth, naturalHeight, x, y }) => {
      snapshotForMutation();
      const id = uid();
      setItems((prev) => {
        const wallW = wall.width;
        const wallH = wall.height;
        const cx = Math.max(0, wallW / 2 - width / 2);
        const cy = Math.max(0, wallH / 2 - height / 2);

        const overlaps = (ox: number, oy: number) =>
          prev.some((it) => {
            const ax2 = ox + width;
            const ay2 = oy + height;
            const bx2 = it.x + it.width;
            const by2 = it.y + it.height;
            return !(ax2 < it.x || ox > bx2 || ay2 < it.y || oy > by2);
          });

        let px = cx;
        let py = cy;
        // Explicit drop position (drag-drop): clamp to wall and skip the
        // overlap-avoidance loop since the user picked the spot themselves.
        if (typeof x === "number" && typeof y === "number") {
          px = Math.max(0, Math.min(wallW - width, x));
          py = Math.max(0, Math.min(wallH - height, y));
        } else if (overlaps(cx, cy)) {
          const step = 15;
          outer: for (
            let r = step;
            r < Math.max(wallW, wallH);
            r += step
          ) {
            for (let dy = -r; dy <= r; dy += step) {
              for (let dx = -r; dx <= r; dx += step) {
                if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
                const tx = cx + dx;
                const ty = cy + dy;
                if (
                  tx < 5 ||
                  ty < 5 ||
                  tx + width > wallW - 5 ||
                  ty + height > wallH - 5
                )
                  continue;
                if (!overlaps(tx, ty)) {
                  px = tx;
                  py = ty;
                  break outer;
                }
              }
            }
          }
        }

        return [
          ...prev,
          {
            id,
            src,
            name,
            x: px,
            y: py,
            width,
            height,
            rotation: 0,
            frameColor: "#1A1A1A",
            frameWidth: 0,
            matColor: "#FFFFFF",
            matWidth: 0,
            naturalWidth,
            naturalHeight,
          },
        ];
      });
      setSelectedId(id);
    },
    [wall.width, wall.height]
  );

  const updateItem = useCallback<WallStore["updateItem"]>((id, patch) => {
    snapshotForMutation();
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ...patch } : it))
    );
  }, [snapshotForMutation]);

  const removeItem = useCallback<WallStore["removeItem"]>((id) => {
    snapshotForMutation();
    setItems((prev) => prev.filter((it) => it.id !== id));
    setSelectedIds((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : cur
    );
  }, [snapshotForMutation]);

  const pasteItem = useCallback<WallStore["pasteItem"]>((item) => {
    snapshotForMutation();
    const id = uid();
    setItems((prev) => [...prev, { ...item, id }]);
    setSelectedId(id);
  }, [snapshotForMutation]);

  const addItems = useCallback<WallStore["addItems"]>((newItems) => {
    if (newItems.length === 0) return;
    snapshotForMutation();
    const withIds: WallItem[] = newItems.map((it) => ({ ...it, id: uid() }));
    setItems((prev) => [...prev, ...withIds]);
    // Select the whole batch — a multi-paste (or preset insert) leaves
    // its frames grouped, ready to be moved together or deleted.
    setSelectedIds(withIds.map((it) => it.id));
  }, [snapshotForMutation]);

  const addFrame = useCallback<WallStore["addFrame"]>(() => {
    snapshotForMutation();
    const width = 50;
    const height = 70;
    const id = uid();
    setItems((prev) => {
      const wallW = wall.width;
      const wallH = wall.height;
      const cx = Math.max(0, wallW / 2 - width / 2);
      const cy = Math.max(0, wallH / 2 - height / 2);

      const overlaps = (ox: number, oy: number) =>
        prev.some((it) => {
          const ax2 = ox + width;
          const ay2 = oy + height;
          const bx2 = it.x + it.width;
          const by2 = it.y + it.height;
          return !(ax2 < it.x || ox > bx2 || ay2 < it.y || oy > by2);
        });

      let px = cx;
      let py = cy;
      if (overlaps(cx, cy)) {
        const step = 15;
        outer: for (let r = step; r < Math.max(wallW, wallH); r += step) {
          for (let dy = -r; dy <= r; dy += step) {
            for (let dx = -r; dx <= r; dx += step) {
              if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
              const tx = cx + dx;
              const ty = cy + dy;
              if (
                tx < 5 ||
                ty < 5 ||
                tx + width > wallW - 5 ||
                ty + height > wallH - 5
              )
                continue;
              if (!overlaps(tx, ty)) {
                px = tx;
                py = ty;
                break outer;
              }
            }
          }
        }
      }

      return [
        ...prev,
        {
          id,
          x: px,
          y: py,
          width,
          height,
          rotation: 0,
          frameColor: "#1A1A1A",
          frameWidth: 3,
          matColor: "#FFFFFF",
          matWidth: 4,
        },
      ];
    });
    setSelectedId(id);
  }, [wall.width, wall.height, snapshotForMutation]);

  const duplicateItem = useCallback<WallStore["duplicateItem"]>((id) => {
    snapshotForMutation();
    setItems((prev) => {
      const original = prev.find((it) => it.id === id);
      if (!original) return prev;
      const copy: WallItem = {
        ...original,
        id: uid(),
        x: original.x + 24,
        y: original.y + 24,
      };
      setSelectedId(copy.id);
      return [...prev, copy];
    });
  }, [snapshotForMutation]);

  const bringForward = useCallback<WallStore["bringForward"]>((id) => {
    snapshotForMutation();
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.id === id);
      if (idx < 0 || idx === prev.length - 1) return prev;
      const next = [...prev];
      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
      return next;
    });
  }, [snapshotForMutation]);

  const sendBackward = useCallback<WallStore["sendBackward"]>((id) => {
    snapshotForMutation();
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.id === id);
      if (idx <= 0) return prev;
      const next = [...prev];
      [next[idx], next[idx - 1]] = [next[idx - 1], next[idx]];
      return next;
    });
  }, [snapshotForMutation]);

  const clearAll = useCallback(() => {
    snapshotForMutation();
    setItems([]);
    setSelectedId(null);
  }, [snapshotForMutation]);

  // Wrapped wall-property setters: the public API exposes these so that
  // changing wall size or color via the Edit Wall modal pushes an undo
  // snapshot. Internal load* paths still use the raw setWall / setWallColor
  // setters to avoid creating spurious undo steps when loading a design.
  const setWallSizeWithHistory = useCallback((size: WallSize) => {
    snapshotForMutation();
    setWall(size);
  }, [snapshotForMutation]);
  const setWallColorWithHistory = useCallback((color: string) => {
    snapshotForMutation();
    setWallColor(color);
  }, [snapshotForMutation]);

  const selectItems = useCallback((ids: string[]) => {
    setSelectedIds(ids);
  }, []);

  const toggleInSelection = useCallback((id: string) => {
    setSelectedIds((cur) =>
      cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]
    );
  }, []);

  const loadShared = useCallback<WallStore["loadShared"]>(
    ({ wall: w, wallColor: wc, items: incoming }) => {
      setWall(w);
      setWallColor(wc);
      setItems(
        incoming.map((it) => ({ ...it, id: uid() })) as WallItem[]
      );
      setSelectedId(null);
      setViewOnly(true);
      // Loading a fresh design from a share link starts a clean slate;
      // any prior undo history would jump back to a different design.
      setHistory([]);
    },
    []
  );

  const loadDesign = useCallback<WallStore["loadDesign"]>(
    ({ wall: w, wallColor: wc, items: incoming, uploads: incomingUploads }) => {
      setWall(w);
      setWallColor(wc);
      setItems(incoming.map((it) => ({ ...it, id: uid() })) as WallItem[]);
      if (incomingUploads) {
        setUploads(
          incomingUploads.map((u) => ({ ...u, id: uid() })) as Upload[]
        );
      }
      setSelectedId(null);
      setViewOnly(false);
      setHistory([]);
    },
    []
  );

  const value = useMemo<WallStore>(
    () => ({
      wall,
      items,
      uploads,
      selectedIds,
      selectedId,
      wallColor,
      showMeasurements,
      aspectLocked,
      uploadMenuOpen,
      viewOnly,
      unit,
      setUnit,
      setWallSize: setWallSizeWithHistory,
      setWallColor: setWallColorWithHistory,
      addItem,
      placeOnWall,
      updateItem,
      removeItem,
      duplicateItem,
      pasteItem,
      addFrame,
      addItems,
      undo,
      canUndo: history.length > 0,
      beginGesture,
      endGesture,
      selectItem: setSelectedId,
      selectItems,
      toggleInSelection,
      bringForward,
      sendBackward,
      clearAll,
      addUpload,
      removeUpload,
      renameUpload,
      toggleMeasurements,
      setAspectLocked,
      setUploadMenuOpen,
      setViewOnly,
      loadShared,
      loadDesign,
    }),
    [
      wall,
      items,
      uploads,
      selectedIds,
      selectedId,
      wallColor,
      showMeasurements,
      aspectLocked,
      uploadMenuOpen,
      viewOnly,
      unit,
      setUnit,
      history.length,
      setWallSizeWithHistory,
      setWallColorWithHistory,
      undo,
      beginGesture,
      endGesture,
      setSelectedId,
      selectItems,
      toggleInSelection,
      addItem,
      placeOnWall,
      updateItem,
      removeItem,
      duplicateItem,
      pasteItem,
      addFrame,
      addItems,
      bringForward,
      sendBackward,
      clearAll,
      addUpload,
      removeUpload,
      renameUpload,
      toggleMeasurements,
      loadShared,
      loadDesign,
    ]
  );

  return <WallContext.Provider value={value}>{children}</WallContext.Provider>;
}

export function useWall() {
  const ctx = useContext(WallContext);
  if (!ctx) throw new Error("useWall must be used inside WallProvider");
  return ctx;
}
