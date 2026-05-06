"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { WallItem, WallSize } from "./types";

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
  selectedId: string | null;
  wallColor: string;
  showMeasurements: boolean;
  aspectLocked: boolean;
  uploadMenuOpen: boolean;
  viewOnly: boolean;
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
  selectItem: (id: string | null) => void;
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

export function WallProvider({ children }: { children: ReactNode }) {
  const [wall, setWall] = useState<WallSize>(DEFAULT_WALL);
  const [wallColor, setWallColor] = useState<string>("#FFFFFF");
  const [items, setItems] = useState<WallItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [aspectLocked, setAspectLocked] = useState(true);
  const [uploadMenuOpen, setUploadMenuOpen] = useState(false);
  const [viewOnly, setViewOnly] = useState(false);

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
    [wall.width, wall.height]
  );

  const placeOnWall = useCallback<WallStore["placeOnWall"]>(
    ({ src, width, height, name, naturalWidth, naturalHeight, x, y }) => {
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
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ...patch } : it))
    );
  }, []);

  const removeItem = useCallback<WallStore["removeItem"]>((id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setSelectedId((cur) => (cur === id ? null : cur));
  }, []);

  const pasteItem = useCallback<WallStore["pasteItem"]>((item) => {
    const id = uid();
    setItems((prev) => [...prev, { ...item, id }]);
    setSelectedId(id);
  }, []);

  const duplicateItem = useCallback<WallStore["duplicateItem"]>((id) => {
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
  }, []);

  const bringForward = useCallback<WallStore["bringForward"]>((id) => {
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.id === id);
      if (idx < 0 || idx === prev.length - 1) return prev;
      const next = [...prev];
      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
      return next;
    });
  }, []);

  const sendBackward = useCallback<WallStore["sendBackward"]>((id) => {
    setItems((prev) => {
      const idx = prev.findIndex((it) => it.id === id);
      if (idx <= 0) return prev;
      const next = [...prev];
      [next[idx], next[idx - 1]] = [next[idx - 1], next[idx]];
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setItems([]);
    setSelectedId(null);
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
    },
    []
  );

  const value = useMemo<WallStore>(
    () => ({
      wall,
      items,
      uploads,
      selectedId,
      wallColor,
      showMeasurements,
      aspectLocked,
      uploadMenuOpen,
      viewOnly,
      setWallSize: setWall,
      setWallColor,
      addItem,
      placeOnWall,
      updateItem,
      removeItem,
      duplicateItem,
      pasteItem,
      selectItem: setSelectedId,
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
      selectedId,
      wallColor,
      showMeasurements,
      aspectLocked,
      uploadMenuOpen,
      viewOnly,
      addItem,
      placeOnWall,
      updateItem,
      removeItem,
      duplicateItem,
      pasteItem,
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
