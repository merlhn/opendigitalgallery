import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/ideas/staircase-gallery-wall";

const META: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: "Staircase gallery wall — slope math, spacing, layouts",
    description:
      "How to plan a gallery wall along a staircase: stair slope math, per-step eye level, consistent spacing, and four ascending layouts that work in real homes.",
    ogDescription:
      "Stair slope math, per-step eye level, consistent spacing, and four ascending layouts.",
  },
  tr: {
    title: "Merdiven galeri duvarı — eğim matematiği, aralık, düzenler",
    description:
      "Bir merdiven boyunca galeri duvarı nasıl planlanır: basamak eğimi matematiği, basamak başına göz hizası, tutarlı aralık ve gerçek evlerde işe yarayan dört çıkışlı düzen.",
    ogDescription:
      "Basamak eğimi matematiği, basamak başına göz hizası, tutarlı aralık ve dört çıkışlı düzen.",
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
          url: "/seo/staircase-gallery-wall-og.jpg",
          width: 1200,
          height: 630,
          alt:
            locale === "tr"
              ? "Sahanlık duvarında yoğun, salon tarzı bir kümeden tek bir çıkışlı, daha küçük çerçeve dizisine geçen bir merdiven galeri duvarı."
              : "A staircase gallery wall with a dense salon-style cluster on the landing wall transitioning into a single ascending line of smaller frames",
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
  eyebrow: string;
  h1: string;
  byline: string;
  heroAlt: string;
  intro: string;
  mathTitle: string;
  mathP1: string;
  mathP2: string;
  mathP3: string;
  eyeTitle: string;
  eyeP1: string;
  eyeP2: string;
  eyeP3: string;
  spacingTitle: string;
  spacingP1: string;
  spacingP2: string;
  spacingP3: string;
  layoutsTitle: string;
  layoutsIntro: string;
  layouts: { name: string; summary: string; detail: string }[];
  clicheTitle: string;
  clicheP1: string;
  clicheP2: string;
  testTitle: string;
  testP1: string;
  testTapeStrong: string;
  testTapeRest: string;
  testPlannerStrong: string;
  testPlannerBefore: string;
  testPlannerLink: string;
  testPlannerAfter: string;
  testP4: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  serviceEyebrow: string;
  serviceTitle: string;
  serviceBody: string;
  serviceButton: string;
  keepPlanningTitle: string;
  related: { href: string; eyebrow: string; title: string }[];
  publishedLine: (d: string) => string;
  faq: FaqItem[];
};

const CONTENT: Record<Locale, Content> = {
  en: {
    eyebrow: "Staircase",
    h1: "Staircase gallery wall — slope math, spacing, and ascending layouts.",
    byline: "By Ömer İlhan · Updated May 6, 2026 · 10 min read",
    heroAlt:
      "A staircase gallery wall with a dense salon-style cluster on the landing wall transitioning into a single ascending line of smaller frames along the climb",
    intro:
      "A staircase gallery wall fights every rule the rest of the house follows. There is no flat floor below it, the eye level changes with every step, and the wall itself is usually long, skinny, and visible from two rooms at once. Get the geometry right and it becomes the most photogenic wall in the home. Get the geometry wrong and the frames look like they're sliding down the stairs. The trick is one piece of math, two non-negotiables, and a little patience with painter's tape.",
    mathTitle: "The one piece of math: stair rise over run",
    mathP1:
      "Every staircase has a slope, defined by the rise (vertical height of one step) over the run (horizontal depth of one step). For most US residential stairs, that's roughly 18–20 cm of rise over 25–28 cm of run — a slope of about 35–40 degrees from horizontal.",
    mathP2:
      "That slope is the line your gallery wall has to follow. Don't try to hang frames horizontally up a staircase — they'll fight the architecture. The frame centers should rise step-by-step at the same angle as the stairs themselves.",
    mathP3:
      "Practical version: measure the rise and run on three steps, divide rise by run, and you have your slope ratio. A common example is 18 ÷ 28 = 0.64. Every horizontal centimeter of wall, your frame centers should climb 0.64 cm vertically. That's your line.",
    eyeTitle: "Forget eye level — use per-step eye level",
    eyeP1:
      "The 145–155 cm-from-floor rule that governs flat-wall gallery hanging breaks down on a staircase, because there is no single floor. The fix: each frame center sits roughly 145 cm above the tread directly below it.",
    eyeP2:
      "In practice this means as you climb the stairs, you stand at a constant relative height to each frame as you pass it. The composition reads correctly from inside the staircase, where you'll spend most of your time looking at it.",
    eyeP3:
      "The exception is two-story landings — flat sections that interrupt the stairs. Treat each landing as its own flat-wall segment with the standard 145–155 cm-from-floor rule. The slope rule resumes at the next step.",
    spacingTitle: "Consistent center-to-center spacing",
    spacingP1:
      "On a flat wall you can get away with eyeballing spacing between frames. On a staircase you can't — the slope amplifies any inconsistency, because every frame either looks aligned to the slope or it doesn't.",
    spacingP2:
      "The rule: measure the horizontal distance between frame centers (not edges), and keep it constant. A common workable spacing is 35–40 cm horizontal between adjacent frame centers. The vertical offset takes care of itself, because each adjacent frame center sits on the same slope line.",
    spacingP3:
      "Edge-to-edge spacing is what fails on staircases. Frames of different sizes have different edges; their centers are the only consistent reference. Use a tape measure across the wall horizontally between centers, not diagonally between corners.",
    layoutsTitle: "Four ascending layouts that work",
    layoutsIntro:
      "These four are the staircase compositions we keep using. They span 6–10 stairs and assume a wall depth of about 70–90 cm available alongside the staircase.",
    layouts: [
      {
        name: "01 — Single line, identical sizes",
        summary: "Six 28×36 cm portraits, all identical, climbing the slope at 35 cm horizontal spacing.",
        detail:
          "The simplest, calmest staircase gallery. Reads architectural, almost like a printed handrail. Best for photography series, botanical prints, or a single artist's prints. Most forgiving of measurement errors.",
      },
      {
        name: "02 — Single line, mixed sizes",
        summary: "Five frames alternating between 30×40 and 40×50 cm, all centers on the same slope line.",
        detail:
          "More dynamic than identical sizes. The size variation creates rhythm; the shared slope line keeps it ordered. Place the larger sizes at the climb and descent ends; smaller ones in the middle.",
      },
      {
        name: "03 — Two-line stagger",
        summary: "A primary line of larger frames, a parallel secondary line of smaller frames offset 30 cm above.",
        detail:
          "For taller staircase walls. The two lines create a band that follows the slope, doubling the visual weight without making any single frame larger. Keep both slope lines parallel — they should rise at the same rate.",
      },
      {
        name: "04 — Cluster at the landing, line on the climb",
        summary: "A salon-style cluster of 5–7 frames on the landing wall, transitioning into a single ascending line.",
        detail:
          "Best for staircases with a generous landing wall. The cluster gives the eye a destination at the top; the line draws the viewer up. The transition between cluster and line should sit at the start of the steps, not mid-climb.",
      },
    ],
    clicheTitle: "Avoid the stair-stepped frame cliché",
    clicheP1:
      "There is a mistake every staircase gallery tutorial seems to propagate: frames hung in literal stair-step shapes, where each frame sits a fixed vertical and horizontal offset from the next, mimicking the steps below. It looks intentional in a sketch and clumsy on a wall.",
    clicheP2:
      "The fix is to follow the slope of the stairs, not the steps. Frame centers should sit on a smooth diagonal line — continuous, not stepped. The architecture below already steps; the wall above doesn't need to.",
    testTitle: "Test on the wall first — twice",
    testP1:
      "Staircase gallery walls are the hardest gallery walls to rehang, because nail holes on a sloped wall are visible from multiple angles and a misjudged spacing means visible holes between every pair of frames. Mock the layout twice before committing.",
    testTapeStrong: "Painter's tape:",
    testTapeRest:
      " stretch a long piece of low-tack painter's tape along the slope line at frame-center height. Mark each frame center on the tape. Check the line from the bottom of the stairs and from the top — both views matter.",
    testPlannerStrong: "Digital planner:",
    testPlannerBefore:
      " use a tool that lets you preview the layout at real wall scale. ",
    testPlannerLink: "Ours is free",
    testPlannerAfter:
      " — drop in the wall dimensions, drag your prints onto the slope line, and export the spacing measurements before you touch a hammer.",
    testP4:
      "Then live with the painter's-tape mock-up overnight. Walk up and down the stairs a few times. Anything that looks wrong will reveal itself before drywall is involved.",
    ctaTitle: "Plan your staircase gallery on screen.",
    ctaBody:
      "Set the wall dimensions, drag prints onto the slope line, preview at real centimeters, and export the spacing measurements. Free, no signup, runs entirely in your browser.",
    ctaButton: "Open the gallery wall designer",
    serviceEyebrow: "Custom design service",
    serviceTitle: "Want a designer to plan your staircase wall?",
    serviceBody:
      "Stair walls are the trickiest to measure. Send a photo and your tread/riser dimensions; we design a step-aligned layout to the centimeter, with a measured hanging-guide PDF and a vendor-neutral frame list.",
    serviceButton: "See the design service",
    keepPlanningTitle: "Keep planning",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Full guide",
        title: "How to plan a gallery wall — start to finish",
      },
      {
        href: "/ideas/gallery-wall-above-couch",
        eyebrow: "Above the couch",
        title: "Sizing, spacing, and 5 layouts that work",
      },
      {
        href: "/styles/vintage-gallery-wall",
        eyebrow: "Vintage",
        title: "Frame mixing, mat depth, and a 6-piece starter mood",
      },
    ],
    publishedLine: (d) => `Published ${d}. Updated ${d}.`,
    faq: [
      {
        question: "How do I hang frames on a sloped staircase wall?",
        answer:
          "Frame centers should follow the slope of the stairs, not horizontal lines. Measure the rise and run of three steps, divide rise by run to get your slope ratio (commonly around 0.64), and use that ratio to plot every frame center on a single diagonal line. Don't try to hang frames horizontally up a staircase — they fight the architecture.",
      },
      {
        question: "What spacing should I use between staircase gallery frames?",
        answer:
          "Measure the horizontal distance between frame centers — not edges — and keep it constant. A common workable spacing is 35–40 cm horizontal between adjacent frame centers. The vertical offset takes care of itself because each adjacent frame center sits on the same slope line.",
      },
      {
        question: "Should staircase gallery frames be the same size?",
        answer:
          "Either works. Identical sizes (a single repeated frame size like 28×36 cm) read calm and architectural. Mixed sizes (alternating between 30×40 and 40×50 cm) read more dynamic. The shared slope line keeps mixed sizes ordered. Place larger sizes at the climb and descent ends; smaller ones in the middle.",
      },
      {
        question: "How high should each frame sit on a staircase?",
        answer:
          "Each frame center sits roughly 145 cm above the tread directly below it. The 145–155 cm-from-floor rule that governs flat-wall hanging breaks down on a staircase because there's no single floor. Per-step eye level keeps the composition reading correctly from inside the staircase.",
      },
      {
        question: "What's the stair-stepped frame anti-pattern?",
        answer:
          "Frames hung in literal stair-step shapes — each frame sitting at a fixed vertical and horizontal offset from the next, mimicking the steps below. It looks intentional in a sketch and clumsy on a wall. Follow the slope of the stairs, not the steps. Frame centers should sit on a smooth diagonal line, continuous, not stepped.",
      },
      {
        question: "Can I mix frame sizes on a staircase wall?",
        answer:
          "Yes — and it often reads more dynamic than identical sizes. The rule is to keep all frame centers on the same slope line. Two safe approaches: alternate between two sizes (30×40 and 40×50 cm) at consistent spacing, or place a salon-style cluster on the landing wall and a single ascending line on the climb.",
      },
    ],
  },
  tr: {
    eyebrow: "Merdiven",
    h1: "Merdiven galeri duvarı — eğim matematiği, aralık ve çıkışlı düzenler.",
    byline: "Ömer İlhan · Güncelleme 6 Mayıs 2026 · 10 dk okuma",
    heroAlt:
      "Çıkış boyunca sahanlık duvarındaki yoğun, salon tarzı bir kümeden tek bir çıkışlı, daha küçük çerçeve dizisine geçen bir merdiven galeri duvarı",
    intro:
      "Bir merdiven galeri duvarı, evin geri kalanının uyduğu her kurala karşı çıkar. Altında düz bir zemin yoktur, göz hizası her basamakta değişir ve duvarın kendisi genellikle uzun, ince ve aynı anda iki odadan görünür. Geometriyi doğru kur, evin en fotojenik duvarı olsun. Geometriyi yanlış kur, çerçeveler merdivenden aşağı kayıyor gibi görünsün. İşin sırrı tek bir matematik parçası, iki ödünsüz kural ve maskeleme bandına biraz sabır.",
    mathTitle: "Tek matematik parçası: basamak yüksekliğine karşı derinlik",
    mathP1:
      "Her merdivenin bir eğimi vardır; bu, basamağın yüksekliğinin (dikey) derinliğine (yatay) oranıyla tanımlanır. Çoğu konut merdiveninde bu, 25–28 cm derinliğe karşı yaklaşık 18–20 cm yükseklik demektir — yataydan yaklaşık 35–40 derecelik bir eğim.",
    mathP2:
      "İşte galeri duvarının izlemesi gereken çizgi bu eğimdir. Çerçeveleri merdiven boyunca yatay asmaya çalışma — mimariye ters düşerler. Çerçeve merkezleri, tıpkı basamakların kendisi gibi aynı açıda basamak basamak yükselmeli.",
    mathP3:
      "Pratiği: üç basamakta yüksekliği ve derinliği ölç, yüksekliği derinliğe böl; eğim oranın çıkar. Sık görülen bir örnek: 18 ÷ 28 = 0,64. Duvarın her yatay santimetresinde çerçeve merkezlerin 0,64 cm dikey yükselmeli. Çizgin budur.",
    eyeTitle: "Göz hizasını unut — basamak başına göz hizası kullan",
    eyeP1:
      "Düz duvarda asmayı yöneten 145–155 cm (yerden) kuralı bir merdivende çöker, çünkü tek bir zemin yoktur. Çözüm: her çerçeve merkezi, tam altındaki basamak yüzeyinden yaklaşık 145 cm yukarıda durur.",
    eyeP2:
      "Pratikte bu, merdiveni çıkarken yanından geçtiğin her çerçeveye karşı sabit bir göreli yükseklikte durduğun anlamına gelir. Kompozisyon, ona vakit harcayacağın yerden — merdivenin içinden — doğru okunur.",
    eyeP3:
      "İstisna iki katlı sahanlıklardır — merdiveni kesen düz bölümler. Her sahanlığı, standart 145–155 cm (yerden) kuralıyla kendi düz duvar parçası gibi ele al. Eğim kuralı bir sonraki basamakta yeniden devreye girer.",
    spacingTitle: "Tutarlı merkez-merkez aralığı",
    spacingP1:
      "Düz bir duvarda çerçeveler arası aralığı göz kararı vererek idare edebilirsin. Bir merdivende edemezsin — eğim her tutarsızlığı büyütür, çünkü her çerçeve ya eğime hizalı görünür ya görünmez.",
    spacingP2:
      "Kural: çerçeve merkezleri arasındaki yatay mesafeyi (kenarları değil) ölç ve sabit tut. Bitişik çerçeve merkezleri arasında sık işe yarayan aralık 35–40 cm yataydır. Dikey kayma kendiliğinden ayarlanır, çünkü her bitişik çerçeve merkezi aynı eğim çizgisi üzerinde durur.",
    spacingP3:
      "Merdivenlerde işi bozan, kenardan kenara aralıktır. Farklı boyutlardaki çerçevelerin kenarları farklıdır; tek tutarlı referans merkezleridir. Şeridi köşeler arasında çapraz değil, merkezler arasında yatay olarak duvar boyunca kullan.",
    layoutsTitle: "İşe yarayan dört çıkışlı düzen",
    layoutsIntro:
      "Sürekli kullandığımız dört merdiven kompozisyonu bunlar. 6–10 basamağı kapsarlar ve merdivenin yanında yaklaşık 70–90 cm duvar derinliği bulunduğunu varsayarlar.",
    layouts: [
      {
        name: "01 — Tek çizgi, aynı boyutlar",
        summary: "Altı 28×36 cm dikey, hepsi aynı, 35 cm yatay aralıkla eğimi tırmanıyor.",
        detail:
          "En basit, en dingin merdiven galerisi. Mimari, neredeyse basılı bir tırabzan gibi okunur. Fotoğraf serileri, botanik baskılar ya da tek bir sanatçının baskıları için en iyisi. Ölçü hatalarını en çok bağışlayanı.",
      },
      {
        name: "02 — Tek çizgi, karışık boyutlar",
        summary: "30×40 ile 40×50 cm arasında değişen beş çerçeve, tüm merkezler aynı eğim çizgisinde.",
        detail:
          "Aynı boyutlardan daha dinamik. Boyut çeşitliliği ritim yaratır; ortak eğim çizgisi düzeni korur. Büyük boyutları çıkışın ve inişin uçlarına, küçükleri ortaya yerleştir.",
      },
      {
        name: "03 — İki çizgili kaydırma",
        summary: "Büyük çerçevelerden oluşan birincil bir çizgi, 30 cm yukarıda kaydırılmış paralel ikincil bir küçük çerçeve çizgisi.",
        detail:
          "Daha yüksek merdiven duvarları için. İki çizgi, eğimi izleyen bir bant oluşturur; tek bir çerçeveyi büyütmeden görsel ağırlığı ikiye katlar. İki eğim çizgisini de paralel tut — aynı oranda yükselmeliler.",
      },
      {
        name: "04 — Sahanlıkta küme, çıkışta çizgi",
        summary: "Sahanlık duvarında 5–7 çerçeveden salon tarzı bir küme, tek bir çıkışlı çizgiye geçiyor.",
        detail:
          "Cömert sahanlık duvarı olan merdivenler için en iyisi. Küme, göze tepede bir varış noktası verir; çizgi izleyiciyi yukarı çeker. Kümeyle çizgi arasındaki geçiş, çıkışın ortasında değil basamakların başında olmalı.",
      },
    ],
    clicheTitle: "Basamaklanan çerçeve klişesinden kaçın",
    clicheP1:
      "Her merdiven galerisi rehberinin yaydığı bir hata var: çerçevelerin birebir basamak biçiminde asılması — her çerçevenin bir öncekine göre sabit bir dikey ve yatay kaymayla durup alttaki basamakları taklit etmesi. Eskizde özenli görünür, duvarda hantal durur.",
    clicheP2:
      "Çözüm, basamakları değil merdivenin eğimini izlemek. Çerçeve merkezleri pürüzsüz bir çapraz çizgi üzerinde durmalı — basamaklanan değil, sürekli. Aşağıdaki mimari zaten basamaklanıyor; üstteki duvarın buna gerek yok.",
    testTitle: "Önce duvarda dene — iki kez",
    testP1:
      "Merdiven galeri duvarları, yeniden asması en zor galeri duvarlarıdır; çünkü eğimli bir duvardaki çivi delikleri birden çok açıdan görünür ve yanlış hesaplanan bir aralık, her çerçeve çiftinin arasında görünür delikler demektir. Karar vermeden önce düzeni iki kez dene.",
    testTapeStrong: "Maskeleme bandı:",
    testTapeRest:
      " düşük yapışkanlı uzun bir maskeleme bandını eğim çizgisi boyunca çerçeve merkezi yüksekliğinde ger. Her çerçeve merkezini bant üzerinde işaretle. Çizgiyi merdivenin altından ve üstünden kontrol et — iki görünüm de önemli.",
    testPlannerStrong: "Dijital planlayıcı:",
    testPlannerBefore:
      " düzeni gerçek duvar ölçeğinde önizlemeni sağlayan bir araç kullan. ",
    testPlannerLink: "Bizimki ücretsiz",
    testPlannerAfter:
      " — duvar ölçülerini gir, baskılarını eğim çizgisine sürükle ve bir çekice dokunmadan önce aralık ölçülerini dışa aktar.",
    testP4:
      "Sonra maskeleme bandı maketiyle bir gece geçir. Merdiveni birkaç kez inip çık. Yanlış görünen ne varsa, alçıpan işin içine girmeden önce kendini belli eder.",
    ctaTitle: "Merdiven galerini ekranda planla.",
    ctaBody:
      "Duvar ölçülerini ayarla, baskıları eğim çizgisine sürükle, gerçek santimetrelerde önizle ve aralık ölçülerini dışa aktar. Ücretsiz, kayıt yok, tümüyle tarayıcında çalışır.",
    ctaButton: "Galeri duvarı tasarlayıcısını aç",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceTitle: "Merdiven duvarını bir tasarımcı mı planlasın?",
    serviceBody:
      "Merdiven duvarları ölçülmesi en çetrefilli olanlardır. Bir fotoğraf ve basamak/rıht ölçülerini gönder; basamağa hizalı bir düzeni santimetresine kadar tasarlar, ölçülü bir asma kılavuzu PDF'i ve markadan bağımsız bir çerçeve listesi hazırlarız.",
    serviceButton: "Tasarım hizmetini gör",
    keepPlanningTitle: "Planlamaya devam et",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Tam rehber",
        title: "Galeri duvarı nasıl planlanır — baştan sona",
      },
      {
        href: "/ideas/gallery-wall-above-couch",
        eyebrow: "Koltuk üstü",
        title: "İşe yarayan boyut, aralık ve 5 düzen",
      },
      {
        href: "/styles/vintage-gallery-wall",
        eyebrow: "Vintage",
        title: "Çerçeve karışımı, paspartu derinliği ve 6 parçalık başlangıç havası",
      },
    ],
    publishedLine: (d) => `Yayınlandı ${d}. Güncellendi ${d}.`,
    faq: [
      {
        question: "Eğimli bir merdiven duvarına çerçeveleri nasıl asarım?",
        answer:
          "Çerçeve merkezleri yatay çizgileri değil, merdivenin eğimini izlemeli. Üç basamağın yüksekliğini ve derinliğini ölç, yüksekliği derinliğe bölerek eğim oranını bul (genellikle 0,64 civarı) ve her çerçeve merkezini tek bir çapraz çizgiye oturtmak için bu oranı kullan. Çerçeveleri merdiven boyunca yatay asmaya çalışma — mimariye ters düşerler.",
      },
      {
        question: "Merdiven galerisi çerçeveleri arasında hangi aralığı kullanmalıyım?",
        answer:
          "Çerçeve merkezleri arasındaki yatay mesafeyi — kenarları değil — ölç ve sabit tut. Bitişik çerçeve merkezleri arasında sık işe yarayan aralık 35–40 cm yataydır. Dikey kayma kendiliğinden ayarlanır, çünkü her bitişik çerçeve merkezi aynı eğim çizgisi üzerinde durur.",
      },
      {
        question: "Merdiven galerisi çerçeveleri aynı boyutta mı olmalı?",
        answer:
          "İkisi de olur. Aynı boyutlar (örneğin 28×36 cm gibi tekrarlanan tek bir çerçeve boyutu) dingin ve mimari okunur. Karışık boyutlar (30×40 ile 40×50 cm arasında değişen) daha dinamik okunur. Ortak eğim çizgisi karışık boyutları düzende tutar. Büyük boyutları çıkışın ve inişin uçlarına, küçükleri ortaya yerleştir.",
      },
      {
        question: "Bir merdivende her çerçeve ne yükseklikte durmalı?",
        answer:
          "Her çerçeve merkezi, tam altındaki basamak yüzeyinden yaklaşık 145 cm yukarıda durur. Düz duvarda asmayı yöneten 145–155 cm (yerden) kuralı bir merdivende çöker, çünkü tek bir zemin yoktur. Basamak başına göz hizası, kompozisyonun merdivenin içinden doğru okunmasını sağlar.",
      },
      {
        question: "Basamaklanan çerçeve anti-deseni nedir?",
        answer:
          "Çerçevelerin birebir basamak biçiminde asılması — her çerçevenin bir öncekine göre sabit bir dikey ve yatay kaymayla durup alttaki basamakları taklit etmesi. Eskizde özenli görünür, duvarda hantal durur. Basamakları değil merdivenin eğimini izle. Çerçeve merkezleri pürüzsüz bir çapraz çizgi üzerinde durmalı; basamaklanan değil, sürekli.",
      },
      {
        question: "Bir merdiven duvarında çerçeve boyutlarını karıştırabilir miyim?",
        answer:
          "Evet — ve çoğu zaman aynı boyutlardan daha dinamik okunur. Kural, tüm çerçeve merkezlerini aynı eğim çizgisinde tutmak. İki güvenli yol: tutarlı aralıkla iki boyut arasında değiştir (30×40 ve 40×50 cm) ya da sahanlık duvarına salon tarzı bir küme, çıkışa da tek bir çıkışlı çizgi yerleştir.",
      },
    ],
  },
};

export default async function StaircasePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];
  const SITE_URL = "https://opendigitalgallery.com";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.h1,
    description: META[locale].description,
    datePublished: "2026-05-06",
    dateModified: "2026-05-06",
    author: {
      "@type": "Person",
      name: "Ömer İlhan",
    },
    publisher: {
      "@type": "Organization",
      name: "opendigitalgallery",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${localePath(locale, PATH)}`,
    },
    image: `${SITE_URL}/seo/staircase-gallery-wall.jpg`,
  };

  const breadcrumbItems = [
    { name: locale === "tr" ? "Ana Sayfa" : "Home", href: localePath(locale, "/") },
    { name: locale === "tr" ? "Fikirler" : "Ideas", href: localePath(locale, PATH) },
    { name: locale === "tr" ? "Merdiven galeri duvarı" : "Staircase gallery wall" },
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
                src="/seo/staircase-gallery-wall.jpg"
                alt={c.heroAlt}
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

            <Section title={c.mathTitle}>
              <p>{c.mathP1}</p>
              <p className="mt-3">{c.mathP2}</p>
              <p className="mt-3">{c.mathP3}</p>
            </Section>

            <Section title={c.eyeTitle}>
              <p>{c.eyeP1}</p>
              <p className="mt-3">{c.eyeP2}</p>
              <p className="mt-3">{c.eyeP3}</p>
            </Section>

            <Section title={c.spacingTitle}>
              <p>{c.spacingP1}</p>
              <p className="mt-3">{c.spacingP2}</p>
              <p className="mt-3">{c.spacingP3}</p>
            </Section>

            <Section title={c.layoutsTitle}>
              <p>{c.layoutsIntro}</p>

              {c.layouts.map((l, i) => (
                <Layout
                  key={i}
                  name={l.name}
                  summary={l.summary}
                  detail={l.detail}
                />
              ))}
            </Section>

            <Section title={c.clicheTitle}>
              <p>{c.clicheP1}</p>
              <p className="mt-3">{c.clicheP2}</p>
            </Section>

            <Section title={c.testTitle}>
              <p>{c.testP1}</p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  {c.testTapeStrong}
                </strong>
                {c.testTapeRest}
              </p>
              <p className="mt-3">
                <strong className="font-semibold text-text">
                  {c.testPlannerStrong}
                </strong>
                {c.testPlannerBefore}
                <Link
                  href={localePath(locale, "/")}
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.testPlannerLink}
                </Link>
                {c.testPlannerAfter}
              </p>
              <p className="mt-3">{c.testP4}</p>
            </Section>

            <FaqSection items={c.faq} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.ctaTitle}
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                {c.ctaBody}
              </p>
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
                {c.serviceBody}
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
                {c.related.map((r, i) => (
                  <RelatedLink
                    key={i}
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
