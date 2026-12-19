"use client";

import { useEffect, useState } from "react";
import { WallProvider } from "@/lib/store";
import { whatsappLink } from "@/lib/contact";
import { FRAMES } from "@/lib/frames";
import { PREP_DAYS, SHIPPING_DAYS } from "@/lib/productInfo";
import SiteHeader from "@/components/SiteHeader";
import RelatedPages from "@/components/seo/RelatedPages";
import Footer from "@/components/Footer";
import { SectionHeading, SplitHero, posterHero } from "@/components/marketing";
import { Chips, Field, FaqSection, inputClass } from "@/components/custom/formParts";
import {
  StepSendArt,
  StepPrepareArt,
  StepProduceArt,
  CameraIcon,
  PenIcon,
  TypeIcon,
  CalendarIcon,
  FileIcon,
  ArrowIcon,
} from "@/components/custom/flowArt";

// Custom request page (/ozel-istek): explains how a custom poster is made,
// then collects the request. There is no upload backend — the form turns the
// answers into a WhatsApp message to the order number, and the customer
// attaches their design file in that chat. Files never touch our servers.

const STEPS = [
  {
    Art: StepSendArt,
    title: "Tasarımını ve isteğini gönder",
    desc: "Formu doldur; WhatsApp açıldığında tasarım dosyanı sohbete ekle.",
  },
  {
    Art: StepPrepareArt,
    title: "Baskıya hazırlayalım",
    desc: "Dosyanı kontrol eder, boyut, çerçeve ve fiyat önerimizi WhatsApp'tan iletiriz.",
  },
  {
    Art: StepProduceArt,
    title: "Onayla, üretelim",
    desc: "Onayından sonra posterini senin için hazırlarız.",
  },
];

const KINDS = [
  { Icon: CameraIcon, title: "Kendi fotoğrafın", desc: "Bir anı, bir manzara ya da sevdiğin bir kare." },
  { Icon: PenIcon, title: "Çizim ve illüstrasyon", desc: "Dijital ya da elle yapılmış çizimlerin." },
  { Icon: TypeIcon, title: "Logo ve tipografi", desc: "Marka, alıntı ya da sevdiğin bir söz." },
  { Icon: CalendarIcon, title: "Özel gün tasarımı", desc: "İsim, tarih ya da harita içeren tasarımlar." },
];

// Example sizes (cm) for the resolution table and the file check, smallest first.
// The customer can ask for any size; these are not a list to pick from.
const SIZES = [
  { w: 20, h: 30 },
  { w: 30, h: 42 },
  { w: 40, h: 60 },
  { w: 50, h: 70 },
  { w: 60, h: 90 },
];
const PRINT_DPI = 150;
const cmToPx = (cm: number) => Math.round((cm / 2.54) * PRINT_DPI);

// Earliest selectable "needed by" date: making the order plus the slowest delivery in Turkey.
const MIN_LEAD_DAYS = PREP_DAYS + SHIPPING_DAYS.tr[1];

// Local calendar date `days` from today as YYYY-MM-DD (the <input type="date">
// value format). Built from local parts, not toISOString(), so the date
// doesn't shift by a day around midnight in UTC+ time zones.
function isoDateFromToday(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const KIND_OPTIONS = ["Fotoğraf", "Çizim / illüstrasyon", "Logo / tipografi", "Diğer"];
// Frames are wood only; colour is asked separately, once a frame is chosen.
const FRAME_WOOD = "Ahşap";
const FRAME_OPTIONS = [FRAME_WOOD, "Çerçevesiz", "Emin değilim"];
// The frames we sell (lib/frames.ts, the /cerceveler pages).
const FRAME_COLOR_SWATCH: Record<string, string> = Object.fromEntries(FRAMES.map((f) => [f.name, f.hex]));
const FRAME_COLOR_OPTIONS = [...Object.keys(FRAME_COLOR_SWATCH), "Emin değilim"];

const FAQ = [
  {
    q: "Özel isteğin fiyatı ne kadar?",
    a: "Fiyat tasarıma, boyuta ve çerçeveye göre değişir. İsteğini aldıktan sonra fiyat teklifimizi WhatsApp üzerinden iletiriz.",
  },
  {
    q: "Tasarım dosyam size nasıl ulaşıyor?",
    a: "Form, bilgilerini düzenli bir WhatsApp mesajına dönüştürür; dosyanı o sohbete sen eklersin. Sitemize hiçbir dosya yüklenmez.",
  },
  {
    q: "Hangi görselleri gönderebilirim?",
    a: "Kendi çektiğin fotoğrafları, kendi tasarımlarını ya da kullanım hakkına sahip olduğun görselleri gönderebilirsin.",
  },
  {
    q: "Dosyam baskı için yeterli mi?",
    a: "Formda dosyanı seçersen çözünürlüğüne göre hangi boyuta kadar net basılabileceğini hemen gösteririz. Emin olamazsan dosyanı yine de gönder; kontrol edip sana söyleriz.",
  },
];

export default function CustomRequest() {
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip">
        <SiteHeader />
        <main>
          <Intro />
          <Kinds />
          <Steps />
          <RequestForm />
          <FaqSection items={FAQ} />
          <RelatedPages
            links={[
              { href: "/fotografini-bastir", label: "Fotoğrafını çerçeveli bastır" },
              { href: "/cerceveler", label: "Poster çerçeveleri" },
              { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
              { href: "/hediye", label: "Hediye rehberi" },
              { href: "/isletmeler", label: "İşletmeler için poster ve tablo" },
              { href: "/posters", label: "Tüm posterler" },
            ]}
          />
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

/* ---------------------------------- intro ---------------------------------- */

function Intro() {
  return (
    <SplitHero
      eyebrow="Özel istek"
      title="Poster baskı: tasarımını istediğin boyutta bastır"
      titleClassName="text-[38px] md:text-[44px] lg:text-[56px] xl:text-[70px]"
      body="Tasarımını gönder, senin için üretelim. Kendi fotoğrafını, çizimini ya da aklındaki tasarımı bize ilet; baskıya hazırlayıp poster olarak basalım."
      cta={{ href: "#istek-formu", label: "İsteğini gönder" }}
      image={posterHero("sketch-of-manhattan")}
    />
  );
}

/* ---------------------------------- steps ---------------------------------- */

// The flow as three drawn cards (gift-guide card: white art panel on a
// neutral card), joined by arrows — down on phones, across on desktop.
function Steps() {
  return (
    <section className="pt-section">
      <SectionHeading title="Nasıl çalışır?" subtitle="Üç adımda tasarımından postere." />
      <ol className="mt-head site-container grid gap-4 md:grid-cols-3">
        {STEPS.map(({ Art, title, desc }, i) => (
          <li key={title} className="relative rounded-[20px] bg-card p-3 md:p-4 flex flex-col">
            <div className="rounded-[16px] bg-white aspect-[8/5] grid place-items-center px-4">
              <Art className="w-full max-w-[320px] h-auto" />
            </div>
            <div className="px-3 pt-5 pb-4 md:px-4">
              <h3 className="flex items-center gap-3 text-[20px] md:text-[21px] font-medium tracking-[-0.015em]">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-white text-[14px] font-semibold tabular-nums">
                  {i + 1}
                </span>
                {title}
              </h3>
              <p className="mt-2 text-[16px] leading-relaxed text-text/75">{desc}</p>
            </div>
            {i < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-accent shadow-[0_4px_14px_rgba(0,0,0,0.12)] left-1/2 -bottom-[26px] -translate-x-1/2 rotate-90 md:rotate-0 md:translate-x-0 md:left-auto md:bottom-auto md:-right-[26px] md:top-[calc(16px+(100%-32px)*0.3)]"
              >
                <ArrowIcon className="h-4 w-4" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------------------------- kinds ---------------------------------- */

function Kinds() {
  return (
    <section className="pt-section">
      <SectionHeading
        title="Neler üretebiliriz?"
        subtitle="Kişiye özel poster için kendi tasarımını, fotoğrafını ya da çizimini gönderirsin. İstediğin ölçüde basılır, istersen ahşap çerçeveyle hazırlanır. Fiyatı onayından önce WhatsApp'tan iletiriz."
      />
      <ul className="mt-head site-container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KINDS.map(({ Icon, ...k }) => (
          <li key={k.title} className="rounded-[16px] ring-1 ring-black/[0.07] p-6">
            <h3 className="flex items-center gap-3 text-[19px] font-medium tracking-[-0.015em]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-card text-accent">
                <Icon className="h-5 w-5" />
              </span>
              {k.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-text/70">{k.desc}</p>
          </li>
        ))}
      </ul>

      <div className="mt-4 site-container">
        <div className="rounded-[16px] bg-card p-6 md:p-8 grid gap-6 md:grid-cols-[1fr_1.4fr] md:items-center">
          <div>
            <h3 className="flex items-center gap-3 text-[19px] font-medium tracking-[-0.015em]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-accent">
                <FileIcon className="h-5 w-5" />
              </span>
              Dosyan için öneriler
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-text/70">
              JPG, PNG ya da PDF gönderebilirsin. Baskın istediğin ölçüde yapılır. Net bir sonuç için örnek ölçülerde önerilen en düşük çözünürlükler ({PRINT_DPI} DPI):
            </p>
          </div>
          <dl className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
            {SIZES.map((s) => (
              <div key={s.w} className="rounded-[14px] bg-white px-3 py-3 flex flex-col items-center">
                {/* To scale: 60 × 90 cm fills the 36 px-tall slot. */}
                <div className="h-9 flex items-end" aria-hidden="true">
                  <span
                    className="block rounded-[2px] border-[1.5px] border-text/80 bg-card"
                    style={{ height: `${(s.h / 90) * 36}px`, width: `${(s.w / 90) * 36}px` }}
                  />
                </div>
                <dt className="mt-2 text-[14px] font-medium">{s.w} × {s.h} cm</dt>
                <dd className="mt-1 text-[13px] text-text/60 tabular-nums">
                  {cmToPx(s.w)} × {cmToPx(s.h)} px
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- form ----------------------------------- */

type FileInfo = { name: string; width?: number; height?: number };

// Largest standard size the image can print sharply at PRINT_DPI, matching
// orientation-agnostically (a landscape image is checked against w × h
// swapped). Returns null when even the smallest size is too large.
function largestPrintable(width: number, height: number) {
  const long = Math.max(width, height);
  const short = Math.min(width, height);
  let best: (typeof SIZES)[number] | null = null;
  for (const s of SIZES) {
    if (cmToPx(s.h) <= long && cmToPx(s.w) <= short) best = s;
  }
  return best;
}

function RequestForm() {
  const [name, setName] = useState("");
  const [kind, setKind] = useState("");
  const [size, setSize] = useState("");
  const [frame, setFrame] = useState("");
  const [frameColor, setFrameColor] = useState("");
  const chooseFrame = (v: string) => {
    setFrame(v);
    if (v !== FRAME_WOOD) setFrameColor("");
  };
  const [quantity, setQuantity] = useState(1);
  const [isGift, setIsGift] = useState(false);
  const [deadline, setDeadline] = useState("");
  // Computed after mount: the page is statically prerendered, so a value
  // computed during render would be frozen at build time.
  const [minDate, setMinDate] = useState("");
  useEffect(() => setMinDate(isoDateFromToday(MIN_LEAD_DAYS)), []);
  const [details, setDetails] = useState("");
  const [file, setFile] = useState<FileInfo | null>(null);
  const [error, setError] = useState("");
  const [sentHref, setSentHref] = useState<string | null>(null);

  const onFile = (f: File | undefined) => {
    if (!f) {
      setFile(null);
      return;
    }
    if (!f.type.startsWith("image/")) {
      setFile({ name: f.name });
      return;
    }
    const url = URL.createObjectURL(f);
    const img = new window.Image();
    img.onload = () => {
      setFile({ name: f.name, width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      setFile({ name: f.name });
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const printable = file?.width && file.height ? largestPrintable(file.width, file.height) : null;

  const buildMessage = () => {
    const lines = [
      "Merhaba,",
      "",
      "Özel poster üretimi için istek göndermek istiyorum.",
      "",
      `- Ad soyad: ${name.trim()}`,
      `- Tasarım türü: ${kind}`,
      `- Boyut: ${size.trim() || "Emin değilim"}`,
      `- Çerçeve: ${frame || "Emin değilim"}`,
      ...(frame === FRAME_WOOD ? [`- Çerçeve rengi: ${frameColor || "Emin değilim"}`] : []),
      `- Adet: ${quantity}`,
    ];
    if (isGift) lines.push("- Hediye olarak hazırlanacak");
    if (deadline) {
      const [y, m, d] = deadline.split("-");
      lines.push(`- İhtiyaç tarihi: ${d}.${m}.${y}`);
    }
    if (file) {
      const px = file.width && file.height ? ` (${file.width} × ${file.height} px)` : "";
      lines.push(`- Dosya: ${file.name}${px}`);
    }
    lines.push("", "İsteğim:", details.trim(), "", "Tasarım dosyamı bu mesajın ardından ekliyorum.");
    return lines.join("\n");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !kind || !details.trim()) {
      setError("Lütfen adını, tasarım türünü ve isteğini doldur.");
      return;
    }
    // ISO dates compare correctly as strings.
    if (deadline && minDate && deadline < minDate) {
      setError(`Teslim tarihi en erken ${MIN_LEAD_DAYS} gün sonrası olabilir.`);
      return;
    }
    setError("");
    const href = whatsappLink(buildMessage());
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  return (
    <section id="istek-formu" className="scroll-mt-32 pt-section">
      <SectionHeading
        title="İsteğini gönder"
        subtitle="Formu doldur; isteğin WhatsApp mesajı olarak hazırlanır, tasarım dosyanı sohbete eklersin."
      />
      <div className="mt-head max-w-[820px] mx-auto px-4">
        {sentHref ? (
          <div className="rounded-[20px] bg-card p-8 md:p-12 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-white">
              <svg viewBox="0 0 16 16" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 8.5l3 3 6-7" />
              </svg>
            </span>
            <h3 className="mt-6 text-[26px] md:text-[30px] font-medium tracking-[-0.02em]">İsteğin hazır</h3>
            <p className="mt-3 max-w-[460px] mx-auto text-[16px] leading-relaxed text-text/75">
              WhatsApp&apos;ta mesajını gönder ve tasarım dosyanı aynı sohbete ekle. İsteğini inceleyip sana oradan dönüş yapacağız.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a href={sentHref} target="_blank" rel="noopener noreferrer" className="btn-pill btn-accent h-12 px-10 text-[16px]">
                WhatsApp&apos;ı tekrar aç
              </a>
              <button type="button" onClick={() => setSentHref(null)} className="btn-pill btn-outline h-12 px-10 text-[16px]">
                Yeni istek oluştur
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="rounded-[20px] ring-1 ring-black/[0.07] p-6 md:p-10 flex flex-col gap-8">
            <Field label="Ad soyad">
              <input
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="Adın ve soyadın"
              />
            </Field>

            <Field label="Tasarım türü">
              <Chips name="Tasarım türü" options={KIND_OPTIONS} value={kind} onChange={setKind} />
            </Field>

            <Field label="Boyut" hint="İstediğin ölçüyü yaz">
              <input
                className={inputClass}
                value={size}
                onChange={(e) => setSize(e.target.value)}
                placeholder="Örneğin 45 × 65 cm; emin değilsen boş bırak"
              />
            </Field>

            <Field label="Çerçeve malzemesi" hint="İsteğe bağlı">
              <Chips name="Çerçeve malzemesi" options={FRAME_OPTIONS} value={frame} onChange={chooseFrame} />
            </Field>

            {frame === FRAME_WOOD && (
              <Field label="Çerçeve rengi">
                <Chips
                  name="Çerçeve rengi"
                  options={FRAME_COLOR_OPTIONS}
                  value={frameColor}
                  onChange={setFrameColor}
                  swatches={FRAME_COLOR_SWATCH}
                />
              </Field>
            )}

            <div className="grid gap-8 sm:grid-cols-2">
              <Field label="Adet">
                <input
                  type="number"
                  min={1}
                  max={99}
                  className={inputClass}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.min(99, Math.max(1, Number(e.target.value) || 1)))}
                />
              </Field>
              <Field label="Ne zamana lazım?" hint={`En erken ${MIN_LEAD_DAYS} gün sonrası`}>
                <input
                  type="date"
                  className={inputClass}
                  min={minDate || undefined}
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                />
              </Field>
            </div>

            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isGift}
                onChange={(e) => setIsGift(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              <span className="text-[15px]">Bu bir hediye</span>
            </label>

            <Field label="İsteğin">
              <textarea
                className={`${inputClass} h-auto min-h-[140px] py-3 resize-y`}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tasarımı nasıl istediğini anlat: renkler, eklenecek yazı, yerleşim, notların…"
              />
            </Field>

            <Field label="Tasarım dosyan" hint="İsteğe bağlı">
              <label className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-[14px] bg-card p-4 cursor-pointer">
                <span className="btn-pill btn-outline h-10 px-5 text-[14px] bg-white shrink-0">Dosya seç</span>
                <span className="text-[14px] text-text/70 min-w-0 truncate">
                  {file ? file.name : "JPG, PNG ya da PDF; çözünürlüğünü kontrol edelim"}
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="sr-only"
                  onChange={(e) => onFile(e.target.files?.[0])}
                />
              </label>
              {file?.width && file.height && (
                <p className={`mt-2.5 text-[14px] ${printable ? "text-text/75" : "text-brand-red"}`}>
                  {file.width} × {file.height} px ·{" "}
                  {printable
                    ? `${printable.w} × ${printable.h} cm'ye kadar net basılabilir.`
                    : "Bu çözünürlük net baskı için düşük; daha büyük bir dosya göndermeni öneririz."}
                </p>
              )}
              <p className="mt-2.5 text-[13px] text-text/55">
                Dosyan sitemize yüklenmez; WhatsApp sohbetinde bize sen gönderirsin.
              </p>
            </Field>

            {error && (
              <p role="alert" className="text-[14px] text-brand-red">
                {error}
              </p>
            )}

            <button type="submit" className="btn-pill btn-accent h-14 w-full text-[17px]">
              WhatsApp&apos;ta isteğini gönder
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
