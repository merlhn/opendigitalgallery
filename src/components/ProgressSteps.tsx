"use client";

import { useWall } from "@/lib/store";
import { useT } from "@/lib/settings";

export default function ProgressSteps() {
  const { uploads, items } = useWall();
  const t = useT();
  const hasUpload = uploads.length > 0;
  const hasPlaced = items.length > 0;
  const hasFramed = items.some((it) => it.frameWidth > 0 || it.matWidth > 0);

  const steps = [
    { label: t("stepUpload"), completed: hasUpload },
    { label: t("stepPlace"), completed: hasPlaced },
    { label: t("stepFrame"), completed: hasFramed },
  ];
  const activeIdx = steps.findIndex((s) => !s.completed);

  return (
    <ol className="h-7 flex items-stretch bg-surface/90 backdrop-blur rounded-full overflow-hidden text-[11px] font-semibold">
      {steps.map((s, i) => {
        const isActive = i === activeIdx;
        return (
          <li
            key={i}
            className={`flex items-center gap-1.5 px-3 whitespace-nowrap transition-colors ${
              s.completed
                ? "bg-text text-bg"
                : isActive
                  ? "text-text"
                  : "text-text-muted/60"
            }`}
          >
            <span
              className={`h-3.5 w-3.5 shrink-0 grid place-items-center rounded-full text-[9px] font-bold ${
                s.completed
                  ? "bg-bg/25 text-bg"
                  : isActive
                    ? "bg-text text-bg"
                    : "bg-border text-text-muted"
              }`}
            >
              {s.completed ? (
                <svg
                  viewBox="0 0 16 16"
                  className="h-2.5 w-2.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8l3.5 3.5L13 5" />
                </svg>
              ) : (
                i + 1
              )}
            </span>
            {s.label}
          </li>
        );
      })}
    </ol>
  );
}
