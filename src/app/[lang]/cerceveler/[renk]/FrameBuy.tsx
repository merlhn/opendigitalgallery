"use client";

import { useEffect, useState } from "react";
import { VARIANT_PARAM } from "@/lib/merchantSchema";
import Image from "next/image";
import Link from "next/link";
import EstimatedDelivery from "@/components/EstimatedDelivery";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/contact";
import { FRAMES, FRAME_DESCRIPTION, FRAME_SIZES, priceLabel, sizeLabel, type FrameProduct } from "@/lib/frames";

const SITE = "https://opendigitalgallery.com";

// Option pills, as on the poster page.
function pillClass(active: boolean): string {
  return `h-9 rounded-full px-3 sm:px-4 text-[13px] sm:text-[14px] font-medium whitespace-nowrap transition-colors inline-flex items-center justify-center gap-2 ${
    active ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
  }`;
}

// Photos: a square stage and a strip of thumbnails. The empty-frame shot is
// on white, so it is multiplied onto the grey card and the white drops out;
// the room shots fill the square.
export function FrameGallery({ frame }: { frame: FrameProduct }) {
  // Opens on the second shot, the corner up close; the empty frame and the
  // frame on a wall are a tap away.
  const [active, setActive] = useState(1);
  const main = frame.photos[active];
  return (
    <div>
      <div className="relative aspect-square rounded-[16px] bg-card overflow-hidden">
        <Image
          key={main.file}
          src={main.file}
          alt={main.alt}
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className={main.cutout ? "object-contain mix-blend-multiply p-[10%]" : "object-cover"}
        />
      </div>
      <ul className="mt-3 flex justify-center gap-2" aria-label="Fotoğraflar">
        {frame.photos.map((p, i) => (
          <li key={p.file}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`relative block h-16 w-16 md:h-20 md:w-20 rounded-[10px] bg-card overflow-hidden ring-2 ring-offset-2 transition ${
                i === active ? "ring-text" : "ring-transparent hover:ring-black/15"
              }`}
            >
              <Image src={p.file} alt={p.alt} fill sizes="80px" className={p.cutout ? "object-contain mix-blend-multiply p-1.5" : "object-cover"} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Colour, size and price, then the order itself over WhatsApp (the site
// takes orders there; the message carries colour, size, price and link).
export function FrameOptions({ frame }: { frame: FrameProduct }) {
  const [sizeIndex, setSizeIndex] = useState(3); // 50 × 70, the common poster size
  // A link from a shopping listing names its size (?boyut=30x40): open with it picked.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get(VARIANT_PARAM.size);
    const at = FRAME_SIZES.findIndex((s) => `${s.w}x${s.h}` === wanted);
    if (at >= 0) setSizeIndex(at);
  }, []);
  const size = FRAME_SIZES[sizeIndex];
  const message = [
    "Merhaba,",
    "",
    `${frame.name} ahşap çerçeve sipariş etmek istiyorum:`,
    `Boyut: ${sizeLabel(size)}`,
    `Fiyat: ${priceLabel(size.price)}`,
    `${SITE}/cerceveler/${frame.slug}`,
    "",
    "Teşekkürler.",
  ].join("\n");

  return (
    <aside>
      <h1 className="display text-[39px] md:text-[47px] leading-[1]">{frame.name} ahşap çerçeve</h1>
      <p className="mt-3 text-[16px] leading-[1.6] text-text/80">
        {frame.lead} {FRAME_DESCRIPTION}
      </p>
      <p className="mt-5 text-[28px] font-medium tracking-[-0.02em] tabular-nums" aria-live="polite">
        {priceLabel(size.price)}
      </p>

      <p className="mt-6 text-[18px]">Renk</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {FRAMES.map((f) => (
          <Link key={f.slug} href={`/cerceveler/${f.slug}`} aria-current={f.slug === frame.slug ? "page" : undefined} className={pillClass(f.slug === frame.slug)}>
            <span
              aria-hidden="true"
              className={`h-3.5 w-3.5 shrink-0 rounded-full ring-1 ${f.slug === frame.slug ? "ring-white/50" : "ring-black/15"}`}
              style={{ background: f.hex }}
            />
            {f.name}
          </Link>
        ))}
      </div>

      <p className="mt-6 text-[18px]">Boyut (cm)</p>
      {/* Every size in one row, as on the poster pages. */}
      <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
        {FRAME_SIZES.map((s, i) => (
          <button
            key={sizeLabel(s)}
            type="button"
            onClick={() => setSizeIndex(i)}
            aria-pressed={i === sizeIndex}
            aria-label={`${sizeLabel(s)}, ${priceLabel(s.price)}`}
            className={`rounded-[12px] px-1 py-2.5 text-center transition-colors ${
              i === sizeIndex ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
            }`}
          >
            <span className="block text-[13px] sm:text-[14px] font-medium whitespace-nowrap">{s.w} × {s.h}</span>
            <span className={`block text-[11px] sm:text-[12px] tabular-nums whitespace-nowrap ${i === sizeIndex ? "text-white/70" : "text-text/60"}`}>{priceLabel(s.price)}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-[13px] text-text/60">Ahşap çerçeveler sana özel, seçtiğin boyutta yapılır.</p>

      <EstimatedDelivery className="mt-5" />

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener"
        className="mt-6 btn-pill btn-accent h-[52px] w-full px-4 text-[16px] font-normal gap-2"
      >
        <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
        WhatsApp&apos;tan sipariş ver
      </a>
    </aside>
  );
}
