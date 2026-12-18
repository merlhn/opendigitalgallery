// Lifestyle photographs: our posters in real rooms (a gallery wall over a
// sofa, a framed pair over a bed). Each slot names its photo pair under
// public/lifestyle: <file>-gunduz.webp (day) and <file>-gece.webp (night,
// shown after dark), its crop and what the photo should show. Until the day
// file exists the slot draws a placeholder in development and falls back
// (or stays empty) in production, so the site can ship before the shoot
// is done. Add the files and the photo appears; nothing else changes.
// components/LifestylePhoto.tsx does the drawing.

export type Aspect = "3/2" | "4/5" | "21/9";

export type LifestyleSlot = {
  file: string;
  aspect: Aspect;
  /** Alt text once the photo is in. */
  alt: string;
  /** What to shoot, for the person making the picture. */
  brief: string;
};

const slot = (file: string, aspect: Aspect, alt: string, brief: string): LifestyleSlot => ({ file, aspect, alt, brief });

export const LIFESTYLE = {
  anaSayfaHero: slot(
    "ana-sayfa-hero.webp",
    "4/5",
    "Kanepenin arkasındaki duvarda altı çerçeveli poster",
    "Ana sayfa hero: kanepede oturan bir kişi, arkasında 6–8 posterlik asimetrik galeri duvarı; kendi posterlerimiz, siyah çerçeve. Dikey kadraj.",
  ),
  // Guides: one opening photo each, and a few in the text.
  rehberGaleriDuvari: slot("rehber/galeri-duvari.webp", "3/2", "Konsolun üstünde yedi çerçeveli poster ve kemerli ayna", "Galeri duvarı rehberi açılışı: konsol üstünde karışık düzen."),
  rehberGaleriDuvariAsimetrik: slot("rehber/galeri-duvari-asimetrik.webp", "3/2", "Yatak başının üstünde dörtlü iki sıra halinde sekiz çerçeveli poster", "Düzen tipleri: ızgara düzeni."),
  rehberGaleriDuvariKanepe: slot("rehber/galeri-duvari-kanepe.webp", "3/2", "Kanepenin üstünde yedi çerçeveli posterden galeri duvarı", "Kanepe oranı: kanepe üstü galeri duvarı."),
  rehberPosterBoyutu: slot("rehber/poster-boyutu.webp", "3/2", "Rafa yaslanmış farklı boylarda yedi çerçeve", "Boyut rehberi açılışı: boylar yan yana."),
  rehberPosterBoyutuYatak: slot("rehber/poster-boyutu-yatak.webp", "3/2", "Yatak başlığının üstünde yan yana beş çerçeveli poster", "Yatak başı sırası."),
  rehberPosterBoyutuKoridor: slot("rehber/poster-boyutu-koridor.webp", "3/2", "Merdiven duvarını kaplayan çerçeveli posterler", "Koridor ve merdiven duvarı."),
  rehberCerceveleme: slot("rehber/cerceveleme.webp", "3/2", "Meşe, ceviz ve siyah çerçevelerin bir arada asıldığı galeri duvarı", "Çerçeveleme rehberi açılışı."),
  rehberCercevelemeAcik: slot("rehber/cerceveleme-acik.webp", "3/2", "Meşe konsolun üstünde meşe çerçeveli manzara posteri", "Açık mobilya, meşe çerçeve."),
} as const satisfies Record<string, LifestyleSlot>;

export type LifestyleKey = keyof typeof LIFESTYLE;


export const lifestylePath = (s: LifestyleSlot) => `/lifestyle/${s.file}`;
