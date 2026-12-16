"use client";

// Cookie consent. The site sets one kind of optional cookie: Google
// Analytics. Nothing optional runs until the visitor says yes; the choice is
// kept in localStorage (strictly necessary, so it needs no consent itself)
// and can be changed any time from the footer's "Gizlilik tercihlerin".

import { useSyncExternalStore } from "react";

export const GA_ID = "G-Y5N639T7N8";

const KEY = "odg-consent";
// Bump when the categories change, so everyone is asked again.
const VERSION = 1;

export type Consent = { analytics: boolean };
type Stored = Consent & { v: number; at: string };

const listeners = new Set<() => void>();
let cached: Consent | null | undefined; // undefined = not read yet

function read(): Consent | null {
  if (cached !== undefined) return cached;
  try {
    const raw = localStorage.getItem(KEY);
    const s = raw ? (JSON.parse(raw) as Stored) : null;
    cached = s && s.v === VERSION ? { analytics: !!s.analytics } : null;
  } catch {
    cached = null;
  }
  return cached;
}

export function saveConsent(c: Consent) {
  const prev = read();
  cached = { analytics: c.analytics };
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...cached, v: VERSION, at: new Date().toISOString() } satisfies Stored));
  } catch {
    // Private mode: the choice holds for this page view only.
  }
  if (prev?.analytics && !c.analytics) revokeAnalytics();
  // Allowed again after a revoke in the same visit: let the tag run again.
  if (c.analytics) (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = false;
  listeners.forEach((l) => l());
}

// Turning analytics off: stop the loaded tag and remove its cookies.
function revokeAnalytics() {
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/**
 * The visitor's choice: null = not asked yet; "pending" during server
 * render and hydration (nothing consent-dependent renders then).
 */
export function useConsent(): Consent | null | "pending" {
  return useSyncExternalStore<Consent | null | "pending">(subscribe, read, () => "pending");
}

// The footer link opens the preferences dialog through this event.
const OPEN_EVENT = "odg:open-consent";
export function openConsentPreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
export function onOpenConsentPreferences(fn: () => void) {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
}
