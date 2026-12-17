"use client";

// Shopping cart. The site takes orders over WhatsApp, so the cart only
// collects what the visitor wants (poster, type, frame, quantity); its last
// step sends that list as one WhatsApp message. Kept in localStorage so it
// survives reloads and new tabs (the wall designer opens in one).

import { useSyncExternalStore } from "react";
import { PRINT_PRICES, type PrintSizeCode } from "./printPrices";

export type CartProductType = "digital" | "print" | "framed";

export type CartItem = {
  slug: string;
  type: CartProductType;
  // Print size; for "print" and "framed" (lines added before sizes were
  // sold have none, and the order asks for it).
  size?: PrintSizeCode;
  // Frame finish hex; only for "framed".
  frameColor?: string;
  qty: number;
};

const KEY = "odg-cart";
const MAX_QTY = 20;
const EMPTY: CartItem[] = [];

const listeners = new Set<() => void>();
let cached: CartItem[] | undefined; // undefined = not read yet

const sameLine = (a: Omit<CartItem, "qty">, b: Omit<CartItem, "qty">) =>
  a.slug === b.slug && a.type === b.type && (a.size ?? "") === (b.size ?? "") && (a.frameColor ?? "") === (b.frameColor ?? "");

function read(): CartItem[] {
  if (cached !== undefined) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cached = Array.isArray(parsed)
      ? parsed.filter(
          (i): i is CartItem =>
            !!i &&
            typeof i.slug === "string" &&
            ["digital", "print", "framed"].includes(i.type) &&
            Number.isFinite(i.qty) &&
            (i.size === undefined || i.size in PRINT_PRICES),
        )
      : EMPTY;
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(items: CartItem[]) {
  cached = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // Private mode: the cart lasts for this page view only.
  }
  listeners.forEach((l) => l());
}

export function addToCart(line: Omit<CartItem, "qty">) {
  const items = read();
  // Digital has no size or frame; a print has no frame.
  const clean =
    line.type === "framed"
      ? line
      : line.type === "print"
        ? { slug: line.slug, type: line.type, size: line.size }
        : { slug: line.slug, type: line.type };
  const i = items.findIndex((it) => sameLine(it, clean));
  if (i >= 0) {
    write(items.map((it, j) => (j === i ? { ...it, qty: Math.min(MAX_QTY, it.qty + 1) } : it)));
  } else {
    write([...items, { ...clean, qty: 1 }]);
  }
}

export function setCartQty(index: number, qty: number) {
  const items = read();
  if (qty <= 0) write(items.filter((_, j) => j !== index));
  else write(items.map((it, j) => (j === index ? { ...it, qty: Math.min(MAX_QTY, qty) } : it)));
}

export function removeFromCart(index: number) {
  write(read().filter((_, j) => j !== index));
}

function subscribe(l: () => void) {
  listeners.add(l);
  // Another tab changed the cart.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cached = undefined;
    l();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

/** The cart's lines; empty during server render and hydration. */
export function useCart(): CartItem[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

// "Sepete ekle" on the product page opens the cart panel in the header.
const OPEN_EVENT = "odg:open-cart";
export function openCart() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
export function onOpenCart(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}
