"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useWall, type Upload } from "@/lib/store";
import { useT } from "@/lib/settings";
import UploadNameModal from "./UploadNameModal";

type PendingUpload = {
  src: string;
  defaultName: string;
  naturalWidth?: number;
  naturalHeight?: number;
};

// Default placement width when an upload is dropped onto the wall. The
// height is derived from the image's natural aspect ratio. Final sizing
// (and DPI feedback) lives in the right-hand PropertiesPanel.
const DEFAULT_PLACE_WIDTH_CM = 50;

export default function Sidebar() {
  const {
    placeOnWall,
    addUpload,
    removeUpload,
    renameUpload,
    uploads,
    uploadMenuOpen,
    setUploadMenuOpen,
    viewOnly,
  } = useWall();
  const fileRef = useRef<HTMLInputElement>(null);
  const t = useT();
  const [pendingUpload, setPendingUpload] = useState<PendingUpload | null>(null);
  const [confirmRemove, setConfirmRemove] = useState<Upload | null>(null);
  const [renameTarget, setRenameTarget] = useState<Upload | null>(null);

  useEffect(() => {
    if (!uploadMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setUploadMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [uploadMenuOpen, setUploadMenuOpen]);

  const pickFromComputer = () => {
    setUploadMenuOpen(false);
    fileRef.current?.click();
  };

  // Read a single image File into the pending-upload state. Used both by
  // the hidden <input type="file"> and by the OS-file drop handler on the
  // panel itself.
  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const defaultName = file.name.replace(/\.[^.]+$/, "");
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new window.Image();
      img.onload = () =>
        setPendingUpload({
          src: dataUrl,
          defaultName,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
        });
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  // OS-file drag onto the panel. We only highlight + accept when the drag
  // payload is actually a file (kind=file), so dragging an upload thumbnail
  // back onto the panel doesn't trigger a false positive.
  const [panelDragOver, setPanelDragOver] = useState(false);
  const isFileDrag = (e: React.DragEvent) =>
    Array.from(e.dataTransfer.items).some((it) => it.kind === "file");

  const onPanelDragOver = (e: React.DragEvent) => {
    if (!isFileDrag(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    if (!panelDragOver) setPanelDragOver(true);
  };
  const onPanelDragLeave = (e: React.DragEvent) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setPanelDragOver(false);
  };
  const onPanelDrop = (e: React.DragEvent) => {
    if (e.dataTransfer.files.length === 0) return;
    e.preventDefault();
    setPanelDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const confirmUpload = (name: string) => {
    if (!pendingUpload) return;
    addUpload({
      src: pendingUpload.src,
      name,
      naturalWidth: pendingUpload.naturalWidth,
      naturalHeight: pendingUpload.naturalHeight,
    });
    setPendingUpload(null);
  };

  if (viewOnly) return null;

  return (
    <aside
      onDragOver={onPanelDragOver}
      onDragLeave={onPanelDragLeave}
      onDrop={onPanelDrop}
      className={`w-full md:w-60 shrink-0 bg-surface border rounded-2xl md:rounded-3xl p-3 md:p-4 flex flex-col gap-4 md:gap-5 max-h-[32vh] md:max-h-none md:min-h-0 overflow-hidden transition-colors ${
        panelDragOver ? "border-text bg-bg/40" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="text-xs font-bold tracking-wider uppercase text-text-muted truncate leading-none">
            {t("uploadsHeading")}
          </h3>
          <button
            onClick={() => setUploadMenuOpen(true)}
            className="h-5 w-5 grid place-items-center rounded-full bg-text hover:bg-text/85 text-bg transition-colors shrink-0"
            title={t("uploadButton")}
            aria-label={t("uploadButton")}
          >
            <svg
              viewBox="0 0 16 16"
              className="h-2.5 w-2.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
            >
              <path d="M8 3v10M3 8h10" />
            </svg>
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
        />
      </div>

      {/* Empty state: full-panel drop zone with prompt. Once any uploads
          exist, switch to the 2-col thumbnail grid; the "+ Upload" tile
          stays as the last cell so the upload affordance never disappears.
          Grid column count is bound to `collapsed` state directly (not a
          container query) so the snap happens the instant the user clicks
          the toggle, not mid-width-animation — that keeps the actual
          width tween perfectly smooth. */}
      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll pr-1.5">
        {uploads.length === 0 ? (
          <button
            onClick={() => setUploadMenuOpen(true)}
            className="w-full h-full min-h-[200px] rounded-xl border-2 border-dashed border-border-strong hover:border-text bg-bg/30 hover:bg-bg/60 flex flex-col items-center justify-center gap-2 px-4 text-text-muted hover:text-text transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 16V4" />
              <path d="M7 9l5-5 5 5" />
              <path d="M5 20h14" />
            </svg>
            <p className="text-xs font-bold text-text">{t("panelDropTitle")}</p>
            <p className="text-[11px] leading-snug text-center">
              {t("panelDropSubtitle")}
            </p>
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {uploads.map((u) => {
              const placeUpload = () => {
                const ratio =
                  u.naturalWidth && u.naturalHeight
                    ? u.naturalWidth / u.naturalHeight
                    : 1;
                const w = DEFAULT_PLACE_WIDTH_CM;
                const h = Math.max(10, Math.round(w / ratio));
                placeOnWall({
                  src: u.src,
                  width: w,
                  height: h,
                  name: u.name,
                  naturalWidth: u.naturalWidth,
                  naturalHeight: u.naturalHeight,
                });
              };
              return (
                <div key={u.id} className="group relative">
                  <button
                    onClick={placeUpload}
                    draggable
                    onDragStart={(e) => {
                      // Standard text/plain so the drop handler (CanvasWall)
                      // can find this upload by id without coupling to a
                      // custom MIME. effectAllowed=copy disables the
                      // forbidden-cursor on hover over the canvas.
                      e.dataTransfer.setData("text/plain", `upload:${u.id}`);
                      e.dataTransfer.effectAllowed = "copy";
                    }}
                    className="relative block w-full aspect-square rounded-lg overflow-hidden border border-border hover:border-text transition-colors bg-bg cursor-grab active:cursor-grabbing"
                    title={u.name}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={u.src}
                      alt={u.name}
                      className="absolute inset-0 w-full h-full object-contain p-1.5 pointer-events-none"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-text/0 group-hover:bg-text/10 transition-colors" />
                    {/* Drag affordance — only shows on hover so it doesn't
                        clutter the resting state. Tells new users the card
                        is draggable in addition to clickable. */}
                    <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-text/85 text-bg text-[9px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                      {t("dragHintLabel")}
                    </span>
                  </button>
                  <p
                    className="text-[11px] font-medium text-text truncate mt-1.5 px-0.5"
                    title={u.name}
                  >
                    {u.name}
                  </p>
                  {u.naturalWidth && u.naturalHeight && (
                    <p className="text-[10px] text-text-muted/80 px-0.5 truncate">
                      {u.naturalWidth}×{u.naturalHeight} px
                    </p>
                  )}
                  <div className="absolute top-1.5 right-1.5 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setRenameTarget(u);
                      }}
                      className="h-6 w-6 grid place-items-center rounded-full bg-text/80 text-bg hover:bg-text"
                      title={t("renameUpload")}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M11.5 2.5l2 2-8 8H3.5v-2l8-8z" />
                        <path d="M10 4l2 2" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmRemove(u);
                      }}
                      className="h-6 w-6 grid place-items-center rounded-full bg-text/80 text-bg hover:bg-red-500"
                      title={t("removeFromUploads")}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 4.5h10" />
                        <path d="M6.5 4.5V3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1.5" />
                        <path d="M5 4.5l.6 8.6A1.5 1.5 0 0 0 7.1 14.5h1.8a1.5 1.5 0 0 0 1.5-1.4L11 4.5" />
                        <path d="M7 7v5M9 7v5" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
            <button
              onClick={() => setUploadMenuOpen(true)}
              className="w-full aspect-square rounded-lg border border-dashed border-border-strong hover:border-text bg-bg/50 hover:bg-bg flex flex-col items-center justify-center gap-1 text-text-muted hover:text-text transition-colors"
              title={t("uploadButton")}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              <span className="text-[11px] font-semibold">{t("emptyUploads")}</span>
            </button>
          </div>
        )}
      </div>

      <UploadNameModal
        upload={pendingUpload}
        onConfirm={confirmUpload}
        onCancel={() => setPendingUpload(null)}
      />

      {uploadMenuOpen && (
        <UploadSourceModal
          onComputer={pickFromComputer}
          onClose={() => setUploadMenuOpen(false)}
        />
      )}

      {confirmRemove && (
        <ConfirmRemoveModal
          upload={confirmRemove}
          onCancel={() => setConfirmRemove(null)}
          onConfirm={() => {
            removeUpload(confirmRemove.id);
            setConfirmRemove(null);
          }}
        />
      )}

      {renameTarget && (
        <RenameUploadModal
          upload={renameTarget}
          onCancel={() => setRenameTarget(null)}
          onSave={(name) => {
            renameUpload(renameTarget.id, name);
            setRenameTarget(null);
          }}
        />
      )}
    </aside>
  );
}

function RenameUploadModal({
  upload,
  onCancel,
  onSave,
}: {
  upload: Upload;
  onCancel: () => void;
  onSave: (name: string) => void;
}) {
  const t = useT();
  const [value, setValue] = useState(upload.name);
  const inputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    const focusables = modalRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocusRef.current?.focus();
    };
  }, []);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSave(trimmed);
  };

  const canSave = value.trim().length > 0 && value.trim() !== upload.name;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface rounded-2xl border border-border max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-border">
          <h2 id={titleId} className="text-base font-bold text-text">{t("renameUploadTitle")}</h2>
        </header>
        <div className="px-6 py-5 flex flex-col gap-2">
          <label className="text-[11px] text-text-muted font-medium">
            {t("renameUploadLabel")}
          </label>
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && canSave) submit();
            }}
            className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-text"
          />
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
            disabled={!canSave}
            className="px-5 py-2 text-sm font-bold text-bg bg-text hover:bg-text/85 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t("save")}
          </button>
        </footer>
      </div>
    </div>
  );
}

function ConfirmRemoveModal({
  upload,
  onCancel,
  onConfirm,
}: {
  upload: Upload;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const t = useT();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
      else if (e.key === "Enter") onConfirm();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel, onConfirm]);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    const focusables = modalRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocusRef.current?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onCancel}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface rounded-2xl border border-border max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 border-b border-border">
          <h2 id={titleId} className="text-base font-bold text-text">{t("removeUploadTitle")}</h2>
        </header>
        <div className="px-6 py-5">
          <p className="text-sm text-text-muted leading-relaxed">
            <strong className="text-text font-semibold">{upload.name}</strong>
            {t("removeUploadDesc1")}
          </p>
        </div>
        <footer className="flex justify-end gap-2 px-6 py-4 border-t border-border">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold text-text-muted hover:text-text rounded-full hover:bg-bg transition-colors"
          >
            {t("cancel")}
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2 text-sm font-bold text-bg bg-text hover:bg-text/85 rounded-full transition-colors"
          >
            {t("remove")}
          </button>
        </footer>
      </div>
    </div>
  );
}

function UploadSourceModal({
  onComputer,
  onClose,
}: {
  onComputer: () => void;
  onClose: () => void;
}) {
  const t = useT();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    const focusables = modalRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocusRef.current?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[55] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface rounded-2xl border border-border max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 id={titleId} className="text-base font-bold text-text">{t("uploadModalTitle")}</h2>
          <button
            onClick={onClose}
            className="h-7 w-7 grid place-items-center rounded-full text-text-muted hover:text-text hover:bg-bg transition-colors"
          >
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="p-3 flex flex-col gap-1">
          <button
            onClick={onComputer}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium text-text hover:bg-bg transition-colors text-left"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0 text-text-muted"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 16V4" />
              <path d="M7 9l5-5 5 5" />
              <path d="M5 20h14" />
            </svg>
            <span>{t("fromComputer")}</span>
          </button>
          <button
            disabled
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium text-text-muted text-left cursor-not-allowed"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
            <span className="flex-1">{t("fromInstagram")}</span>
            <span className="text-[9px] uppercase tracking-wider font-bold bg-bg text-text-muted px-2 py-0.5 rounded-full">
              {t("comingSoon")}
            </span>
          </button>
          <button
            disabled
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium text-text-muted text-left cursor-not-allowed"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0"
            >
              <path d="M12 12V2a10 10 0 0 1 10 10z" fill="#EA4335" />
              <path d="M12 12h10a10 10 0 0 1-10 10z" fill="#FBBC04" />
              <path d="M12 12v10A10 10 0 0 1 2 12z" fill="#34A853" />
              <path d="M12 12H2A10 10 0 0 1 12 2z" fill="#4285F4" />
            </svg>
            <span className="flex-1">{t("fromGooglePhotos")}</span>
            <span className="text-[9px] uppercase tracking-wider font-bold bg-bg text-text-muted px-2 py-0.5 rounded-full">
              {t("comingSoon")}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
