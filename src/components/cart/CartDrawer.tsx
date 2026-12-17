"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useT } from "@/lib/settings";
import { localePath } from "@/lib/i18n";
import { getPoster, localizedPoster, posterImage } from "@/lib/posters";
import { removeFromCart, setCartQty, useCart, type CartItem } from "@/lib/cart";
import { whatsappLink } from "@/lib/contact";
import { cartHandoffQuery } from "@/lib/posterHandoff";
import { frameFinish } from "@/app/[lang]/posters/[slug]/frameFinish";
import { priceLabel } from "@/lib/frames";
import { DIGITAL_PRICE } from "@/lib/printPrices";
import { WhatsAppIcon } from "@/components/icons";

const SITE = "https://opendigitalgallery.com";

const TYPE_ORDER_LABEL: Record<CartItem["type"], string> = {
  digital: "Dijital lisans",
  print: "Baskı",
  framed: "Çerçeveli baskı",
};

// A line's size and unit price: the digital price, or the print or framed
// price at its size. Print lines added before sizes were sold have none.
function lineSize(it: CartItem) {
  if (it.type === "digital" || !it.size) return undefined;
  return getPoster(it.slug)?.sizes.find((s) => s.code === it.size);
}
function unitPrice(it: CartItem): number | undefined {
  if (it.type === "digital") return DIGITAL_PRICE;
  const size = lineSize(it);
  return size && (it.type === "framed" ? size.framedPrice : size.price);
}

// The cart's last step: every line in one WhatsApp message, with its size,
// price and a link to the poster so the order can be checked at a glance.
function orderMessage(items: CartItem[], locale: "tr"): string {
  const lines = ["Merhaba,", "", "Sepetimdeki posterleri sipariş etmek istiyorum:", ""];
  let total = 0;
  items.forEach((it, i) => {
    const poster = getPoster(it.slug);
    if (!poster) return;
    const title = localizedPoster(poster, locale).title;
    const size = lineSize(it);
    const frame = it.type === "framed" && it.frameColor ? ` (${frameFinish(it.frameColor)?.name ?? it.frameColor} çerçeve)` : "";
    const unit = unitPrice(it);
    if (unit) total += unit * it.qty;
    lines.push(
      `${i + 1}. ${title} — ${TYPE_ORDER_LABEL[it.type]}${size ? `, ${size.label}` : ""}${frame} × ${it.qty}${unit ? ` — ${priceLabel(unit * it.qty)}` : ""}`,
    );
    lines.push(`   ${SITE}${localePath(locale, `/posters/${it.slug}`)}`);
  });
  if (total > 0) lines.push("", `Toplam: ${priceLabel(total)}`);
  if (items.some((it) => it.type !== "digital" && !lineSize(it))) {
    lines.push("", "Boyutu belirtilmeyen ürünler için boyut seçeneklerini paylaşır mısınız?");
  }
  if (items.some((it) => it.type !== "digital")) lines.push("", "Kargo ve teslim bilgisini iletebilir misiniz?");
  lines.push("", "Teşekkürler.");
  return lines.join("\n");
}

// Side panel opened from the header's cart button: the chosen posters, then
// "Duvarında gör" (all of them on one wall in the designer) and the order
// itself, sent as a WhatsApp message.
export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  const locale = useLocale();
  const items = useCart();
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const lines = items.filter((it) => getPoster(it.slug));
  const count = lines.reduce((n, it) => n + it.qty, 0);
  const total = lines.reduce((sum, it) => sum + (unitPrice(it) ?? 0) * it.qty, 0);
  const designerHref = `${localePath(locale, "/app")}${cartHandoffQuery(
    lines.map((it) => ({ slug: it.slug, frameColor: it.type === "framed" ? it.frameColor : undefined })),
  )}`;

  return (
    <div
      className={`fixed inset-0 z-[60] transition-[visibility] duration-300 ${open ? "visible" : "invisible delay-0"}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/35 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t("cartTitle")}
        tabIndex={-1}
        className={`absolute right-0 top-0 h-[100dvh] w-full sm:w-[440px] bg-white flex flex-col outline-none shadow-[-24px_0_60px_-24px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between h-16 md:h-20 px-5 md:px-6 border-b border-black/[0.07] shrink-0">
          <p className="text-[20px] font-medium tracking-[-0.02em]">
            {t("cartTitle")}
            {count > 0 && <span className="ml-2 text-[15px] text-text/50">{t("cartItemCount").replace("{n}", String(count))}</span>}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("cartClose")}
            className="h-10 w-10 grid place-items-center rounded-full hover:bg-text/5 transition-colors"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
            <CartIcon className="h-10 w-10 text-accent" />
            <p className="mt-4 text-[18px] font-medium">{t("cartEmpty")}</p>
            <p className="mt-2 text-[14px] leading-[1.5] text-text/65 max-w-[300px]">{t("cartEmptyBody")}</p>
            <Link href={localePath(locale, "/posters")} onClick={onClose} className="mt-6 btn-pill btn-accent h-11 px-8 text-[15px]">
              {t("cartBrowse")}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 md:px-6 divide-y divide-black/[0.07]">
              {items.map((it, i) => {
                const poster = getPoster(it.slug);
                if (!poster) return null;
                const text = localizedPoster(poster, locale);
                const href = localePath(locale, `/posters/${it.slug}`);
                const typeKey = it.type === "digital" ? "cartTypeDigital" : it.type === "print" ? "cartTypePrint" : "cartTypeFramed";
                const frame = it.type === "framed" && it.frameColor ? frameFinish(it.frameColor) : undefined;
                const size = lineSize(it);
                const unit = unitPrice(it);
                return (
                  <li key={`${it.slug}-${it.type}-${it.size ?? ""}-${it.frameColor ?? ""}`} className="flex gap-4 py-5">
                    <Link href={href} onClick={onClose} className="shrink-0 w-[84px] h-[104px] rounded-[10px] bg-card grid place-items-center">
                      <CartThumb slug={it.slug} aspect={poster.digitalPixels.width / poster.digitalPixels.height} frameHex={frame?.hex} />
                    </Link>
                    <div className="min-w-0 flex-1 flex flex-col py-0.5">
                      <div className="flex items-start justify-between gap-3">
                        <Link href={href} onClick={onClose} className="text-[15px] font-medium leading-snug hover:text-accent transition-colors line-clamp-2">
                          {text.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(i)}
                          aria-label={`${t("cartRemove")}: ${text.title}`}
                          className="-mr-2 -mt-1 h-8 w-8 shrink-0 grid place-items-center rounded-full text-text/50 hover:text-text hover:bg-text/5 transition-colors"
                        >
                          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
                            <path d="M5 5l10 10M15 5L5 15" />
                          </svg>
                        </button>
                      </div>
                      <p className="mt-0.5 text-[13px] text-text/60">
                        {t(typeKey)}
                        {size && ` · ${size.label}`}
                        {frame && ` · ${frame.name}`}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-3">
                      <div className="inline-flex items-center h-8 rounded-full border border-black/[0.12] text-text/80">
                        <button
                          type="button"
                          onClick={() => setCartQty(i, it.qty - 1)}
                          aria-label={t("cartDecrease")}
                          className="h-8 w-8 grid place-items-center rounded-full hover:bg-text/5 hover:text-text transition-colors"
                        >
                          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
                            <path d="M3.5 8h9" />
                          </svg>
                        </button>
                        <span className="min-w-5 text-center text-[13px] font-medium text-text tabular-nums" aria-live="polite">{it.qty}</span>
                        <button
                          type="button"
                          onClick={() => setCartQty(i, it.qty + 1)}
                          aria-label={t("cartIncrease")}
                          className="h-8 w-8 grid place-items-center rounded-full hover:bg-text/5 hover:text-text transition-colors"
                        >
                          <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
                            <path d="M3.5 8h9M8 3.5v9" />
                          </svg>
                        </button>
                      </div>
                      {unit && <p className="text-[15px] font-medium tabular-nums">{priceLabel(unit * it.qty)}</p>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="shrink-0 border-t border-black/[0.07] px-5 md:px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {total > 0 && (
                <p className="mb-3 flex items-baseline justify-between text-[17px] font-medium">
                  {t("cartTotal")}
                  <span className="tabular-nums">{priceLabel(total)}</span>
                </p>
              )}
              <p className="text-[13px] leading-[1.5] text-text/65">{t("cartNote")}</p>
              <div className="mt-4 grid gap-2">
                <a
                  href={whatsappLink(orderMessage(lines, locale))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-accent h-[52px] w-full px-4 text-[16px] font-normal gap-2"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                  {t("cartOrder")}
                </a>
                {/* Opens the wall designer in a new tab. It needs a tablet
                    or desktop screen, so phones don't get it in the cart. */}
                <div className="hidden md:block">
                <a
                  href={designerHref}
                  target="_blank"
                  rel="noopener"
                  className="btn-pill btn-outline h-[52px] w-full px-4 text-[16px] font-normal gap-2"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="1.5" />
                    <rect x="8" y="6.5" width="8" height="11" />
                  </svg>
                  {t("cartSeeOnWall")}
                </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// The poster at its own proportions on a card, the way the catalog shows
// it; a framed line gets a thin border in the frame colour.
function CartThumb({ slug, aspect, frameHex }: { slug: string; aspect: number; frameHex?: string }) {
  const maxW = 58;
  const maxH = 78;
  const h = Math.min(maxH, maxW / aspect);
  const w = h * aspect;
  return (
    <span
      className="relative block shadow-[0_2px_6px_rgba(0,0,0,0.14)]"
      style={{ width: w, height: h, padding: frameHex ? 2 : 0, background: frameHex ?? "transparent" }}
    >
      <span className="relative block h-full w-full">
        <Image src={posterImage(slug, "tile")} alt="" fill sizes="64px" className="object-cover" />
      </span>
    </span>
  );
}

// Shopping bag outline, as in the header.
export function CartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
      <path d="M9 10V7a3 3 0 0 1 6 0v3" />
    </svg>
  );
}
