"use client";

// Tiny client wrapper around <a> that fires a Google Analytics event on
// click before letting the native navigation proceed. Local to this page
// only — the design service surface has five conversion CTAs (two
// Calendly, three WhatsApp) and needs per-button event names; other
// pages do their tracking inline (see PosterCustomizer.tsx).

import { sendGAEvent } from "@next/third-parties/google";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName: string;
  eventParams?: Record<string, unknown>;
  children: ReactNode;
};

export default function TrackedAnchor({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        sendGAEvent("event", eventName, eventParams ?? {});
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
