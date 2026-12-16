"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GA_ID, onOpenConsentPreferences, saveConsent, useConsent } from "@/lib/consent";

// Cookie consent, kept light: a small card in the bottom-left corner that
// doesn't block the page, with accept and reject equally one click away.
// "Tercihler" (and the footer's "Gizlilik tercihlerin") opens the full
// dialog. Google Analytics loads only once the visitor allows it.

export default function ConsentManager() {
  const consent = useConsent();
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => onOpenConsentPreferences(() => setDialogOpen(true)), []);

  const decided = consent !== "pending" && consent !== null;
  const analytics = decided && consent.analytics;

  return (
    <>
      {analytics && <GoogleAnalytics gaId={GA_ID} />}
      {consent === null && !dialogOpen && <ConsentBanner onPreferences={() => setDialogOpen(true)} />}
      {dialogOpen && (
        <ConsentDialog
          initialAnalytics={decided ? consent.analytics : false}
          onClose={() => setDialogOpen(false)}
        />
      )}
    </>
  );
}

/* --------------------------------- banner ---------------------------------- */

function ConsentBanner({ onPreferences }: { onPreferences: () => void }) {
  return (
    <div
      role="region"
      aria-label="Çerez izni"
      // Phones: leave room on the right for the help button.
      className="fixed bottom-4 left-4 right-[76px] md:right-auto md:bottom-6 md:left-6 md:w-[400px] z-40 rounded-[20px] bg-white p-5 text-text shadow-[0_2px_8px_rgba(0,0,0,0.06),0_24px_56px_-12px_rgba(0,0,0,0.25)]"
    >
      <p className="text-[14px] leading-relaxed text-text/80">
        İzin verirsen, siteyi geliştirmek için hangi sayfaların ziyaret edildiğini Google Analytics çerezleriyle ölçeriz.{" "}
        <Link href="/privacy" className="underline decoration-text/25 underline-offset-4 hover:decoration-text">
          Gizlilik politikası
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => saveConsent({ analytics: true })} className="btn-pill btn-accent h-10 px-5 text-[14px]">
          Kabul et
        </button>
        <button type="button" onClick={() => saveConsent({ analytics: false })} className="btn-pill btn-outline h-10 px-5 text-[14px]">
          Reddet
        </button>
        <button
          type="button"
          onClick={onPreferences}
          className="ml-1 text-[14px] text-text/65 underline decoration-text/25 underline-offset-4 hover:text-text hover:decoration-text"
        >
          Tercihler
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- dialog ---------------------------------- */

const CATEGORIES = [
  {
    key: "necessary",
    title: "Zorunlu çerezler",
    desc: "Sitenin çalışması için gerekir; örneğin çerez tercihin ve duvar tasarlayıcıdaki çalışman tarayıcında saklanır. Kapatılamaz.",
  },
  {
    key: "analytics",
    title: "Analitik çerezler",
    desc: "Google Analytics ile hangi sayfaların ne kadar ziyaret edildiğini ölçeriz. Siteyi bu bilgilerle geliştiriyoruz.",
  },
] as const;

function ConsentDialog({ initialAnalytics, onClose }: { initialAnalytics: boolean; onClose: () => void }) {
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [expanded, setExpanded] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);

  // Focus the dialog, lock the page scroll, close on Escape; give focus back
  // to where it was on close.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [onClose]);

  const save = (value: boolean) => {
    saveConsent({ analytics: value });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-6" onClick={onClose}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consent-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92dvh] w-full sm:max-w-[640px] flex-col overflow-hidden rounded-t-[24px] sm:rounded-[24px] bg-white text-text outline-none"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-text/60 hover:bg-card hover:text-text transition-colors"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>

        <div className="overflow-y-auto px-6 pt-8 pb-6 md:px-8">
          <h2 id="consent-title" className="text-[24px] font-medium tracking-[-0.02em]">
            Çerez tercihlerin
          </h2>
          <p className="mt-2 max-w-[480px] text-[15px] leading-relaxed text-text/75">
            Sitemiz iki tür çerez kullanır. Hangilerine izin vereceğini aşağıdan seçebilirsin; tercihini istediğin zaman sayfanın en altındaki
            &quot;Gizlilik tercihlerin&quot; bağlantısından değiştirebilirsin.{" "}
            <Link href="/privacy" onClick={onClose} className="text-accent underline-offset-4 hover:underline">
              Gizlilik politikası
            </Link>
          </p>
          <button type="button" onClick={() => save(true)} className="mt-5 btn-pill btn-accent h-11 px-6 text-[15px]">
            Tümüne izin ver
          </button>

          <p className="mt-8 text-[15px] font-medium">Tercihlerini yönet</p>
          <ul className="mt-2 divide-y divide-black/[0.07] border-b border-black/[0.07]">
            {CATEGORIES.map((c) => {
              const open = expanded === c.key;
              return (
                <li key={c.key} className="py-3.5">
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setExpanded(open ? null : c.key)}
                      aria-expanded={open}
                      className="flex items-center gap-3 text-left text-[15px]"
                    >
                      <span aria-hidden="true" className="w-3 text-text/60">
                        {open ? "−" : "+"}
                      </span>
                      {c.title}
                    </button>
                    {c.key === "necessary" ? (
                      <span className="text-[13px] font-medium text-accent">Her zaman açık</span>
                    ) : (
                      <Switch checked={analytics} onChange={setAnalytics} label={c.title} />
                    )}
                  </div>
                  {open && <p className="mt-2 pl-6 text-[14px] leading-relaxed text-text/70">{c.desc}</p>}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex gap-3 border-t border-black/[0.07] px-6 py-4 md:px-8">
          <button type="button" onClick={() => save(false)} className="btn-pill btn-outline h-11 px-6 text-[15px]">
            Tümünü reddet
          </button>
          <button type="button" onClick={() => save(analytics)} className="btn-pill btn-outline h-11 flex-1 text-[15px]">
            Seçimlerimi kaydet
          </button>
        </div>
      </div>
    </div>
  );
}

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? "bg-accent" : "bg-black/20"}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : ""}`}
      />
    </button>
  );
}
