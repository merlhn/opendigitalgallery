"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/icons";

// Bottom-right help button on every page but the wall designer (where it
// would sit on the work area). It opens a small panel: WhatsApp (with the
// page the visitor wrote from), email, and a few short answers. No third
// party: nothing loads until the visitor clicks a link.
//
// The answers repeat only what the site says everywhere; delivery times and
// the 24-hour digital claim stay on product pages.

const FAQ = [
  {
    q: "Nasıl sipariş veririm?",
    a: "Ürün sayfasında seçimini yap ve “Sipariş için iletişime geç” butonuyla WhatsApp'tan ilet. Fiyat ve kargo seçeneklerini sana oradan iletelim.",
  },
  {
    q: "Hangi çerçeveler var?",
    a: "Meşe, ceviz, huş ya da siyah ahşap çerçeve. Önde cam yerine yansıma yapmayan dayanıklı plastik koruma paneli kullanılır.",
  },
  {
    q: "Kargoda hasar görürse ne olur?",
    a: "Fotoğrafıyla bize bildirmen yeterli; yenisini göndermeyi garanti ediyoruz.",
  },
];

const HIDDEN_ON = ["/app"];

export default function SupportWidget() {
  const pathname = usePathname();
  // The page the panel was opened on: moving to another page closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);
  const root = useRef<HTMLDivElement | null>(null);

  // Close on Escape and on a click outside the widget.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  if (HIDDEN_ON.includes(pathname)) return null;

  // Built on click, so the message carries the page the visitor is on.
  const pageUrl = () => `${window.location.origin}${pathname}`;
  const openWhatsApp = () => {
    window.open(
      whatsappLink(`Merhaba, bir sorum var.\n\nSayfa: ${pageUrl()}`),
      "_blank",
      "noopener,noreferrer",
    );
  };
  const openEmail = () => {
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Soru")}&body=${encodeURIComponent(
      `Merhaba,\n\n\n\nSayfa: ${pageUrl()}`,
    )}`;
  };

  return (
    <div ref={root} className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end">
      {open && (
        <div
          id="support-panel"
          role="dialog"
          aria-label="Yardım"
          className="mb-3 w-[min(340px,calc(100vw-32px))] max-h-[calc(100dvh-120px)] overflow-y-auto rounded-[20px] bg-white text-text shadow-[0_2px_8px_rgba(0,0,0,0.06),0_24px_56px_-12px_rgba(0,0,0,0.25)]"
        >
          <div className="flex items-start justify-between gap-4 px-5 pt-5">
            <div>
              <p className="text-[18px] font-medium tracking-[-0.02em]">Nasıl yardımcı olabiliriz?</p>
              <p className="mt-1 text-[14px] text-text/65">Sorunu yaz, buradan cevaplayalım.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Kapat"
              className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-text/60 hover:bg-card hover:text-text transition-colors"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-2 px-5">
            <button type="button" onClick={openWhatsApp} className="btn-pill btn-accent h-12 w-full gap-2 text-[15px]">
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
              WhatsApp&apos;tan yaz
            </button>
            <button type="button" onClick={openEmail} className="btn-pill btn-outline h-12 w-full gap-2 text-[15px]">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              E-posta gönder
            </button>
          </div>

          <div className="mt-5 border-t border-black/[0.07] px-5 pb-3 pt-4">
            <p className="text-[13px] text-text/55">Sık sorulanlar</p>
            <ul className="mt-1">
              {FAQ.map(({ q, a }) => (
                <li key={q}>
                  <details className="faq group">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 py-2.5 text-[14px] font-medium">
                      {q}
                      <svg viewBox="0 0 16 16" className="faq-chevron h-3.5 w-3.5 shrink-0 text-accent transition-transform" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.5 6l4.5 4.5L12.5 6" />
                      </svg>
                    </summary>
                    <p className="pb-3 text-[14px] leading-relaxed text-text/70">{a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="support-panel"
        aria-label={open ? "Yardımı kapat" : "Yardım"}
        className="inline-flex h-12 w-12 md:h-[52px] md:w-auto items-center justify-center gap-2 rounded-full bg-accent md:px-5 text-[15px] font-medium text-white shadow-[0_10px_28px_-8px_rgba(31,75,255,0.55)] transition-colors hover:bg-accent-hover"
      >
        {open ? (
          <svg viewBox="0 0 16 16" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12Z" />
          </svg>
        )}
        {/* Phones get the round icon only, so it covers less of the page. */}
        <span className="hidden md:inline">Yardım</span>
      </button>
    </div>
  );
}
