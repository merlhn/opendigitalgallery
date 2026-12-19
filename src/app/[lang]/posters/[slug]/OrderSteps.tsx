import Link from "next/link";
import FramedPoster from "@/components/FramedPoster";
import PosterPicture from "@/components/PosterPicture";
import { PREP_DAYS, SHIPPING_DAYS } from "@/lib/productInfo";

// "Sipariş nasıl ilerler" on every poster page: a flow chart that follows
// this poster from the cart to the wall. Each step has a drawing, its place
// on the line and how long it takes, one tick per day; a digital order
// leaves the line after step 2. Side by side from xl up, top to bottom
// below that. Times come from lib/productInfo.

const [TRANSIT_MIN, TRANSIT_MAX] = SHIPPING_DAYS.tr;
// "Yaklaşık": a date that falls on a Sunday moves to Monday (deliveryWindow).
const TOTAL_DAYS = PREP_DAYS + TRANSIT_MAX;

type Step = { title: string; body: string; time: string; days: number; art: React.ReactNode };

export default function OrderSteps({ slug, title, aspect }: { slug: string; title: string; aspect: number }) {
  const steps: Step[] = [
    {
      title: "Sepete ekle",
      body: "Türü, boyutu ve çerçeve rengini seçip posteri sepete ekle.",
      time: "Sipariş günü",
      days: 0,
      art: <CartArt slug={slug} title={title} />,
    },
    {
      title: "WhatsApp'ta onayla",
      body: "Sepetin tek mesaj olarak bize gelir. Ödemeyi ve teslimat adresini aynı sohbette netleştiririz.",
      time: "Sipariş günü",
      days: 0,
      art: <ChatArt title={title} />,
    },
    {
      title: "Sana özel üretilir",
      body: "Posterin seçtiğin boyutta basılır. Çerçeveli aldıysan ahşap çerçevesine yerleştirilir.",
      time: `En fazla ${PREP_DAYS} gün`,
      days: PREP_DAYS,
      art: <LayersArt slug={slug} aspect={aspect} />,
    },
    {
      title: "Kargoya verilir",
      body: `Özenle paketlenir, kargo ücretsiz. Yurt dışına ${SHIPPING_DAYS.abroad[1]} günde ulaşır.`,
      time: `${TRANSIT_MIN}–${TRANSIT_MAX} gün yolda`,
      days: TRANSIT_MAX,
      art: <ParcelArt />,
    },
    {
      title: "Duvarında",
      body: "Kargoda zarar görürse fotoğrafını gönder, yenisini yollayalım.",
      time: `Yaklaşık ${TOTAL_DAYS}. gün`,
      days: 0,
      art: <FramedPoster slug={slug} alt="" sizes="200px" portrait="h-[88%]" landscape="w-[82%]" className="shadow-[0_22px_40px_-14px_rgba(0,0,0,0.45)]" />,
    },
  ];

  return (
    <section className="mt-section" aria-labelledby="order-steps">
      <h2 id="order-steps" className="display text-balance text-[32px] md:text-[56px]">
        Sipariş nasıl ilerler
      </h2>
      <p className="mt-3 md:mt-4 text-[16px] md:text-[20px] leading-[1.4] tracking-[-0.02em]">
        Bugün sipariş ver, Türkiye içinde yaklaşık {TOTAL_DAYS} günde kapında.
      </p>

      <ol className="mt-head xl:grid xl:grid-cols-5">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={step.title} className={`relative pl-12 xl:pl-0 xl:flex xl:flex-col ${last ? "" : "pb-8 xl:pb-0"}`}>
              {/* Phones and tablets: the line runs down the left side. */}
              {!last && <span aria-hidden="true" className="xl:hidden absolute left-[15px] top-8 bottom-0 w-px bg-text/20" />}
              <div className="absolute left-0 top-0 xl:hidden">
                <Node n={i + 1} last={last} />
              </div>

              <div aria-hidden="true" data-no-save className="xl:h-[230px] flex items-center justify-center max-xl:hidden xl:pr-8">
                {step.art}
              </div>

              {/* Wide screens: the line runs under the drawings. */}
              <div aria-hidden="true" className="hidden xl:flex items-center mt-8">
                <Node n={i + 1} last={last} />
                {!last && <Track days={step.days} />}
              </div>

              <div className="xl:mt-5 xl:pl-12 xl:pr-6">
                <div className="flex min-h-8 items-center gap-3 xl:min-h-0">
                  <p className={`text-[14px] ${last ? "text-accent font-medium" : "text-text/65"}`}>{step.time}</p>
                  {step.days > 0 && (
                    <span aria-hidden="true" className="xl:hidden flex gap-1">
                      <Ticks days={step.days} className="w-3" />
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-[20px] md:text-[22px] leading-tight font-medium tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.5] text-text/70">{step.body}</p>
                {/* -ml-12 undoes the line's indent: centred on the screen, not on the text. */}
                <div aria-hidden="true" data-no-save className="xl:hidden -ml-12 mt-4 h-[176px] flex items-center justify-center">
                  {step.art}
                </div>
                {i === 1 && <DigitalNote className="xl:hidden mt-4" />}
              </div>

              {/* The digital order leaves the line here. */}
              {i === 1 && <span aria-hidden="true" className="hidden xl:block absolute left-[15px] top-[304px] bottom-0 border-l border-dashed border-text/40" />}
            </li>
          );
        })}
      </ol>

      <div className="hidden xl:grid grid-cols-5">
        <span aria-hidden="true" className="relative col-start-2 ml-[15px] h-[58px] rounded-bl-[16px] border-l border-b border-dashed border-text/40">
          <svg viewBox="0 0 8 12" className="absolute -right-px -bottom-[6.5px] h-3 w-2 text-text/60" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1.5 1l5 5-5 5" />
          </svg>
        </span>
        <DigitalNote className="col-span-3 self-end translate-y-1/2 pl-4" />
      </div>
    </section>
  );
}

/* ---------------------------------- line ---------------------------------- */

function Node({ n, last }: { n: number; last: boolean }) {
  return (
    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[14px] font-medium tabular-nums text-white ${last ? "bg-accent" : "bg-text"}`}>
      {last ? (
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 8.5l3 3 6-7" />
        </svg>
      ) : (
        n
      )}
    </span>
  );
}

function Ticks({ days, className }: { days: number; className: string }) {
  return Array.from({ length: days }, (_, d) => <span key={d} className={`h-1 rounded-full bg-accent ${className}`} />);
}

// To the next step: a plain line on the order day, else one tick per day.
function Track({ days }: { days: number }) {
  return (
    <span className="flex flex-1 items-center gap-1 px-2">
      {days ? <Ticks days={days} className="flex-1" /> : <span className="h-px flex-1 bg-text/25" />}
      <svg viewBox="0 0 8 12" className={`h-3 w-2 shrink-0 ${days ? "text-accent" : "text-text/50 -ml-2"}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1.5 1l5 5-5 5" />
      </svg>
    </span>
  );
}

function DigitalNote({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 32 32" className="h-9 w-9 shrink-0 text-text" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="7" width="25" height="18" rx="3" />
        <path d="M4.5 9.5L16 18l11.5-8.5" />
      </svg>
      <p className="text-[15px] leading-[1.5] text-text/70">
        <Link href="/posters/c/dijital" className="font-medium text-text underline underline-offset-4 decoration-text/30 hover:decoration-text">
          Dijital dosya
        </Link>{" "}
        aldıysan üretim ve kargo yok: dosyan 24 saat içinde <span className="whitespace-nowrap">e-postanda</span>.
      </p>
    </div>
  );
}

/* -------------------------------- drawings -------------------------------- */

const PAPER = "bg-white shadow-[0_16px_36px_-12px_rgba(10,10,10,0.28),0_1px_3px_rgba(10,10,10,0.08)]";

function CartArt({ slug, title }: { slug: string; title: string }) {
  return (
    <div className={`w-[200px] rounded-[16px] p-3 ${PAPER}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-[88px] w-[72px] shrink-0 items-center justify-center">
          <FramedPoster slug={slug} alt="" sizes="72px" portrait="h-[92%]" landscape="w-[92%]" />
        </span>
        <span className="min-w-0 text-[12px] leading-[1.4]">
          <span className="block font-medium line-clamp-2">{title}</span>
          <span className="block text-text/60">Çerçeveli</span>
        </span>
      </div>
      <span className="mt-3 flex h-8 items-center justify-center rounded-full bg-accent text-[12px] text-white">Sepete ekle</span>
    </div>
  );
}

function ChatArt({ title }: { title: string }) {
  return (
    <div className="w-[210px] text-[12px] leading-[1.4]">
      <div className={`ml-auto w-[88%] rounded-[14px] rounded-br-[4px] px-3 py-2.5 ${PAPER}`}>
        <p>Merhaba, bu posteri sipariş etmek istiyorum:</p>
        <p className="mt-1 font-medium line-clamp-2">{title}</p>
      </div>
      <div className="mt-3 w-[78%] rounded-[14px] rounded-bl-[4px] bg-accent px-3 py-2.5 text-white">Merhaba! Siparişini aldık.</div>
    </div>
  );
}

// The framed product pulled apart, in CSS 3D and seen almost from the
// front: the print at the back, the clear front panel, then the deep black
// frame of the product page's 3D view. Light comes from the upper left.
const GAP = 205; // px from the middle to the print and to the frame
const PANEL_Z = 110; // the panel hangs near the frame, so the print stays clear
const FACE = 5; // moulding, seen from the front
const DEPTH = 26; // the frame's side
const YAW = 16;

function LayersArt({ slug, aspect }: { slug: string; aspect: number }) {
  const w = aspect > 1 ? 128 : Math.round(152 * aspect);
  const h = aspect > 1 ? Math.round(128 / aspect) : 152;
  const ow = w + 2 * FACE;
  const oh = h + 2 * FACE;
  // A face of the scene, centred, then moved and turned into place.
  const face = (fw: number, fh: number, transform: string, style: React.CSSProperties, children?: React.ReactNode) => (
    <span
      className="absolute left-1/2 top-1/2 block"
      style={{ width: fw, height: fh, marginLeft: -fw / 2, marginTop: -fh / 2, transform, ...style }}
    >
      {children}
    </span>
  );
  // Soft shadow on the floor under each part.
  const floor = (z: number, depth: number, opacity: number) =>
    face(ow, depth, `translate3d(0, ${oh / 2 + 8}px, ${z}px) rotateX(90deg)`, {
      background: `rgba(10,10,10,${opacity})`,
      filter: "blur(9px)",
    });
  return (
    <div className="relative h-full w-[230px] scale-[0.84] xl:scale-110" style={{ perspective: 2600 }}>
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d", transform: `rotateX(-4deg) rotateY(${YAW}deg)` }}>
        {floor(-GAP, 60, 0.3)}
        {floor(PANEL_Z, 40, 0.12)}
        {floor(GAP, 90, 0.45)}

        {face(
          w,
          h,
          `translateZ(${-GAP}px)`,
          { overflow: "hidden", boxShadow: "0 0 1px rgba(10,10,10,0.45), 6px 10px 22px -6px rgba(10,10,10,0.3)" },
          <PosterPicture slug={slug} alt="" sizes="280px" />,
        )}

        {/* Clear panel: a cool tint, a bright edge and a soft reflection. */}
        {face(w, h, `translateZ(${PANEL_Z}px)`, {
          background:
            "linear-gradient(112deg, rgba(255,255,255,0.12) 30%, rgba(255,255,255,0.4) 42%, rgba(255,255,255,0.4) 48%, rgba(255,255,255,0.1) 60%), rgba(176,190,198,0.14)",
          boxShadow: "inset 1px 1px 0 rgba(255,255,255,0.85), inset -1px -1px 0 rgba(120,134,142,0.4), 0 0 0 0.5px rgba(120,134,142,0.45)",
        })}

        {/* Frame: inner walls, outer side and top, then the face. Every
            wall runs 2 px past its edges, under the face, so the white page
            doesn't show through the seams. */}
        {face(DEPTH + 2, h + 4, `translate3d(${w / 2 + 0.5}px, 0, ${GAP - 1.5}px) rotateY(-90deg)`, { background: "linear-gradient(180deg, #232323, #3a3a3a 45%, #2e2e2e)" })}
        {face(w + 4, DEPTH + 2, `translate3d(0, ${h / 2 + 0.5}px, ${GAP - 1.5}px) rotateX(90deg)`, { background: "linear-gradient(90deg, #2c2c2c, #424242)" })}
        {face(DEPTH + 2, oh - 1, `translate3d(${-ow / 2 + 0.5}px, 0, ${GAP - 1.5}px) rotateY(-90deg)`, { background: "linear-gradient(180deg, #2c2c2c, #1c1c1c 40%, #161616)" })}
        {face(ow - 1, DEPTH + 2, `translate3d(0, ${-oh / 2 + 0.5}px, ${GAP - 1.5}px) rotateX(90deg)`, { background: "#333" })}
        {face(ow, oh, `translateZ(${GAP + DEPTH / 2}px)`, { border: `${FACE}px solid #292929`, boxShadow: "0 0 0 0.5px #292929, inset 0 0 0 0.5px #292929", outline: "1px solid transparent" })}
      </div>
    </div>
  );
}

// A flat poster parcel in three-quarter view.
function ParcelArt() {
  return (
    <svg viewBox="0 0 220 190" className="h-[86%] w-auto" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d="M40 152l110 24 34-18-12-10z" fill="#0A0A0A" opacity="0.1" />
      <path d="M40 38l110 24v110L40 148z" fill="#fff" stroke="#0A0A0A" strokeWidth="1.5" />
      <path d="M150 62l26-14v110l-26 14z" fill="#E7E5E4" stroke="#0A0A0A" strokeWidth="1.5" />
      <path d="M40 38l26-14 110 24-26 14z" fill="#F6F6F5" stroke="#0A0A0A" strokeWidth="1.5" />
      <path d="M76 45.900l18 3.900v110l-18-3.900z" fill="#1F4BFF" />
      <path d="M76 45.900l26-14 18 3.900-26 14z" fill="#1238E0" />
      <path d="M108 112l32 7v28l-32-7z" fill="#fff" stroke="#0A0A0A" strokeWidth="1.2" />
      <path d="M114 120.500l20 4.400M114 127l20 4.400M114 133.500l11 2.400" stroke="#0A0A0A" strokeWidth="1.2" />
    </svg>
  );
}
