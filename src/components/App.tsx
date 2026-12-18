"use client";

import { useEffect, useRef, useState } from "react";
import { getWallTemplate, TEMPLATE_WALL, templateItems } from "@/lib/wallTemplates";
import { useWall, WallProvider } from "@/lib/store";
import { useT, useLocale } from "@/lib/settings";
import { decodeShare, readShareFromHash } from "@/lib/share";
import { readPosterHandoff } from "@/lib/posterHandoff";
import Link from "next/link";
import Sidebar from "./Sidebar";
import PropertiesPanel from "./PropertiesPanel";
import CanvasWall from "./CanvasWall";
import SiteHeader from "./SiteHeader";

export default function App() {
  return (
    <WallProvider>
      <AppShell />
    </WallProvider>
  );
}

function AppShell() {
  const t = useT();
  const locale = useLocale();
  const {
    loadShared,
    loadDesign,
    viewOnly,
    setViewOnly,
    clearAll,
    setWallColor,
    uploads,
    addFrame,
  } = useWall();
  const [importToast, setImportToast] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  // Mirrors sidebarCollapsed for the right-hand Wall Editor panel — same
  // Figma-style full collapse with a thin icon strip left in its place.
  const [editorCollapsed, setEditorCollapsed] = useState(false);
  // Viewport gate — the wall designer needs at least 768 × 600 to fit
  // the three-column shell (Sidebar + canvas + Wall Editor) plus the
  // wall's safe area without horizontal scroll. Below that we surface a
  // dedicated block screen instead of letting the layout collapse.
  // Defaults to true on first paint so SSR + hydration don't flash the
  // block on desktops; the matchMedia listener flips it to false on
  // mount when the viewport doesn't meet the requirement, and again
  // whenever the user resizes below the threshold.
  const [viewportOk, setViewportOk] = useState(true);
  // Phones that arrive from "Duvarında gör" (product page or cart): the
  // link keeps its posters so it can be copied and opened on a computer.
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);
  useEffect(() => {
    const mql = window.matchMedia(
      "(min-width: 768px) and (min-height: 600px)"
    );
    setViewportOk(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setViewportOk(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  // Imperative handle attached by Sidebar so the collapsed-state "+"
  // button can trigger the same file picker that the expanded state
  // uses, without duplicating the input + naming-modal flow.
  const sidebarPickFileRef = useRef<(() => void) | null>(null);
  // Tracks whether a file pick was initiated from the collapsed strip.
  // When the user finishes the upload (uploads array grows) we then
  // auto-expand the sidebar so the new thumbnail is visible. If the
  // user cancels the file dialog the flag harmlessly stays set until
  // the next sidebar interaction; nothing visible happens.
  const pendingExpandFromUploadRef = useRef(false);

  const startNewDesign = () => {
    clearAll();
    setWallColor("#FFFFFF");
    setViewOnly(false);
  };

  // Auto-expand the sidebar when a new upload lands while the user is
  // mid-upload from the collapsed strip. Any other path (drag-drop into
  // the panel, expanded-state upload tile) does not flip the flag, so
  // those don't disturb the collapsed state.
  const lastUploadCountRef = useRef(uploads.length);
  useEffect(() => {
    const grew = uploads.length > lastUploadCountRef.current;
    lastUploadCountRef.current = uploads.length;
    if (grew && pendingExpandFromUploadRef.current) {
      pendingExpandFromUploadRef.current = false;
      setSidebarCollapsed(false);
    }
  }, [uploads.length]);

  const handleCollapsedUpload = () => {
    pendingExpandFromUploadRef.current = true;
    sidebarPickFileRef.current?.();
  };

  useEffect(() => {
    // 0) Poster product page → /app in a new tab: the poster and its
    //    size/frame/mat choice arrive in the query string.
    const fromPoster = readPosterHandoff(window.location.search, locale);
    if (fromPoster) {
      loadDesign(fromPoster);
      if (window.matchMedia("(min-width: 768px) and (min-height: 600px)").matches) {
        history.replaceState(null, "", window.location.pathname);
      } else {
        setHandoffUrl(window.location.href);
      }
      return;
    }

    // 0b) A ready layout from /app/sablon: ?sablon=slug opens it as empty
    //     frames on the default wall.
    const template = getWallTemplate(new URLSearchParams(window.location.search).get("sablon") ?? "");
    if (template) {
      loadDesign({ wall: TEMPLATE_WALL, wallColor: "#FFFFFF", items: templateItems(template) });
      history.replaceState(null, "", window.location.pathname);
      return;
    }

    // 1) Transfer from landing → /app via sessionStorage. Set by the
    //    "Open Full Screen" CTA inside the embedded canvas and by the
    //    top-nav "Wall Designer" link, so the in-progress design carries
    //    over editable instead of restarting blank.
    try {
      const raw = sessionStorage.getItem("design-wall:transfer");
      if (raw) {
        sessionStorage.removeItem("design-wall:transfer");
        const data = JSON.parse(raw);
        if (data && data.wall && Array.isArray(data.items)) {
          loadDesign({
            wall: data.wall,
            wallColor: data.wallColor || "#FFFFFF",
            items: data.items,
            uploads: Array.isArray(data.uploads) ? data.uploads : undefined,
          });
          return;
        }
      }
    } catch {}

    // 2) Fall back to share-hash loading (read-only "viewing shared"
    //    design import).
    const encoded = readShareFromHash();
    if (!encoded) return;
    const payload = decodeShare(encoded);
    if (!payload) return;
    loadShared({
      wall: payload.wall,
      wallColor: payload.wallColor,
      items: payload.items.map((it) => ({
        src: it.src,
        name: it.name,
        x: it.x,
        y: it.y,
        width: it.width,
        height: it.height,
        rotation: it.rotation,
        frameColor: it.frameColor,
        frameWidth: it.frameWidth,
      })),
    });
    // Clear hash so the URL doesn't grow on subsequent shares.
    history.replaceState(null, "", window.location.pathname);
    setImportToast(true);
    const id = setTimeout(() => setImportToast(false), 3500);
    return () => clearTimeout(id);
  }, [loadShared, loadDesign, locale]);

  return (
    // Full-viewport editor shell: the editor itself never scrolls. The page
    // continues below it with the guide and the site Footer (app/page.tsx),
    // so the document does scroll; the wheel over the canvas scrolls the
    // page, and the sidebars are plain scroll areas, so there is a way back
    // up from the guide on a tablet too.
    <div className="h-screen w-screen flex flex-col bg-bg overflow-hidden">
      <div className="h-full flex flex-col overflow-hidden">
        <SiteHeader />
        {/* Sub-row only renders when the user is looking at a shared design.
            The upload→place→frame progress chips live inside CanvasWall now. */}
        {viewOnly && viewportOk && (
          <div className="flex items-center justify-center px-4 md:px-7 py-2 shrink-0">
            <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[12px] font-semibold">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>{t("viewingShared")}</span>
              <button
                onClick={startNewDesign}
                className="px-3 py-1 text-[11px] font-bold bg-accent text-white rounded-full hover:bg-accent-hover transition-colors"
              >
                {t("startNewDesign")}
              </button>
            </div>
          </div>
        )}
        {!viewportOk && <MobileBlock shareUrl={handoffUrl} />}
        {viewportOk && (
        <main className="flex flex-1 min-h-0 px-3 pt-2.5 pb-3 md:px-6 md:pb-3 flex-col md:flex-row gap-3 md:gap-4">
          {/* Visually-hidden page heading — the desktop /app shell is
              entirely tool-chrome (Sidebar / canvas / Wall Editor) with
              no visible H1 anywhere, so crawlers and screen readers
              had nothing to anchor the page to. The mobile route
              renders its own H1 inside MobileBlock for the redirect
              card; this one carries the SEO weight on desktop. */}
          <h1 className="sr-only">Ücretsiz galeri duvarı tasarlayıcı</h1>
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggleCollapsed={() => setSidebarCollapsed((c) => !c)}
            pickFileRef={sidebarPickFileRef}
          />
          {sidebarCollapsed && (
            // Collapsed-state strip — Figma-style thin column with two
            // icon buttons: re-expand the panel, and quick-upload an
            // image. The "+" path flags pendingExpandFromUpload so the
            // panel auto-opens once the file lands in the store.
            <div className="hidden md:flex flex-col gap-1 self-stretch shrink-0 w-9 bg-surface border border-border rounded-lg p-1">
              <button
                onClick={() => setSidebarCollapsed(false)}
                className="h-7 w-full grid place-items-center rounded text-text-muted hover:text-text hover:bg-bg transition-colors"
                title={t("uploadsHeading")}
                aria-label={`Expand ${t("uploadsHeading")}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M15 3v18" />
                </svg>
              </button>
              <button
                onClick={handleCollapsedUpload}
                className="h-[18.2px] w-[18.2px] self-center grid place-items-center rounded-full bg-accent text-white hover:bg-accent-hover transition-colors"
                title={t("fromComputer")}
                aria-label={t("fromComputer")}
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-[12px] w-[12px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                >
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </button>
            </div>
          )}
          <CanvasWall />
          {editorCollapsed && !viewOnly && (
            // Collapsed-state strip for the Wall Editor — mirror of the
            // Library strip on the left: re-expand the panel, and a
            // quick "add empty frame" shortcut. Adding a frame selects
            // it, so the panel auto-expands to show its properties.
            <div className="hidden md:flex flex-col gap-1 self-stretch shrink-0 w-9 bg-surface border border-border rounded-lg p-1">
              <button
                onClick={() => setEditorCollapsed(false)}
                className="h-7 w-full grid place-items-center rounded text-text-muted hover:text-text hover:bg-bg transition-colors"
                title={t("imageEditorHeading")}
                aria-label={`Expand ${t("imageEditorHeading")}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M9 3v18" />
                </svg>
              </button>
              <button
                onClick={() => {
                  addFrame();
                  setEditorCollapsed(false);
                }}
                className="h-[18.2px] w-[18.2px] self-center grid place-items-center rounded-full bg-accent text-white hover:bg-accent-hover transition-colors"
                title={t("orAddEmptyFrame")}
                aria-label={t("orAddEmptyFrame")}
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-[12px] w-[12px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <rect x="2.5" y="2.5" width="11" height="11" rx="1" />
                  <rect x="5.5" y="5.5" width="5" height="5" rx="0.5" />
                </svg>
              </button>
            </div>
          )}
          <PropertiesPanel
            collapsed={editorCollapsed}
            onToggleCollapsed={() => setEditorCollapsed((c) => !c)}
          />
        </main>
        )}
      </div>
      {importToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] bg-text text-bg text-sm font-semibold px-5 py-3 rounded-full shadow-lg">
          {t("shareImported")}
        </div>
      )}
    </div>
  );
}

// Wall Designer needs real-scale canvas + multi-panel layout, neither of
// which works on a phone. Render a friendly redirect instead of cramming
// the editor into <md viewports.
function MobileBlock({ shareUrl }: { shareUrl: string | null }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {}
  };
  return (
    <div className="flex-1 min-h-0 px-6 py-10 flex flex-col items-center justify-center text-center gap-5">
      <div className="h-14 w-14 rounded-lg border border-border grid place-items-center text-text-muted">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4" />
        </svg>
      </div>
      <h1 className="text-lg font-bold text-text leading-snug max-w-xs">
        {t("mobileBlockTitle")}
      </h1>
      <p className="text-sm text-text-muted leading-relaxed max-w-sm">
        {shareUrl ? t("mobileBlockHandoffBody") : t("mobileBlockBody")}
      </p>
      {shareUrl && (
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-11 px-5 items-center rounded-full border border-accent text-accent text-[13px] font-medium hover:bg-accent/5 transition-colors"
        >
          {copied ? t("mobileBlockCopied") : t("mobileBlockCopy")}
        </button>
      )}
      <Link
        href="/"
        className="inline-flex h-11 px-5 items-center rounded-full bg-accent text-white text-[13px] font-medium hover:bg-accent-hover transition-colors"
      >
        {t("mobileBlockBack")}
      </Link>
    </div>
  );
}
