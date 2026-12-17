"use client";

import Image from "next/image";
import Link from "next/link";
import { useT } from "@/lib/settings";
import {
  POSTERS,
  POSTER_CATEGORY_ORDER,
  POSTER_COLOR_ORDER,
  POSTER_COLOR_SLUG,
  POSTER_COLOR_SWATCH,
  type PosterCategory,
  type PosterColor,
  posterImage,
  postersInCategory,
} from "@/lib/posters";
import { CATEGORY_NAME_KEY, COLLECTION_COVER, COLOR_NAME_KEY } from "@/lib/collections";
import { CameraIcon, CalendarIcon, FileIcon, PenIcon, TypeIcon } from "@/components/custom/flowArt";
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
  | { kind: "posters"; slugs: string[] }
  | { kind: "frames"; frames: Frame[] }
  | { kind: "icon"; Icon: (p: { className?: string }) => React.ReactNode }
  | { kind: "wall"; layout: "salon" | "grid" | "upload" }
  | { kind: "message"; lines: string[] };

// A card without href is a plain illustration (the photo print steps).
type Card = { href?: string; title: string; desc: string; art: Art };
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
    // The order flow of the photo print page, one step per card.
    "/fotografini-bastir": {
      title: "Fotoğraf baskı",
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
    "/ozel-istek": {
      title: "Özel üretim",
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
          art: { kind: "posters", slugs: ["max-bill", "joan-miro-granollers"] },
        },
        {
          href: "/isletmeler",
          title: "Oteller",
          desc: "Lobi, koridor ve odalar için uyumlu bir seçki.",
          art: { kind: "posters", slugs: ["vintage-pool-day", "tennis-match-by-the-sea"] },
        },
        {
          href: "/isletmeler",
          title: "Kafe ve restoranlar",
          desc: "Tek bir duvardan bütün salona kadar.",
          art: { kind: "posters", slugs: ["hot-dog-spot-london", "montreux-jazz-1983"] },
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
        <FramedPoster
          key={slug}
          slug={slug}
          sizes="140px"
          className={`${SHEET_SHADOW} transition-transform duration-500 group-hover:-translate-y-1`}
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
          className={`absolute ${p.slug ? "bg-[#292929] p-[2px] shadow-[0_6px_12px_-4px_rgba(0,0,0,0.4)]" : "border-[1.5px] border-dashed border-accent/60 grid place-items-center"}`}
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
        <span className="grid place-items-center h-14 w-14 rounded-full bg-white text-accent shadow-[0_6px_18px_-6px_rgba(10,10,10,0.18)] transition-transform duration-500 group-hover:-translate-y-1">
          <art.Icon className="h-7 w-7" />
        </span>
      );
    case "wall":
      return <MiniWall layout={art.layout} />;
    case "message":
      return <MessageArt lines={art.lines} />;
  }
}

/* --------------------------------- panel --------------------------------- */

// Every header panel has the same height: the Mağaza panel's content
// height. Columns and cards stretch to it, so switching menus doesn't make
// the dropdown jump.
const PANEL_ROW = "flex gap-8 h-[236px]";

function CardBody({ card: c }: { card: Card }) {
  return (
    <>
      <div className="flex-1 min-h-0 rounded-[14px] bg-card flex items-center justify-center gap-[6%] overflow-hidden">
        <CardArt art={c.art} />
      </div>
      <p className="mt-2.5 text-[14px] font-medium tracking-[-0.01em] text-text group-hover:text-accent transition-colors">
        {c.title}
      </p>
      <p className="mt-0.5 text-[12.5px] leading-snug text-text/65 line-clamp-2 min-h-[2lh]">{c.desc}</p>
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
    <div className="site-container py-6">
      <div className={PANEL_ROW}>
        <div className="shrink-0 w-[250px] rounded-[14px] bg-card p-5 flex flex-col">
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
        <ul className="flex-1 min-w-0 grid grid-cols-4 gap-4">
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

// Shop links only: printing and the wall designer have their own nav items.
const SHOP_LINKS: DirLink[] = [
  { href: "/posters?yon=yatay#tum-posterler", label: "Yatay posterler" },
  { href: "/kategoriler", label: "Kategoriler" },
  { href: "/hediye", label: "Hediye fikirleri" },
];

// Category edits, worded for who they suit, each shown with two of its
// posters (portrait ones, so the pair fits the card).
const SHOP_EDITS: { category: PosterCategory; title: string; slugs: string[] }[] = [
  { category: "film-posters", title: "Sinemaseverler için", slugs: ["parasite", "the-french-dispatch"] },
  { category: "famous-paintings", title: "Sanat tarihinin klasikleri", slugs: ["cafe-terrace-at-night", "girl-with-a-pearl-earring"] },
  { category: "pop-art", title: "Pop art ve sokak sanatı", slugs: ["basquiat-brainstorming", "keith-haring-tony-shafrazi"] },
  { category: "food-drink", title: "Mutfak ve bar duvarları", slugs: ["aperol-spritz", "turkish-coffee"] },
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

// One portrait poster per colour, picked by hand from those whose main
// colour it is, so each tile reads as that colour at a glance.
const COLOR_POSTER: Record<PosterColor, string> = {
  red: "chicago-jazz-festival",
  orange: "the-scream",
  yellow: "madrid-1982",
  green: "negroni",
  blue: "pan-am-london",
  purple: "mad-men",
  pink: "whiplash",
  white: "londeners",
  neutral: "winter-people",
  black: "gloria",
};
const colorCount = (c: PosterColor) => POSTERS.filter((p) => p.colors.includes(c)).length;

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

// A tile of the Tema, Renk and Hediye grids: a small framed poster on the
// grey card, then its name (with a colour swatch on Renk) and a short line.
function PosterTile({
  href,
  slug,
  title,
  sub,
  swatch,
  poster,
  onLinkClick,
}: {
  href: string;
  slug: string;
  title: string;
  sub: string;
  swatch?: string;
  // Height class of the poster; the tile's height sets how much fits.
  poster: string;
  onLinkClick: () => void;
}) {
  return (
    <li className="flex min-w-0">
      <Link
        href={href}
        onClick={onLinkClick}
        className="group flex flex-1 min-w-0 items-center gap-3 min-[1400px]:gap-4 rounded-[14px] bg-card px-3 min-[1400px]:px-4"
      >
        <FramedPoster
          slug={slug}
          sizes="80px"
          portrait={poster}
          landscape="w-[72px]"
          className={`shrink-0 ${SHEET_SHADOW} transition-transform duration-500 group-hover:-translate-y-0.5`}
        />
        <span className="min-w-0">
          <span className="flex items-center gap-2 text-[14px] font-medium leading-tight tracking-[-0.01em] text-text group-hover:text-accent transition-colors">
            {swatch && (
              <span className="h-3 w-3 shrink-0 rounded-full ring-1 ring-inset ring-black/[0.15]" style={{ background: swatch }} />
            )}
            {title}
          </span>
          <span className="mt-1 block truncate text-[12.5px] text-text/60">{sub}</span>
        </span>
      </Link>
    </li>
  );
}

// The shop's panel follows the service panels: a grey column of links and
// the button, then four cards, here the category edits.
function ShopPanel({ onLinkClick }: { onLinkClick: () => void }) {
  const t = useT();
  return (
    <div className={PANEL_ROW}>
      <div className="shrink-0 w-[250px] rounded-[14px] bg-card p-5 flex flex-col">
        <ColumnHeading>Keşfet</ColumnHeading>
        <LinkList links={SHOP_LINKS} onLinkClick={onLinkClick} />
        <div className="mt-auto pt-4">
          <Link href="/posters" onClick={onLinkClick} className="btn-pill btn-accent h-9 px-5 text-[13px]">
            {t("landingPostersViewAll")}
          </Link>
        </div>
      </div>
      <ul className="flex-1 min-w-0 grid grid-cols-4 gap-4">
        {SHOP_EDITS.map((e) => (
          <li key={e.category} className="flex flex-col">
            <Link href={`/posters/c/${e.category}`} onClick={onLinkClick} className="group flex flex-1 flex-col">
              <CardBody
                card={{
                  title: e.title,
                  desc: `${postersInCategory(e.category).length} poster`,
                  art: { kind: "posters", slugs: e.slugs },
                }}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ThemePanel({ onLinkClick }: { onLinkClick: () => void }) {
  const t = useT();
  return (
    <div className={PANEL_ROW}>
      {/* Every theme as a tile, three rows filling the panel; the last two
          cells hold the link to the categories page. */}
      <ul className="flex-1 min-w-0 grid grid-cols-5 grid-rows-3 gap-4">
        {POSTER_CATEGORY_ORDER.map((c) => (
          <PosterTile
            key={c}
            href={`/posters/c/${c}`}
            slug={COLLECTION_COVER[c]}
            title={t(CATEGORY_NAME_KEY[c])}
            sub={`${postersInCategory(c).length} poster`}
            poster="h-[48px]"
            onLinkClick={onLinkClick}
          />
        ))}
        <li className="col-span-2 flex">
          <Link
            href="/kategoriler"
            onClick={onLinkClick}
            className="group flex flex-1 items-center justify-between rounded-[14px] bg-brand-red px-5 text-white"
          >
            <span>
              <span className="block text-[14px] font-medium tracking-[-0.01em]">Tüm kategoriler</span>
              <span className="mt-0.5 block text-[12.5px] text-white/75">
                {POSTER_CATEGORY_ORDER.length} tema, {POSTERS.length} poster
              </span>
            </span>
            <span aria-hidden className="text-[18px] transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}

function ColorPanel({ onLinkClick }: { onLinkClick: () => void }) {
  const t = useT();
  return (
    <div className={PANEL_ROW}>
      <div className="shrink-0 w-[250px] rounded-[14px] bg-card p-5 flex flex-col">
        <ColumnHeading>Renge göre</ColumnHeading>
        <p className="text-[13px] leading-snug text-text/65">Odana ve duvarına uyan renkte poster bul.</p>
        <div className="mt-auto pt-4">
          <Link href="/posters#tum-posterler" onClick={onLinkClick} className="btn-pill btn-accent h-9 px-5 text-[13px]">
            Tüm posterler
          </Link>
        </div>
      </div>
      {/* Each colour as a tile: one of its posters, a swatch and the count. */}
      <ul className="flex-1 min-w-0 grid grid-cols-5 grid-rows-2 gap-4">
        {POSTER_COLOR_ORDER.map((c) => (
          <PosterTile
            key={c}
            href={`/posters?renk=${POSTER_COLOR_SLUG[c]}#tum-posterler`}
            slug={COLOR_POSTER[c]}
            title={t(COLOR_NAME_KEY[c])}
            sub={`${colorCount(c)} poster`}
            swatch={POSTER_COLOR_SWATCH[c]}
            poster="h-[72px] min-[1400px]:h-[80px]"
            onLinkClick={onLinkClick}
          />
        ))}
      </ul>
    </div>
  );
}

function GiftPanel({ onLinkClick }: { onLinkClick: () => void }) {
  const t = useT();
  return (
    <div className={PANEL_ROW}>
      <div className="shrink-0 w-[250px] rounded-[14px] bg-card p-5 flex flex-col">
        <ColumnHeading>Hediye</ColumnHeading>
        <LinkList links={GIFT_LINKS} onLinkClick={onLinkClick} />
        <div className="mt-auto pt-4">
          <Link href="/hediye" onClick={onLinkClick} className="btn-pill btn-accent h-9 px-5 text-[13px]">
            Hediye rehberine git
          </Link>
        </div>
      </div>
      {/* Who it is for, each with a poster from the theme that suits them. */}
      <ul className="flex-1 min-w-0 grid grid-cols-3 grid-rows-2 gap-4">
        {GIFT_IDEAS.map((g) => (
          <PosterTile
            key={g.category}
            href={`/posters/c/${g.category}`}
            slug={COLLECTION_COVER[g.category]}
            title={g.label}
            sub={`${t(CATEGORY_NAME_KEY[g.category])} · ${postersInCategory(g.category).length} poster`}
            poster="h-[80px]"
            onLinkClick={onLinkClick}
          />
        ))}
      </ul>
    </div>
  );
}

export function DirectoryPanel({ panel, onLinkClick }: { panel: DirectoryKey; onLinkClick: () => void }) {
  const Panel = { shop: ShopPanel, theme: ThemePanel, color: ColorPanel, gift: GiftPanel }[panel];
  return (
    <div className="site-container py-6">
      <Panel onLinkClick={onLinkClick} />
    </div>
  );
}
