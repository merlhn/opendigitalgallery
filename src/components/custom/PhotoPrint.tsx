"use client";

import { useEffect, useRef, useState } from "react";
import { WallProvider } from "@/lib/store";
import { whatsappLink } from "@/lib/contact";
import SiteHeader from "@/components/SiteHeader";
import RelatedPages from "@/components/seo/RelatedPages";
import Footer from "@/components/Footer";
import { SectionHeading } from "@/components/marketing";
import { Field, FaqSection, inputClass } from "@/components/custom/formParts";
import PosterPicture from "@/components/PosterPicture";
import { posterImage } from "@/lib/posters";
import { DELIVERY_DETAIL, SAFE_SHIPPING_DETAIL, customDetail, frontDetail, printDetail, type Detail } from "@/lib/productInfo";
import EstimatedDelivery from "@/components/EstimatedDelivery";
import BoxFrame3D, { FRAME_SPECS, type FrameColor, type FrameSize } from "@/components/custom/BoxFrame3D";

// Print-your-photo page (/fotografini-bastir). The product is fixed: a deep
// box frame in 25×25 or 21×30 cm, black or white, always with the frame's own
// white mat. The page first explains the frame (3D viewer), then lets the customer
// pick a photo, position it in the mat window and check its resolution.
// The photo never leaves the browser: the order goes out as a WhatsApp
// message and the customer attaches the photo in that chat.

// Print resolution rules for the photo window.
const TARGET_DPI = 250; // at or above: fine
const MIN_DPI = 150; // below: not accepted; in between: allowed after a warning

// Accepted uploads.
const MAX_MB = 50;
const FILE_RULE = `JPG, PNG ya da HEIC formatında, en fazla ${MAX_MB}\u00a0MB.`;
const ACCEPT = "image/jpeg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif";
const isAllowedFile = (f: File) =>
  /^image\/(jpeg|png|heic|heif)$/.test(f.type) || /\.(jpe?g|png|heic|heif)$/i.test(f.name);

const SIZES: FrameSize[] = ["25x25", "21x30"];
const COLORS: { id: FrameColor; label: string; swatch: string }[] = [
  { id: "black", label: "Siyah", swatch: "#1D1D1D" },
  { id: "white", label: "Beyaz", swatch: "#F6F6F4" },
];


// Form inputs sit on the grey studio card, so they are white here.
const fieldClass = inputClass.replace("bg-card", "bg-white");

const pxFor = (cm: number) => Math.ceil((cm / 2.54) * TARGET_DPI);
const sizeLabel = (s: FrameSize) => `${FRAME_SPECS[s].w}\u00a0×\u00a0${FRAME_SPECS[s].h}\u00a0cm`;
const winLabel = (s: FrameSize) => `${FRAME_SPECS[s].win.w}\u00a0×\u00a0${FRAME_SPECS[s].win.h}\u00a0cm`;
const printLabel = (s: FrameSize) => `${FRAME_SPECS[s].print.w}\u00a0×\u00a0${FRAME_SPECS[s].print.h}\u00a0cm`;
// Minimum pixels for TARGET_DPI over the printed area.
const minPxLabel = (s: FrameSize) => `${pxFor(FRAME_SPECS[s].print.w)} × ${pxFor(FRAME_SPECS[s].print.h)} px`;

const FAQ = [
  {
    q: "Fiyatı ne kadar?",
    a: "Fiyat çerçeve boyutuna göre değişir. Mesajını aldıktan sonra fiyatı WhatsApp üzerinden iletiriz.",
  },
  {
    q: "Çerçevesiz ya da paspartusuz sipariş verebilir miyim?",
    a: "Hayır. Fotoğraf baskılarımız her zaman beyaz paspartuyla, siyah ya da beyaz derin çerçevede hazırlanır.",
  },
  {
    q: "Fotoğrafımın çözünürlüğü neden önemli?",
    a: `Net bir baskı için en az ${TARGET_DPI} DPI gerekir: 25 × 25 cm çerçevede ${minPxLabel("25x25")}, 21 × 30 cm çerçevede ${minPxLabel("21x30")}. Bunun altındaki fotoğraflar için uyarı gösteririz; ${MIN_DPI} DPI'ın altındakileri basmıyoruz.`,
  },
  {
    q: "En net baskı için hangi fotoğrafı seçmeliyim?",
    a: "Telefonundaki orijinal fotoğrafı seç. Orijinal fotoğraf, sosyal medyadan indirilen kopyadan ya da ekran görüntüsünden çok daha büyüktür ve daha net basılır.",
  },
  {
    q: "Fotoğrafımı WhatsApp'tan nasıl göndermeliyim?",
    a: "Belge olarak gönder. Fotoğrafı normal gönderirsen WhatsApp onu sıkıştırır; Ekle > Belge yolunu seç ya da HD seçeneğini aç.",
  },
  {
    q: "Instagram'daki fotoğraflarımı bastırabilir miyim?",
    a: `Evet. Instagram'dan indirilen görseller genelde 1080–1440 px genişliğindedir; 1080 px'lik bir görsel iki boyutta da ${TARGET_DPI} DPI'ın altında kalır. Mümkünse fotoğrafın orijinalini seç.`,
  },
  {
    q: "Fotoğrafım sitenize yükleniyor mu?",
    a: "Hayır. Önizleme yalnızca senin tarayıcında oluşturulur; fotoğrafını WhatsApp sohbetinde bize sen gönderirsin.",
  },
  {
    q: "Fotoğrafım nasıl kırpılıyor?",
    a: "Fotoğraf, paspartu penceresini dolduracak şekilde kırpılır. Önizlemede “Kadrajı ayarla” ile fotoğrafı sürükleyerek hangi kısmının görüneceğini sen seçersin. Baskı, paspartunun arkasında kalması için pencereden her kenarda yaklaşık 0,5 cm geniş basılır.",
  },
];

/* --------------------------------- helpers --------------------------------- */

type Photo = { name: string; url: string | null; w: number; h: number };

// Pixel size of the part of the photo that fills the printed area (cover crop).
function cropPx(photo: Photo, size: FrameSize) {
  const { print } = FRAME_SPECS[size];
  const ar = print.w / print.h;
  if (photo.w / photo.h > ar) return { w: photo.h * ar, h: photo.h };
  return { w: photo.w, h: photo.w / ar };
}

function dpiFor(photo: Photo | null, size: FrameSize): number | null {
  if (!photo || !photo.w || !photo.h) return null;
  return Math.round(cropPx(photo, size).w / (FRAME_SPECS[size].print.w / 2.54));
}

// Plain-language summary of how the photo is cropped to the mat window.
function cropSummary(photo: Photo, size: FrameSize): string {
  const { win } = FRAME_SPECS[size];
  const photoAr = photo.w / photo.h;
  const winAr = win.w / win.h;
  const wide = photoAr > winAr;
  const visible = wide ? winAr / photoAr : photoAr / winAr;
  if (visible > 0.97) return `Fotoğrafının neredeyse tamamı ${winLabel(size)} alana sığıyor.`;
  return `Fotoğrafının yaklaşık %${Math.round(visible * 100)} kadarı ${winLabel(size)} alanda görünür; kalan kısım ${
    wide ? "sağdan ve soldan" : "üstten ve alttan"
  } kırpılır.`;
}

type Quality = "good" | "low" | "reject";
const qualityOf = (dpi: number | null): Quality | null =>
  dpi === null ? null : dpi >= TARGET_DPI ? "good" : dpi >= MIN_DPI ? "low" : "reject";

/* ----------------------------------- page ---------------------------------- */

export default function PhotoPrint() {
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip">
        <SiteHeader />
        <main>
          <Hero />
          <Studio />
          <ProductDetails />
          <UsesBand />
          <FaqSection items={FAQ} />
          <RelatedPages
            links={[
              { href: "/ozel-istek", label: "Kendi tasarımını bastır" },
              { href: "/hediye", label: "Hediye rehberi" },
              { href: "/cerceveler", label: "Poster çerçeveleri" },
              { href: "/rehber/cerceveleme", label: "Poster nasıl çerçevelenir" },
              { href: "/rehber/poster-asma", label: "Poster nasıl asılır ve korunur" },
              { href: "/posters/c/cerceveli", label: "Çerçeveli posterler" },
            ]}
          />
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

/* ------------------------------ narrative part ----------------------------- */

// What people make with it; shown under the hero.
const USES: { title: string; desc: string; icon: React.ReactNode }[] = [
  {
    title: "Sevdiklerine hediye",
    desc: "Birlikte çekilmiş bir fotoğraf, çerçeveli ve hediye paketinde.",
    icon: (
      <>
        <rect x="3" y="8" width="18" height="13" rx="1.5" />
        <path d="M12 8v13M3 12h18M12 8c-1.5-3-5-3.5-5-1.5S10 8 12 8zm0 0c1.5-3 5-3.5 5-1.5S14 8 12 8z" />
      </>
    ),
  },
  {
    title: "Evinin dekoru",
    desc: "Beğendiğin bir çizim ya da tasarım, rafta ya da duvarda.",
    icon: (
      <>
        <path d="M3 11l9-7 9 7" />
        <path d="M5 10v10h14V10" />
        <rect x="9" y="12" width="6" height="5" />
      </>
    ),
  },
  {
    title: "Seyahat ve Instagram arşivin",
    desc: "Telefonda kalan kareler, çerçevede, rafta ya da duvarda.",
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7l1.5-3h5L16 7" />
        <circle cx="12" cy="13.5" r="3.5" />
      </>
    ),
  },
];

// Finished-product composition for the hero: three framed examples at fixed
// angles. Sample images are scenes from our own catalogue.
function HeroFrames() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[560px] h-[300px] sm:h-[380px] md:h-[420px] lg:h-[480px]">
      <BoxFrame3D
        still={{ rx: -6, ry: 26 }}
        size="21x30"
        color="white"
        photoUrl={posterImage("summer-people", "tile")}
        rootClassName="absolute left-[-4%] top-[2%] h-[96%] w-[64%]"
        className="h-full"
      />
      <BoxFrame3D
        still={{ rx: -8, ry: -24 }}
        size="25x25"
        color="black"
        photoUrl={posterImage("colorful-energy", "tile")}
        rootClassName="absolute right-[-2%] top-[-2%] h-[60%] w-[56%]"
        className="h-full"
      />
      <BoxFrame3D
        still={{ rx: -5, ry: -16 }}
        size="25x25"
        color="white"
        photoUrl={posterImage("vintage-pool-day", "tile")}
        pos={{ x: 50, y: 70 }}
        rootClassName="absolute right-[8%] bottom-[-2%] h-[50%] w-[48%]"
        className="h-full"
      />
    </div>
  );
}

// Split hero in the gift-guide style: colour panel with the headline, product
// composition on the right. On phones the headline comes first.
function Hero() {
  return (
    <section className="relative grid md:grid-cols-2 md:h-[600px]">
      <div className="relative bg-brand-red text-white flex flex-col justify-end pl-[var(--gutter)] pr-6 md:pr-10 py-8 md:py-16">
        <h1 className="display text-balance text-[42px] sm:text-[54px] md:text-[46px] lg:text-[62px] xl:text-[70px] leading-[1]">
          Fotoğraftan çerçeveli tablo
        </h1>
        <p className="mt-3 md:mt-4 max-w-[480px] text-[14px] md:text-[16px] leading-[1.6] text-white/95">
          Fotoğrafın, paspartulu derin çerçevede. Telefonundaki fotoğrafı yükle, 25 × 25 ya da 21 × 30 cm çerçevede nasıl duracağını gör, kadrajı kendin ayarla. Çerçeve siyah ya da beyaz, beyaz paspartu dahil; fiyatı ve teslimat bilgisini WhatsApp'tan iletiriz.
        </p>
        <div className="mt-6 md:mt-8">
          <a href="#baski" className="btn-pill btn-light h-12 px-10 text-[14px]">
            Fotoğrafını yükle
          </a>
        </div>
      </div>
      <div className="relative bg-card flex items-center justify-center px-6 py-10 md:py-0">
        <HeroFrames />
      </div>
    </section>
  );
}

// Use cases on a photo band, like the gift guide's value band.
function UsesBand() {
  return (
    <section className="pt-section">
      <div className="relative site-band rounded-[24px] md:rounded-[40px] overflow-hidden">
        <PosterPicture
          slug="tennis-match-by-the-sea"
          kind="hero"
          alt="Deniz kıyısındaki toprak kortta bir tenis maçı, dolu tribünler ve yamaçta evler, illüstrasyon"
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative px-6 pt-40 pb-6 md:px-8 md:pt-64 md:pb-8">
          <h2 className="display text-white text-[40px] md:text-[64px] max-w-[680px]">
            Neler bastırılıyor?
          </h2>
          <ul className="mt-head grid md:grid-cols-3 gap-4">
            {USES.map((u) => (
              <li key={u.title} className="glass rounded-[20px] p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {u.icon}
                  </svg>
                  <h3 className="text-white text-[22px] md:text-[24px] font-medium tracking-[-0.02em]">{u.title}</h3>
                </div>
                <p className="mt-2 text-white/90 text-[15px] leading-relaxed">{u.desc}</p>
              </li>
            ))}
          </ul>
          <a href="#baski" className="mt-8 btn-pill btn-light h-12 px-10 text-[16px]">
            Fotoğrafını yükle
          </a>
        </div>
      </div>
    </section>
  );
}

// Flat to-scale front view used in the size picker.
function MiniFrame({ size, color }: { size: FrameSize; color: FrameColor }) {
  const spec = FRAME_SPECS[size];
  const k = 2.2; // px per cm
  return (
    <div
      aria-hidden="true"
      className={`shrink-0 p-[3px] shadow-[0_8px_16px_-8px_rgba(0,0,0,0.45)] ${
        color === "black" ? "bg-[#1D1D1D]" : "bg-[#F6F6F4] ring-1 ring-black/15"
      }`}
      style={{ width: spec.w * k + 6, height: spec.h * k + 6 }}
    >
      <div className="h-full w-full bg-white grid place-items-center shadow-[inset_0_4px_6px_-4px_rgba(0,0,0,0.35)]">
        <div className="bg-[#E2E1DD]" style={{ width: spec.win.w * k, height: spec.win.h * k }} />
      </div>
    </div>
  );
}

function ColorToggle({
  value,
  onChange,
  className = "",
}: {
  value: FrameColor;
  onChange: (c: FrameColor) => void;
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label="Çerçeve rengi" className={`flex flex-wrap gap-1.5 ${className}`}>
      {COLORS.map((c) => {
        const active = value === c.id;
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(c.id)}
            className={`h-6 rounded-full pl-1 pr-2.5 inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors ${
              active ? "bg-text text-white" : "bg-card text-text hover:bg-[#E9E8E5]"
            }`}
          >
            <span aria-hidden="true" className="h-4 w-4 rounded-full ring-1 ring-black/15" style={{ background: c.swatch }} />
            {c.label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------ upload info modal ----------------------------- */

const SHAPE_HINT: Record<FrameSize, string> = {
  "25x25": "Kare fotoğraf tam oturur.",
  "21x30": "Dikey fotoğraf en iyi sonucu verir.",
};

function UploadInfoDialog({
  dialogRef,
  size,
  onSizeChange,
  onPick,
}: {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  size: FrameSize;
  onSizeChange: (s: FrameSize) => void;
  onPick: () => void;
}) {
  const close = () => dialogRef.current?.close();
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="upload-info-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close(); // click on the backdrop
      }}
      className="m-auto w-[min(560px,calc(100vw-32px))] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[20px] bg-white p-0 text-text shadow-2xl backdrop:bg-black/50"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="upload-info-title" className="text-[20px] sm:text-[22px] font-semibold tracking-tight">
            Fotoğrafını yüklemeden önce
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Kapat"
            className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-text/60 hover:bg-card hover:text-text"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <p className="mt-1.5 text-[14px] text-text/70">
          Net bir baskı için en az {TARGET_DPI}&nbsp;DPI gerekir. {FILE_RULE}
        </p>

        <div role="radiogroup" aria-label="Çerçeve boyutu" className="mt-4 flex flex-col gap-2.5">
          {SIZES.map((s) => {
            const active = s === size;
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSizeChange(s)}
                className="flex items-start gap-3 rounded-[14px] bg-card px-4 py-3 text-left shadow-[0_1px_2px_rgba(10,10,10,0.06),0_6px_16px_-8px_rgba(10,10,10,0.18)] transition-colors hover:bg-[#ECEBE8]"
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-white ring-2 ${
                    active ? "ring-text" : "ring-text/30"
                  }`}
                >
                  {active && <span className="h-2 w-2 rounded-full bg-text" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold tabular-nums">
                    {sizeLabel(s)}
                    <span className="hidden sm:inline"> · </span>
                    <span className="block sm:inline">
                      en az {minPxLabel(s)}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[13px] text-text/65">
                    Fotoğraf alanı {winLabel(s)}. {SHAPE_HINT[s]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => {
              close();
              onPick();
            }}
            className="btn-pill btn-accent h-11 px-7 text-[15px]"
          >
            Fotoğraf seç
          </button>
        </div>
      </div>
    </dialog>
  );
}

/* ---------------------------------- studio --------------------------------- */

function Studio() {
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [photoError, setPhotoError] = useState("");
  const [size, setSize] = useState<FrameSize>("25x25");
  const [color, setColor] = useState<FrameColor>("black");
  const [pos, setPos] = useState({ x: 50, y: 50 });
  // Crop mode in the preview card; switched on when a photo is picked.
  const [adjusting, setAdjusting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const infoRef = useRef<HTMLDialogElement>(null);
  const openUpload = () => infoRef.current?.showModal();
  const startCrop = () => {
    setAdjusting(true);
    // On narrow screens the preview sits above the form; bring it into view.
    if (window.innerWidth < 1024) previewRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const [acceptLow, setAcceptLow] = useState(false);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sentHref, setSentHref] = useState<string | null>(null);

  // Revoke the preview object URL when it is replaced or the page unmounts.
  const urlRef = useRef<string | null>(null);
  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  const onFile = (f: File | undefined) => {
    if (!f) return;
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setPhotoError("");
    setAcceptLow(false);
    setPos({ x: 50, y: 50 });
    if (!isAllowedFile(f)) {
      setPhoto(null);
      setPhotoError("Bu dosya türü desteklenmiyor. Fotoğrafını JPG, PNG ya da HEIC formatında yükle.");
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setPhoto(null);
      setPhotoError(`Dosya ${MAX_MB} MB'tan büyük (${(f.size / 1024 / 1024).toFixed(0)} MB). Daha küçük bir dosya seç.`);
      return;
    }
    const url = URL.createObjectURL(f);
    const img = new window.Image();
    img.onload = () => {
      urlRef.current = url;
      setPhoto({ name: f.name, url, w: img.naturalWidth, h: img.naturalHeight });
      setAdjusting(true);
    };
    img.onerror = () => {
      // Typically HEIC on a desktop browser: no preview and no size check,
      // but the customer can still send it; we check it in the chat.
      URL.revokeObjectURL(url);
      setPhoto({ name: f.name, url: null, w: 0, h: 0 });
      setAdjusting(false);
      setPhotoError(
        "Bu fotoğrafın önizlemesi gösterilemiyor, bu yüzden çözünürlüğünü kontrol edemedik. Siparişini yine de gönderebilirsin; dosyayı görünce kontrol ederiz.",
      );
    };
    img.src = url;
  };

  const dpi = dpiFor(photo, size);
  const quality = qualityOf(dpi);
  const colorLabel = COLORS.find((c) => c.id === color)?.label ?? "";

  const buildMessage = () => {
    const lines = [
      "Merhaba,",
      "",
      "Fotoğrafımı çerçeveli olarak bastırmak istiyorum.",
      "",
      `- Ad soyad: ${name.trim()}`,
      `- Çerçeve: ${sizeLabel(size)}, ${colorLabel.toLowerCase()}`,
      `- Paspartu: beyaz (görünen alan ${winLabel(size)}, baskı ${printLabel(size)})`,
      `- Adet: ${quantity}`,
    ];
    if (photo) {
      if (photo.w) {
        lines.push(`- Dosya: ${photo.name} (${photo.w} × ${photo.h} px, ~${dpi} DPI)`);
        lines.push(`- Kadraj: yatay %${Math.round(pos.x)}, dikey %${Math.round(pos.y)}`);
      } else {
        lines.push(`- Dosya: ${photo.name} (çözünürlük kontrol edilemedi)`);
      }
    }
    if (quality === "low") lines.push(`- Not: Çözünürlüğün ${TARGET_DPI} DPI'ın altında olduğunu biliyorum.`);
    if (note.trim()) lines.push("", "Notum:", note.trim());
    lines.push("", "Fotoğrafımı bu mesajın ardından belge olarak ekliyorum.");
    return lines.join("\n");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo) return setError("Önce fotoğrafını seç.");
    if (quality === "reject") return setError("Bu fotoğrafın çözünürlüğü baskı için çok düşük. Lütfen daha büyük bir dosya seç.");
    if (quality === "low" && !acceptLow) return setError("Devam etmek için düşük çözünürlük uyarısını onayla ya da daha büyük bir dosya seç.");
    if (!name.trim()) return setError("Lütfen adını yaz.");
    setError("");
    const href = whatsappLink(buildMessage());
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  return (
    <section id="baski" className="scroll-mt-32 pt-section">
      <UploadInfoDialog
        dialogRef={infoRef}
        size={size}
        onSizeChange={setSize}
        onPick={() => fileRef.current?.click()}
      />
      <div className="site-container">
      <div className="rounded-[20px] bg-card p-3 md:p-4 grid gap-6 lg:gap-12 lg:grid-cols-[1.1fr_1fr]">
        {/* Stretches to the form's height; the viewer stays in view while the form scrolls. */}
        <div ref={previewRef} className="min-w-0 rounded-[16px] bg-white p-4 sm:p-6 md:p-8">
          <div className="lg:sticky lg:top-28">
            <BoxFrame3D
              size={size}
              color={color}
              photoUrl={photo?.url ?? null}
              pos={pos}
              photoSize={photo && photo.w ? { w: photo.w, h: photo.h } : undefined}
              onPosChange={setPos}
              adjusting={adjusting}
              onAdjustingChange={setAdjusting}
              initialView="angle"
              className="h-[340px] sm:h-[420px] md:h-[500px]"
              placeholder={
                <div className="@container grid h-full w-full place-items-center p-1">
                  <button
                    type="button"
                    onClick={openUpload}
                    // Keep the press from starting a frame rotation.
                    onPointerDown={(e) => e.stopPropagation()}
                    aria-label="Fotoğraf yükle"
                    className="pointer-events-auto btn-pill btn-accent flex-col gap-0.5 rounded-[10px]! px-2 py-1.5 text-[11px] leading-tight shadow-md @[104px]:h-[22px] @[104px]:flex-row @[104px]:gap-1 @[104px]:rounded-full! @[104px]:py-0 @[104px]:whitespace-nowrap"
                  >
                    <svg viewBox="0 0 24 24" className="h-[11px] w-[11px]" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />
                    </svg>
                    {/* Narrow mat window (21×30 on phones): icon above a two-line label. */}
                    <span className="text-center">
                      Fotoğraf<br className="@[104px]:hidden" /> yükle
                    </span>
                  </button>
                </div>
              }
            />
            <ColorToggle value={color} onChange={setColor} className="mt-3 justify-center" />
            <p className="mt-3 text-center text-[13px] text-text/75 tabular-nums">
              {sizeLabel(size)} çerçeve · fotoğraf alanı {winLabel(size)}
            </p>
          </div>
        </div>

        <div className="min-w-0 px-3 pb-6 pt-2 sm:px-5 lg:px-0 lg:pr-10 lg:py-8">
          {sentHref ? (
            <Sent href={sentHref} onReset={() => setSentHref(null)} />
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
              <Field label="Fotoğraf">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-[14px] bg-white p-4">
                  <button
                    type="button"
                    onClick={openUpload}
                    className="btn-pill btn-outline h-10 px-5 text-[14px] shrink-0"
                  >
                    {photo ? "Değiştir" : "Fotoğraf seç"}
                  </button>
                  <span className="text-[14px] text-text/70 min-w-0 truncate">
                    {photo ? `${photo.name}${photo.w ? ` · ${photo.w} × ${photo.h} px` : ""}` : `JPG, PNG ya da HEIC · en fazla ${MAX_MB} MB`}
                  </span>
                  <input
                    ref={fileRef}
                    type="file"
                    accept={ACCEPT}
                    className="sr-only"
                    tabIndex={-1}
                    aria-hidden="true"
                    onChange={(e) => {
                      onFile(e.target.files?.[0]);
                      e.target.value = ""; // allow picking the same file again
                    }}
                  />
                </div>
                {!photo && (
                  <p className="mt-2.5 text-[13px] text-text/60">
                    Fotoğrafın çerçevedeki {winLabel(size)} alana göre kırpılır. Yükledikten sonra hangi kısmının görüneceğini sen seçersin.
                  </p>
                )}
                {photo?.url && photo.w > 0 && (
                  <div className="mt-3 rounded-[14px] bg-white p-4 flex gap-3">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 2v14a2 2 0 0 0 2 2h14" />
                      <path d="M18 22V8a2 2 0 0 0-2-2H2" />
                    </svg>
                    <div className="min-w-0 text-[14px] leading-relaxed">
                      <p className="font-medium">Kadraj</p>
                      <p className="mt-1 text-text/70">{cropSummary(photo, size)}</p>
                      <p className="mt-1 text-text/70">
                        Hangi kısmın görüneceğini seçmek için önizlemede fotoğrafı sürükle.
                      </p>
                      {adjusting ? (
                        <p className="mt-2 text-[13px] font-medium text-accent">
                          Kadraj modu açık: önizlemede fotoğrafı sürükle, bitince Tamam&apos;a bas.
                        </p>
                      ) : (
                        <button type="button" onClick={startCrop} className="mt-2 font-medium text-accent hover:underline">
                          Kadrajı ayarla
                        </button>
                      )}
                    </div>
                  </div>
                )}
                {photoError && <p className="mt-2.5 text-[14px] text-brand-red">{photoError}</p>}
              </Field>

              <Field label="Çerçeve boyutu">
                <div role="radiogroup" aria-label="Çerçeve boyutu" className="grid gap-2 sm:grid-cols-2">
                  {SIZES.map((s) => {
                    const active = size === s;
                    const q = qualityOf(dpiFor(photo, s));
                    return (
                      <button
                        key={s}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setSize(s);
                          setAcceptLow(false);
                          setPos({ x: 50, y: 50 });
                        }}
                        className={`rounded-[16px] p-4 flex items-center gap-4 text-left transition-colors ${
                          active ? "bg-white ring-2 ring-text" : "bg-white ring-1 ring-transparent hover:ring-black/15"
                        }`}
                      >
                        <span className="w-[62px] flex justify-center">
                          <MiniFrame size={s} color={color} />
                        </span>
                        <span className="min-w-0 text-[13px] leading-relaxed text-text/70">
                          <span className="block text-[17px] font-medium text-text tabular-nums">{sizeLabel(s)}</span>
                          <span className="block mt-0.5">Fotoğraf alanı {winLabel(s)}</span>
                          <span className="block">Beyaz paspartu dahil</span>
                          <span className="block mt-1 text-text/55 tabular-nums">
                            En az {minPxLabel(s)}
                          </span>
                          {q && (
                            <span className={`block mt-1 font-medium ${q === "good" ? "text-text/70" : "text-brand-red"}`}>
                              {q === "good" ? "Fotoğrafın uygun" : q === "low" ? "Kalite düşük" : "Kalite çok düşük"}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Field>

              {quality && <QualityNote quality={quality} dpi={dpi!} size={size} acceptLow={acceptLow} onAcceptLow={setAcceptLow} />}

              <div className="grid gap-8 sm:grid-cols-[1fr_120px]">
                <Field label="Ad soyad">
                  <input
                    className={fieldClass}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Adın ve soyadın"
                  />
                </Field>
                <Field label="Adet">
                  <input
                    type="number"
                    min={1}
                    max={99}
                    className={fieldClass}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(99, Math.max(1, Number(e.target.value) || 1)))}
                  />
                </Field>
              </div>

              <Field label="Not" hint="İsteğe bağlı">
                <textarea
                  className={`${fieldClass} h-auto min-h-[100px] py-3 resize-y`}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Hediye notu, teslim tarihi gibi eklemek istediklerin…"
                />
              </Field>

              {error && (
                <p role="alert" className="text-[14px] text-brand-red">
                  {error}
                </p>
              )}

              <div>
                <EstimatedDelivery className="mb-3 text-center" />
                <button
                  type="submit"
                  disabled={quality === "reject"}
                  className="btn-pill btn-accent h-14 w-full text-[17px] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  WhatsApp&apos;tan sipariş ver
                </button>
                <p className="mt-3 text-center text-[13px] text-text/55">
                  Fotoğrafın sitemize yüklenmez; WhatsApp sohbetinde bize sen gönderirsin.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}

function QualityNote({
  quality,
  dpi,
  size,
  acceptLow,
  onAcceptLow,
}: {
  quality: Quality;
  dpi: number;
  size: FrameSize;
  acceptLow: boolean;
  onAcceptLow: (v: boolean) => void;
}) {
  const need = minPxLabel(size);
  if (quality === "good") {
    return (
      <div className="rounded-[14px] bg-white p-4 text-[14px] text-text/80">
        <span className="font-medium text-text">Baskı kalitesi uygun.</span> Baskıda yaklaşık {dpi} DPI.
      </div>
    );
  }
  if (quality === "reject") {
    return (
      <div role="alert" className="rounded-[14px] bg-brand-red/[0.07] p-4 text-[14px] text-brand-red">
        <span className="font-medium">Görsel kalitesi çok düşük ({dpi} DPI).</span> Bu fotoğrafı {sizeLabel(size)} çerçevede net basamayız. En az {need} olan bir dosya seç.
      </div>
    );
  }
  return (
    <div className="rounded-[14px] bg-brand-red/[0.07] p-4 text-[14px] text-brand-red">
      <p>
        <span className="font-medium">Görsel kalitesi düşük ({dpi} DPI).</span> Net bir baskı için en az {TARGET_DPI} DPI ({need}) öneriyoruz. Baskıda hafif yumuşaklık görülebilir.
      </p>
      <label className="mt-3 flex items-center gap-3 cursor-pointer select-none text-text">
        <input
          type="checkbox"
          checked={acceptLow}
          onChange={(e) => onAcceptLow(e.target.checked)}
          className="h-5 w-5 accent-[var(--accent)]"
        />
        Bu çözünürlükle devam etmek istiyorum
      </label>
    </div>
  );
}

function Sent({ href, onReset }: { href: string; onReset: () => void }) {
  return (
    <div className="py-6 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-white">
        <svg viewBox="0 0 16 16" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      </span>
      <h2 className="mt-6 text-[26px] md:text-[30px] font-medium tracking-[-0.02em]">Siparişin hazır</h2>
      <p className="mt-3 max-w-[420px] mx-auto text-[16px] leading-relaxed text-text/75">
        WhatsApp&apos;ta mesajını gönder ve fotoğrafını aynı sohbete belge olarak ekle. Fiyatı ve teslim bilgisini oradan iletiriz.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn-pill btn-accent h-12 px-10 text-[16px]">
          WhatsApp&apos;ı tekrar aç
        </a>
        <button type="button" onClick={onReset} className="btn-pill btn-outline h-12 px-10 text-[16px]">
          Yeni sipariş
        </button>
      </div>
    </div>
  );
}

// Paper, front panel, made-to-order and delivery are shared with the
// poster pages (lib/productInfo), so the two never disagree.
const DETAILS: Detail[] = [
  {
    title: "Çerçeve",
    desc: "Siyah ya da beyaz boyalı lif levhadan, derin profilli bir çerçeve. Fotoğraf ön panelin gerisinde durur; çerçevenin derinliği çevresinde yumuşak gölgeler oluşturur.",
  },
  frontDetail("fotoğrafını"),
  printDetail("Fotoğrafın"),
  {
    title: "Paspartu",
    desc: "Her ürüne çerçevenin beyaz paspartusu dahildir. Fotoğrafı çerçeveden ayırarak öne çıkarır; pH nötr yapısı fotoğrafın renklerini bozmaz.",
  },
  {
    title: "Asarak ya da ayakta",
    desc: "Duvara asabilir ya da arkasındaki destek ayağıyla masada, rafta veya komodinde kullanabilirsin. Çivi çakmak istemezsen yapışkan çerçeve askılarıyla da asabilirsin (pakete dahil değildir).",
  },
  {
    title: "Birlikte kullanım",
    desc: "İki boyut birbiriyle uyumlu tasarlandı. 25\u00a0×\u00a025 ve 21\u00a0×\u00a030\u00a0cm çerçeveleri yan yana asarak duvarında küçük bir galeri oluşturabilirsin.",
  },
  {
    title: "Fotoğraf dosyası",
    desc: `JPG, PNG ya da HEIC formatında, en fazla ${MAX_MB}\u00a0MB. Telefonla çekilmiş orijinal fotoğraf iki boyut için de yeterlidir.`,
  },
  customDetail("Her çerçeve, gönderdiğin fotoğraf ve seçtiğin kadrajla sana özel üretilir."),
  DELIVERY_DETAIL,
  SAFE_SHIPPING_DETAIL,
];

function ProductDetails() {
  const rows: { label: string; value: (s: FrameSize) => string }[] = [
    { label: "Dış ölçü", value: (s) => `${FRAME_SPECS[s].outer.w} × ${FRAME_SPECS[s].outer.h} cm` },
    { label: "Görünen alan", value: (s) => winLabel(s) },
    { label: "Baskı ölçüsü", value: (s) => printLabel(s) },
    { label: "En az çözünürlük", value: (s) => minPxLabel(s) },
  ];
  return (
    <section className="pt-section">
      <SectionHeading title="Ürün detayları" subtitle="Çerçeve, baskı ve teslimat hakkında bilmen gerekenler." />
      <div className="mt-head max-w-[820px] mx-auto px-4 md:px-6">
        <div className="rounded-[20px] bg-card px-4 py-6 sm:px-6 md:px-10 md:py-10">
          <h3 className="text-[16px] font-semibold tracking-tight">Ölçüler</h3>
          <div className="mt-3 overflow-hidden rounded-[14px] bg-white">
            <table className="w-full text-left text-[12px] sm:text-[14px] tabular-nums">
              <thead>
                <tr className="text-text/60">
                  <th scope="col" className="px-2.5 sm:px-4 py-2.5 font-medium"><span className="sr-only">Özellik</span></th>
                  {SIZES.map((s) => (
                    <th key={s} scope="col" className="px-2.5 sm:px-4 py-2.5 font-semibold text-text whitespace-nowrap">
                      {sizeLabel(s)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-black/[0.06]">
                    <th scope="row" className="px-2.5 sm:px-4 py-2.5 font-medium text-text/60 leading-snug">
                      {r.label}
                    </th>
                    {SIZES.map((s) => (
                      <td key={s} className="px-2.5 sm:px-4 py-2.5 text-text whitespace-nowrap">
                        {r.value(s)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-6 flex flex-col gap-3.5 md:gap-4">
            {DETAILS.map((d) => (
              <li key={d.title} className="flex gap-3 text-[15px] leading-relaxed">
                <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-text" />
                <p className="text-text/70">
                  <span className="font-semibold text-text">{d.title}:</span> {d.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

