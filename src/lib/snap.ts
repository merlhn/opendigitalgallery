// Smart-guide snapping for drag operations.
// All inputs/outputs are in wall cm coordinates.

export type Box = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type Guide = {
  axis: "x" | "y"; // "x" = vertical line at a given x, "y" = horizontal line at a given y
  at: number; // cm coordinate of the line
  from: number; // cm on the perpendicular axis (line span start)
  to: number; // cm on the perpendicular axis (line span end)
};

export type SpacingLabel = {
  axis: "h" | "v"; // "h" = horizontal gap (arrow ↔), "v" = vertical gap (arrow ↕)
  cm: number; // gap distance in cm
  // Arrow segment endpoints in cm
  startX: number;
  startY: number;
  endX: number;
  endY: number;
};

export type SnapResult = {
  x: number;
  y: number;
  guides: Guide[];
  labels: SpacingLabel[];
};

const DEFAULT_THRESHOLD_CM = 1.5;

type EdgeKey = "min" | "mid" | "max";

function xEdges(b: Box): Array<{ k: EdgeKey; v: number }> {
  return [
    { k: "min", v: b.x },
    { k: "mid", v: b.x + b.width / 2 },
    { k: "max", v: b.x + b.width },
  ];
}
function yEdges(b: Box): Array<{ k: EdgeKey; v: number }> {
  return [
    { k: "min", v: b.y },
    { k: "mid", v: b.y + b.height / 2 },
    { k: "max", v: b.y + b.height },
  ];
}

export function computeSnap(
  candidate: Box,
  others: Box[],
  wall: { width: number; height: number },
  threshold: number = DEFAULT_THRESHOLD_CM
): SnapResult {
  const wallBox: Box = { x: 0, y: 0, width: wall.width, height: wall.height };
  const targets = [...others, wallBox];

  // Best snap on each axis
  let bestDX: number | null = null;
  let bestSnapX: { at: number; sourceBox: Box } | null = null;
  for (const o of targets) {
    for (const ce of xEdges(candidate)) {
      for (const oe of xEdges(o)) {
        const d = oe.v - ce.v;
        if (Math.abs(d) >= threshold) continue;
        if (bestDX === null || Math.abs(d) < Math.abs(bestDX)) {
          bestDX = d;
          bestSnapX = { at: oe.v, sourceBox: o };
        }
      }
    }
  }

  let bestDY: number | null = null;
  let bestSnapY: { at: number; sourceBox: Box } | null = null;
  for (const o of targets) {
    for (const ce of yEdges(candidate)) {
      for (const oe of yEdges(o)) {
        const d = oe.v - ce.v;
        if (Math.abs(d) >= threshold) continue;
        if (bestDY === null || Math.abs(d) < Math.abs(bestDY)) {
          bestDY = d;
          bestSnapY = { at: oe.v, sourceBox: o };
        }
      }
    }
  }

  const snappedX = candidate.x + (bestDX ?? 0);
  const snappedY = candidate.y + (bestDY ?? 0);
  const snapped: Box = { ...candidate, x: snappedX, y: snappedY };

  const guides: Guide[] = [];
  if (bestSnapX) {
    const minY = Math.min(snapped.y, bestSnapX.sourceBox.y);
    const maxY = Math.max(
      snapped.y + snapped.height,
      bestSnapX.sourceBox.y + bestSnapX.sourceBox.height
    );
    guides.push({ axis: "x", at: bestSnapX.at, from: minY, to: maxY });
  }
  if (bestSnapY) {
    const minX = Math.min(snapped.x, bestSnapY.sourceBox.x);
    const maxX = Math.max(
      snapped.x + snapped.width,
      bestSnapY.sourceBox.x + bestSnapY.sourceBox.width
    );
    guides.push({ axis: "y", at: bestSnapY.at, from: minX, to: maxX });
  }

  // Spacing labels: nearest neighbor on each side that overlaps perpendicular axis.
  const labels: SpacingLabel[] = [];
  const cTop = snapped.y;
  const cBottom = snapped.y + snapped.height;
  const cLeft = snapped.x;
  const cRight = snapped.x + snapped.width;

  // Horizontal neighbors (side-by-side: Y ranges overlap)
  const yOverlapping = others.filter((o) => {
    const top = Math.max(cTop, o.y);
    const bottom = Math.min(cBottom, o.y + o.height);
    return bottom > top;
  });
  const leftCandidates = yOverlapping.filter((o) => o.x + o.width <= cLeft + 0.0001);
  const rightCandidates = yOverlapping.filter((o) => o.x >= cRight - 0.0001);
  const left = leftCandidates.reduce<Box | null>(
    (best, o) =>
      best === null || o.x + o.width > best.x + best.width ? o : best,
    null
  );
  const right = rightCandidates.reduce<Box | null>(
    (best, o) => (best === null || o.x < best.x ? o : best),
    null
  );
  if (left) {
    const gap = cLeft - (left.x + left.width);
    if (gap > 0.5) {
      const yOverlapTop = Math.max(cTop, left.y);
      const yOverlapBottom = Math.min(cBottom, left.y + left.height);
      const cy = (yOverlapTop + yOverlapBottom) / 2;
      labels.push({
        axis: "h",
        cm: Math.round(gap),
        startX: left.x + left.width,
        startY: cy,
        endX: cLeft,
        endY: cy,
      });
    }
  }
  if (right) {
    const gap = right.x - cRight;
    if (gap > 0.5) {
      const yOverlapTop = Math.max(cTop, right.y);
      const yOverlapBottom = Math.min(cBottom, right.y + right.height);
      const cy = (yOverlapTop + yOverlapBottom) / 2;
      labels.push({
        axis: "h",
        cm: Math.round(gap),
        startX: cRight,
        startY: cy,
        endX: right.x,
        endY: cy,
      });
    }
  }

  // Vertical neighbors (stacked: X ranges overlap)
  const xOverlapping = others.filter((o) => {
    const lft = Math.max(cLeft, o.x);
    const rgt = Math.min(cRight, o.x + o.width);
    return rgt > lft;
  });
  const topCandidates = xOverlapping.filter((o) => o.y + o.height <= cTop + 0.0001);
  const bottomCandidates = xOverlapping.filter((o) => o.y >= cBottom - 0.0001);
  const top = topCandidates.reduce<Box | null>(
    (best, o) =>
      best === null || o.y + o.height > best.y + best.height ? o : best,
    null
  );
  const bottom = bottomCandidates.reduce<Box | null>(
    (best, o) => (best === null || o.y < best.y ? o : best),
    null
  );
  if (top) {
    const gap = cTop - (top.y + top.height);
    if (gap > 0.5) {
      const xOverlapLeft = Math.max(cLeft, top.x);
      const xOverlapRight = Math.min(cRight, top.x + top.width);
      const cx = (xOverlapLeft + xOverlapRight) / 2;
      labels.push({
        axis: "v",
        cm: Math.round(gap),
        startX: cx,
        startY: top.y + top.height,
        endX: cx,
        endY: cTop,
      });
    }
  }
  if (bottom) {
    const gap = bottom.y - cBottom;
    if (gap > 0.5) {
      const xOverlapLeft = Math.max(cLeft, bottom.x);
      const xOverlapRight = Math.min(cRight, bottom.x + bottom.width);
      const cx = (xOverlapLeft + xOverlapRight) / 2;
      labels.push({
        axis: "v",
        cm: Math.round(gap),
        startX: cx,
        startY: cBottom,
        endX: cx,
        endY: bottom.y,
      });
    }
  }

  return {
    x: snappedX,
    y: snappedY,
    guides,
    labels,
  };
}
