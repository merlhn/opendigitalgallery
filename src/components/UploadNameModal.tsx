"use client";

import { useEffect, useState } from "react";
import { useT } from "@/lib/settings";

type Pending = {
  src: string;
  defaultName: string;
  naturalWidth?: number;
  naturalHeight?: number;
};

type Props = {
  upload: Pending | null;
  onConfirm: (name: string) => void;
  onCancel: () => void;
};

export default function UploadNameModal({ upload, onConfirm, onCancel }: Props) {
  const t = useT();
  const [name, setName] = useState("");

  useEffect(() => {
    if (upload) setName(upload.defaultName);
  }, [upload?.src, upload?.defaultName]);

  useEffect(() => {
    if (!upload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [upload, onCancel]);

  if (!upload) return null;

  const trimmed = name.trim();
  const canConfirm = trimmed.length > 0;

  const submit = () => {
    if (!canConfirm) return;
    onConfirm(trimmed);
  };

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        className="bg-surface rounded-2xl border border-border max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-border">
          <h2 className="text-base font-bold text-text">{t("uploadNameModalTitle")}</h2>
        </header>

        <div className="p-6 flex gap-4 items-start">
          <div className="w-24 h-24 shrink-0 bg-bg rounded-lg border border-border overflow-hidden grid place-items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={upload.src}
              alt=""
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <label className="flex-1 flex flex-col gap-1.5 min-w-0">
            <span className="text-[11px] text-text-muted font-semibold">
              {t("renameUploadLabel")}
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
              }}
              autoFocus
              placeholder={t("uploadNameModalPlaceholder")}
              className="bg-bg border border-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25"
            />
            {upload.naturalWidth && upload.naturalHeight && (
              <span className="text-[11px] text-text-muted">
                {upload.naturalWidth} × {upload.naturalHeight} px
              </span>
            )}
          </label>
        </div>

        <footer className="flex justify-end gap-2 px-6 py-4 border-t border-border">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold text-text-muted hover:text-text rounded-full hover:bg-bg transition-colors"
          >
            {t("cancel")}
          </button>
          <button
            onClick={submit}
            disabled={!canConfirm}
            className="px-5 py-2 text-sm font-bold text-bg bg-text hover:bg-text/85 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t("uploadNameModalConfirm")}
          </button>
        </footer>
      </div>
    </div>
  );
}
