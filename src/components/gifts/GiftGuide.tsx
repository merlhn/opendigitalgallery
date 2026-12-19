"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import { posterAlt, type PosterCategory } from "@/lib/posters";
import SiteHeader from "@/components/SiteHeader";
import RelatedPages from "@/components/seo/RelatedPages";
import Footer from "@/components/Footer";
import { posterHero, posterTile, SectionHeading, FramedPrint, SplitHero } from "@/components/marketing";
import BoxFrame3D from "@/components/custom/BoxFrame3D";
import FramedPoster from "@/components/FramedPoster";

// Gift guide (/hediye): not a product of its own, but every product
// presented as a gift: posters (featured idea + ideas by interest), a print
// of your own photo, a custom design, and the gift packaging that comes with
// any of them. Claims mirror what the site offers (free wall preview,
// WhatsApp ordering, custom requests). Delivery times are stated on product
// pages only.

const FEATURED_SLIDES = [
  "punch-drunk-love",
  "zorba-the-greek",
  "tokyo-film-festival-26th",
  "killing-of-a-sacred-deer-alt",
];

const IDEAS: {
  category: PosterCategory;
  slug: string;
  eyebrow: string;
  title: string;
  desc: string;
}[] = [
  {
    category: "music",
    slug: "brubeck-and-basie",
    eyebrow: "Müzik tutkunu için",
    title: "Müzik ve caz",
    desc: "Caz festivali ve konser afişleri.",
  },
  {
    category: "cities-travel",
    slug: "hot-dog-spot-london",
    eyebrow: "Gezgin için",
    title: "Şehir ve seyahat",
    desc: "Londra'dan Manhattan'a şehir sahneleri.",
  },
  {
    category: "abstract-art",
    slug: "joan-miro-granollers",
    eyebrow: "Sanatsever için",
    title: "Soyut sanat",
    desc: "Miró ve Max Bill'den modern renk etütleri.",
  },
  {
    category: "sports",
    slug: "tennis-match-by-the-sea",
    eyebrow: "Sporsever için",
    title: "Spor",
    desc: "Olimpiyat, Dünya Kupası ve tenis afişleri.",
  },
  {
    category: "illustration",
    slug: "new-york-book-country",
    eyebrow: "Kitapsever için",
    title: "İllüstrasyon",
    desc: "Kalabalık sahneler ve renkli çizimler.",
  },
  {
    category: "culture",
    slug: "london-is-the-place-for-me",
    eyebrow: "Tarih meraklısı için",
    title: "Kültür ve toplum",
    desc: "Dönemin grafik tasarımıyla toplum afişleri.",
  },
];

export default function GiftGuide() {
  return (
    <WallProvider>
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip">
        <SiteHeader />
        <main>
          <Hero />
          <section id="hediye-fikirleri" className="scroll-mt-32 pt-section">
            <SectionHeading
              title="Listendeki herkes için bir poster"
              subtitle="Sevdiklerinin ilgi alanına göre seçilmiş hediye fikirleri."
            />
            <FeaturedGift />
            <IdeasGrid />
          </section>
          <section className="pt-section">
            <SectionHeading
              title="Ya da tamamen kişisel bir hediye"
              subtitle="Birlikte çekilmiş bir fotoğraf ya da yalnızca ona ait bir tasarım."
            />
            <PhotoGiftCard />
            <CustomGiftCard />
          </section>
          <GiftValueBand />
          <RelatedPages
            links={[
              { href: "/set-olustur", label: "Poster seti oluştur" },
              { href: "/kategoriler", label: "Tüm kategoriler" },
              { href: "/posters/c/cerceveli", label: "Çerçeveli posterler" },
              { href: "/cerceveler", label: "Poster çerçeveleri" },
              { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
            ]}
          />
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

/* ---------------------------------- hero ----------------------------------- */

function Hero() {
  return (
    <SplitHero
      eyebrow="Hediye rehberi"
      title="Poster ve tablo hediye fikirleri"
      body="Poster, fotoğraf baskısı ya da kişiye özel tasarım; sevdiklerin için seç, hediye paketiyle gönderelim."
      cta={{ href: "#hediye-fikirleri", label: "Hediye fikirlerini keşfet" }}
      image={posterHero("winter-people")}
    />
  );
}

/* ------------------------------ featured gift ------------------------------ */

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-text" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <circle cx="10" cy="10" r="8.25" />
        <path d="M6.5 10.2l2.4 2.4 4.6-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

function FeaturedGift() {
  const [index, setIndex] = useState(0);
  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + FEATURED_SLIDES.length) % FEATURED_SLIDES.length);

  return (
    <div className="mt-head site-container">
      <div className="rounded-[20px] bg-card p-3 md:p-4 grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-12 items-center">
        <div className="relative aspect-[4/3] rounded-[16px] bg-white overflow-hidden">
          {FEATURED_SLIDES.map((slug, i) => (
            <div
              key={slug}
              aria-hidden={i !== index}
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
            >
              <FramedPrint slug={slug} frame={6} mat={12} className="w-[38%]" />
            </div>
          ))}
          <SlideArrow dir="left" onClick={() => go(-1)} />
          <SlideArrow dir="right" onClick={() => go(1)} />
          <div className="absolute bottom-4 inset-x-0 flex justify-center gap-1.5">
            {FEATURED_SLIDES.map((slug, i) => (
              <button
                key={slug}
                type="button"
                aria-label={`${i + 1}. görsel`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-text" : "w-1.5 bg-text/25"}`}
              />
            ))}
          </div>
        </div>

        <div className="px-3 pb-6 md:px-0 md:pb-0 md:pr-10">
          <p className="text-[14px] text-text/60">Sinemasever için</p>
          <h3 className="mt-2 text-[28px] md:text-[34px] font-medium tracking-[-0.02em] leading-tight">
            Film posterleri seçkisi
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-text/75">
            Festival ve yeniden gösterim afişlerinden seçilmiş film posterleri; sevdiği filmi duvarında görmek isteyenler için.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5 text-[15px]">
            <CheckItem>Parasite&apos;ten Zorba&apos;ya, sinema tarihinden afişler</CheckItem>
            <CheckItem>Duvar tasarlayıcıda ücretsiz önizleme</CheckItem>
            <CheckItem>Siparişini WhatsApp üzerinden kolayca ilet</CheckItem>
          </ul>
          <Link
            href="/posters/c/film-posters"
            className="mt-8 btn-pill btn-accent h-12 w-full text-[16px]"
          >
            Film posterlerini keşfet
          </Link>
        </div>
      </div>
    </div>
  );
}

function SlideArrow({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "left" ? "Önceki görsel" : "Sonraki görsel"}
      className={`absolute top-1/2 -translate-y-1/2 ${dir === "left" ? "left-3" : "right-3"} grid h-9 w-9 place-items-center rounded-full bg-white text-text shadow-[0_2px_10px_rgba(0,0,0,0.12)] ring-1 ring-black/5 hover:bg-white/90 transition-colors`}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dir === "left" ? <path d="M10 3L5 8l5 5" /> : <path d="M6 3l5 5-5 5" />}
      </svg>
    </button>
  );
}

/* --------------------------------- ideas ----------------------------------- */

function IdeasGrid() {
  return (
    <ul className="mt-head site-container grid gap-x-4 gap-y-8 md:gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {IDEAS.map((idea) => (
        <li key={idea.category} className="flex flex-col">
          <Link href={`/posters/c/${idea.category}`} className="group block">
            <div className="relative aspect-[4/3] rounded-[16px] bg-card overflow-hidden flex items-center justify-center">
              <FramedPoster slug={idea.slug} sizes="220px" portrait="h-[78%]" className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1" />
            </div>
          </Link>
          <p className="mt-4 text-[13px] text-text/60">{idea.eyebrow}</p>
          <h3 className="mt-1 text-[20px] font-medium tracking-[-0.015em]">{idea.title}</h3>
          <p className="mt-1 text-[15px] text-text/70">{idea.desc}</p>
          <Link
            href={`/posters/c/${idea.category}`}
            className="mt-4 btn-pill btn-outline h-11 w-full text-[15px]"
          >
            Koleksiyonu incele
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* -------------------------------- photo gift -------------------------------- */

function PhotoGiftCard() {
  return (
    <div className="mt-head site-container">
      <div className="rounded-[20px] bg-card p-3 md:p-4 grid md:grid-cols-[1.1fr_1fr] gap-6 md:gap-12 items-center">
        <div aria-hidden="true" className="relative aspect-[4/3] rounded-[16px] bg-white overflow-hidden">
          <BoxFrame3D
            still={{ rx: -6, ry: 24 }}
            size="21x30"
            color="white"
            photoUrl={posterTile("vintage-pool-day")}
            rootClassName="absolute left-[8%] top-[10%] h-[80%] w-[48%]"
            className="h-full"
          />
          <BoxFrame3D
            still={{ rx: -6, ry: -22 }}
            size="25x25"
            color="black"
            photoUrl={posterTile("city-on-the-move")}
            pos={{ x: 50, y: 40 }}
            rootClassName="absolute right-[6%] top-[22%] h-[56%] w-[44%]"
            className="h-full"
          />
        </div>
        <div className="px-3 pb-6 md:px-0 md:pb-0 md:pr-10">
          <p className="text-[14px] text-text/60">Fotoğraf baskı</p>
          <h3 className="mt-2 text-[28px] md:text-[34px] font-medium tracking-[-0.02em] leading-tight">
            Bir fotoğrafı hediye et
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-text/75">
            Sevdiğin bir fotoğrafı yükle, derin çerçevede nasıl duracağını önizlemede gör; duvara ya da rafa hazır olarak gönderelim.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5 text-[15px]">
            <CheckItem>25 × 25 ya da 21 × 30 cm derin çerçeve</CheckItem>
            <CheckItem>Siyah ya da beyaz çerçeve, beyaz paspartu dahil</CheckItem>
            <CheckItem>Siparişte hediye olduğunu belirt, hediye paketiyle hazırlayalım</CheckItem>
          </ul>
          <Link href="/fotografini-bastir" className="mt-8 btn-pill btn-accent h-12 w-full text-[16px]">
            Fotoğrafını yükle
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- custom gift ------------------------------- */

function CustomGiftCard() {
  return (
    <div className="mt-4 site-container">
      <div className="rounded-[20px] bg-card px-6 py-12 md:py-16">
        <div className="max-w-[520px] mx-auto">
          <p className="text-[14px] text-text/60">Kişiye özel</p>
          <h3 className="mt-2 text-[28px] md:text-[34px] font-medium tracking-[-0.02em] leading-tight">
            Kendi tasarımını hediye et
          </h3>
          <p className="mt-3 text-[16px] leading-relaxed text-text/75">
            Bir fotoğraf, bir çizim ya da özel bir tarih; tasarımını bize gönder, senin için poster olarak üretelim.
          </p>
          <ul className="mt-6 flex flex-col gap-2.5 text-[15px]">
            <CheckItem>Fotoğraf, illüstrasyon, logo ya da tipografi</CheckItem>
            <CheckItem>Boyut ve çerçeve önerisiyle fiyat teklifi</CheckItem>
            <CheckItem>İsteğini birkaç adımda WhatsApp&apos;tan ilet</CheckItem>
          </ul>
          <Link href="/ozel-istek" className="mt-8 btn-pill btn-accent h-12 w-full text-[16px]">
            Özel istek gönder
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- value band -------------------------------- */

function GiftValueBand() {
  const values = [
    {
      title: "Hediye paketiyle",
      desc: "Siparişini verirken hediye olduğunu belirt; poster, baskı ya da özel tasarım fark etmez, hediye paketiyle hazırlayalım.",
    },
    {
      title: "Önce duvarında gör",
      desc: "Hediye etmeden önce duvar tasarlayıcıda gerçek ölçekte dene.",
    },
    {
      title: "WhatsApp'tan sipariş",
      desc: "Ne istediğini yaz, seçenekleri ve fiyatı sana iletelim.",
    },
  ];
  return (
    <section className="py-section">
      <div className="relative site-band rounded-[24px] md:rounded-[40px] overflow-hidden">
        <Image
          src={posterHero("lure-of-the-underground")}
          alt={posterAlt("lure-of-the-underground")}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative px-6 pt-40 pb-6 md:px-8 md:pt-64 md:pb-8">
          <h2 className="display text-white text-[40px] md:text-[64px] max-w-[640px]">
            Hediyeni seçmek kolay.
          </h2>
          <ul className="mt-head grid md:grid-cols-3 gap-4">
            {values.map((v) => (
              <li key={v.title} className="glass rounded-[20px] p-6 md:p-8">
                <span className="block text-white text-[22px] md:text-[24px] font-medium tracking-[-0.02em]">
                  {v.title}
                </span>
                <span className="mt-2 block text-white/90 text-[15px] leading-relaxed">{v.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
