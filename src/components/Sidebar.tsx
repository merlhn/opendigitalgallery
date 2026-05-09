"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useWall, type Upload } from "@/lib/store";
import { useT, type TranslationKey } from "@/lib/settings";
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
  const [confirmRemove, setConfirmRemove] = useState<Upload | null>(null);
  const [renameTarget, setRenameTarget] = useState<Upload | null>(null);
  const [activeTab, setActiveTab] = useState<"images" | "sources">("images");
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

      {/* Tab nav — segmented pill: rounded neutral container, active tab
          gets a white surface chip with a soft shadow so it reads as
          "selected". Inactive tab is plain muted text. */}
      <div className="flex items-center gap-1 shrink-0 -mt-2 bg-bg p-0.5 rounded-full self-start">
        <button
          onClick={() => setActiveTab("images")}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
            activeTab === "images"
              ? "bg-surface text-text shadow-sm"
              : "text-text-muted hover:text-text"
          }`}
        >
          {t("libraryTabImages")}
        </button>
        <button
          onClick={() => setActiveTab("sources")}
          className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
            activeTab === "sources"
              ? "bg-surface text-text shadow-sm"
              : "text-text-muted hover:text-text"
          }`}
        >
          {t("libraryTabSource")}
        </button>
      </div>

      {/* Tab content. Images: uploaded thumbnails grid + upload tile (or
          centered empty-state CTA). Source: input options that bring new
          images into the library. */}
      <div className="flex-1 min-h-0 overflow-y-auto thin-scroll pr-1.5 flex flex-col gap-3">
        {activeTab === "sources" ? (
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-base font-bold text-text">
                {t("libraryAddImagesTitle")}
              </p>
              <p className="text-xs text-text-muted mt-1">
                {t("libraryAddImagesSubtitle")}
              </p>
            </div>
            {/* Primary action — horizontal card with icon-square + title +
                hint + chevron, sized for prominence over the secondary
                Coming soon grid below. */}
            <button
              onClick={() => {
                setActiveTab("images");
                pickFromComputer();
              }}
              className="w-full flex items-center gap-3 p-3 rounded border border-border hover:border-text bg-bg/40 hover:bg-bg transition-colors text-left"
            >
              <div className="h-10 w-10 shrink-0 rounded bg-bg/60 grid place-items-center text-text-muted">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 16V4" />
                  <path d="M7 9l5-5 5 5" />
                  <path d="M5 20h14" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-text leading-tight">
                  {t("librarySourceUpload")}
                </p>
                <p className="text-xs text-text-muted leading-tight mt-0.5">
                  {t("librarySourceUploadHint")}
                </p>
              </div>
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 text-text-muted shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 4l4 4-4 4" />
              </svg>
            </button>
            {/* Coming soon — section heading with horizontal divider line
                extending to the right, then the disabled card grid. No
                per-card "SOON" badges since the section heading already
                conveys that. */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold text-text whitespace-nowrap">
                  {t("libraryComingSoon")}
                </p>
                <div className="flex-1 border-t border-border" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <LibraryCard
                  label={t("librarySourceOdg")}
                  disabled
                  icon={<Logo className="w-full h-full" />}
                />
                <LibraryCard
                  label={t("librarySourceInstagram")}
                  disabled
                  icon={
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src="/logos/instagram.png" alt="" className="max-w-full max-h-full object-contain" />
                  }
                />
                <LibraryCard
                  label={t("librarySourceGooglePhotos")}
                  disabled
                  icon={
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src="/logos/google-photos.png" alt="" className="max-w-full max-h-full object-contain" />
                  }
                />
                <LibraryCard
                  label={t("librarySourcePinterest")}
                  disabled
                  icon={
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src="/logos/pinterest.png" alt="" className="max-w-full max-h-full object-contain" />
                  }
                />
              </div>
            </div>
          </div>
        ) : uploads.length > 0 ? (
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
              <div className="w-full h-[166px] rounded-md border-[1.5px] border-text bg-text/5 flex flex-col items-center justify-center gap-1 px-4 transition-colors">
                <div className="flex items-center gap-2 text-text">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 16V4" />
                    <path d="M7 9l5-5 5 5" />
                    <path d="M5 20h14" />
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
                    <div className="flex items-center gap-2 text-text">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 shrink-0"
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
                      {/* Two stacked lines so the longer "click here to
                          upload" call-to-action sits cleanly under the
                          first sentence instead of wrapping mid-word. */}
                      <span className="flex flex-col items-center text-sm font-semibold leading-tight">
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

            {/* Spacer pushes the service card to the panel bottom. */}
            <div className="flex-1" />

            {/* Connect-a-service card — pinned to the bottom across all
                three empty states. Title/subtitle stack on top so they
                get the full card width; avatars + SOON pill sit on a
                second row below. Non-interactive. */}
            <div className="rounded border border-border bg-bg/40 p-3 flex flex-col gap-2 shrink-0">
              <div>
                <p className="text-[13px] font-semibold text-text leading-tight">
                  {t("libraryConnectServiceTitle")}
                </p>
                <p className="text-[11px] text-text-muted truncate mt-0.5">
                  {t("libraryConnectServiceSubtitle")}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-1.5">
                  <ServiceAvatar src="/logos/instagram.png" />
                  <ServiceAvatar src="/logos/google-photos.png" />
                  <ServiceAvatar src="/logos/pinterest.png" />
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-text-muted">
                  {t("soonBadge")}
                </span>
              </div>
            </div>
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

// One source-input card in the Library's empty state. Mirrors the
// PresetCard pattern in PropertiesPanel: light icon area on top, bold
// sentence-case label below, hover/disabled states match Wall Editor's
// design tokens so the two panels feel like part of one system.
// Tiny circular avatar used inside the "Connect a service" card stack
// at the bottom of the empty-state Library panel. Stacked with negative
// horizontal margin so they overlap slightly.
function ServiceAvatar({ src }: { src: string }) {
  return (
    <div className="h-5 w-5 rounded-full bg-surface border border-border overflow-hidden grid place-items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className="max-w-full max-h-full object-contain"
      />
    </div>
  );
}

function LibraryCard({
  label,
  icon,
  onClick,
  disabled = false,
}: {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center justify-center gap-3 p-4 rounded border transition-colors ${
        disabled
          ? "border-border bg-bg/20 cursor-not-allowed"
          : "border-border hover:border-text bg-bg/40 hover:bg-bg"
      }`}
    >
      <div
        className={`h-7 w-7 grid place-items-center ${
          disabled ? "text-text-muted/60" : "text-text-muted"
        }`}
      >
        {icon}
      </div>
      <span
        className={`text-[11px] font-semibold text-center leading-tight ${
          disabled ? "text-text-muted/70" : "text-text"
        }`}
      >
        {label}
      </span>
    </button>
  );
}
