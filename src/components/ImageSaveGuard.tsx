"use client";

import { useEffect } from "react";

// Raises the friction on saving our poster artwork from the product pages.
// Blocks the right-click context menu ("Save image as…", "Open image in new
// tab", "Copy image") and drag-to-save for anything inside a [data-no-save]
// container. Drag + text selection are additionally disabled via CSS
// (globals.css) and the images' draggable={false} attribute.
//
// NOT absolute: the browser still has to download the bytes to paint them, so
// screenshots, DevTools and view-source can always reach the image. This only
// stops the casual save paths. Scope is intentionally limited to the pages
// that render this guard (poster listing + detail) so the Wall Designer's
// drag-to-place interaction stays intact.
export default function ImageSaveGuard() {
  useEffect(() => {
    const inProtected = (target: EventTarget | null) =>
      target instanceof Element && target.closest("[data-no-save]") !== null;

    const onContextMenu = (e: MouseEvent) => {
      if (inProtected(e.target)) e.preventDefault();
    };
    const onDragStart = (e: DragEvent) => {
      if (inProtected(e.target)) e.preventDefault();
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}
