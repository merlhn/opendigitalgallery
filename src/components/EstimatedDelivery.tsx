"use client";

import { useSyncExternalStore } from "react";
import { deliveryWindow } from "@/lib/productInfo";

// "Tahmini teslimat: 25 Ara Cum – 26 Ara Cmt" for physical products. The
// dates depend on today, so they are worked out in the browser (a static
// page would show the build day's dates). Turkey or not comes from the
// visitor's time zone: no request, nothing leaves the browser.

const fmt = new Intl.DateTimeFormat("tr-TR", { weekday: "short", day: "numeric", month: "short" });

function inTurkey(): boolean {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return tz === "Europe/Istanbul" || tz === "Asia/Istanbul" || tz === "Turkey";
}

function estimate(): string {
  const [a, b] = deliveryWindow(new Date(), inTurkey());
  const from = fmt.format(a);
  const to = fmt.format(b);
  return from === to ? from : `${from} – ${to}`;
}

const subscribe = () => () => {};

export default function EstimatedDelivery({ className = "" }: { className?: string }) {
  const text = useSyncExternalStore(subscribe, estimate, () => null);
  return (
    // The line keeps its height before the dates are known, so nothing moves.
    <p className={`text-[15px] font-medium tracking-[-0.01em] text-text ${className}`}>
      {text ? `Tahmini teslimat: ${text}` : " "}
    </p>
  );
}
