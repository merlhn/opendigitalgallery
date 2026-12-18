import lzString from "lz-string";
import type { WallSize } from "./types";

// Read-only import of shared wall links (#s=…). Link creation was removed;
// decoding stays so links already shared in the wild keep opening.
type SharePayload = {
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
    // Older links also carry matColor / matWidth; the mat is gone, so they
    // are ignored.
  }>;
};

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

export function readShareFromHash(): string | null {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash;
  if (!hash.startsWith("#s=")) return null;
  return hash.slice(3);
}
