"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useWall, type Upload } from "@/lib/store";
import { useT, type TranslationKey } from "@/lib/settings";
import Logo from "./Logo";

// Default placement width when an upload is dropped onto the wall. The
// height is derived from the image's natural aspect ratio. Final sizing
// (and DPI feedback) lives in the right-hand PropertiesPanel.
const DEFAULT_PLACE_WIDTH_CM = 50;

type SidebarProps = {
  // Optional collapse toggle. When `collapsed` is true the aside
  // animates its width to 0 (Figma-style full panel collapse). The
  // re-expand handle lives in the parent layout so it can sit at the
  // canvas's left edge while the aside itself is hidden.
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  // The collapsed-state strip in the parent layout needs a way to
  // trigger this aside's file picker. We expose it imperatively via
  // this ref instead of duplicating the file input + handler.
  pickFileRef?: React.MutableRefObject<(() => void) | null>;
};

export default function Sidebar({
  collapsed = false,
  onToggleCollapsed,
  pickFileRef,
}: SidebarProps = {}) {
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
  const [confirmRemove, setConfirmRemove] = useState<Upload | null>(null);
  const [renameTarget, setRenameTarget] = useState<Upload | null>(null);

  // Expose the file picker via the parent's ref so the collapsed-state
  // strip can trigger it without duplicating the input + naming flow.
  useEffect(() => {
    if (!pickFileRef) return;
    pickFileRef.current = () => fileRef.current?.click();
    return () => {
      if (pickFileRef.current) pickFileRef.current = null;
    };
  }, [pickFileRef]);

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

  // Single path for ALL uploads (single or batch). Each file lands in
  // the library directly with its filename (sans extension) as the
  // default name; the rename pencil on each thumbnail lets the user
  // retitle later. Naming modal is intentionally skipped for both
  // single- and multi-file paths to keep the flow uniform and frictionless.
  const addFileToLibrary = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const defaultName = file.name.replace(/\.[^.]+$/, "");
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new window.Image();
      img.onload = () =>
        addUpload({
          src: dataUrl,
          name: defaultName,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
        });
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const acceptFiles = (files: FileList) => {
    if (files.length === 0) return;
    Array.from(files).forEach(addFileToLibrary);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) acceptFiles(e.target.files);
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
    acceptFiles(e.dataTransfer.files);
  };

  if (viewOnly) return null;

  return (
    <aside
      onDragOver={onPanelDragOver}
      onDragLeave={onPanelDragLeave}
      onDrop={onPanelDrop}
      className={`w-full shrink-0 bg-surface border rounded-lg md:rounded-xl flex flex-col gap-4 md:gap-5 max-h-[32vh] md:max-h-none md:min-h-0 overflow-hidden transition-[width,padding,border-color,background-color,margin] duration-200 ${
        collapsed
          ? "md:w-0 md:p-0 md:border-transparent md:-mr-3"
          : "md:w-[215px] p-3 md:p-4"
      } ${panelDragOver ? "border-text bg-bg/40" : "border-border"}`}
    >
      <div className="flex items-center justify-between gap-2 shrink-0">
        <h3 className="text-xs font-medium text-text truncate leading-none">
          {t("uploadsHeading")}
        </h3>
        {onToggleCollapsed && (
          <button
            onClick={onToggleCollapsed}
            className="h-6 w-6 grid place-items-center rounded-[2px] text-text-muted hover:text-text hover:bg-bg transition-colors shrink-0"
            title={t("uploadsHeading")}
            aria-label="Collapse panel"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 3v18" />
            </svg>
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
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
      <div
        className={`flex-1 min-h-0 overflow-y-auto thin-scroll pr-1.5 flex flex-col gap-3 ${
          uploads.length === 0 ? "justify-center" : ""
        }`}
      >
        {uploads.length > 0 ? (
          // Once any uploads exist, the upload affordance becomes a
          // square dashed tile at the end of the thumbnail grid (so it
          // visually matches the cards) instead of the centered empty-
          // state SourceOption row.
          <div className="grid grid-cols-2 gap-2">
            {uploads.map((u) => (
              <UploadCard
                key={u.id}
                upload={u}
                t={t}
                onPlace={() => {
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
                }}
                onRename={() => setRenameTarget(u)}
                onRemove={() => setConfirmRemove(u)}
              />
            ))}
            <button
              onClick={pickFromComputer}
              className="w-full aspect-square rounded border border-dashed border-border-strong hover:border-text bg-bg/50 hover:bg-bg flex flex-col items-center justify-center gap-1 text-text-muted hover:text-text transition-colors"
              title={t("fromComputer")}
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
              <span className="text-[11px] font-medium">{t("fromComputer")}</span>
            </button>
          </div>
        ) : (
          // Empty state — same square dashed tile that appears at the
          // end of the grid once uploads exist, so the upload affordance
          // is visually consistent across both states. Centered hint
          // below mentions the drag-and-drop alternative.
          <div className="flex flex-col gap-2">
            <button
              onClick={pickFromComputer}
              className="w-full aspect-square rounded border border-dashed border-border-strong hover:border-text bg-bg/50 hover:bg-bg flex flex-col items-center justify-center gap-1 text-text-muted hover:text-text transition-colors"
              title={t("fromComputer")}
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
              <span className="text-[11px] font-medium">{t("fromComputer")}</span>
            </button>
            <p className="text-[10px] text-text-muted/80 leading-snug text-center px-1">
              {t("dragDropHint")}
            </p>
          </div>
        )}
      </div>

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

// One row in the empty-state image-source list. Active rows look clickable;
// disabled rows are muted with a small "Soon" badge so the user can see
// the option exists but isn't ready yet.
function SourceOption({
  label,
  icon,
  onClick,
  disabled = false,
  badge,
}: {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center gap-2 px-2 py-2 rounded border text-left transition-colors ${
        disabled
          ? "border-border bg-bg/20 text-text-muted/70 cursor-not-allowed"
          : "border-border hover:border-text bg-bg/30 hover:bg-bg/60 text-text"
      }`}
    >
      <span className="h-4 w-4 shrink-0 grid place-items-center">{icon}</span>
      <span className="flex-1 min-w-0 text-[8.5px] font-medium leading-tight">
        {label}
      </span>
      {badge && (
        <span className="shrink-0 text-[6px] font-medium uppercase tracking-wider px-1.5 py-px rounded-full bg-bg text-text-muted">
          {badge}
        </span>
      )}
    </button>
  );
}

// One thumbnail card with hover state managed in React (rather than Tailwind
// `group-hover:`) so the rename / remove icons + DRAG badge are guaranteed
// to appear at every hover regardless of variant generation quirks.
function UploadCard({
  upload,
  t,
  onPlace,
  onRename,
  onRemove,
}: {
  upload: Upload;
  t: (key: TranslationKey) => string;
  onPlace: () => void;
  onRename: () => void;
  onRemove: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        onClick={onPlace}
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData("text/plain", `upload:${upload.id}`);
          e.dataTransfer.effectAllowed = "copy";
        }}
        className="relative block w-full aspect-square rounded overflow-hidden border border-border hover:border-text transition-colors bg-bg cursor-grab active:cursor-grabbing"
        title={upload.name}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={upload.src}
          alt={upload.name}
          className="absolute inset-0 w-full h-full object-contain p-1.5 pointer-events-none"
          loading="lazy"
        />
        <div
          className="absolute inset-0 transition-colors"
          style={{ background: hovered ? "rgba(10,10,10,0.10)" : "transparent" }}
        />
        <span
          className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-text/85 text-bg text-[9px] font-bold uppercase tracking-wider transition-opacity"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          {t("dragHintLabel")}
        </span>
      </button>
      <p
        className="text-[11px] font-medium text-text truncate mt-1.5 px-0.5"
        title={upload.name}
      >
        {upload.name}
      </p>
      {upload.naturalWidth && upload.naturalHeight && (
        <p className="text-[9px] text-text-muted/80 px-0.5 truncate">
          {upload.naturalWidth}×{upload.naturalHeight} px
        </p>
      )}
      <div
        className="absolute top-1.5 right-1.5 flex gap-1 transition-opacity"
        style={{
          opacity: hovered ? 1 : 0,
          pointerEvents: hovered ? "auto" : "none",
        }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRename();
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
            onRemove();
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
        className="bg-surface rounded-lg border border-border max-w-md w-full shadow-2xl"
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
            className="w-full bg-bg border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-text"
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
        className="bg-surface rounded-lg border border-border max-w-md w-full shadow-2xl"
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
        className="bg-surface rounded-lg border border-border max-w-md w-full shadow-2xl"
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
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-md text-sm font-medium text-text hover:bg-bg transition-colors text-left"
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
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-md text-sm font-medium text-text-muted text-left cursor-not-allowed"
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
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-md text-sm font-medium text-text-muted text-left cursor-not-allowed"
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
