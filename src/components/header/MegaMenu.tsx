"use client";

import Image from "next/image";
import Link from "next/link";
import { useT } from "@/lib/settings";
import { POSTER_CATEGORY_ORDER, type PosterCategory, posterImage } from "@/lib/posters";
import { CATEGORY_DESC_KEY, CATEGORY_NAME_KEY } from "@/lib/collections";
import { CameraIcon, CalendarIcon, FileIcon, PenIcon, TypeIcon } from "@/components/custom/flowArt";
import BoxFrame3D, { type FrameColor, type FrameSize } from "@/components/custom/BoxFrame3D";

// Desktop header panels: every nav item opens one under the bar on hover —
// four cards that preview what is on that page, then a button to the page
// and a few direct links. Content is drawn from the pages themselves.

// One of the photo print page's 3D box frames, at a fixed angle.
// No slug = an empty frame (the mat window waits for a photo).
type Frame = {
  color: FrameColor;
  size: FrameSize;
  slug?: string;
  rx: number;
  ry: number;
  pos?: { x: number; y: number };
};
type Art =
  | { kind: "posters"; slugs: string[] }
  | { kind: "frames"; frames: Frame[] }
  | { kind: "icon"; Icon: (p: { className?: string }) => React.ReactNode }
  | { kind: "wall"; layout: "salon" | "grid" | "upload" }
  | { kind: "message"; lines: string[] };

// A card without href is a plain illustration (the photo print steps).
type Card = { href?: string; title: string; desc: string; cta?: string; art: Art };
type Menu = {
  cards: Card[];
  primary: { href: string; label: string };
  note?: string;
  more?: { label: string; links: { href: string; label: string }[] };
};

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
      <path d="M8 10h8M8 13h5" />
    </svg>
  );
}

// Collections shown as cards in the shop menu; the rest are text links.
const SHOP_FEATURED: PosterCategory[] = ["film-posters", "music", "cities-travel", "abstract-art"];
// Two uncropped posters per card — different from the home page's
// collection covers so the menu doesn't repeat them.
const SHOP_POSTERS: Record<string, [string, string]> = {
  "film-posters": ["jules-and-jim", "tragedy-of-macbeth"],
  music: ["brubeck-and-basie", "montreux-jazz-festival-10th"],
  "cities-travel": ["sketch-of-manhattan", "lure-of-the-underground"],
  "abstract-art": ["max-bill", "colorful-energy"],
};

export function useMegaMenus(): Record<string, Menu> {
  const t = useT();
  const cat = (c: PosterCategory) => t(CATEGORY_NAME_KEY[c]);
  return {
    "/posters": {
      cards: SHOP_FEATURED.map((c) => ({
        href: `/posters/c/${c}`,
        title: cat(c),
        desc: t(CATEGORY_DESC_KEY[c]),
        cta: t("landingCollectionsCta"),
        art: { kind: "posters", slugs: SHOP_POSTERS[c] },
      })),
      primary: { href: "/posters", label: t("landingPostersViewAll") },
      more: {
        label: t("headerMoreCollections"),
        links: POSTER_CATEGORY_ORDER.filter((c) => !SHOP_FEATURED.includes(c)).map((c) => ({ href: `/posters/c/${c}`, label: cat(c) })),
      },
    },
    // The order flow of the photo print page, one step per card.
    "/fotografini-bastir": {
      cards: [
        {
          title: "Fotoğrafını yükle",
          desc: "JPG, PNG ya da HEIC; fotoğrafın tarayıcından çıkmaz.",
          art: { kind: "frames", frames: [{ color: "white", size: "25x25", rx: -6, ry: -20 }] },
        },
        {
          title: "Çerçeveni ve rengini seç",
          desc: "25 × 25 kare ya da 21 × 30 dikey; siyah ya da beyaz.",
          art: {
            kind: "frames",
            frames: [
              { color: "black", size: "25x25", slug: "colorful-energy", rx: -6, ry: 22 },
              { color: "white", size: "21x30", slug: "summer-people", rx: -6, ry: -22 },
            ],
          },
        },
        {
          title: "Kadrajı ayarla",
          desc: "Fotoğrafı sürükleyerek hangi kısmının görüneceğini seç.",
          art: { kind: "frames", frames: [{ color: "black", size: "21x30", slug: "tennis-match-by-the-sea", rx: 0, ry: 0 }] },
        },
        {
          title: "WhatsApp'tan sipariş ver",
          desc: "Siparişin mesaj olarak hazırlanır; fiyatı oradan iletiriz.",
          art: {
            kind: "message",
            lines: ["Fotoğrafımı çerçeveli olarak bastırmak istiyorum.", "Çerçeve: 21 × 30 cm, siyah", "Paspartu: beyaz", "Adet: 1"],
          },
        },
      ],
      primary: { href: "/fotografini-bastir#baski", label: "Fotoğrafını yükle" },
      note: "Fotoğrafın tarayıcından çıkmaz; siparişini WhatsApp üzerinden iletirsin.",
    },
    "/hediye": {
      cards: [
        {
          href: "/posters/c/music",
          title: "Müzik tutkunu için",
          desc: "Caz festivali ve konser afişleri.",
          cta: "Fikirleri gör",
          art: { kind: "posters", slugs: ["montreux-jazz-1983", "chicago-jazz-festival"] },
        },
        {
          href: "/posters/c/cities-travel",
          title: "Gezgin için",
          desc: "Londra'dan Manhattan'a şehir sahneleri.",
          cta: "Fikirleri gör",
          art: { kind: "posters", slugs: ["hot-dog-spot-london", "wait-in-the-tube"] },
        },
        {
          href: "/posters/c/abstract-art",
          title: "Sanatsever için",
          desc: "Miró ve Max Bill'den modern renk etütleri.",
          cta: "Fikirleri gör",
          art: { kind: "posters", slugs: ["joan-miro-granollers", "bauhaus-single-eye"] },
        },
        {
          href: "/fotografini-bastir",
          title: "Kişisel bir hediye",
          desc: "Birlikte çekilmiş bir fotoğraf, derin çerçevede.",
          cta: "Fotoğrafını bastır",
          art: { kind: "frames", frames: [{ color: "white", size: "25x25", slug: "vintage-pool-day", rx: -5, ry: -16, pos: { x: 50, y: 70 } }] },
        },
      ],
      primary: { href: "/hediye", label: "Hediye rehberine git" },
      more: {
        label: "Diğer fikirler",
        links: [
          { href: "/posters/c/sports", label: "Sporsever için" },
          { href: "/posters/c/illustration", label: "Kitapsever için" },
          { href: "/posters/c/culture", label: "Tarih meraklısı için" },
        ],
      },
    },
    "/ozel-istek": {
      cards: [
        { href: "/ozel-istek", title: "Kendi fotoğrafın", desc: "Bir anı, bir manzara ya da sevdiğin bir kare.", cta: "İncele", art: { kind: "icon", Icon: CameraIcon } },
        { href: "/ozel-istek", title: "Çizim ve illüstrasyon", desc: "Dijital ya da elle yapılmış çizimlerin.", cta: "İncele", art: { kind: "icon", Icon: PenIcon } },
        { href: "/ozel-istek", title: "Logo ve tipografi", desc: "Marka, alıntı ya da sevdiğin bir söz.", cta: "İncele", art: { kind: "icon", Icon: TypeIcon } },
        { href: "/ozel-istek", title: "Özel gün tasarımı", desc: "İsim, tarih ya da harita içeren tasarımlar.", cta: "İncele", art: { kind: "icon", Icon: CalendarIcon } },
      ],
      primary: { href: "/ozel-istek#istek-formu", label: "İsteğini gönder" },
      note: "Tasarımını gönder, baskıya hazırlayalım, onayınla üretelim.",
    },
    "/isletmeler": {
      cards: [
        {
          href: "/isletmeler",
          title: "Mimarlık ofisleri",
          desc: "Projelerinize uygun posterler, projenin ölçülerinde.",
          cta: "İncele",
          art: { kind: "posters", slugs: ["max-bill", "joan-miro-granollers"] },
        },
        {
          href: "/isletmeler",
          title: "Oteller",
          desc: "Lobi, koridor ve odalar için uyumlu bir seçki.",
          cta: "İncele",
          art: { kind: "posters", slugs: ["vintage-pool-day", "tennis-match-by-the-sea"] },
        },
        {
          href: "/isletmeler",
          title: "Kafe ve restoranlar",
          desc: "Tek bir duvardan bütün salona kadar.",
          cta: "İncele",
          art: { kind: "posters", slugs: ["hot-dog-spot-london", "montreux-jazz-1983"] },
        },
        {
          href: "/isletmeler#danismanlik",
          title: "Ücretsiz danışmanlık",
          desc: "Seçkiyi, ölçüleri ve çerçeveyi birlikte belirleyelim.",
          cta: "Bize ulaşın",
          art: { kind: "icon", Icon: ChatIcon },
        },
      ],
      primary: { href: "/isletmeler#danismanlik", label: "Ücretsiz danışmanlık al" },
      note: "Özel ölçü · Toplu siparişe özel fiyat · Minimum adet yok",
    },
    "/app": {
      cards: [
        {
          href: "/app",
          title: "Duvarının ölçüsüyle başla",
          desc: "Posterleri duvarının gerçek ölçüsünde yerleştir.",
          cta: "Tasarla",
          art: { kind: "wall", layout: "salon" },
        },
        {
          href: "/app",
          title: "Hazır düzenler",
          desc: "Izgara, üçleme, yan yana; tek tıkla dene.",
          cta: "Tasarla",
          art: { kind: "wall", layout: "grid" },
        },
        {
          href: "/app",
          title: "Kendi görselini ekle",
          desc: "Fotoğrafını ya da tasarımını yükleyip çerçevele.",
          cta: "Tasarla",
          art: { kind: "wall", layout: "upload" },
        },
        {
          href: "/app",
          title: "PDF olarak indir",
          desc: "Tasarımını kaydet, siparişte yanında olsun.",
          cta: "Tasarla",
          art: { kind: "icon", Icon: FileIcon },
        },
      ],
      primary: { href: "/app", label: "Tasarlamaya başla" },
      note: "Tablet ya da bilgisayar ekranında çalışır.",
    },
  };
}

/* ---------------------------------- art ---------------------------------- */

const SHEET_SHADOW = "shadow-[0_6px_18px_rgba(10,10,10,0.18)]";

function PosterPair({ slugs }: { slugs: string[] }) {
  return (
    <>
      {slugs.map((slug) => (
        <Image
          key={slug}
          src={posterImage(slug, "tile")}
          alt=""
          width={300}
          height={430}
          sizes="140px"
          className={`h-[80%] w-auto ${SHEET_SHADOW} transition-transform duration-500 group-hover:-translate-y-1`}
        />
      ))}
    </>
  );
}

// The photo print page's 3D box frame (white mat included), held still.
function Frame3D({ frame, single }: { frame: Frame; single: boolean }) {
  return (
    <BoxFrame3D
      still={{ rx: frame.rx, ry: frame.ry }}
      size={frame.size}
      color={frame.color}
      photoUrl={frame.slug ? posterImage(frame.slug, "tile") : null}
      pos={frame.pos}
      rootClassName={`${single ? "w-[72%]" : "w-[50%] -mx-[7%]"} h-[96%] transition-transform duration-500 group-hover:-translate-y-1`}
      className="h-full"
      placeholder={<div className="h-full w-full bg-card/60" />}
    />
  );
}

// The order message the photo print page prepares, as a chat bubble.
function MessageArt({ lines }: { lines: string[] }) {
  const [first, ...rest] = lines;
  return (
    <div className="w-[74%] transition-transform duration-500 group-hover:-translate-y-1">
      <div className="ml-auto w-[92%] rounded-[14px] rounded-br-[4px] bg-white p-3 text-[11px] leading-snug text-text shadow-[0_8px_22px_-8px_rgba(10,10,10,0.25)]">
        <p>{first}</p>
        <ul className="mt-1.5 text-text/70">
          {rest.map((l) => (
            <li key={l}>- {l}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// A small white wall with framed posters, for the wall designer cards.
const WALLS: Record<"salon" | "grid" | "upload", { slug?: string; l: number; t: number; w: number; h: number }[]> = {
  salon: [
    { slug: "parasite", l: 12, t: 24, w: 20, h: 48 },
    { slug: "bauhaus-single-eye", l: 38, t: 14, w: 26, h: 68 },
    { slug: "now-is-now", l: 70, t: 24, w: 20, h: 48 },
  ],
  grid: [
    { slug: "max-bill", l: 30, t: 10, w: 18, h: 36 },
    { slug: "colorful-energy", l: 52, t: 10, w: 18, h: 36 },
    { slug: "city-on-the-move", l: 30, t: 52, w: 18, h: 36 },
    { slug: "climax", l: 52, t: 52, w: 18, h: 36 },
  ],
  upload: [
    { slug: "summer-people", l: 22, t: 18, w: 24, h: 62 },
    { l: 54, t: 18, w: 24, h: 62 },
  ],
};

function MiniWall({ layout }: { layout: keyof typeof WALLS }) {
  return (
    <div className="relative w-[78%] aspect-[16/9] bg-white rounded-[4px] ring-1 ring-black/[0.06] transition-transform duration-500 group-hover:-translate-y-1">
      {WALLS[layout].map((p, i) => (
        <div
          key={i}
          className={`absolute ${p.slug ? "bg-[#1A1A1A] p-[2px] shadow-[0_6px_12px_-4px_rgba(0,0,0,0.4)]" : "border-[1.5px] border-dashed border-accent/60 grid place-items-center"}`}
          style={{ left: `${p.l}%`, top: `${p.t}%`, width: `${p.w}%`, height: `${p.h}%` }}
        >
          {p.slug ? (
            <div className="relative h-full w-full">
              <Image src={posterImage(p.slug, "tile")} alt="" fill sizes="60px" className="object-cover" />
            </div>
          ) : (
            <svg viewBox="0 0 16 16" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

function CardArt({ art }: { art: Art }) {
  switch (art.kind) {
    case "posters":
      return <PosterPair slugs={art.slugs} />;
    case "frames":
      return (
        <>
          {art.frames.map((f) => (
            <Frame3D key={`${f.slug}-${f.size}-${f.color}`} frame={f} single={art.frames.length === 1} />
          ))}
        </>
      );
    case "icon":
      return (
        <span className="grid place-items-center h-20 w-20 rounded-full bg-white text-accent shadow-[0_6px_18px_-6px_rgba(10,10,10,0.18)] transition-transform duration-500 group-hover:-translate-y-1">
          <art.Icon className="h-9 w-9" />
        </span>
      );
    case "wall":
      return <MiniWall layout={art.layout} />;
    case "message":
      return <MessageArt lines={art.lines} />;
  }
}

/* --------------------------------- panel --------------------------------- */

function CardBody({ card: c }: { card: Card }) {
  return (
    <>
      <div className="aspect-[4/3] rounded-[16px] bg-card flex items-center justify-center gap-[6%] overflow-hidden">
        <CardArt art={c.art} />
      </div>
      <p className="mt-3 text-[17px] font-medium tracking-[-0.01em] text-text">
        {c.title}
      </p>
      <p className="mt-1 text-[13px] leading-snug text-text/65 line-clamp-2 min-h-[2lh]">{c.desc}</p>
      {/* Without a link the line stays empty, so every panel keeps its height. */}
      <span className="mt-1.5 block min-h-[1lh] text-[13px] font-medium text-accent group-hover:text-accent-hover">{c.cta}</span>
    </>
  );
}

export function MegaMenuPanel({
  menu,
  onLinkClick,
}: {
  menu: Menu;
  onLinkClick: (href: string) => void;
}) {
  return (
    <div className="site-container pt-6 pb-8">
      <ul className="grid grid-cols-4 gap-4">
        {menu.cards.map((c) => (
          <li key={c.title}>
            {c.href ? (
              <Link href={c.href} onClick={() => onLinkClick(c.href!)} className="group block">
                <CardBody card={c} />
              </Link>
            ) : (
              <CardBody card={c} />
            )}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center gap-8">
        <Link
          href={menu.primary.href}
          onClick={() => onLinkClick(menu.primary.href)}
          className="btn-pill btn-outline h-11 px-8 text-[15px] shrink-0"
        >
          {menu.primary.label}
        </Link>
        {menu.more && (
          <div className="flex items-center gap-5 text-[14px] min-w-0">
            <span className="text-text/50 whitespace-nowrap">{menu.more.label}</span>
            {menu.more.links.map((l) => (
              <Link key={l.href} href={l.href} className="font-medium text-text/80 hover:text-accent whitespace-nowrap transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        )}
        {menu.note && <p className="text-[14px] text-text/55">{menu.note}</p>}
      </div>
    </div>
  );
}
