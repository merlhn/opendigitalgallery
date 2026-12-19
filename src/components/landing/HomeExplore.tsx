import Image from "next/image";
import Link from "next/link";
import FramedPoster from "@/components/FramedPoster";
import { SectionHeading, Carousel } from "@/components/marketing";
import { ARTISTS, COLLECTIONS, type Curated } from "@/lib/curated";
import { CORE_GUIDES } from "@/lib/guides";
import { HOME_EDIT_CARDS } from "@/lib/collections";
import { getPoster, localizedPoster } from "@/lib/posters";
import { getTranslator, localePath, type Locale } from "@/lib/i18n";
import LifestylePhoto from "@/components/LifestylePhoto";
import { LIFESTYLE, type LifestyleSlot } from "@/lib/lifestyle";
import { ARTIST_PORTRAITS } from "@/lib/artistPortraits";

// Two blocks of the home page, rendered on the server and handed to the
// (client) landing page, so the guide texts and the collection copy stay out
// of its bundle. HomeArtists goes under the category cards: the artist pages
// as portrait cards.
// HomeGuides closes the page: the guides as cards (photo, headline, one
// line, a call to read).

// The artist cards' order on the home page: Warhol takes Hokusai's fourth
// place and Hokusai closes the row. Lists elsewhere keep ARTISTS' own order.
const ARTIST_ORDER = ["van-gogh", "matisse", "hopper", "warhol", "schiele", "keith-haring", "miro", "bauhaus", "penfield", "hokusai"];
const HOME_ARTISTS = [
  ...ARTIST_ORDER.map((s) => ARTISTS.find((a) => a.slug === s)).filter((a): a is Curated => Boolean(a)),
  ...ARTISTS.filter((a) => !ARTIST_ORDER.includes(a.slug)),
];

// One line under each guide card's headline.
const TAGLINE: Record<string, string> = {
  "galeri-duvari": "Ölçüden ilk çiviye, dört düzen tipi.",
  "poster-boyutu": "Kanepe üstü ve yatak başı için doğru boy.",
  cerceveleme: "Hangi çerçeve hangi mobilyayla gider.",
  "salon-duvari": "Kanepe üstü için dört düzen, santimetreyle.",
  "poster-asma": "Duvar tipine göre kanca ve delmeden asma yolları.",
  "film-afisi-koleksiyonu": "Bir yönetmen ya da bir festival etrafında seçki.",
};

// A guide card shows the guide's opening photo. Two guides open with the
// same one, so the second gets another photo here.
const CARD_PHOTO: Record<string, LifestyleSlot> = {
  "film-afisi-koleksiyonu": LIFESTYLE.rehberGaleriDuvariAsimetrik,
};

// The other three edits sit among the category cards (HOME_EDIT_CARDS).
for (const e of HOME_EDIT_CARDS) {
  if (!COLLECTIONS.some((c) => c.slug === e.slug)) throw new Error(`collections.ts: unknown edit "${e.slug}" in HOME_EDIT_CARDS`);
}

export function HomeArtists({ locale = "tr" }: { locale?: Locale }) {
  const t = getTranslator(locale);
  return (
    <section className="pt-section">
      <SectionHeading align="left" title="Sanatçıya göre keşfet" />
      <div className="mt-head">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {HOME_ARTISTS.map((a) => {
            const cover = getPoster(a.cover);
            const portrait = ARTIST_PORTRAITS[a.slug];
            return (
              <Link
                key={a.slug}
                href={localePath(locale, `/posters/a/${a.slug}`)}
                className="group block shrink-0 w-[42%] md:w-[calc((100%-64px)/5)]"
              >
                {portrait ? (
                  <div className="relative aspect-[4/5] rounded-[16px] bg-card overflow-hidden">
                    <Image
                      src={`/artists/${a.slug}.webp`}
                      alt={portrait.alt}
                      fill
                      sizes="(max-width: 768px) 42vw, 19vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/5] rounded-[16px] bg-card flex items-center justify-center overflow-hidden">
                    <FramedPoster
                      slug={a.cover}
                      alt={cover ? localizedPoster(cover, locale).alt : ""}
                      sizes="(max-width: 768px) 30vw, 14vw"
                      className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1"
                    />
                  </div>
                )}
                <h3 className="mt-4 text-[17px] md:text-[20px] leading-snug font-medium tracking-[-0.015em]">{a.name}</h3>
                <p className="mt-1 text-[14px] md:text-[15px] text-text/70">{a.posters.length} poster</p>
              </Link>
            );
          })}
        </Carousel>
      </div>
    </section>
  );
}

export function HomeGuides({ locale = "tr" }: { locale?: Locale }) {
  const t = getTranslator(locale);
  return (
    <section className="pt-section pb-section">
      <SectionHeading
        align="left"
        title="Rehber"
        subtitle="Boyut, çerçeve, asma ve oda düzeni için altı rehber."
        aside={
          <Link href={localePath(locale, "/rehber")} className="text-[15px] md:text-[17px] underline decoration-text/30 underline-offset-4 hover:decoration-text">
            Tüm yazılar
          </Link>
        }
      />
      <div className="mt-head">
        <Carousel prevLabel={t("carouselPrev")} nextLabel={t("carouselNext")}>
          {CORE_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={localePath(locale, `/rehber/${g.slug}`)}
              className="group block shrink-0 w-[66%] md:w-[calc((100%-32px)/3*0.85)]"
            >
              <LifestylePhoto
                slot={CARD_PHOTO[g.slug] ?? g.photo}
                sizes="(max-width: 768px) 66vw, 28vw"
                className="transition-transform duration-500 group-hover:-translate-y-1"
                fallback={
                  <div className="flex aspect-[3/2] items-center justify-center rounded-[16px] bg-card">
                    <FramedPoster slug={g.cover} sizes="160px" portrait="h-[78%]" landscape="w-[60%]" className="shadow-[0_14px_30px_-10px_rgba(0,0,0,0.35)]" />
                  </div>
                }
              />
              <h3 className="mt-4 text-[20px] md:text-[24px] leading-snug font-medium tracking-[-0.02em] ">{g.title}</h3>
              {TAGLINE[g.slug] && <p className="mt-1.5 text-[15px] md:text-[16px] leading-[1.5] text-text/70">{TAGLINE[g.slug]}</p>}
              <span className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                Hemen incele
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </Link>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
