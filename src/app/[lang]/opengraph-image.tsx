import { ImageResponse } from "next/og";

export const alt = "opendigitalgallery — Galeri duvarları için seçilmiş posterler";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width="220"
          height="246"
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
            marginTop: 56,
            fontSize: 64,
            fontWeight: 700,
            color: "#0a0a0a",
            letterSpacing: "-0.02em",
          }}
        >
          opendigitalgallery
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 36,
            color: "#525252",
          }}
        >
          Galeri duvarları için seçilmiş posterler
        </div>
      </div>
    ),
    { ...size }
  );
}
