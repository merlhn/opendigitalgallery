"use client";

import Image from "next/image";
import Link from "next/link";
import { useT } from "@/lib/settings";
import PosterPicture from "@/components/PosterPicture";
import {
  POSTER_COLOR_SLUG,
  POSTER_COLOR_SWATCH,
  type PosterCategory,
  type PosterColor,
  posterImage,
} from "@/lib/posters";
import { CATEGORY_DESC_KEY, CATEGORY_NAME_KEY, COLLECTION_COVER, COLOR_NAME_KEY } from "@/lib/collections";
import { FRAMES, FRAME_PRICE_FROM, priceLabel } from "@/lib/frames";
import { CameraIcon, CalendarIcon, PenIcon, TypeIcon } from "@/components/custom/flowArt";
import BoxFrame3D, { type FrameColor, type FrameSize } from "@/components/custom/BoxFrame3D";
import FramedPoster from "@/components/FramedPoster";

// Desktop header panels: every nav item opens one under the bar on hover.
// The shop's panel is a directory (themes, colours, gift ideas); the others
// show four cards that preview what is on that page, then a button to the
// page and a few direct links. Content is drawn from the pages themselves.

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
  | { kind: "poster"; slug: string }
  | { kind: "frame"; frame: Frame }
  | { kind: "icon"; Icon: (p: { className?: string }) => React.ReactNode }
  | { kind: "wall"; layout: "salon" | "grid" | "upload" | "pdf" }
  | { kind: "message"; lines: string[] }
  | { kind: "photo"; src: string; alt: string };

// A card without href is a plain illustration (the photo print steps).
// `cta` is the link line under the description ("Posterleri incele").
type Card = { href?: string; title: string; desc: string; cta?: string; art: Art };
type Menu = {
  // Shown in the grey column, with the note and the page's button.
  title: string;
  note: string;
  cards: Card[];
  primary: { href: string; label: string };
};

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
      <path d="M8 10h8M8 13h5" />
    </svg>
  );
}

export function useMegaMenus(): Record<string, Menu> {
  return {
    // The four wooden frames, each its own card.
    "/cerceveler": {
      title: "Çerçeveler",
      cards: FRAMES.map((f) => ({
        href: `/cerceveler/${f.slug}`,
        title: `${f.name} ahşap çerçeve`,
        desc: f.lead,
        cta: `${priceLabel(FRAME_PRICE_FROM)}'den başlayan fiyatlar`,
        art: { kind: "photo", src: f.photos[0].file, alt: f.photos[0].alt },
      })),
      primary: { href: "/cerceveler", label: "Çerçeveleri gör" },
      note: "Beyaz paspartulu, 1 cm ahşap profil, 3 cm derin; seçtiğin boyutta yapılır.",
    },
    // The order flow of the photo print page, one step per card.
    "/fotografini-bastir": {
      title: "Fotoğraf baskı",
      cards: [
        {
          title: "Fotoğrafını yükle",
          desc: "JPG, PNG ya da HEIC; fotoğrafın tarayıcından çıkmaz.",
          art: { kind: "frame", frame: { color: "white", size: "25x25", rx: -6, ry: -20 } },
        },
        {
          title: "Çerçeveni ve rengini seç",
          desc: "25 × 25 kare ya da 21 × 30 dikey; siyah ya da beyaz.",
          art: { kind: "frame", frame: { color: "black", size: "25x25", slug: "colorful-energy", rx: -6, ry: 22 } },
        },
        {
          title: "Kadrajı ayarla",
          desc: "Fotoğrafı sürükleyerek hangi kısmının görüneceğini seç.",
          art: { kind: "frame", frame: { color: "black", size: "21x30", slug: "tennis-match-by-the-sea", rx: 0, ry: 0 } },
        },
        {
          title: "WhatsApp'tan sipariş ver",
          desc: "Siparişin mesaj olarak hazırlanır; fiyatı oradan iletiriz.",
          art: {
            kind: "message",
            lines: ["Çerçeveli fotoğraf baskısı istiyorum.", "21 × 30 cm, siyah", "1 adet"],
          },
        },
      ],
      primary: { href: "/fotografini-bastir#baski", label: "Fotoğrafını yükle" },
      note: "Fotoğrafın tarayıcından çıkmaz; siparişini WhatsApp üzerinden iletirsin.",
    },
    "/ozel-istek": {
      title: "Özel istek",
      cards: [
        { href: "/ozel-istek", title: "Kendi fotoğrafın", desc: "Bir anı, bir manzara ya da sevdiğin bir kare.", art: { kind: "icon", Icon: CameraIcon } },
        { href: "/ozel-istek", title: "Çizim ve illüstrasyon", desc: "Dijital ya da elle yapılmış çizimlerin.", art: { kind: "icon", Icon: PenIcon } },
        { href: "/ozel-istek", title: "Logo ve tipografi", desc: "Marka, alıntı ya da sevdiğin bir söz.", art: { kind: "icon", Icon: TypeIcon } },
        { href: "/ozel-istek", title: "Özel gün tasarımı", desc: "İsim, tarih ya da harita içeren tasarımlar.", art: { kind: "icon", Icon: CalendarIcon } },
      ],
      primary: { href: "/ozel-istek#istek-formu", label: "İsteğini gönder" },
      note: "Tasarımını gönder, baskıya hazırlayalım, onayınla üretelim.",
    },
    "/isletmeler": {
      title: "İşletmeler",
      cards: [
        {
          href: "/isletmeler",
          title: "Mimarlık ofisleri",
          desc: "Projelerinize uygun posterler, projenin ölçülerinde.",
          art: { kind: "poster", slug: "max-bill" },
        },
        {
          href: "/isletmeler",
          title: "Oteller",
          desc: "Lobi, koridor ve odalar için uyumlu bir seçki.",
          art: { kind: "poster", slug: "vintage-pool-day" },
        },
        {
          href: "/isletmeler",
          title: "Kafe ve restoranlar",
          desc: "Tek bir duvardan bütün salona kadar.",
          art: { kind: "poster", slug: "montreux-jazz-1983" },
        },
        {
          href: "/isletmeler#danismanlik",
          title: "Ücretsiz danışmanlık",
          desc: "Seçkiyi, ölçüleri ve çerçeveyi birlikte belirleyelim.",
          art: { kind: "icon", Icon: ChatIcon },
        },
      ],
      primary: { href: "/isletmeler#danismanlik", label: "Ücretsiz danışmanlık al" },
      note: "Özel ölçü · Toplu siparişe özel fiyat · Minimum adet yok",
    },
    "/app": {
      title: "Duvar tasarlayıcı",
      cards: [
        {
          href: "/app",
          title: "Duvarının ölçüsüyle başla",
          desc: "Posterleri duvarının gerçek ölçüsünde yerleştir.",
          art: { kind: "wall", layout: "salon" },
        },
        {
          href: "/app",
          title: "Hazır düzenler",
          desc: "Izgara, üçleme, yan yana; tek tıkla dene.",
          art: { kind: "wall", layout: "grid" },
        },
        {
          href: "/app",
          title: "Kendi görselini ekle",
          desc: "Fotoğrafını ya da tasarımını yükleyip çerçevele.",
          art: { kind: "wall", layout: "upload" },
        },
        {
          href: "/app",
          title: "PDF olarak indir",
          desc: "Tasarımını kaydet, siparişte yanında olsun.",
          art: { kind: "wall", layout: "pdf" },
        },
      ],
      primary: { href: "/app", label: "Tasarlamaya başla" },
      note: "Tablet ya da bilgisayar ekranında çalışır.",
    },
  };
}

/* ---------------------------------- art ---------------------------------- */

const SHEET_SHADOW = "shadow-[0_6px_18px_rgba(10,10,10,0.18)]";

// One framed poster, most of the card's height.
function CardPoster({ slug }: { slug: string }) {
  return (
    <FramedPoster
      slug={slug}
      alt=""
      sizes="140px"
      portrait="h-[82%]"
      landscape="w-[82%]"
      className={`${SHEET_SHADOW} transition-transform duration-500 group-hover:-translate-y-1`}
    />
  );
}

// The photo print page's 3D box frame (white mat included), held still.
function Frame3D({ frame }: { frame: Frame }) {
  return (
    <BoxFrame3D
      still={{ rx: frame.rx, ry: frame.ry }}
      size={frame.size}
      color={frame.color}
      photoUrl={frame.slug ? posterImage(frame.slug, "tile") : null}
      pos={frame.pos}
      rootClassName="w-[72%] h-[96%] transition-transform duration-500 group-hover:-translate-y-1"
      className="h-full"
      placeholder={<div className="h-full w-full bg-card/60" />}
    />
  );
}

// The order message the photo print page prepares, as a chat bubble.
function MessageArt({ lines }: { lines: string[] }) {
  const [first, ...rest] = lines;
  return (
    <div className="w-[84%] transition-transform duration-500 group-hover:-translate-y-1">
      <div className="ml-auto w-[94%] rounded-[14px] rounded-br-[4px] bg-white px-3 py-2.5 text-[10.5px] leading-snug text-text shadow-[0_8px_22px_-8px_rgba(10,10,10,0.25)]">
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

// A small white wall with framed posters, for the wall designer cards. Each
// poster is a 2D frame like the site's framed tiles (.poster-frame).
// The wall designer cards. Each card is a small white wall; the posters
// on it are the tile images (2:3) in thin black frames, sized by height so
// their proportions never distort, centred like the designer's presets.
const WALLS: Record<"salon" | "grid" | "upload" | "pdf", { slug?: string; h: number }[]> = {
  // Three posters at the real size ratio of 50 × 70 beside a 60 × 90.
  salon: [
    { slug: "parasite", h: 42 },
    { slug: "bauhaus-single-eye", h: 56 },
    { slug: "the-french-dispatch", h: 42 },
  ],
  // Empty frames only: the preset is the layout, not the pictures.
  grid: [{ h: 36 }, { h: 36 }, { h: 36 }, { h: 36 }, { h: 36 }, { h: 36 }],
  upload: [{ slug: "summer-people", h: 62 }, { h: 62 }],
  pdf: [],
};

// The PDF card: a sheet of paper with the wall plan drawn on it.
function PlanSheet() {
  return (
    <div className="absolute left-1/2 top-1/2 h-[82%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-[2px] bg-white shadow-[0_10px_24px_-8px_rgba(10,10,10,0.35),0_0_0_1px_rgba(10,10,10,0.06)] p-[9%]">
      <div className="relative h-[52%] w-full border border-text/20">
        <span className="absolute left-[12%] top-[22%] h-[44%] w-[16%] bg-text/70" />
        <span className="absolute left-[36%] top-[12%] h-[64%] w-[26%] bg-text/70" />
        <span className="absolute left-[70%] top-[22%] h-[44%] w-[16%] bg-text/70" />
      </div>
      <span className="mt-[10%] block h-[4%] w-[70%] rounded-full bg-text/35" />
      <span className="mt-[6%] block h-[4%] w-[50%] rounded-full bg-text/20" />
      <span className="mt-[6%] block h-[4%] w-[60%] rounded-full bg-text/20" />
    </div>
  );
}

// One piece on the mini wall: a framed poster, an empty frame, or (for the
// upload card) the dashed drop target. Height in % of the wall; width
// follows the tile's 2:3 proportion.
function WallPiece({ slug, h, dashed }: { slug?: string; h: number; dashed?: boolean }) {
  if (dashed) {
    return (
      <div className="grid place-items-center border-[1.5px] border-dashed border-accent/60" style={{ height: `${h}%`, aspectRatio: "2 / 3" }}>
        <svg viewBox="0 0 16 16" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
          <path d="M8 3v10M3 8h10" />
        </svg>
      </div>
    );
  }
  return (
    <div className="bg-[#292929] p-[2px] shadow-[0_6px_12px_-4px_rgba(0,0,0,0.4)]" style={{ height: `${h}%`, aspectRatio: "2 / 3" }}>
      {slug ? (
        <div className="relative h-full w-full">
          <PosterPicture slug={slug} alt="" sizes="60px" />
        </div>
      ) : (
        <div className="h-full w-full bg-white" />
      )}
    </div>
  );
}

function MiniWall({ layout }: { layout: keyof typeof WALLS }) {
  const pieces = WALLS[layout];
  return (
    // The card itself is the wall: white edge to edge, so no grey card shows
    // around it. The pieces lift a little on hover.
    <div className="relative h-full w-full bg-white transition-transform duration-500 group-hover:-translate-y-1">
      {layout === "pdf" && <PlanSheet />}
      {layout === "grid" ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-[6%]">
          {[pieces.slice(0, 3), pieces.slice(3)].map((row, r) => (
            <div key={r} className="flex justify-center gap-[4%]" style={{ height: `${row[0].h}%` }}>
              {row.map((p, i) => (
                <WallPiece key={i} h={100} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex h-full w-full items-center justify-center gap-[4%]">
          {pieces.map((p, i) => (
            <WallPiece key={i} slug={p.slug} h={p.h} dashed={layout === "upload" && !p.slug} />
          ))}
        </div>
      )}
    </div>
  );
}

function CardArt({ art }: { art: Art }) {
  switch (art.kind) {
    case "poster":
      return <CardPoster slug={art.slug} />;
    case "frame":
      return <Frame3D frame={art.frame} />;
    case "icon":
      return (
        <span className="grid place-items-center h-14 w-14 rounded-full bg-white text-accent shadow-[0_6px_18px_-6px_rgba(10,10,10,0.18)] transition-transform duration-500 group-hover:-translate-y-1">
          <art.Icon className="h-7 w-7" />
        </span>
      );
    case "wall":
      return <MiniWall layout={art.layout} />;
    case "message":
      return <MessageArt lines={art.lines} />;
    case "photo":
      return (
        <div className="relative h-full w-full transition-transform duration-500 group-hover:-translate-y-1">
          <Image src={art.src} alt={art.alt} fill sizes="200px" className="object-contain mix-blend-multiply p-[10%]" />
        </div>
      );
  }
}

/* --------------------------------- panel --------------------------------- */

// Every header panel has the same height: the Mağaza panel's content
// height. Columns and cards stretch to it, so switching menus doesn't make
// the dropdown jump.
const PANEL_ROW = "flex gap-6 h-[290px]";

function CardBody({ card: c }: { card: Card }) {
  return (
    <>
      <div className="h-[140px] shrink-0 rounded-[14px] bg-card flex items-center justify-center overflow-hidden">
        <CardArt art={c.art} />
      </div>
      <p className="mt-2.5 min-h-[2lh] text-[14px] leading-snug font-medium tracking-[-0.01em] text-text group-hover:text-accent transition-colors line-clamp-2">
        {c.title}
      </p>
      <p className="mt-0.5 text-[12.5px] leading-snug text-text/65 line-clamp-2 min-h-[2lh]">{c.desc}</p>
      {c.cta && <p className="mt-auto pb-[29px] pt-2 text-[12.5px] leading-[18px] font-medium text-accent">{c.cta}</p>}
    </>
  );
}

// The service pages' panels, sized like the directories: a grey column
// with the page's name, a note and its button, then four small cards.
export function MegaMenuPanel({
  menu,
  onLinkClick,
}: {
  menu: Menu;
  onLinkClick: (href: string) => void;
}) {
  return (
    <div className="px-5 py-5">
      <div className={PANEL_ROW}>
        <div className="shrink-0 w-[210px] rounded-[14px] bg-card p-5 flex flex-col">
          <ColumnHeading>{menu.title}</ColumnHeading>
          <p className="text-[13px] leading-snug text-text/65">{menu.note}</p>
          <div className="mt-auto pt-4">
            <Link
              href={menu.primary.href}
              onClick={() => onLinkClick(menu.primary.href)}
              className="btn-pill btn-accent h-9 px-5 text-[13px]"
            >
              {menu.primary.label}
            </Link>
          </div>
        </div>
        <ul className="flex-1 min-w-0 grid grid-cols-4 gap-3">
          {menu.cards.map((c) => (
            <li key={c.title} className="flex flex-col">
              {c.href ? (
                <Link href={c.href} onClick={() => onLinkClick(c.href!)} className="group flex flex-1 flex-col">
                  <CardBody card={c} />
                </Link>
              ) : (
                <div className="flex flex-1 flex-col">
                  <CardBody card={c} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------- directory panels --------------------------- */

// Mağaza, Renk and Hediye start with a grey column (links or a note, and
// the page's button); Mağaza then shows four edit cards, Tema, Renk and
// Hediye a grid of poster tiles that fills the panel. Every link opens a
// listing; colours and "Yatay posterler" open /posters filtered (see
// PostersFilter's ?renk= and ?yon=).
export type DirectoryKey = "shop" | "theme" | "color" | "gift";

type DirLink = { href: string; label: string };

// Shop links only: gifting, printing and the wall designer have their own
// nav items. At most four rows: the card is PANEL_ROW high and the button
// under the list has to stay inside it.
const SHOP_LINKS: DirLink[] = [
  { href: "/kategoriler", label: "Kategoriler" },
  { href: "/kategoriler#sanatcilar", label: "Sanatçıya göre" },
  { href: "/kategoriler#odalar", label: "Odaya göre" },
  { href: "/posters/c/cerceveli", label: "Çerçeveli posterler" },
];

// Category edits, worded for who they suit, each shown with two of its
// posters (portrait ones, so the pair fits the card).
const SHOP_EDITS: { category: PosterCategory; title: string; slug: string }[] = [
  { category: "film-posters", title: "Sinemaseverler için", slug: "the-french-dispatch" },
  { category: "famous-paintings", title: "Sanat tarihinin klasikleri", slug: "girl-with-a-pearl-earring" },
  { category: "abstract-art", title: "Soyut sanat", slug: "joan-miro-granollers" },
  { category: "pop-art", title: "Pop art ve sokak sanatı", slug: "keith-haring-tony-shafrazi" },
  { category: "music", title: "Müzik ve konser afişleri", slug: "nina-simone-apollo-theatre" },
];

const GIFT_LINKS: DirLink[] = [
  { href: "/hediye", label: "Hediye rehberi" },
  { href: "/fotografini-bastir", label: "Fotoğraf baskısı" },
  { href: "/ozel-istek", label: "Kişiye özel tasarım" },
];

// The gift guide's ideas by interest (/hediye).
// Gift ideas: who it is for, and the theme that suits them.
const GIFT_IDEAS: { category: PosterCategory; label: string }[] = [
  { category: "music", label: "Müzik tutkunu için" },
  { category: "cities-travel", label: "Gezgin için" },
  { category: "abstract-art", label: "Sanatsever için" },
  { category: "sports", label: "Sporsever için" },
  { category: "illustration", label: "Kitapsever için" },
  { category: "culture", label: "Tarih meraklısı için" },
];

// The colour panel's groups, warm to neutral.
const COLOR_GROUPS: { label: string; colors: PosterColor[] }[] = [
  { label: "Sıcak", colors: ["red", "orange", "yellow", "pink"] },
  { label: "Soğuk", colors: ["blue", "green", "purple"] },
  { label: "Nötr", colors: ["white", "black", "neutral"] },
];

const ROW = "flex items-center gap-2.5 py-1 text-[14px] text-text/85 hover:text-accent transition-colors whitespace-nowrap";

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return <p className="mb-1.5 text-[14px] font-semibold tracking-[-0.01em] text-text">{children}</p>;
}

function LinkList({ links, onLinkClick }: { links: DirLink[]; onLinkClick: () => void }) {
  return (
    <ul>
      {links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} onClick={onLinkClick} className={ROW}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// The shop's panel follows the service panels: a grey column of links and
// the button, then four cards, here the category edits.
function ShopPanel({ onLinkClick }: { onLinkClick: () => void }) {
  const t = useT();
  return (
    <div className={PANEL_ROW}>
      <div className="shrink-0 w-[210px] rounded-[14px] bg-card p-5 flex flex-col">
        <ColumnHeading>Keşfet</ColumnHeading>
        <LinkList links={SHOP_LINKS} onLinkClick={onLinkClick} />
        <div className="mt-auto pt-4">
          <Link href="/posters" onClick={onLinkClick} className="btn-pill btn-accent h-9 px-5 text-[13px]">
            {t("landingPostersViewAll")}
          </Link>
        </div>
      </div>
      <ul className="flex-1 min-w-0 grid grid-cols-5 gap-3">
        {SHOP_EDITS.map((e) => (
          <li key={e.category} className="flex flex-col">
            <Link href={`/posters/c/${e.category}`} onClick={onLinkClick} className="group flex flex-1 flex-col">
              <CardBody
                card={{
                  title: e.title,
                  desc: t(CATEGORY_DESC_KEY[e.category]),
                  cta: "Posterleri incele",
                  art: { kind: "poster", slug: e.slug },
                }}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The themes in two columns: art, then subjects. Each line has a round
// crop of the theme's cover poster; "Tümünü gör" opens the categories page.
const THEME_COLUMNS: { label: string; categories: PosterCategory[] }[] = [
  { label: "Sanat", categories: ["famous-paintings", "abstract-art", "illustration", "pop-art", "botanical-nature", "typography", "culture"] },
  { label: "Konular", categories: ["film-posters", "music", "sports", "cities-travel", "food-drink", "vintage-ads"] },
];

function ThemePanel({ onLinkClick }: { onLinkClick: () => void }) {
  const t = useT();
  return (
    <div className={PANEL_ROW}>
      {THEME_COLUMNS.map((col, i) => (
        <div key={col.label} className={`flex flex-1 min-w-0 flex-col ${i > 0 ? "border-l border-text/10 pl-8" : ""}`}>
          <ColumnHeading>{col.label}</ColumnHeading>
          <ul>
            {col.categories.map((c) => (
              <li key={c}>
                <Link href={`/posters/c/${c}`} onClick={onLinkClick} className="group flex items-center gap-3 py-[3px] text-[14px] text-text/85 hover:text-accent transition-colors">
                  <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-inset ring-black/10">
                    <PosterPicture slug={COLLECTION_COVER[c]} alt="" sizes="28px" className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
                  </span>
                  {t(CATEGORY_NAME_KEY[c])}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/kategoriler" onClick={onLinkClick} className="mt-auto self-start text-[14px] font-medium text-text underline underline-offset-4 decoration-text/40 hover:text-accent transition-colors">
            Tümünü gör
          </Link>
        </div>
      ))}
      {/* A gallery wall photo, with the listing's button on it. */}
      <Link href="/posters" onClick={onLinkClick} className="group relative block h-full w-[300px] shrink-0 overflow-hidden rounded-[14px]">
        <Image src="/lifestyle/rehber/galeri-duvari-gunduz.webp" alt="" fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="absolute inset-x-5 bottom-4 btn-pill h-10 bg-white text-[13px] font-medium text-text shadow-[0_6px_18px_-6px_rgba(10,10,10,0.3)]">
          Öne çıkan posterler
        </span>
      </Link>
    </div>
  );
}

function ColorPanel({ onLinkClick }: { onLinkClick: () => void }) {
  const t = useT();
  return (
    <div className={`${PANEL_ROW} flex-col gap-0`}>
      <div className="flex items-baseline justify-between">
        <ColumnHeading>Renge göre</ColumnHeading>
        <Link href="/posters#tum-posterler" onClick={onLinkClick} className="text-[14px] font-medium text-text underline underline-offset-4 decoration-text/40 hover:text-accent transition-colors">
          Tüm posterler
        </Link>
      </div>
      {/* Three groups of swatches, divided by hairlines; nothing else. */}
      <div className="flex flex-1 min-h-0">
        {COLOR_GROUPS.map((g, i) => (
          <div key={g.label} className={`flex-1 ${i > 0 ? "border-l border-text/10 pl-8" : ""} ${i < COLOR_GROUPS.length - 1 ? "pr-8" : ""}`}>
            <p className="text-[12.5px] text-text/55">{g.label}</p>
            <ul className="mt-1">
              {g.colors.map((c) => (
                <li key={c}>
                  <Link href={`/posters?renk=${POSTER_COLOR_SLUG[c]}#tum-posterler`} onClick={onLinkClick} className="group flex items-center gap-3 py-[5px] text-[14px] text-text/85 hover:text-accent transition-colors">
                    <span
                      className="h-7 w-7 shrink-0 rounded-full ring-1 ring-inset ring-black/10 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: POSTER_COLOR_SWATCH[c] }}
                    />
                    {t(COLOR_NAME_KEY[c])}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function GiftPanel({ onLinkClick }: { onLinkClick: () => void }) {
  return (
    <div className={PANEL_ROW}>
      <div className="shrink-0 w-[210px] rounded-[14px] bg-card p-5 flex flex-col">
        <ColumnHeading>Hediye</ColumnHeading>
        <LinkList links={GIFT_LINKS} onLinkClick={onLinkClick} />
        <div className="mt-auto pt-4">
          <Link href="/hediye" onClick={onLinkClick} className="btn-pill btn-accent h-9 px-5 text-[13px]">
            Hediye rehberine git
          </Link>
        </div>
      </div>
      {/* Who it is for: each line opens the theme that suits them. */}
      <div className="flex-1 min-w-0 pt-5">
        <ColumnHeading>Kime hediye?</ColumnHeading>
        <LinkList links={GIFT_IDEAS.map((g) => ({ href: `/posters/c/${g.category}`, label: g.label }))} onLinkClick={onLinkClick} />
      </div>
      {/* A gallery wall photo, with the gift guide's button on it. */}
      <Link href="/hediye" onClick={onLinkClick} className="group relative block h-full w-[300px] shrink-0 overflow-hidden rounded-[14px]">
        <Image src="/lifestyle/rehber/galeri-duvari-kanepe-gunduz.webp" alt="" fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="absolute inset-x-5 bottom-4 btn-pill h-10 bg-white text-[13px] font-medium text-text shadow-[0_6px_18px_-6px_rgba(10,10,10,0.3)]">
          Hediyelere göz at
        </span>
      </Link>
    </div>
  );
}

export function DirectoryPanel({ panel, onLinkClick }: { panel: DirectoryKey; onLinkClick: () => void }) {
  const Panel = { shop: ShopPanel, theme: ThemePanel, color: ColorPanel, gift: GiftPanel }[panel];
  return (
    <div className="px-5 py-5">
      <Panel onLinkClick={onLinkClick} />
    </div>
  );
}
