import lzString from "lz-string";
import type { WallItem, WallSize } from "./types";

export type SharePayload = {
  v: 1; // version
  wall: WallSize;
  wallColor: string;
  items: Array<{
    // Optional — items without src are empty frames (the "Add Frame"
    // workflow shares the chrome without an image).
    src?: string;
    name?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    frameColor: string;
    frameWidth: number;
    matColor: string;
    matWidth: number;
  }>;
};

const MAX_IMAGE_DIM = 600;
const JPEG_QUALITY = 0.6;

// Resize a data URL image to a maximum dimension and re-encode as JPEG.
// Reduces payload size by 80–95% for typical photos.
export async function compressImage(src: string): Promise<string> {
  // Already small data: URI? Skip.
  if (src.length < 4_000) return src;

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(
        MAX_IMAGE_DIM / img.naturalWidth,
        MAX_IMAGE_DIM / img.naturalHeight,
        1
      );
      const w = Math.round(img.naturalWidth * ratio);
      const h = Math.round(img.naturalHeight * ratio);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(src);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      try {
        const out = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
        resolve(out.length < src.length ? out : src);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = src;
  });
}

export async function buildSharePayload(
  wall: WallSize,
  wallColor: string,
  items: WallItem[]
): Promise<SharePayload> {
  const compressed = await Promise.all(
    items.map(async (it) => ({
      src: it.src ? await compressImage(it.src) : undefined,
      name: it.name,
      x: round(it.x),
      y: round(it.y),
      width: round(it.width),
      height: round(it.height),
      rotation: round(it.rotation, 1),
      frameColor: it.frameColor,
      frameWidth: it.frameWidth,
      matColor: it.matColor,
      matWidth: it.matWidth,
    }))
  );
  return {
    v: 1,
    wall,
    wallColor,
    items: compressed,
  };
}

function round(n: number, decimals = 0): number {
  const f = Math.pow(10, decimals);
  return Math.round(n * f) / f;
}

export function encodeShare(payload: SharePayload): string {
  const json = JSON.stringify(payload);
  return lzString.compressToEncodedURIComponent(json);
}

export function decodeShare(encoded: string): SharePayload | null {
  try {
    const json = lzString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    const obj = JSON.parse(json) as SharePayload;
    if (obj.v !== 1 || !obj.wall || !Array.isArray(obj.items)) return null;
    return obj;
  } catch {
    return null;
  }
}

export function buildShareURL(encoded: string): string {
  if (typeof window === "undefined") return "";
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#s=${encoded}`;
}

export function readShareFromHash(): string | null {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash;
  if (!hash.startsWith("#s=")) return null;
  return hash.slice(3);
}
