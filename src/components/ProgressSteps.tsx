"use client";

import { Fragment } from "react";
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
    <ol className="flex items-center gap-2.5">
      {steps.map((s, i) => {
        const isActive = i === activeIdx;
        return (
          <Fragment key={i}>
            <li className="flex items-center gap-2">
              <span
                className={`h-6 w-6 shrink-0 grid place-items-center rounded-full text-[10px] font-bold transition-all ${
                  s.completed
                    ? "bg-text text-bg"
                    : isActive
                      ? "bg-text text-bg ring-4 ring-text/15"
                      : "bg-bg text-text-muted border border-border"
                }`}
              >
                {s.completed ? (
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3 w-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8l3.5 3.5L13 5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={`text-[11px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-text"
                    : s.completed
                      ? "text-text-muted"
                      : "text-text-muted/60"
                }`}
              >
                {s.label}
              </span>
            </li>
            {i < steps.length - 1 && (
              <span
                className={`h-1 w-10 rounded-full transition-colors ${
                  s.completed ? "bg-text" : "bg-border"
                }`}
              />
            )}
          </Fragment>
        );
      })}
    </ol>
  );
}
