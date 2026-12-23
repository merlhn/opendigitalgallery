"use client";

import { useId, useState } from "react";
import Link from "next/link";

type Status = "idle" | "sending" | "done";

const ERRORS = {
  invalid: "E-posta adresini kontrol eder misin? Örnek: ad@ornek.com",
  consent: "Kaydolmak için e-posta iznini işaretlemen gerekiyor.",
  failed: "Kaydın tamamlanamadı. Birazdan yeniden dener misin?",
} as const;

// One @, a dot in the domain, no spaces.
function isEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

// The footer's newsletter sign-up, on the red band: one line, the address
// field with its button in a pill, and the e-mail permission under it.
// Sign-ups go to /api/newsletter, which stores them in the odg-newsletter
// D1 database; the confirmation shows only after it answers that the
// address is saved.
export default function NewsletterSignup() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<keyof typeof ERRORS | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!isEmail(email.trim())) return setError("invalid");
    if (!consent) return setError("consent");
    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consent: true }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("failed");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="text-[16px] md:text-[18px] leading-[1.5]">
        <p>Kaydın yapıldı. Teşekkürler!</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={`${id}-email`} className="block text-[15px] md:text-[18px] text-white/85">
        Yeni posterler ve indirimler e-postana gelsin.
      </label>
      <div className="mt-3 flex items-center gap-2 rounded-full bg-white/10 pl-6 md:pl-8 pr-2 py-2 min-h-16 focus-within:outline focus-within:outline-2 focus-within:outline-white/50">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="E-posta adresin"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error === "invalid"}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-w-0 flex-1 bg-transparent text-[16px] md:text-[18px] text-white placeholder:text-white/55 outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-pill btn-accent h-[42px] px-6 md:px-10 text-[15px] font-normal shrink-0"
        >
          Kaydol
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2.5 text-[13px] md:text-[14px] leading-[1.5] text-white/75 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-[3px] h-4 w-4 shrink-0 accent-white"
        />
        <span>
          Kampanya ve duyuru e-postaları almayı kabul ediyorum.{" "}
          <Link href="/kvkk-aydinlatma-metni" className="underline underline-offset-2 hover:text-white">
            KVKK Aydınlatma Metni
          </Link>
        </span>
      </label>
      <p id={`${id}-error`} role="alert" className={`mt-2 text-[14px] ${error ? "" : "hidden"}`}>
        {error ? ERRORS[error] : ""}
      </p>
    </form>
  );
}
