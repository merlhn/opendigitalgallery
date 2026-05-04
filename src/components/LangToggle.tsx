"use client";

import { useEffect, useRef, useState } from "react";
import { useSettings } from "@/lib/settings";

// Language switcher pill. Lives in the footer, so the dropdown opens UPWARD
// (bottom-full + mb-2) — opening downward would clip past the page bottom.
export default function LangToggle() {
  const { lang, setLang, t } = useSettings();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [open]);

  const options: { value: "tr" | "en"; label: string }[] = [
    { value: "tr", label: t("langTurkish") },
    { value: "en", label: t("langEnglish") },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="h-7 pl-3 pr-2.5 flex items-center gap-2 rounded-full border border-border bg-surface text-[11px] font-bold text-text hover:bg-bg transition-colors"
      >
        {/* Globe icon — signals this is the language switcher at a glance */}
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a13.5 13.5 0 0 1 0 18a13.5 13.5 0 0 1 0 -18" />
        </svg>
        <span>{t("selectLanguage")}</span>
        {/* Currently selected language pill — visible in the initial state so
            users know which language is active without opening the dropdown */}
        <span className="px-1.5 py-0.5 rounded-full bg-text text-bg text-[10px] font-bold tabular-nums">
          {lang.toUpperCase()}
        </span>
        <svg
          viewBox="0 0 16 16"
          className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 bottom-full mb-2 min-w-[140px] bg-surface border border-border rounded-xl shadow-lg p-1 z-50">
          {options.map((opt) => {
            const selected = lang === opt.value;
            return (
              <button
                key={opt.value}
                onClick={() => {
                  setLang(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors ${
                  selected ? "bg-bg text-text" : "text-text-muted hover:bg-bg hover:text-text"
                }`}
              >
                <span className="shrink-0 font-mono text-[10px] font-bold opacity-60 w-5">
                  {opt.value.toUpperCase()}
                </span>
                <span className="flex-1">{opt.label}</span>
                {selected && (
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5 text-text"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8l3.5 3.5L13 5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
