import { ImageResponse } from "next/og";
import { LAYOUTS } from "@/lib/layouts";

export const alt =
  "Gallery wall layouts — 8 templates you can copy on opendigitalgallery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SLUG_ORDER = [
  "tight-grid-2x3",
  "tight-grid-3x3",
  "salon-style",
  "asymmetric-anchor",
  "spotlight",
  "horizontal-triptych",
  "two-line-stagger",
  "single-line-ascending",
];

const TILE_W = 260;
const TILE_H = 163;

type Rect = {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
};

function rectsForSlug(slug: string): Rect[] {
  const seed = LAYOUTS[slug];
  if (!seed) return [];
  const rects: Rect[] = [];
  for (const it of seed.items) {
    const off = it.frameWidth + it.matWidth;
    const outerX = it.x - off;
    const outerY = it.y - off;
    const outerW = it.width + 2 * off;
    const outerH = it.height + 2 * off;
    rects.push({
      x: outerX,
      y: outerY,
      w: outerW,
      h: outerH,
      fill: it.frameColor,
    });
    rects.push({
      x: outerX + it.frameWidth,
      y: outerY + it.frameWidth,
      w: outerW - 2 * it.frameWidth,
      h: outerH - 2 * it.frameWidth,
      fill: it.matColor,
    });
  }
  return rects;
}

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          padding: "48px 56px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg
            width="44"
            height="49"
            viewBox="0 0 426 476"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M243.808 178.03C254.962 156.288 286.038 156.288 297.192 178.03L382.751 344.806C392.993 364.77 378.496 388.5 356.059 388.5H184.941C162.504 388.5 148.007 364.77 158.249 344.806L243.808 178.03Z"
              fill="#FFC700"
            />
            <path
              d="M18 30V358.291C18 388.747 58.1336 399.823 73.754 373.677L269.885 45.3862C281.832 25.3895 267.424 0 244.131 0H48C31.4315 0 18 13.4314 18 30Z"
              fill="#1E32C9"
            />
            <path
              d="M187.483 389H48.2472C26.017 389 11.5084 365.667 21.3418 345.73L183.611 16.7297C188.664 6.48597 199.095 0 210.517 0H349.753C371.983 0 386.492 23.3332 376.658 43.2703L214.389 372.27C209.336 382.514 198.905 389 187.483 389Z"
              fill="#F61C10"
            />
          </svg>
          <div
            style={{
              marginLeft: 14,
              fontSize: 26,
              fontWeight: 700,
              color: "#0a0a0a",
              letterSpacing: "-0.02em",
            }}
          >
            opendigitalgallery
          </div>
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 60,
            fontWeight: 700,
            color: "#0a0a0a",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            display: "flex",
          }}
        >
          Gallery wall layouts
        </div>
        <div
          style={{
            marginTop: 10,
            fontSize: 24,
            color: "#525252",
            display: "flex",
          }}
        >
          8 templates you can copy · 400 × 250 cm wall
        </div>
        <div
          style={{
            marginTop: 26,
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          {SLUG_ORDER.map((slug, i) => {
            const rects = rectsForSlug(slug);
            const isLastCol = i % 4 === 3;
            const isFirstRow = i < 4;
            return (
              <div
                key={slug}
                style={{
                  width: TILE_W,
                  height: TILE_H,
                  marginRight: isLastCol ? 0 : 16,
                  marginBottom: isFirstRow ? 16 : 0,
                  border: "1px solid #E5E5E5",
                  background: "#ffffff",
                  display: "flex",
                }}
              >
                <svg
                  width={TILE_W}
                  height={TILE_H}
                  viewBox="0 0 400 250"
                  preserveAspectRatio="xMidYMid meet"
                >
                  {rects.map((r, j) => (
                    <rect
                      key={j}
                      x={r.x}
                      y={r.y}
                      width={r.w}
                      height={r.h}
                      fill={r.fill}
                    />
                  ))}
                </svg>
              </div>
            );
          })}
        </div>
      </div>
    ),
    { ...size }
  );
}
