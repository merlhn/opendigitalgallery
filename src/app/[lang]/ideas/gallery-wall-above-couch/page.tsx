import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/ideas/gallery-wall-above-couch";

const META: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: "Gallery wall above the couch — sizing, spacing, 5 layouts",
    description:
      "How to size and space a gallery wall above a couch: the two-thirds rule, bottom-edge clearance, eye level, and five proven layouts you can copy.",
    ogDescription:
      "Two-thirds rule, bottom-edge clearance, eye level, and five proven gallery wall layouts above a couch.",
  },
  tr: {
    title: "Koltuk üstü galeri duvarı — ölçü, aralık ve 5 düzen",
    description:
      "Koltuk üstü galeri duvarı nasıl ölçeklenir ve aralıklanır: üçte iki kuralı, alt kenar boşluğu, göz hizası ve kopyalayabileceğin beş kanıtlanmış düzen.",
    ogDescription:
      "Üçte iki kuralı, alt kenar boşluğu, göz hizası ve koltuk üstü için işe yarayan beş galeri duvarı düzeni.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const m = META[locale];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: localePath(locale, PATH),
      languages: hreflangFor(PATH),
    },
    openGraph: {
      title: m.title,
      description: m.ogDescription,
      url: localePath(locale, PATH),
      type: "article",
      publishedTime: "2026-05-06T00:00:00.000Z",
      modifiedTime: "2026-05-06T00:00:00.000Z",
      authors: ["Ömer İlhan"],
      images: [
        {
          url: "/seo/gallery-wall-above-couch-og.jpg",
          width: 1200,
          height: 630,
          alt: "A modern gallery wall above a cream bouclé sofa: nine framed pieces in mixed black and natural-wood frames, blending black-and-white photography with minimalist line art",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.ogDescription,
    },
  };
}

const PUBLISHED = "2026-05-06";

type Content = {
  jsonLdHeadline: string;
  jsonLdDescription: string;
  breadcrumbHome: string;
  breadcrumbIdeas: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  h1: string;
  byline: string;
  imageAlt: string;
  intro: string;
  twoThirdsTitle: string;
  twoThirdsP1: string;
  twoThirdsP2: string;
  clearanceTitle: string;
  clearanceP1a: string;
  clearanceP1Strong: string;
  clearanceP1b: string;
  clearanceP2: string;
  eyeLevelTitle: string;
  eyeLevelP1: string;
  eyeLevelP2: string;
  layoutsTitle: string;
  layoutsIntro: string;
  layouts: { name: string; summary: string; detail: string }[];
  combosTitle: string;
  combosIntro: string;
  combosMetricStrong: string;
  combosMetricText: string;
  combosImperialStrong: string;
  combosImperialText: string;
  combosOutro: string;
  mockTitle: string;
  mockP1: string;
  mockPaperStrong: string;
  mockPaperText: string;
  mockDigitalStrong: string;
  mockDigitalTextBefore: string;
  mockDigitalLink: string;
  mockDigitalTextAfter: string;
  faqItems: FaqItem[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  serviceEyebrow: string;
  serviceTitle: string;
  serviceText: string;
  serviceButton: string;
  keepPlanningTitle: string;
  related: { href: string; eyebrow: string; title: string }[];
  publishedLine: (date: string) => string;
};

const CONTENT: Record<Locale, Content> = {
  en: {
    jsonLdHeadline:
      "Gallery wall above the couch — sizing, spacing, and 5 layouts that work",
    jsonLdDescription:
      "A practical guide to planning a gallery wall above a couch: the two-thirds width rule, bottom-edge clearance, eye-level adjustments, and five copy-paste layouts.",
    breadcrumbHome: "Home",
    breadcrumbIdeas: "Ideas",
    breadcrumbCurrent: "Gallery wall above the couch",
    eyebrow: "Above the couch",
    h1: "Gallery wall above the couch — sizing, spacing, and 5 layouts that work.",
    byline: "By Ömer İlhan · Updated May 6, 2026 · 9 min read",
    imageAlt:
      "A modern gallery wall above a cream bouclé sofa: nine framed pieces in mixed black and natural-wood frames, blending black-and-white photography with minimalist line art",
    intro:
      "The wall above a couch is the highest-stakes wall in most living rooms. It's the first thing a guest sees, the backdrop of every couch photo, and — because it sits at exactly the height that magnifies mistakes — also the wall most likely to feel wrong even after you've hung something. The fix is almost always sizing or clearance, not the art itself. Here is the short version of what works and the longer version of why.",
    twoThirdsTitle: "The two-thirds rule (and the rare exceptions)",
    twoThirdsP1:
      "The total width of the gallery should sit between two-thirds and three-quarters of the couch's width. A 220 cm couch wants a gallery roughly 145–165 cm wide. Going wider than the couch reads chaotic; going narrower than two-thirds reads timid, like the wall is wearing a too-small hat.",
    twoThirdsP2:
      "The exception is the spotlight layout: a single oversized piece (typically 90–110 cm wide for a 220 cm couch) deliberately centered with breathing room on both sides. The negative space does the same job that fill pieces would do in a wider gallery — it frames the composition.",
    clearanceTitle: "Bottom-edge clearance is the silent killer",
    clearanceP1a: "The lowest frame in the gallery should sit ",
    clearanceP1Strong: "20–25 cm above the top of the couch back",
    clearanceP1b:
      ". Closer than 20 cm and the gallery looks like it's resting on the couch (and gets bumped every time someone sits down). Higher than 25 cm and the gallery and the couch feel like strangers — visually disconnected, like two unrelated room features.",
    clearanceP2:
      "Measure from the top of the couch back, not the cushions. If your couch has a low or sloping back, raise the clearance to 25–30 cm so the gallery doesn't feel like it's hovering at lap level.",
    eyeLevelTitle: "Forget eye level — couches change the rule",
    eyeLevelP1:
      "The standard 145–155 cm-from-floor gallery eye-level rule assumes a piece hung on an unobstructed wall. A couch raises that rule. Once you set the bottom edge of the lowest frame at 20–25 cm above the couch back, the eye-level rule is already taken care of — the gallery's vertical center lands at roughly 165–180 cm, which reads correct because the viewer's eye orients to the couch first, then drifts up.",
    eyeLevelP2:
      "Trying to enforce a 145 cm-from-floor rule above a couch is what produces the floating-mid-air look. Trust the couch-relative measurement, not the floor-relative one.",
    layoutsTitle: "Five layouts that work above a couch",
    layoutsIntro:
      "These are the five compositions we keep returning to. All assume a 200–230 cm couch, which is the most common three-seater range. Scale up or down proportionally for a wider sectional or a narrower loveseat.",
    layouts: [
      {
        name: "01 — Tight grid (3×2)",
        summary: "Six identical 28×36 cm frames in two rows of three.",
        detail:
          "Calm, modern, very forgiving. Use a 5 cm gap between every frame. The whole composition spans about 100 cm wide and 80 cm tall — sized for a 160 cm couch. Scale frames to 30×40 cm for a 200+ cm couch.",
      },
      {
        name: "02 — Asymmetric anchor",
        summary:
          "One 60×80 cm anchor, two 30×40 cm satellites stacked beside it.",
        detail:
          "The anchor sits to the left, slightly below center; the satellites stack vertically to the right with a 5 cm gap between them and 8 cm between the stack and the anchor. Reads dynamic, intentional, works in awkward bays.",
      },
      {
        name: "03 — Salon-style cluster (7 pieces)",
        summary:
          "One 50×70 anchor, two 40×50, two 30×40, two 20×25 — packed.",
        detail:
          "Tightest spacing in the cluster (3 cm gaps). Anchor offset slightly left of center. Smaller pieces fill the perimeter. Asymmetry is deliberate — perfect symmetry kills the salon feel.",
      },
      {
        name: "04 — Spotlight (single oversized piece)",
        summary:
          "One 100×140 cm piece, centered, with deliberate negative space.",
        detail:
          "The cheapest layout if the piece carries weight. Works best with a strong photograph, abstract, or vintage poster. Sits at 30 cm above the couch back to maintain visual presence without dominating the room.",
      },
      {
        name: "05 — Horizontal triptych",
        summary: "Three landscape-oriented 40×30 cm prints in a row.",
        detail:
          "A 5 cm gap between each frame. Total span ~140 cm — fits a 180–200 cm couch perfectly. The horizontal orientation echoes the couch line and reads calm, almost architectural.",
      },
    ],
    combosTitle: "Frame size combinations that compose well",
    combosIntro:
      "The fastest way to make any of the layouts above feel considered is to pull frame sizes from a single ladder rather than improvising. Two safe ladders:",
    combosMetricStrong: "Metric ladder:",
    combosMetricText:
      "20×25, 30×40, 40×50, 50×70, 60×80 cm. Pick three sizes from this list for any multi-piece layout.",
    combosImperialStrong: "Imperial ladder:",
    combosImperialText:
      "8×10, 11×14, 16×20, 18×24, 24×36 inches. Same logic.",
    combosOutro:
      "Mix portrait and landscape orientations within the same layout — at least one of each — to break up the rhythm. A wall of only portraits feels like a corridor; only landscapes feels like a panoramic billboard.",
    mockTitle: "Mock the layout before you commit",
    mockP1:
      "The cost of getting it wrong above a couch is high — drywall holes are visible, and rehanging usually means a fresh round of touch-up paint. Use one of two mock-up methods before you drive a single nail.",
    mockPaperStrong: "Paper templates:",
    mockPaperText:
      " cut kraft paper to the exact dimensions of each frame, tape them to the wall with painter's tape, live with the composition for a day. Cheap, slow, accurate.",
    mockDigitalStrong: "Digital planner:",
    mockDigitalTextBefore:
      " use a tool that previews frames at real wall scale on your screen. ",
    mockDigitalLink: "Ours is free",
    mockDigitalTextAfter:
      " and runs entirely in your browser — drop the couch dimensions in, drag your prints into place, and export the layout. Faster than paper for any composition with more than three frames.",
    faqItems: [
      {
        question: "How wide should a gallery wall be above a couch?",
        answer:
          "Aim for two-thirds to three-quarters of the couch width. A 220 cm couch wants a gallery roughly 145–165 cm wide. Going wider reads cluttered; going narrower than two-thirds reads timid, like the wall is wearing a too-small hat. The exception is the spotlight layout — a single oversized piece centered with deliberate negative space on both sides.",
      },
      {
        question: "How high should I hang art above a couch?",
        answer:
          "The bottom edge of the lowest frame should sit 20–25 cm above the top of the couch back. Closer than 20 cm and the gallery looks like it's resting on the couch; higher than 25 cm and the gallery and couch feel visually disconnected. Measure from the top of the couch back, not the cushions.",
      },
      {
        question: "What's the best frame size combination above a couch?",
        answer:
          "Pull two or three sizes from a single ladder — either metric (20×25, 30×40, 40×50, 50×70, 60×80 cm) or imperial (8×10, 11×14, 16×20, 18×24, 24×36 in). Mix portrait and landscape orientations within the same layout to break up the rhythm. A wall of only portraits feels like a corridor; only landscapes feels like a panoramic billboard.",
      },
      {
        question: "Can a gallery wall be wider than the couch?",
        answer:
          "Generally no. A gallery wider than the couch reads as visual overflow — the eye finds the gallery edge before it finds the composition. The exception is sectionals or banquettes where the seating extends beyond a typical couch footprint, in which case match the gallery to the seating's full width.",
      },
      {
        question: "Should I center the gallery on the couch or on the wall?",
        answer:
          "Center on the couch, not the wall. The couch is the visual anchor of the room; the wall is just the surface behind it. If your couch sits off-center against the wall (because of a window or door constraint), the gallery follows the couch.",
      },
      {
        question:
          "How much spacing should I leave between frames above a couch?",
        answer:
          "5 cm (2 in) gaps between every pair of frames is the default sweet spot. Tighter (3 cm) reads as one composition — good for salon-style. Wider (8 cm or more) reads as separate pieces sharing a wall — fine for spotlight, wrong for a grid. Whatever you pick, hold it across every gap. Inconsistency is what readers notice.",
      },
    ],
    ctaTitle: "Plan your above-the-couch wall on screen.",
    ctaText:
      "Set the wall to your couch's width, drag prints into place, frame them, and see the composition at real centimeters before you touch a nail. Free, no signup.",
    ctaButton: "Open the gallery wall designer",
    serviceEyebrow: "Custom design service",
    serviceTitle: "Want a designer to plan your above-couch wall?",
    serviceText:
      "Send your wall photo and couch width. We design two layouts sized to two-thirds of the couch, plus a measured hanging-guide PDF and a curated frame list. Free 20-minute consult, no commitment.",
    serviceButton: "See the design service",
    keepPlanningTitle: "Keep planning",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Full guide",
        title: "How to plan a gallery wall — start to finish",
      },
      {
        href: "/ideas/staircase-gallery-wall",
        eyebrow: "Staircase",
        title: "Slope math, spacing, and ascending layouts",
      },
      {
        href: "/styles/vintage-gallery-wall",
        eyebrow: "Vintage",
        title: "Frame mixing, mat depth, and a 6-piece starter mood",
      },
    ],
    publishedLine: (date) => `Published ${date}. Updated ${date}.`,
  },
  tr: {
    jsonLdHeadline:
      "Koltuk üstü galeri duvarı — ölçü, aralık ve işe yarayan 5 düzen",
    jsonLdDescription:
      "Koltuk üstü galeri duvarı planlamak için pratik bir rehber: üçte iki genişlik kuralı, alt kenar boşluğu, göz hizası ayarları ve doğrudan kopyalayabileceğin beş düzen.",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbIdeas: "Fikirler",
    breadcrumbCurrent: "Koltuk üstü galeri duvarı",
    eyebrow: "Koltuk üstü",
    h1: "Koltuk üstü galeri duvarı — ölçü, aralık ve işe yarayan 5 düzen.",
    byline: "Ömer İlhan · 6 Mayıs 2026 güncellendi · 9 dk okuma",
    imageAlt:
      "Krem bukle bir kanepenin üstünde modern bir galeri duvarı: siyah ve doğal ahşap çerçevelerin karıştığı dokuz çerçeveli parça, siyah-beyaz fotoğrafla minimalist çizgi sanatını harmanlıyor",
    intro:
      "Koltuk üstündeki duvar, çoğu oturma odasında en yüksek riskli duvardır. Bir konuğun ilk gördüğü yer, her koltuk fotoğrafının fonu ve — tam da hataları büyüten yükseklikte durduğu için — bir şey astıktan sonra bile yanlış hissettirme olasılığı en yüksek duvar burasıdır. Çözüm neredeyse her zaman boyut ya da boşluktur, sanatın kendisi değil. İşte işe yaranın kısa hâli ve nedeninin uzun hâli.",
    twoThirdsTitle: "Üçte iki kuralı (ve nadir istisnalar)",
    twoThirdsP1:
      "Galeri duvarının toplam genişliği, koltuğun genişliğinin üçte ikisi ile dörtte üçü arasında durmalı. 220 cm'lik bir koltuk için yaklaşık 145–165 cm genişliğinde bir galeri uygundur. Koltuktan geniş olunca karmaşık görünür; üçte ikiden dar olunca çekingen durur, sanki duvar küçük gelmiş bir şapka takmış gibi.",
    twoThirdsP2:
      "İstisna, spot ışığı düzenidir: tek başına büyük bir parçanın (220 cm'lik koltuk için genellikle 90–110 cm genişliğinde) iki yanına nefes payı bırakılarak bilinçli biçimde ortalanması. Boş alan, daha geniş bir galeride dolgu parçalarının yapacağı işi yapar — kompozisyonu çerçeveler.",
    clearanceTitle: "Sessiz katil: alt kenar boşluğu",
    clearanceP1a: "Galerideki en alttaki çerçeve, ",
    clearanceP1Strong: "koltuk arkalığının üstünden 20–25 cm yukarıda",
    clearanceP1b:
      " durmalı. 20 cm'den yakın olursa galeri koltuğun üzerine yaslanmış gibi görünür (ve biri her oturduğunda dürtülür). 25 cm'den yüksek olursa galeri ile koltuk birbirine yabancı kalır — görsel olarak kopuk, alakasız iki oda öğesi gibi.",
    clearanceP2:
      "Minderlerden değil, koltuk arkalığının üstünden ölç. Koltuğun arkalığı alçaksa ya da eğimliyse, galeri kucak hizasında asılı kalmasın diye boşluğu 25–30 cm'e çıkar.",
    eyeLevelTitle: "Göz hizasını unut — koltuklar kuralı değiştirir",
    eyeLevelP1:
      "Standart 145–155 cm yerden galeri göz hizası kuralı, parçanın engelsiz bir duvara asıldığını varsayar. Koltuk bu kuralı yükseltir. En alttaki çerçevenin alt kenarını koltuk arkalığının 20–25 cm üstüne yerleştirdiğinde göz hizası kuralı zaten karşılanmış olur — galerinin dikey merkezi kabaca 165–180 cm'e denk gelir; bu doğru okunur çünkü izleyicinin gözü önce koltuğa yönelir, sonra yukarı kayar.",
    eyeLevelP2:
      "Koltuk üstünde 145 cm yerden kuralını dayatmaya çalışmak, o havada asılı kalmış görünümü üretir. Yerden ölçüye değil, koltuğa göre ölçüye güven.",
    layoutsTitle: "Koltuk üstünde işe yarayan beş düzen",
    layoutsIntro:
      "İşte tekrar tekrar döndüğümüz beş kompozisyon. Hepsi, en yaygın üçlü koltuk aralığı olan 200–230 cm'lik bir koltuğu varsayar. Daha geniş bir köşe koltuk ya da daha dar bir ikili koltuk için oranı koruyarak büyüt ya da küçült.",
    layouts: [
      {
        name: "01 — Sıkı ızgara (3×2)",
        summary: "Üçerli iki sırada altı özdeş 28×36 cm çerçeve.",
        detail:
          "Sakin, modern, çok affedici. Her çerçeve arasında 5 cm aralık kullan. Kompozisyonun tamamı yaklaşık 100 cm genişlik ve 80 cm yüksekliğe yayılır — 160 cm'lik bir koltuğa göre ölçülmüştür. 200+ cm'lik koltuk için çerçeveleri 30×40 cm'e büyüt.",
      },
      {
        name: "02 — Asimetrik çapa",
        summary:
          "Bir 60×80 cm çapa, yanına üst üste dizilmiş iki 30×40 cm uydu.",
        detail:
          "Çapa solda, merkezin biraz altında durur; uydular sağda dikey olarak üst üste dizilir, aralarında 5 cm, yığınla çapa arasında 8 cm boşluk olur. Dinamik, bilinçli okunur ve zor köşelerde işe yarar.",
      },
      {
        name: "03 — Salon usulü küme (7 parça)",
        summary:
          "Bir 50×70 çapa, iki 40×50, iki 30×40, iki 20×25 — sıkı yerleşik.",
        detail:
          "Kümede en dar aralık (3 cm boşluk). Çapa merkezin biraz solunda. Küçük parçalar çevreyi doldurur. Asimetri bilinçlidir — kusursuz simetri salon havasını öldürür.",
      },
      {
        name: "04 — Spot ışığı (tek büyük parça)",
        summary:
          "Bir 100×140 cm parça, ortalanmış, bilinçli boş alanla.",
        detail:
          "Parça ağırlığını taşıyorsa en ucuz düzen. En iyi güçlü bir fotoğraf, soyut ya da vintage posterle çalışır. Odaya hükmetmeden görsel varlığını koruması için koltuk arkalığının 30 cm üstünde durur.",
      },
      {
        name: "05 — Yatay üçleme",
        summary: "Bir sırada üç yatay yönelimli 40×30 cm baskı.",
        detail:
          "Her çerçeve arasında 5 cm boşluk. Toplam genişlik ~140 cm — 180–200 cm'lik bir koltuğa kusursuz oturur. Yatay yönelim koltuk hattını yankılar ve sakin, neredeyse mimari okunur.",
      },
    ],
    combosTitle: "İyi kompoze olan çerçeve boyutu kombinasyonları",
    combosIntro:
      "Yukarıdaki düzenlerden herhangi birini özenli hissettirmenin en hızlı yolu, çerçeve boyutlarını doğaçlama yerine tek bir kademeden seçmektir. İki güvenli kademe:",
    combosMetricStrong: "Metrik kademe:",
    combosMetricText:
      "20×25, 30×40, 40×50, 50×70, 60×80 cm. Çok parçalı her düzen için bu listeden üç boyut seç.",
    combosImperialStrong: "İnç kademesi:",
    combosImperialText:
      "8×10, 11×14, 16×20, 18×24, 24×36 inç. Aynı mantık.",
    combosOutro:
      "Aynı düzen içinde dikey ve yatay yönelimleri karıştır — her birinden en az birini — ki ritim kırılsın. Yalnızca dikeylerden oluşan bir duvar koridor gibi hissettirir; yalnızca yataylar panoramik bir reklam panosu gibi.",
    mockTitle: "Karar vermeden önce düzeni dene",
    mockP1:
      "Koltuk üstünde yanlış yapmanın bedeli yüksektir — alçıpan delikleri göze çarpar ve yeniden asmak genellikle yeni bir rötuş boyası turu demektir. Tek bir çivi çakmadan önce iki deneme yönteminden birini kullan.",
    mockPaperStrong: "Kâğıt şablonlar:",
    mockPaperText:
      " kraft kâğıdı her çerçevenin tam ölçülerinde kes, maskeleme bandıyla duvara yapıştır, kompozisyonla bir gün yaşa. Ucuz, yavaş, isabetli.",
    mockDigitalStrong: "Dijital planlayıcı:",
    mockDigitalTextBefore:
      " çerçeveleri ekranında gerçek duvar ölçeğinde önizleyen bir araç kullan. ",
    mockDigitalLink: "Bizimki ücretsiz",
    mockDigitalTextAfter:
      " ve tamamen tarayıcında çalışır — koltuk ölçülerini gir, baskılarını yerine sürükle ve düzeni dışa aktar. Üçten fazla çerçeveli her kompozisyonda kâğıttan hızlı.",
    faqItems: [
      {
        question: "Koltuk üstündeki galeri duvarı ne kadar geniş olmalı?",
        answer:
          "Koltuk genişliğinin üçte ikisi ile dörtte üçü arasını hedefle. 220 cm'lik bir koltuk için yaklaşık 145–165 cm genişliğinde bir galeri uygundur. Daha geniş olması dağınık görünür; üçte ikiden dar olması çekingen durur, sanki duvar küçük gelmiş bir şapka takmış gibi. İstisna, spot ışığı düzenidir — iki yanına bilinçli boş alan bırakılarak ortalanmış tek büyük bir parça.",
      },
      {
        question: "Koltuk üstüne sanatı ne kadar yükseğe asmalıyım?",
        answer:
          "En alttaki çerçevenin alt kenarı, koltuk arkalığının üstünden 20–25 cm yukarıda durmalı. 20 cm'den yakın olursa galeri koltuğun üzerine yaslanmış gibi görünür; 25 cm'den yüksek olursa galeri ile koltuk görsel olarak kopuk hisseder. Minderlerden değil, koltuk arkalığının üstünden ölç.",
      },
      {
        question: "Koltuk üstünde en iyi çerçeve boyutu kombinasyonu nedir?",
        answer:
          "Tek bir kademeden iki ya da üç boyut seç — metrik (20×25, 30×40, 40×50, 50×70, 60×80 cm) ya da inç (8×10, 11×14, 16×20, 18×24, 24×36 inç). Aynı düzen içinde dikey ve yatay yönelimleri karıştırarak ritmi kır. Yalnızca dikeylerden oluşan bir duvar koridor gibi hissettirir; yalnızca yataylar panoramik bir reklam panosu gibi.",
      },
      {
        question: "Galeri duvarı koltuktan geniş olabilir mi?",
        answer:
          "Genellikle hayır. Koltuktan geniş bir galeri görsel taşma gibi okunur — göz, kompozisyonu bulmadan önce galerinin kenarını bulur. İstisna, oturma alanının tipik bir koltuk izinden taştığı köşe koltuklar ya da bankolardır; bu durumda galeriyi oturma alanının tam genişliğine eşitle.",
      },
      {
        question: "Galeriyi koltuğa göre mi yoksa duvara göre mi ortalamalıyım?",
        answer:
          "Duvara göre değil, koltuğa göre ortala. Koltuk odanın görsel çapasıdır; duvar yalnızca arkasındaki yüzeydir. Koltuğun duvara göre ortada değilse (bir pencere ya da kapı kısıtı yüzünden), galeri koltuğu takip eder.",
      },
      {
        question:
          "Koltuk üstünde çerçeveler arasında ne kadar boşluk bırakmalıyım?",
        answer:
          "Her çerçeve çifti arasında 5 cm (2 inç) boşluk varsayılan en iyi noktadır. Daha dar (3 cm) tek bir kompozisyon gibi okunur — salon usulü için iyi. Daha geniş (8 cm ve üzeri) bir duvarı paylaşan ayrı parçalar gibi okunur — spot ışığı için uygun, ızgara için yanlış. Ne seçersen seç, her boşlukta aynı tut. İnsanların fark ettiği şey tutarsızlıktır.",
      },
    ],
    ctaTitle: "Koltuk üstü duvarını ekranda planla.",
    ctaText:
      "Duvarı koltuğunun genişliğine ayarla, baskıları yerine sürükle, çerçevele ve tek bir çiviye dokunmadan kompozisyonu gerçek santimetrelerde gör. Ücretsiz, kayıt yok.",
    ctaButton: "Galeri duvarı tasarlayıcısını aç",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceTitle: "Koltuk üstü duvarını bir tasarımcının planlamasını ister misin?",
    serviceText:
      "Duvar fotoğrafını ve koltuk genişliğini gönder. Koltuğun üçte ikisine ölçülmüş iki düzen, ölçülü bir asma kılavuzu PDF'i ve özenle seçilmiş bir çerçeve listesi tasarlıyoruz. Ücretsiz 20 dakikalık görüşme, bağlayıcılık yok.",
    serviceButton: "Tasarım hizmetine bak",
    keepPlanningTitle: "Planlamaya devam et",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Tam rehber",
        title: "Galeri duvarı nasıl planlanır — baştan sona",
      },
      {
        href: "/ideas/staircase-gallery-wall",
        eyebrow: "Merdiven",
        title: "Eğim hesabı, aralık ve yükselen düzenler",
      },
      {
        href: "/styles/vintage-gallery-wall",
        eyebrow: "Vintage",
        title: "Çerçeve karışımı, paspartu derinliği ve 6 parçalık başlangıç havası",
      },
    ],
    publishedLine: (date) => `${date} yayımlandı. ${date} güncellendi.`,
  },
};

export default async function AboveCouchPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.jsonLdHeadline,
    description: c.jsonLdDescription,
    datePublished: "2026-05-06",
    dateModified: "2026-05-06",
    author: {
      "@type": "Person",
      name: "Ömer İlhan",
    },
    publisher: {
      "@type": "Organization",
      name: "opendigitalgallery",
      url: "https://opendigitalgallery.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://opendigitalgallery.com${localePath(locale, PATH)}`,
    },
    image: "https://opendigitalgallery.com/seo/gallery-wall-above-couch.jpg",
  };

  const breadcrumbItems = [
    { name: c.breadcrumbHome, href: localePath(locale, "/") },
    { name: c.breadcrumbIdeas, href: localePath(locale, PATH) },
    { name: c.breadcrumbCurrent },
  ];

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <article className="max-w-6xl w-full mx-auto px-4 md:px-6 py-12 md:py-20">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-8 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              {c.eyebrow}
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              {c.h1}
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">{c.byline}</p>

            <figure className="mt-10 -mx-4 md:-mx-6 lg:mx-0 lg:rounded-lg overflow-hidden bg-surface">
              <Image
                src="/seo/gallery-wall-above-couch.jpg"
                alt={c.imageAlt}
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="w-full h-auto"
              />
            </figure>

            <p className="mt-10 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              {c.intro}
            </p>

            <Section title={c.twoThirdsTitle}>
              <p>{c.twoThirdsP1}</p>
              <p className="mt-3">{c.twoThirdsP2}</p>
            </Section>

            <Section title={c.clearanceTitle}>
              <p>
                {c.clearanceP1a}
                <strong className="font-semibold text-text">
                  {c.clearanceP1Strong}
                </strong>
                {c.clearanceP1b}
              </p>
              <p className="mt-3">{c.clearanceP2}</p>
            </Section>

            <Section title={c.eyeLevelTitle}>
              <p>{c.eyeLevelP1}</p>
              <p className="mt-3">{c.eyeLevelP2}</p>
            </Section>

            <Section title={c.layoutsTitle}>
              <p>{c.layoutsIntro}</p>

              {c.layouts.map((l) => (
                <Layout
                  key={l.name}
                  name={l.name}
                  summary={l.summary}
                  detail={l.detail}
                />
              ))}
            </Section>

            <Section title={c.combosTitle}>
              <p>{c.combosIntro}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.combosMetricStrong}
                  </strong>{" "}
                  {c.combosMetricText}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.combosImperialStrong}
                  </strong>{" "}
                  {c.combosImperialText}
                </li>
              </ul>
              <p className="mt-3">{c.combosOutro}</p>
            </Section>

            <Section title={c.mockTitle}>
              <p>{c.mockP1}</p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  {c.mockPaperStrong}
                </strong>
                {c.mockPaperText}
              </p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  {c.mockDigitalStrong}
                </strong>
                {c.mockDigitalTextBefore}
                <Link
                  href={localePath(locale, "/")}
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.mockDigitalLink}
                </Link>
                {c.mockDigitalTextAfter}
              </p>
            </Section>

            <FaqSection items={c.faqItems} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.ctaTitle}
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">{c.ctaText}</p>
              <Link
                href={localePath(locale, "/")}
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full bg-text hover:bg-text/85 text-bg text-sm font-bold transition-colors"
              >
                {c.ctaButton}
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </section>

            <section className="mt-12 rounded-xl border border-border bg-surface p-8 md:p-10">
              <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
                {c.serviceEyebrow}
              </p>
              <h2 className="mt-3 text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.serviceTitle}
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                {c.serviceText}
              </p>
              <Link
                href={localePath(locale, "/services/gallery-wall-design")}
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-sm font-bold transition-colors"
              >
                {c.serviceButton}
                <svg
                  viewBox="0 0 16 16"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </section>

            <section className="mt-16">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.keepPlanningTitle}
              </h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-3">
                {c.related.map((r) => (
                  <RelatedLink
                    key={r.href}
                    href={localePath(locale, r.href)}
                    eyebrow={r.eyebrow}
                    title={r.title}
                  />
                ))}
              </ul>
            </section>

            <p className="mt-12 text-[12px] text-text-muted">
              {c.publishedLine(PUBLISHED)}
            </p>
          </article>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 md:mt-16">
      <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight text-text">
        {title}
      </h2>
      <div className="mt-4 text-[15px] md:text-[16px] leading-relaxed text-text/90">
        {children}
      </div>
    </section>
  );
}

function Layout({
  name,
  summary,
  detail,
}: {
  name: string;
  summary: string;
  detail: string;
}) {
  return (
    <div className="mt-5 rounded-lg border border-border bg-surface p-5">
      <p className="text-[13px] uppercase tracking-[0.14em] font-bold text-text-muted">
        {name}
      </p>
      <p className="mt-2 text-[15px] font-semibold text-text leading-snug">
        {summary}
      </p>
      <p className="mt-2 text-[14px] leading-relaxed text-text/80">{detail}</p>
    </div>
  );
}

function RelatedLink({
  href,
  eyebrow,
  title,
}: {
  href: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="block h-full rounded-lg border border-border bg-bg p-5 hover:border-text transition-colors"
      >
        <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
          {eyebrow}
        </p>
        <p className="mt-2 text-[15px] font-bold text-text leading-snug">
          {title}
        </p>
      </Link>
    </li>
  );
}
