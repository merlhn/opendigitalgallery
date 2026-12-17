// Client-only PDF export. Renders the wall from the DATA MODEL onto an
// offscreen <canvas> (not a DOM screenshot — deterministic output,
// independent of zoom/pan/selection state), then embeds the bitmap in a
// single-page A4 via jsPDF with dimension annotations. jsPDF is
// dynamically imported so it never enters the main bundle.

import type { WallItem, WallSize } from "./types";
import { displayValue, formatLength, type Unit } from "./units";
import { canonicalFrameHex } from "./frames";

type ExportWallParams = {
  wall: WallSize;
  wallColor: string;
  items: WallItem[];
  unit: Unit;
  // Localized "N frames" line for the header, e.g. "3 frames".
  framesLabel: string;
  fileName?: string;
};

// Bitmap resolution. 4 px/cm → a 400 cm wall renders 1600 px wide;
// crisp on A4 while keeping the JPEG payload small.
const PX_PER_CM = 4;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Mirror of FramedItem's render model: outer rect = print + mat + frame,
// chrome extends OUTWARD from the print rect at (x, y, width, height).
function drawItem(
  ctx: CanvasRenderingContext2D,
  item: WallItem,
  img: HTMLImageElement | null,
  unit: Unit
) {
  const S = PX_PER_CM;
  const off = item.frameWidth + item.matWidth;
  const cx = (item.x + item.width / 2) * S;
  const cy = (item.y + item.height / 2) * S;
  const outerW = (item.width + 2 * off) * S;
  const outerH = (item.height + 2 * off) * S;

  ctx.save();
  ctx.translate(cx, cy);
  if (item.rotation) ctx.rotate((item.rotation * Math.PI) / 180);
  if (item.flipH) ctx.scale(-1, 1);

  // Frame plate with a soft drop shadow for depth.
  ctx.shadowColor = "rgba(0,0,0,0.30)";
  ctx.shadowBlur = 3 * S;
  ctx.shadowOffsetY = 1.2 * S;
  ctx.fillStyle = canonicalFrameHex(item.frameColor);
  ctx.fillRect(-outerW / 2, -outerH / 2, outerW, outerH);
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Mat sits inset by the frame thickness.
  if (item.matWidth > 0) {
    ctx.fillStyle = item.matColor;
    ctx.fillRect(
      -outerW / 2 + item.frameWidth * S,
      -outerH / 2 + item.frameWidth * S,
      outerW - 2 * item.frameWidth * S,
      outerH - 2 * item.frameWidth * S
    );
  }

  // Print opening — image with object-fit:cover cropping, or flat
  // white for empty frames.
  const dw = item.width * S;
  const dh = item.height * S;
  const dx = -dw / 2;
  const dy = -dh / 2;
  if (img && img.width > 0 && img.height > 0) {
    const destAspect = dw / dh;
    const srcAspect = img.width / img.height;
    let sx = 0;
    let sy = 0;
    let sw = img.width;
    let sh = img.height;
    if (srcAspect > destAspect) {
      sw = img.height * destAspect;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / destAspect;
      sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  } else {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(dx, dy, dw, dh);
  }

  ctx.restore();

  // Size badge — the editor's "W × H unit" measurement pill, straddling
  // the frame's bottom edge. Drawn unrotated so it always reads upright.
  const label = `${displayValue(item.width, unit)} × ${displayValue(item.height, unit)} ${unit}`;
  const fontPx = 4.5 * S;
  ctx.font = `600 ${fontPx}px Helvetica, Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const textW = ctx.measureText(label).width;
  const padX = 2.2 * S;
  const pillW = textW + 2 * padX;
  const pillH = fontPx + 2.4 * S;
  const pillX = cx - pillW / 2;
  const pillY = cy + outerH / 2 - pillH / 2;
  ctx.fillStyle = "rgba(23,23,23,0.94)";
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
    ctx.fill();
  } else {
    ctx.fillRect(pillX, pillY, pillW, pillH);
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(label, cx, pillY + pillH / 2 + 0.5);
}

export async function exportWallPdf({
  wall,
  wallColor,
  items,
  unit,
  framesLabel,
  fileName = "wall-design.pdf",
}: ExportWallParams): Promise<void> {
  // Load all placed images (plus the brand logo) up front; failed loads
  // degrade gracefully — empty-frame look / text-only header — instead
  // of aborting the export.
  const [logo, ...images] = await Promise.all([
    loadImage("/logos/odg.png"),
    ...items.map((it) => (it.src ? loadImage(it.src) : Promise.resolve(null))),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(wall.width * PX_PER_CM);
  canvas.height = Math.round(wall.height * PX_PER_CM);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas 2d context unavailable");
  ctx.imageSmoothingQuality = "high";

  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  items.forEach((item, i) => drawItem(ctx, item, images[i], unit));

  const { jsPDF } = await import("jspdf");
  const landscape = wall.width >= wall.height;
  const doc = new jsPDF({
    orientation: landscape ? "landscape" : "portrait",
    unit: "mm",
    format: "a4",
  });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 16;

  // Header — logo + brand + wall summary. The wordmark shifts right to
  // make room for the logo; if the logo failed to load it stays at the
  // margin.
  let brandX = margin;
  if (logo && logo.width > 0 && logo.height > 0) {
    const logoH = 7;
    const logoW = (logo.width / logo.height) * logoH;
    // Re-encode through a canvas — jsPDF needs a data URL, and the
    // <img> may have been served straight from /public.
    const lc = document.createElement("canvas");
    lc.width = logo.width;
    lc.height = logo.height;
    lc.getContext("2d")?.drawImage(logo, 0, 0);
    doc.addImage(lc.toDataURL("image/png"), "PNG", margin, margin - 5.2, logoW, logoH);
    brandX = margin + logoW + 2.5;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(20);
  doc.text("opendigitalgallery", brandX, margin);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text(
    `${formatLength(wall.width, unit)} × ${formatLength(wall.height, unit)} · ${framesLabel}`,
    brandX,
    margin + 5.5
  );

  // Image box — fit the wall's aspect between header and footer,
  // leaving a right-hand lane for the height annotation.
  const boxTop = margin + 14;
  const boxBottom = pageH - margin - 6;
  const boxLeft = margin;
  const boxRight = pageW - margin - 8;
  const boxW = boxRight - boxLeft;
  const boxH = boxBottom - boxTop - 8; // top lane for the width annotation
  const aspect = wall.width / wall.height;
  let imgW = boxW;
  let imgH = imgW / aspect;
  if (imgH > boxH) {
    imgH = boxH;
    imgW = imgH * aspect;
  }
  const imgX = boxLeft + (boxW - imgW) / 2;
  const imgY = boxTop + 8 + (boxH - imgH) / 2;

  doc.addImage(
    canvas.toDataURL("image/jpeg", 0.92),
    "JPEG",
    imgX,
    imgY,
    imgW,
    imgH
  );
  // Hairline border so light-colored walls stay visible on the page.
  doc.setDrawColor(210);
  doc.setLineWidth(0.2);
  doc.rect(imgX, imgY, imgW, imgH);

  // Width annotation — measurement line with end ticks above the wall.
  const dimColor = 130;
  doc.setDrawColor(dimColor);
  doc.setTextColor(dimColor);
  doc.setFontSize(8);
  const wLineY = imgY - 4;
  doc.line(imgX, wLineY, imgX + imgW, wLineY);
  doc.line(imgX, wLineY - 1.2, imgX, wLineY + 1.2);
  doc.line(imgX + imgW, wLineY - 1.2, imgX + imgW, wLineY + 1.2);
  doc.text(formatLength(wall.width, unit), imgX + imgW / 2, wLineY - 1.6, {
    align: "center",
  });

  // Height annotation — mirrored on the right edge, rotated label.
  const hLineX = imgX + imgW + 4;
  doc.line(hLineX, imgY, hLineX, imgY + imgH);
  doc.line(hLineX - 1.2, imgY, hLineX + 1.2, imgY);
  doc.line(hLineX - 1.2, imgY + imgH, hLineX + 1.2, imgY + imgH);
  doc.text(formatLength(wall.height, unit), hLineX + 1.6, imgY + imgH / 2, {
    align: "center",
    angle: -90,
  });

  // Footer — print scale of the embedded wall image on this A4 page.
  const scaleDenom = Math.max(1, Math.round((wall.width * 10) / imgW));
  doc.setFontSize(8);
  doc.setTextColor(150);
  doc.text(`Scale 1 : ${scaleDenom}`, margin, pageH - margin + 8);
  // Clickable site link, right-aligned.
  const site = "opendigitalgallery.com";
  const siteW = doc.getTextWidth(site);
  doc.textWithLink(site, pageW - margin - siteW, pageH - margin + 8, {
    url: "https://opendigitalgallery.com",
  });

  doc.save(fileName);
}
