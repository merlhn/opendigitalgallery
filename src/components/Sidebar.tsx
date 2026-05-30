"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useWall, type Upload } from "@/lib/store";
import { useT, useLocale, type TranslationKey } from "@/lib/settings";
import { POSTERS, localizedPoster, type Poster } from "@/lib/posters";
import type { Locale } from "@/lib/i18n";
import Logo from "./Logo";

// Default placement width when an upload is dropped onto the wall. The
// height is derived from the image's natural aspect ratio. Final sizing
// (and DPI feedback) lives in the right-hand PropertiesPanel.
const DEFAULT_PLACE_WIDTH_CM = 50;

// Library upload constraints — the dropzone copy + per-file validation
// stay in sync via these constants.
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 25 * 1024 * 1024;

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
  const locale = useLocale();
  const [confirmRemove, setConfirmRemove] = useState<Upload | null>(null);
  const [renameTarget, setRenameTarget] = useState<Upload | null>(null);
  // Open Digital Gallery picker — lets users drop one of our own posters
  // straight into the library instead of uploading their own image.
  const [galleryOpen, setGalleryOpen] = useState(false);
  // Slugs already in the library, derived from each ODG upload's src
  // (`/posters/<slug>/...`), so the picker can show an "Added" state and
  // avoid duplicate inserts.
  const odgAddedSlugs = useMemo(() => {
    const set = new Set<string>();
    for (const u of uploads) {
      const m = u.src.match(/\/posters\/([^/]+)\//);
      if (m) set.add(m[1]);
    }
    return set;
  }, [uploads]);

  const addPosterToLibrary = (poster: Poster) => {
    addUpload({
      // hero.jpg renders crisply on the wall; the picker grid itself uses
      // the lighter tile.jpg. digitalPixels feeds the real print-resolution
      // DPI readout in the PropertiesPanel.
      src: `/posters/${poster.slug}/hero.jpg`,
      name: localizedPoster(poster, locale).title,
      naturalWidth: poster.digitalPixels.width,
      naturalHeight: poster.digitalPixels.height,
    });
  };
  // Multi-file upload progress for the empty-state dropzone — null
  // when idle, { total, completed } during a batch. Briefly retained
  // after completion so the user catches the 100 % bar before the
  // panel switches to the populated view.
  const [uploadProgress, setUploadProgress] = useState<{
    total: number;
    completed: number;
  } | null>(null);
  // Inline rejection message under the dropzone — auto-clears after
  // 3 s so it doesn't block follow-up uploads.
  const [uploadError, setUploadError] = useState<string | null>(null);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
  const addFileToLibrary = (file: File, onDone: () => void) => {
    // Caller validates type + size before reaching here.
    const defaultName = file.name.replace(/\.[^.]+$/, "");
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new window.Image();
      img.onload = () => {
        addUpload({
          src: dataUrl,
          name: defaultName,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
        });
        onDone();
      };
      img.onerror = onDone;
      img.src = dataUrl;
    };
    reader.onerror = onDone;
    reader.readAsDataURL(file);
  };

  const showError = (message: string) => {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    setUploadError(message);
    errorTimerRef.current = setTimeout(() => {
      setUploadError(null);
      errorTimerRef.current = null;
    }, 3000);
  };

  const acceptFiles = (files: FileList) => {
    const all = Array.from(files);
    if (all.length === 0) return;
    // Validate first — rejected files don't enter the progress count
    // but DO surface an error pill (last reason wins). Successful
    // uploads continue to flow through; no batch is blocked by a
    // single bad file.
    const valid: File[] = [];
    for (const file of all) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        showError(t("libraryFileTypeError"));
        continue;
      }
      if (file.size > MAX_SIZE_BYTES) {
        showError(t("libraryFileSizeError"));
        continue;
      }
      valid.push(file);
    }
    if (valid.length === 0) return;
    setUploadProgress({ total: valid.length, completed: 0 });
    let done = 0;
    valid.forEach((file) => {
      addFileToLibrary(file, () => {
        done++;
        setUploadProgress((prev) =>
          prev ? { ...prev, completed: done } : prev
        );
        if (done === valid.length) {
          // Brief pause so the bar visibly hits 100 % before clearing.
          setTimeout(() => setUploadProgress(null), 250);
        }
      });
    });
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
      className={`w-full shrink-0 bg-surface border rounded-lg md:rounded-xl flex flex-col gap-4 md:gap-5 max-h-[32vh] md:max-h-none md:min-h-0 overflow-hidden transition-[width,padding,border-color,background-color,margin] duration-200 border-r-[0.5px] border-r-[var(--color-border-tertiary)] ${
        collapsed
          ? "md:w-0 md:p-0 md:border-transparent md:-mr-3"
          : "md:w-60 p-3 md:p-4"
      } ${panelDragOver ? "border-text bg-bg/40" : "border-border"}`}
    >
      <div className="flex items-center justify-between gap-2 shrink-0">
        <h3 className="text-base font-bold text-text truncate leading-none">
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
          accept={ALLOWED_TYPES.join(",")}
          multiple
          className="hidden"
          onChange={handleUpload}
        />
      </div>

      {/* Library content — uploaded thumbnails grid + upload tile (or a
          centered empty-state CTA when nothing's been added yet). */}
      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll pr-1.5 flex flex-col gap-3">
        {uploads.length > 0 ? (
          // Once any uploads exist, the upload affordance becomes a
          // square dashed tile at the end of the thumbnail grid (so it
          // visually matches the cards) instead of the centered empty-
          // state dropzone.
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
            <button
              onClick={() => setGalleryOpen(true)}
              className="w-full aspect-square rounded border border-dashed border-border-strong hover:border-text bg-bg/50 hover:bg-bg flex flex-col items-center justify-center gap-1.5 text-text-muted hover:text-text transition-colors"
              title={t("odgPickerButton")}
            >
              <Logo className="h-5 w-5" />
              <span className="text-[11px] font-medium text-center leading-tight px-1">
                {t("odgPickerShort")}
              </span>
            </button>
          </div>
        ) : (
          // Empty / drag-over / uploading — three connected states for a
          // library with no images yet. Identical layout (dropzone +
          // centered empty message + pinned service card); only the
          // dropzone region swaps appearance per state.
          <div className="flex-1 flex flex-col">
            {/* Top spacer — pairs with the bottom spacer below the
                dropzone to vertically centre the dropzone in the
                space between the panel top (tab nav) and the pinned
                connect-a-service card. */}
            <div className="flex-1" />
            {uploadProgress ? (
              // Uploading — solid accent surface, no border, spinner +
              // count + linear progress bar.
              <div className="w-full h-[166px] rounded-md bg-text/5 flex flex-col items-center justify-center gap-2 px-4 transition-colors">
                <div className="flex items-center gap-2 text-text">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeOpacity="0.2"
                      strokeWidth="3"
                      fill="none"
                    />
                    <path
                      d="M12 2a10 10 0 0 1 10 10"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="text-sm font-semibold">
                    {t("libraryUploadingLabel")}{" "}
                    {Math.min(uploadProgress.completed + 1, uploadProgress.total)}{" "}
                    {t("libraryOf")} {uploadProgress.total}...
                  </span>
                </div>
                <div className="w-full h-1 rounded-full bg-text/10 overflow-hidden">
                  <div
                    className="h-full bg-text transition-all duration-200"
                    style={{
                      width: `${(uploadProgress.completed / uploadProgress.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ) : panelDragOver ? (
              // Drag-over — accent dashed border + accent surface +
              // centered "Drop to upload" title.
              <div className="w-full h-[166px] rounded-md border-[1.5px] border-text bg-text/5 flex flex-col items-center justify-center gap-2 px-4 transition-colors">
                <div className="flex flex-col items-center gap-2 text-text">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13.5 3H12H8C6.34315 3 5 4.34315 5 6V18C5 19.6569 6.34315 21 8 21H12M13.5 3L19 8.625M13.5 3V7.625C13.5 8.17728 13.9477 8.625 14.5 8.625H19M19 8.625V11.8125" />
                    <path d="M17.5 21L17.5 15M17.5 15L20 17.5M17.5 15L15 17.5" />
                  </svg>
                  <span className="text-sm font-semibold">
                    {t("libraryDropzoneDragOver")}
                  </span>
                </div>
                <span className="text-[10px] text-text-muted">
                  {t("libraryDropzoneFormats")}
                </span>
              </div>
            ) : (
              // Empty — dashed border, default style. Click anywhere
              // (including the "browse" word) opens the file picker.
              // Inline error swaps the title text + flips border red,
              // auto-clearing via the showError timer.
              <button
                type="button"
                onClick={pickFromComputer}
                className={`w-full h-[166px] rounded-md border-[1.5px] flex flex-col items-center justify-center gap-1 px-4 transition-colors ${
                  uploadError
                    ? "border-red-500 bg-red-50"
                    : "border-border-strong hover:border-text"
                }`}
              >
                {uploadError ? (
                  <>
                    <span className="text-sm font-semibold text-red-600">
                      {uploadError}
                    </span>
                    <span className="text-[10px] text-text-muted">
                      {t("libraryDropzoneFormats")}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col items-center gap-2 text-text">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-6 w-6 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M13.5 3H12H8C6.34315 3 5 4.34315 5 6V18C5 19.6569 6.34315 21 8 21H12M13.5 3L19 8.625M13.5 3V7.625C13.5 8.17728 13.9477 8.625 14.5 8.625H19M19 8.625V11.8125" />
                        <path d="M17.5 21L17.5 15M17.5 15L20 17.5M17.5 15L15 17.5" />
                      </svg>
                      {/* Two stacked lines so the longer "click here to
                          upload" call-to-action sits cleanly under the
                          first sentence instead of wrapping mid-word. */}
                      <span className="flex flex-col items-center text-sm font-semibold leading-tight text-center">
                        <span>
                          {t("libraryDropzoneDropImages")}{" "}
                          {t("libraryDropzoneOr")}
                        </span>
                        <span className="underline">
                          {t("libraryDropzoneBrowse")}
                        </span>
                      </span>
                    </div>
                    <span className="text-[10px] text-text-muted">
                      {t("libraryDropzoneFormats")}
                    </span>
                  </>
                )}
              </button>
            )}

            {/* Add from Open Digital Gallery — secondary source so users
                can drop one of our own posters straight into the library
                without uploading their own image. */}
            <button
              onClick={() => setGalleryOpen(true)}
              className="mt-3 w-full flex items-center gap-2.5 p-2.5 rounded-md border border-border hover:border-text bg-bg/40 hover:bg-bg transition-colors text-left"
            >
              <span className="h-8 w-8 shrink-0 rounded grid place-items-center bg-surface border border-border">
                <Logo className="h-4 w-4" />
              </span>
              <span className="flex flex-col min-w-0">
                <span className="text-[12px] font-bold text-text leading-tight truncate">
                  {t("odgPickerButton")}
                </span>
                <span className="text-[10px] text-text-muted leading-tight truncate">
                  {t("odgPickerButtonHint")}
                </span>
              </span>
            </button>

            {/* Bottom spacer — keeps the dropzone vertically centered
                in the empty-state column now that there's no longer a
                connect-a-service card pinned below. */}
            <div className="flex-1" />
          </div>
        )}
      </div>

      {uploadMenuOpen && (
        <UploadSourceModal
          onComputer={pickFromComputer}
          onClose={() => setUploadMenuOpen(false)}
        />
      )}

      {galleryOpen && (
        <GalleryPickerModal
          t={t}
          locale={locale}
          addedSlugs={odgAddedSlugs}
          onAdd={addPosterToLibrary}
          onClose={() => setGalleryOpen(false)}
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
              <path d="M13.5 3H12H8C6.34315 3 5 4.34315 5 6V18C5 19.6569 6.34315 21 8 21H12M13.5 3L19 8.625M13.5 3V7.625C13.5 8.17728 13.9477 8.625 14.5 8.625H19M19 8.625V11.8125" />
              <path d="M17.5 21L17.5 15M17.5 15L20 17.5M17.5 15L15 17.5" />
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

// Open Digital Gallery picker — a grid of our own poster catalogue. Clicking
// a tile drops that poster into the library as an upload (hero.jpg src +
// true print pixels). Stays open for multi-add; already-added posters show an
// "Added" state instead of re-inserting. Mirrors the focus-trap / Escape /
// backdrop conventions of the other modals in this file.
function GalleryPickerModal({
  t,
  locale,
  addedSlugs,
  onAdd,
  onClose,
}: {
  t: (key: TranslationKey) => string;
  locale: Locale;
  addedSlugs: Set<string>;
  onAdd: (poster: Poster) => void;
  onClose: () => void;
}) {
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
      if (e.key === "Escape") {
        onClose();
        return;
      }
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
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-text/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface rounded-lg border border-border w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="h-9 w-9 shrink-0 rounded grid place-items-center bg-bg border border-border">
              <Logo className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 id={titleId} className="text-base font-bold text-text leading-tight">
                {t("odgPickerTitle")}
              </h2>
              <p className="text-xs text-text-muted leading-tight mt-0.5 truncate">
                {t("odgPickerSubtitle")}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-7 w-7 shrink-0 grid place-items-center rounded-full text-text-muted hover:text-text hover:bg-bg transition-colors"
            aria-label={t("close")}
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto thin-scroll p-4 sm:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {POSTERS.map((poster) => {
              const text = localizedPoster(poster, locale);
              const added = addedSlugs.has(poster.slug);
              return (
                <button
                  key={poster.slug}
                  onClick={() => {
                    if (!added) onAdd(poster);
                  }}
                  disabled={added}
                  className={`group text-left rounded-lg border transition-colors ${
                    added
                      ? "border-text/30 cursor-default"
                      : "border-border hover:border-text"
                  }`}
                  title={added ? t("odgPickerAdded") : text.title}
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-t-lg bg-bg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/posters/${poster.slug}/tile.jpg`}
                      alt={text.alt}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        added ? "opacity-60" : "group-hover:scale-[1.03]"
                      }`}
                    />
                    {added ? (
                      <span className="absolute inset-0 grid place-items-center bg-text/30">
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface text-text text-[11px] font-bold shadow">
                          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 8.5l3.5 3.5L13 4.5" />
                          </svg>
                          {t("odgPickerAdded")}
                        </span>
                      </span>
                    ) : (
                      <span className="absolute bottom-2 right-2 flex items-center gap-1 px-2.5 py-1 rounded-full bg-text text-bg text-[11px] font-bold opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
                          <path d="M8 3v10M3 8h10" />
                        </svg>
                        {t("odgPickerAdd")}
                      </span>
                    )}
                  </div>
                  <div className="px-2.5 py-2">
                    <p className="text-[12px] font-bold text-text leading-tight truncate">
                      {text.title}
                    </p>
                    <p className="text-[10px] text-text-muted leading-tight truncate mt-0.5">
                      {text.tileCaption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <footer className="flex justify-end px-6 py-3.5 border-t border-border shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-bold text-bg bg-text hover:bg-text/85 rounded-full transition-colors"
          >
            {t("done")}
          </button>
        </footer>
      </div>
    </div>
  );
}
