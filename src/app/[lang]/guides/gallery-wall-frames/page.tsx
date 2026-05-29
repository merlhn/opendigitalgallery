import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/guides/gallery-wall-frames";

const META: Record<
  Locale,
  {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogImageAlt: string;
  }
> = {
  en: {
    title: "Gallery wall frames — sizes, mat depth, mixing guide",
    description:
      "Standard frame sizes (metric and imperial), mat depth rules, the three-finish mixing limit, set-vs-piece buying, and sourcing channels.",
    ogTitle: "Gallery wall frames — sizes, mat depth, mixing guide",
    ogDescription:
      "Frame size tables, mat depth rules, the three-finish mixing limit, set vs. mix buying advice, and sourcing channels.",
    ogImageAlt:
      "An assortment of seven picture frames leaning on a pale natural-oak console against a cream wall: mixed finishes in natural oak, warm walnut, slim warm brass, and one matte-black frame; four hold quiet content — a delicate botanical line-art print, a small typographic print reading 'breathe be still and know', a muted tonal abstract painting, and two coastal landscape photographs — while three remain empty showing only the cream mat surface; soft late-morning side light casts long shadows on the wall.",
  },
  tr: {
    title: "Galeri duvarı çerçeveleri — boyutlar, paspartu derinliği, karışım rehberi",
    description:
      "Standart çerçeve boyutları (metrik ve inç), paspartu derinliği kuralları, üç dokulu karışım sınırı, set mi tek tek mi alma kararı ve tedarik kanalları.",
    ogTitle: "Galeri duvarı çerçeveleri — boyutlar, paspartu derinliği, karışım rehberi",
    ogDescription:
      "Çerçeve boyutu tabloları, paspartu derinliği kuralları, üç dokulu karışım sınırı, set mi karışım mı alma önerileri ve tedarik kanalları.",
    ogImageAlt:
      "Krem bir duvarın önünde, açık tonlu doğal meşe bir konsola yaslanmış yedi parçalık bir çerçeve seçkisi: doğal meşe, sıcak ceviz, ince sıcak pirinç ve bir mat siyah çerçeveden oluşan karışık dokular; dördü sade içerikler taşıyor — zarif bir botanik çizgi baskı, 'breathe be still and know' yazan küçük bir tipografik baskı, soluk tonlu bir soyut tablo ve iki kıyı manzarası fotoğrafı — diğer üçü ise boş kalıp yalnızca krem paspartu yüzeyini gösteriyor; geç sabah yan ışığı duvara uzun gölgeler düşürüyor.",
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
      title: m.ogTitle,
      description: m.ogDescription,
      url: localePath(locale, PATH),
      type: "article",
      publishedTime: "2026-05-07T00:00:00.000Z",
      modifiedTime: "2026-05-11T00:00:00.000Z",
      authors: ["Ömer İlhan"],
      images: [
        {
          url: "/seo/gallery-wall-frames-og.jpg",
          width: 1200,
          height: 630,
          alt: m.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.ogDescription,
    },
  };
}

const PUBLISHED = "2026-05-07";

const SITE_URL = "https://opendigitalgallery.com";

type SizeRow = { imperial: string; metric: string; useCase: string };
type SetRow = { approach: string; wins: string; loses: string };

const CONTENT: Record<
  Locale,
  {
    jsonLdHeadline: string;
    jsonLdDescription: string;
    breadcrumbHome: string;
    breadcrumbGuides: string;
    breadcrumbCurrent: string;
    faqItems: FaqItem[];
    eyebrow: string;
    h1: string;
    byline: string;
    intro: string;
    sizeLadderTitle: string;
    sizeLadderP1: string;
    sizeColImperial: string;
    sizeColMetric: string;
    sizeColUseCase: string;
    sizeRows: SizeRow[];
    sizeLadderP2: string;
    skipStepLabel: string;
    skipStepBody: string;
    anchorDoubleLabel: string;
    anchorDoubleBody: string;
    matTitle: string;
    matP1: string;
    matNoneLabel: string;
    matNoneBody: string;
    matThinLabel: string;
    matThinBody: string;
    matMediumLabel: string;
    matMediumBody: string;
    matDeepLabel: string;
    matDeepBody: string;
    matP2: string;
    finishTitle: string;
    finishP1: string;
    finishP2: string;
    dominantLabel: string;
    dominantBody: string;
    supportingLabel: string;
    supportingBody: string;
    accentLabel: string;
    accentBody: string;
    finishP3: string;
    setTitle: string;
    setP1: string;
    setColApproach: string;
    setColWins: string;
    setColLoses: string;
    setRows: SetRow[];
    setP2: string;
    sourceTitle: string;
    sourceP1: string;
    ikeaLabel: string;
    ikeaBody: string;
    estateLabel: string;
    estateBody: string;
    onlineLabel: string;
    onlineBody: string;
    antiqueLabel: string;
    antiqueBody: string;
    customLabel: string;
    customBody: string;
    etsyLabel: string;
    etsyBody: string;
    widthTitle: string;
    widthP1: string;
    thinLabel: string;
    thinBody: string;
    wideLabel: string;
    wideBody: string;
    widthP2: string;
    mockTitle: string;
    mockP1: string;
    mockP2a: string;
    mockP2Link: string;
    mockP2b: string;
    ctaPlannerTitle: string;
    ctaPlannerBody: string;
    ctaPlannerButton: string;
    ctaServiceEyebrow: string;
    ctaServiceTitle: string;
    ctaServiceBody: string;
    ctaServiceButton: string;
    relatedHeading: string;
    relatedPlanEyebrow: string;
    relatedPlanTitle: string;
    relatedVintageEyebrow: string;
    relatedVintageTitle: string;
    relatedTemplatesEyebrow: string;
    relatedTemplatesTitle: string;
    publishedPrefix: string;
    updatedPrefix: string;
  }
> = {
  en: {
    jsonLdHeadline: "Gallery wall frames — sizes, mat depth, mixing guide",
    jsonLdDescription:
      "A practical guide to gallery wall frames: standard sizes in metric and imperial, mat depth rules, the three-finish mixing limit, when to buy a curated set vs. piece by piece, and sourcing channels.",
    breadcrumbHome: "Home",
    breadcrumbGuides: "Guides",
    breadcrumbCurrent: "Gallery wall frames",
    faqItems: [
      {
        question: "What are the standard frame sizes for a gallery wall?",
        answer:
          "Five sizes compose well together across almost every layout: 8×10 in (20×25 cm), 11×14 in (28×36 cm), 16×20 in (41×51 cm), 18×24 in (46×61 cm), and 24×36 in (61×91 cm). Stick to two or three sizes from this ladder per composition. Mixing five or six sizes reads as noise; using only one size reads as a furniture-store print pack.",
      },
      {
        question: "How wide should the mat be on gallery wall frames?",
        answer:
          "Thin (2–3 cm) is the safe default — neat, doesn't draw attention. Medium (4–5 cm) reads gallery-like and gives small prints presence. Deep (6–8 cm) reads vintage, museum, expensive — best for vintage gallery walls and salon clusters. No mat at all reads modern and graphic, best for photography. Pick one mat color and one mat depth across the entire wall.",
      },
      {
        question: "Can I mix frame finishes on a gallery wall?",
        answer:
          "Yes, with a hard limit: three finishes maximum across the entire wall, with one dominant. A workable trio: dominant finish (~50% of frames, typically matte black or antique gold) on the largest pieces, supporting finish (~30%) on medium pieces, accent finish (~20%) on the smallest. Within each finish, mix profiles freely.",
      },
      {
        question: "Should I buy a gallery wall frame set or piece by piece?",
        answer:
          "Sets win for first gallery walls, when speed matters, and when you don't want to make finish decisions — they're guaranteed-to-work compositions and usually cheaper per piece. Piece-by-piece wins when you want vintage or distressed finishes, unusual sizes, or a wall that evolves over time. A reasonable middle path: buy a set as the foundation, add 1–3 piece-by-piece accents.",
      },
      {
        question: "Where can I buy quality gallery wall frames?",
        answer:
          "IKEA's Knoppäng and Ribba lines are the cheapest workable option — quality is acceptable for the price. Estate sales and thrift stores yield $5–25 vintage frames if you have patience. Online framers (Framebridge, Artifact Uprising, Mixtiles) ship at $30–80 per frame with your prints already framed. Antique malls run $25–80 per frame for curated vintage. Custom framing shops cost $80–250 per frame and are the right call for heirloom pieces.",
      },
      {
        question: "Do gallery wall frames need to match the room's wood?",
        answer:
          "Match the largest fabric or wood tone in the room, don't contrast it. A room with natural-oak floors and warm upholstery wants natural-oak or warm-wood frames. A room with dark-walnut furniture wants matte-black or dark-wood frames. Direct match reads cohesive; contrast reads as the gallery fighting the room's existing palette.",
      },
    ],
    eyebrow: "Frames buying guide",
    h1: "Gallery wall frames — sizes, mat depth, mixing, and a buying guide.",
    byline: "By Ömer İlhan · Updated May 7, 2026 · 11 min read",
    intro:
      "Frames are the variable people obsess about least and that affects the gallery wall most. The art changes; the frames determine whether the wall reads as a curated composition or as a picture hung on a wall. This guide covers the actual decisions you make when buying gallery wall frames: what sizes compose well together, how mat depth changes the look, the three-finish rule that keeps a mixed wall from looking chaotic, when a pre-made frame set saves time vs. when it kills your composition, and where to actually source frames that don't fall apart in two years.",
    sizeLadderTitle: "The standard frame size ladder",
    sizeLadderP1:
      "There are five frame sizes that compose well with each other across almost every layout. Stick to two or three of them in any single composition.",
    sizeColImperial: "Imperial (in)",
    sizeColMetric: "Metric (cm)",
    sizeColUseCase: "Use case",
    sizeRows: [
      {
        imperial: "8 × 10",
        metric: "20 × 25",
        useCase: "Filler / accent. Smallest size that reads as a real piece.",
      },
      {
        imperial: "11 × 14",
        metric: "28 × 36",
        useCase: "Standard supporting size. Workhorse of most galleries.",
      },
      {
        imperial: "16 × 20",
        metric: "41 × 51",
        useCase: "Mid-anchor. Good as the largest in a small composition.",
      },
      {
        imperial: "18 × 24",
        metric: "46 × 61",
        useCase: "Strong anchor for a 200 cm couch or queen headboard.",
      },
      {
        imperial: "24 × 36",
        metric: "61 × 91",
        useCase: "Statement anchor. Carries a wall on its own.",
      },
    ],
    sizeLadderP2:
      "Two patterns work consistently when picking sizes for a multi-piece composition:",
    skipStepLabel: "Skip a step.",
    skipStepBody:
      " Pick three sizes from the ladder, but not three adjacent ones. 11×14 + 16×20 + 24×36 reads composed; 11×14 + 16×20 + 18×24 reads cluttered (the gap between 16×20 and 18×24 is too small to register as variety).",
    anchorDoubleLabel: "Anchor + double + double.",
    anchorDoubleBody:
      " One large, two medium, two small. Five pieces, three sizes, classic gallery composition. Doubling at each middle size creates symmetry options.",
    matTitle: "Mat depth — how to choose",
    matP1:
      "The mat (the off-white border between the print and the frame) does three things: visually expands the print, signals craft, and unifies a multi-frame wall by giving every piece the same continuous border color. The decision is how wide.",
    matNoneLabel: "No mat:",
    matNoneBody:
      " the print fills the frame. Reads modern, contemporary, graphic. Best for photography and bold graphic art. Skip if you want a curated-collection feel.",
    matThinLabel: "Thin mat (2–3 cm):",
    matThinBody:
      " the most common choice. Reads neat, doesn't draw attention to itself. Safe default if you're unsure.",
    matMediumLabel: "Medium mat (4–5 cm):",
    matMediumBody:
      " reads gallery-like. The mat starts to register as a design element, expanding small prints and giving them presence. Best for prints that would otherwise feel small in their frame.",
    matDeepLabel: "Deep mat (6–8 cm):",
    matDeepBody:
      " reads vintage, museum, expensive. The mat becomes the composition's unifier across mixed-finish frames. Best for vintage gallery walls and salon-style clusters. Costs more and ships slower; many online framers max out at 6 cm without a custom-cut surcharge.",
    matP2:
      "Pick one mat color and one mat depth across the entire wall. Variations in mat treatment defeat the unifying effect.",
    finishTitle: "The three-finish mixing rule",
    finishP1:
      "The single defining mistake people make when buying gallery wall frames is collecting too many finishes. The wall ends up reading as noise rather than as a curated collection. The fix is a hard limit: three frame finishes maximum across the entire wall, with one of them dominant.",
    finishP2: "A workable trio:",
    dominantLabel: "Dominant finish (≈50% of frames):",
    dominantBody:
      " the finish on the largest pieces. Carries the room's visual weight. Most common picks: matte black, natural oak, antique gold.",
    supportingLabel: "Supporting finish (≈30%):",
    supportingBody:
      " used on medium pieces. Same warm/cool family as the dominant. Burnished walnut next to matte black; aged walnut next to natural oak; brass next to antique gold.",
    accentLabel: "Accent finish (≈20%):",
    accentBody:
      " used on the smallest pieces. Lifts the composition, breaks density. White-painted frames next to matte black; thin black next to natural oak; off-white next to gold.",
    finishP3:
      "Within each finish, mix profiles freely — flat-edge next to ornate, thin next to wide. Variety inside a single finish reads as a collection; variety across finishes reads as chaos.",
    setTitle: "Buying a curated set vs. piece by piece",
    setP1:
      "Most gallery wall frame manufacturers now sell pre-made “gallery sets” — 5–9 frames in coordinated sizes and finishes, sometimes with a layout diagram for hanging. The honest tradeoff:",
    setColApproach: "Approach",
    setColWins: "When it wins",
    setColLoses: "When it loses",
    setRows: [
      {
        approach: "Curated set",
        wins: "First gallery wall ever; you want a guaranteed-to-work composition; speed matters; you don't want to make finish decisions.",
        loses:
          "You want any unusual sizes; you want vintage or distressed finishes; the diagram's layout doesn't fit your wall geometry.",
      },
      {
        approach: "Piece by piece",
        wins: "You want vintage frames; you have specific size requirements (custom prints, unusual aspect ratios); you want to evolve the wall over time.",
        loses:
          "You don't enjoy the hunt; matched-set look is what you actually want; budget is constrained (sets are usually cheaper per piece).",
      },
    ],
    setP2:
      "A reasonable middle path: buy a curated set as the foundation (anchor + supporting pieces) and add 1–3 piece-by-piece accents (a vintage frame, a custom-sized piece, an unusual finish) over time. Best of both approaches.",
    sourceTitle: "Where to source quality frames",
    sourceP1: "Frame sourcing channels, in rough order of cost (low to high):",
    ikeaLabel: "IKEA (Knoppäng, Ribba):",
    ikeaBody:
      " the cheapest workable option. Quality is acceptable for the price; finishes are limited but cohesive. The Ribba series in oak or black runs the workhorses of most starter galleries. Skip the bottom-tier line — the mat is too thin and the frame edges feel flimsy.",
    estateLabel: "Estate sales / thrift stores:",
    estateBody:
      " cheapest for vintage gilt and ornate frames. Patient hunting required; payoff is high. Look for frames hung high on walls or stacked in housewares back-corners. Most are $5–25.",
    onlineLabel: "Online frame retailers (Framebridge, Artifact Uprising, Mixtiles):",
    onlineBody:
      " convenient, mid-price ($30–80 per frame), wide finish selection, ships your prints already framed. Best when speed matters and you don't want to handle frame assembly. Quality varies — Framebridge is the most consistent.",
    antiqueLabel: "Antique malls:",
    antiqueBody:
      " curated vintage, marked up. $25–80 per frame. Faster than thrift hunting; the booth owner has already done the curation.",
    customLabel: "Custom framing shops:",
    customBody:
      " the highest cost ($80–250 per frame, more for ornate or custom-sized) and the highest quality. The right call for a single statement piece, an heirloom photograph, or any print whose value justifies it. Wrong call for filling out a multi-piece gallery on a budget.",
    etsyLabel: "Etsy:",
    etsyBody:
      " best for handmade and custom finishes that don't exist elsewhere. Patience required for shipping; quality varies by seller. Read reviews carefully.",
    widthTitle: "Frame width's effect on composition density",
    widthP1:
      "Frame width — the depth of the actual moulding around the print — changes how dense a composition reads more than most people expect. Two principles:",
    thinLabel: "Thin frames (1–2 cm wide moulding)",
    thinBody:
      " read modern, gallery-like, less visually heavy. Best for multi-piece compositions where you want the art to read as the focus, not the frames. Tight grids almost always want thin frames.",
    wideLabel: "Wide frames (3–6 cm wide moulding)",
    wideBody:
      " read traditional, formal, more presence. Best for single statement pieces or vintage gallery walls. Wide frames in a tight grid will fight each other; the visual weight doubles up at every gap.",
    widthP2:
      "The mistake to avoid: mixing thin and wide frames at the same size. A 30×40 cm thin frame next to a 30×40 cm wide frame reads as a misprint. Mix widths only across size categories — wide frames on the largest pieces, thin frames on the smallest.",
    mockTitle: "Mock the layout before you order",
    mockP1:
      "Frames are the longest-lead item in a gallery wall — most online framers ship in 1–3 weeks, custom framing in 2–6 weeks. Mock the composition before you order so you don't end up rebuying frames in different sizes because the layout didn't actually fit.",
    mockP2a: "",
    mockP2Link: "Our free designer",
    mockP2b:
      " lets you set the wall, drag in framed pieces at real centimeters, and adjust frame width and mat depth per piece. Decide the sizes and finishes on screen, then place the order.",
    ctaPlannerTitle: "Plan the frame mix before you order.",
    ctaPlannerBody:
      "Set the wall dimensions, drag in framed pieces, and adjust frame width and mat depth per piece. Decide on screen, then order with confidence.",
    ctaPlannerButton: "Open the gallery wall designer",
    ctaServiceEyebrow: "Custom design service",
    ctaServiceTitle: "Want a designer to pick the frame mix for you?",
    ctaServiceBody:
      "Tell us the room and the prints you want to feature; we design two layouts and ship a curated, vendor-neutral frame list with exact sizes. No commission, no markup, no surprises.",
    ctaServiceButton: "See the design service",
    relatedHeading: "Keep planning",
    relatedPlanEyebrow: "Full guide",
    relatedPlanTitle: "How to plan a gallery wall — start to finish",
    relatedVintageEyebrow: "Vintage",
    relatedVintageTitle: "Frame mixing, mat depth, and a 6-piece starter mood",
    relatedTemplatesEyebrow: "Templates",
    relatedTemplatesTitle: "Eight gallery wall layouts you can copy",
    publishedPrefix: "Published",
    updatedPrefix: "Updated",
  },
  tr: {
    jsonLdHeadline: "Galeri duvarı çerçeveleri — boyutlar, paspartu derinliği, karışım rehberi",
    jsonLdDescription:
      "Galeri duvarı çerçeveleri için pratik bir rehber: metrik ve inç standart boyutlar, paspartu derinliği kuralları, üç dokulu karışım sınırı, ne zaman özenle seçilmiş bir set, ne zaman tek tek almak gerektiği ve tedarik kanalları.",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbGuides: "Rehberler",
    breadcrumbCurrent: "Galeri duvarı çerçeveleri",
    faqItems: [
      {
        question: "Galeri duvarı için standart çerçeve boyutları nelerdir?",
        answer:
          "Neredeyse her düzende birlikte iyi duran beş boyut vardır: 20×25 cm (8×10 inç), 28×36 cm (11×14 inç), 41×51 cm (16×20 inç), 46×61 cm (18×24 inç) ve 61×91 cm (24×36 inç). Her kompozisyonda bu merdivenden iki ya da üç boyuta bağlı kal. Beş altı boyut karıştırmak gürültü gibi okunur; tek boyut kullanmaksa mobilyacıdan alınma bir baskı seti gibi.",
      },
      {
        question: "Galeri duvarı çerçevelerinde paspartu ne kadar geniş olmalı?",
        answer:
          "İnce (2–3 cm) güvenli varsayılandır — derli toplu, dikkat çekmez. Orta (4–5 cm) galeri havasında okunur ve küçük baskılara varlık kazandırır. Derin (6–8 cm) vintage, müze, pahalı okunur — vintage galeri duvarları ve salon kümeleri için en iyisidir. Hiç paspartu olmaması modern ve grafik okunur, fotoğraf için en iyisidir. Tüm duvar boyunca tek bir paspartu rengi ve tek bir paspartu derinliği seç.",
      },
      {
        question: "Bir galeri duvarında çerçeve dokularını karıştırabilir miyim?",
        answer:
          "Evet, ama kesin bir sınırla: tüm duvar boyunca en fazla üç doku, biri baskın. İşe yarar bir üçlü: en büyük parçalarda baskın doku (çerçevelerin ~%50'si, genellikle mat siyah ya da antika altın), orta parçalarda destek doku (~%30), en küçüklerde aksan doku (~%20). Her dokunun içinde profilleri serbestçe karıştır.",
      },
      {
        question: "Galeri duvarı için çerçeve setini mi yoksa tek tek mi almalıyım?",
        answer:
          "İlk galeri duvarlarında, hız önemli olduğunda ve doku kararları vermek istemediğinde setler kazanır — işe yaracağı garanti kompozisyonlardır ve genellikle parça başına daha ucuzdur. Vintage ya da yıpranmış dokular, sıra dışı boyutlar ya da zamanla gelişen bir duvar istiyorsan tek tek almak kazanır. Makul bir orta yol: temel olarak bir set al, üzerine tek tek seçtiğin 1–3 aksan ekle.",
      },
      {
        question: "Kaliteli galeri duvarı çerçevelerini nereden alabilirim?",
        answer:
          "IKEA'nın Knoppäng ve Ribba serileri işe yarar en ucuz seçenektir — kalite fiyatına göre kabul edilebilir. Sabrın varsa tasfiye satışları ve ikinci el dükkânlar 150–800 TL aralığında vintage çerçeve çıkarır. Çevrimiçi çerçeveciler (Framebridge, Artifact Uprising, Mixtiles) baskılarını çerçeveli olarak çerçeve başına 30–80 dolardan gönderir. Antika çarşıları özenle seçilmiş vintage için çerçeve başına 25–80 dolar tutar. Özel çerçeve atölyeleri çerçeve başına 80–250 dolardır ve miras niteliğindeki parçalar için doğru tercihtir.",
      },
      {
        question: "Galeri duvarı çerçeveleri odanın ahşabıyla uyumlu olmalı mı?",
        answer:
          "Odadaki en büyük kumaş ya da ahşap tonuyla eşleştir, onunla zıtlık kurma. Doğal meşe zeminli ve sıcak döşemeli bir oda, doğal meşe ya da sıcak ahşap çerçeve ister. Koyu ceviz mobilyalı bir oda mat siyah ya da koyu ahşap çerçeve ister. Doğrudan eşleşme bütünlüklü okunur; zıtlık ise galerinin odanın mevcut paletiyle kavga ettiği izlenimini verir.",
      },
    ],
    eyebrow: "Çerçeve satın alma rehberi",
    h1: "Galeri duvarı çerçeveleri — boyutlar, paspartu derinliği, karışım ve bir satın alma rehberi.",
    byline: "Ömer İlhan · 7 Mayıs 2026 güncellendi · 11 dk okuma",
    intro:
      "Çerçeveler, insanların en az kafa yorduğu ama galeri duvarını en çok etkileyen değişkendir. Sanat değişir; duvarın özenle kurgulanmış bir kompozisyon olarak mı yoksa duvara asılı bir resim olarak mı okunacağını çerçeveler belirler. Bu rehber, galeri duvarı çerçevesi alırken verdiğin gerçek kararları kapsar: hangi boyutların birlikte iyi durduğu, paspartu derinliğinin görünümü nasıl değiştirdiği, karışık bir duvarın kaotik görünmesini önleyen üç doku kuralı, hazır bir çerçeve setinin ne zaman zaman kazandırıp ne zaman kompozisyonunu öldürdüğü ve iki yılda dağılmayan çerçeveleri gerçekte nereden bulacağın.",
    sizeLadderTitle: "Standart çerçeve boyutu merdiveni",
    sizeLadderP1:
      "Neredeyse her düzende birbiriyle iyi duran beş çerçeve boyutu vardır. Tek bir kompozisyonda bunlardan iki ya da üçüne bağlı kal.",
    sizeColImperial: "İnç",
    sizeColMetric: "Metrik (cm)",
    sizeColUseCase: "Kullanım",
    sizeRows: [
      {
        imperial: "8 × 10",
        metric: "20 × 25",
        useCase: "Dolgu / aksan. Gerçek bir parça olarak okunan en küçük boyut.",
      },
      {
        imperial: "11 × 14",
        metric: "28 × 36",
        useCase: "Standart destek boyutu. Çoğu galerinin yük taşıyanı.",
      },
      {
        imperial: "16 × 20",
        metric: "41 × 51",
        useCase: "Orta çapa. Küçük bir kompozisyonda en büyük parça olarak iyidir.",
      },
      {
        imperial: "18 × 24",
        metric: "46 × 61",
        useCase: "200 cm'lik bir koltuk ya da çift kişilik başlık için güçlü çapa.",
      },
      {
        imperial: "24 × 36",
        metric: "61 × 91",
        useCase: "İddialı çapa. Bir duvarı tek başına taşır.",
      },
    ],
    sizeLadderP2:
      "Çok parçalı bir kompozisyon için boyut seçerken iki kalıp istikrarlı biçimde işe yarar:",
    skipStepLabel: "Bir basamak atla.",
    skipStepBody:
      " Merdivenden üç boyut seç ama yan yana üçünü değil. 11×14 + 16×20 + 24×36 derli toplu okunur; 11×14 + 16×20 + 18×24 dağınık okunur (16×20 ile 18×24 arasındaki fark, çeşitlilik olarak algılanamayacak kadar küçük).",
    anchorDoubleLabel: "Çapa + ikili + ikili.",
    anchorDoubleBody:
      " Bir büyük, iki orta, iki küçük. Beş parça, üç boyut, klasik galeri kompozisyonu. Her orta boyutta ikileme, simetri seçenekleri yaratır.",
    matTitle: "Paspartu derinliği — nasıl seçilir",
    matP1:
      "Paspartu (baskı ile çerçeve arasındaki kırık beyaz kenarlık) üç iş yapar: baskıyı görsel olarak büyütür, zanaat hissi verir ve her parçaya aynı sürekli kenarlık rengini vererek çok çerçeveli bir duvarı bütünler. Karar, ne kadar geniş olacağıdır.",
    matNoneLabel: "Paspartu yok:",
    matNoneBody:
      " baskı çerçeveyi doldurur. Modern, çağdaş, grafik okunur. Fotoğraf ve cesur grafik sanat için en iyisidir. Derlenmiş bir koleksiyon hissi istiyorsan kullanma.",
    matThinLabel: "İnce paspartu (2–3 cm):",
    matThinBody:
      " en yaygın tercih. Derli toplu okunur, kendine dikkat çekmez. Kararsızsan güvenli varsayılan.",
    matMediumLabel: "Orta paspartu (4–5 cm):",
    matMediumBody:
      " galeri havasında okunur. Paspartu bir tasarım öğesi olarak algılanmaya başlar, küçük baskıları büyütüp onlara varlık kazandırır. Aksi halde çerçevesinde küçük kalacak baskılar için en iyisidir.",
    matDeepLabel: "Derin paspartu (6–8 cm):",
    matDeepBody:
      " vintage, müze, pahalı okunur. Paspartu, karışık dokulu çerçeveler arasında kompozisyonun bütünleyicisi olur. Vintage galeri duvarları ve salon stili kümeler için en iyisidir. Daha pahalıdır ve daha yavaş gelir; birçok çevrimiçi çerçeveci, özel kesim ek ücreti olmadan en fazla 6 cm'ye çıkar.",
    matP2:
      "Tüm duvar boyunca tek bir paspartu rengi ve tek bir paspartu derinliği seç. Paspartu işleyişindeki farklılıklar bütünleyici etkiyi bozar.",
    finishTitle: "Üç doku karışım kuralı",
    finishP1:
      "İnsanların galeri duvarı çerçevesi alırken yaptığı en belirleyici hata, çok fazla doku biriktirmektir. Duvar sonunda özenle seçilmiş bir koleksiyon yerine gürültü gibi okunur. Çözüm kesin bir sınırdır: tüm duvar boyunca en fazla üç çerçeve dokusu, biri baskın.",
    finishP2: "İşe yarar bir üçlü:",
    dominantLabel: "Baskın doku (çerçevelerin ≈%50'si):",
    dominantBody:
      " en büyük parçalardaki doku. Odanın görsel ağırlığını taşır. En yaygın tercihler: mat siyah, doğal meşe, antika altın.",
    supportingLabel: "Destek doku (≈%30):",
    supportingBody:
      " orta parçalarda kullanılır. Baskınla aynı sıcak/soğuk aileden. Mat siyahın yanında parlatılmış ceviz; doğal meşenin yanında eskitilmiş ceviz; antika altının yanında pirinç.",
    accentLabel: "Aksan doku (≈%20):",
    accentBody:
      " en küçük parçalarda kullanılır. Kompozisyonu yükseltir, yoğunluğu kırar. Mat siyahın yanında beyaza boyalı çerçeveler; doğal meşenin yanında ince siyah; altının yanında kırık beyaz.",
    finishP3:
      "Her dokunun içinde profilleri serbestçe karıştır — düz kenarın yanında süslü, incenin yanında geniş. Tek bir doku içindeki çeşitlilik koleksiyon gibi okunur; dokular arası çeşitlilik kaos gibi.",
    setTitle: "Özenle seçilmiş set mi yoksa tek tek mi almalı",
    setP1:
      "Çoğu galeri duvarı çerçevesi üreticisi artık hazır “galeri setleri” satıyor — uyumlu boyut ve dokularda 5–9 çerçeve, bazen asmak için bir düzen şemasıyla. Dürüst dengeyse şöyle:",
    setColApproach: "Yaklaşım",
    setColWins: "Ne zaman kazanır",
    setColLoses: "Ne zaman kaybeder",
    setRows: [
      {
        approach: "Özenle seçilmiş set",
        wins: "Hayatındaki ilk galeri duvarı; işe yaracağı garanti bir kompozisyon istiyorsun; hız önemli; doku kararları vermek istemiyorsun.",
        loses:
          "Sıra dışı boyutlar istiyorsun; vintage ya da yıpranmış dokular istiyorsun; şemanın düzeni duvarının geometrisine uymuyor.",
      },
      {
        approach: "Tek tek",
        wins: "Vintage çerçeveler istiyorsun; belirli boyut gereksinimlerin var (özel baskılar, sıra dışı en-boy oranları); duvarı zamanla geliştirmek istiyorsun.",
        loses:
          "Arayışın keyfini çıkarmıyorsun; aslında istediğin uyumlu set görünümü; bütçe kısıtlı (setler genellikle parça başına daha ucuzdur).",
      },
    ],
    setP2:
      "Makul bir orta yol: temel olarak özenle seçilmiş bir set al (çapa + destek parçaları) ve zamanla tek tek seçtiğin 1–3 aksan ekle (bir vintage çerçeve, özel boyutlu bir parça, sıra dışı bir doku). İki yaklaşımın da en iyisi.",
    sourceTitle: "Kaliteli çerçeveleri nereden bulmalı",
    sourceP1: "Çerçeve tedarik kanalları, kabaca maliyet sırasıyla (düşükten yükseğe):",
    ikeaLabel: "IKEA (Knoppäng, Ribba):",
    ikeaBody:
      " işe yarar en ucuz seçenek. Kalite fiyatına göre kabul edilebilir; dokular sınırlı ama bütünlüklü. Meşe ya da siyah Ribba serisi çoğu başlangıç galerisinin yük taşıyanıdır. En alt seri seçeneğini atla — paspartu çok ince ve çerçeve kenarları cılız hissettirir.",
    estateLabel: "Tasfiye satışları / ikinci el dükkânlar:",
    estateBody:
      " vintage yaldızlı ve süslü çerçeveler için en ucuzu. Sabırlı bir arayış gerektirir; karşılığı yüksektir. Duvarlara yüksekte asılı ya da ev eşyaları reyonunun arka köşelerinde istiflenmiş çerçeveleri ara. Çoğu 150–800 TL aralığındadır.",
    onlineLabel: "Çevrimiçi çerçeve satıcıları (Framebridge, Artifact Uprising, Mixtiles):",
    onlineBody:
      " pratik, orta fiyatlı (çerçeve başına 30–80 dolar), geniş doku seçeneği, baskılarını çerçeveli olarak gönderir. Hız önemliyse ve çerçeve montajıyla uğraşmak istemiyorsan en iyisidir. Kalite değişir — Framebridge en istikrarlı olanıdır.",
    antiqueLabel: "Antika çarşıları:",
    antiqueBody:
      " özenle seçilmiş vintage, fiyatı şişirilmiş. Çerçeve başına 25–80 dolar. İkinci el avından daha hızlı; tezgâh sahibi seçkiyi senin için zaten yapmış.",
    customLabel: "Özel çerçeve atölyeleri:",
    customBody:
      " en yüksek maliyet (çerçeve başına 80–250 dolar, süslü ya da özel boyutta daha fazlası) ve en yüksek kalite. Tek bir iddialı parça, miras niteliğinde bir fotoğraf ya da değerinin hak ettiği herhangi bir baskı için doğru tercih. Bütçeyle çok parçalı bir galeriyi doldurmak için yanlış tercih.",
    etsyLabel: "Etsy:",
    etsyBody:
      " başka hiçbir yerde bulunmayan el yapımı ve özel dokular için en iyisi. Kargo için sabır gerekir; kalite satıcıya göre değişir. Yorumları dikkatle oku.",
    widthTitle: "Çerçeve kalınlığının kompozisyon yoğunluğuna etkisi",
    widthP1:
      "Çerçeve kalınlığı — baskının çevresindeki asıl pervazın derinliği — bir kompozisyonun ne kadar yoğun okunacağını çoğu insanın beklediğinden daha fazla değiştirir. İki ilke:",
    thinLabel: "İnce çerçeveler (1–2 cm genişliğinde pervaz)",
    thinBody:
      " modern, galeri havasında, görsel olarak daha hafif okunur. Odağın çerçeveler değil sanat olmasını istediğin çok parçalı kompozisyonlar için en iyisidir. Sıkı ızgaralar neredeyse her zaman ince çerçeve ister.",
    wideLabel: "Geniş çerçeveler (3–6 cm genişliğinde pervaz)",
    wideBody:
      " geleneksel, resmi, daha güçlü bir varlıkla okunur. Tek iddialı parçalar ya da vintage galeri duvarları için en iyisidir. Sıkı bir ızgarada geniş çerçeveler birbiriyle kavga eder; her aralıkta görsel ağırlık ikiye katlanır.",
    widthP2:
      "Kaçınılması gereken hata: ince ve geniş çerçeveleri aynı boyutta karıştırmak. 30×40 cm'lik ince bir çerçevenin yanındaki 30×40 cm'lik geniş bir çerçeve baskı hatası gibi okunur. Kalınlıkları yalnızca boyut kategorileri arasında karıştır — en büyük parçalarda geniş çerçeveler, en küçüklerde ince çerçeveler.",
    mockTitle: "Sipariş vermeden önce düzeni prova et",
    mockP1:
      "Çerçeveler bir galeri duvarındaki en uzun teslim süreli kalemdir — çoğu çevrimiçi çerçeveci 1–3 hafta, özel çerçeveleme 2–6 hafta içinde gönderir. Düzen gerçekte uymadığı için çerçeveleri farklı boyutlarda yeniden almak zorunda kalmamak adına, sipariş vermeden önce kompozisyonu prova et.",
    mockP2a: "",
    mockP2Link: "Ücretsiz tasarlayıcımız",
    mockP2b:
      " duvarı ayarlamana, çerçeveli parçaları gerçek santimetrelerde sürükleyip bırakmana ve her parça için çerçeve kalınlığıyla paspartu derinliğini ayarlamana olanak tanır. Boyutlara ve dokulara ekranda karar ver, sonra siparişi ver.",
    ctaPlannerTitle: "Sipariş vermeden önce çerçeve karışımını planla.",
    ctaPlannerBody:
      "Duvar ölçülerini ayarla, çerçeveli parçaları sürükle ve her parça için çerçeve kalınlığıyla paspartu derinliğini ayarla. Ekranda karar ver, sonra gönül rahatlığıyla sipariş ver.",
    ctaPlannerButton: "Galeri duvarı tasarlayıcısını aç",
    ctaServiceEyebrow: "Özel tasarım hizmeti",
    ctaServiceTitle: "Çerçeve karışımını senin için bir tasarımcı mı seçsin?",
    ctaServiceBody:
      "Bize odayı ve öne çıkarmak istediğin baskıları anlat; biz iki düzen tasarlar ve tam ölçüleriyle, özenle seçilmiş, satıcıdan bağımsız bir çerçeve listesi göndeririz. Komisyon yok, fiyat şişirme yok, sürpriz yok.",
    ctaServiceButton: "Tasarım hizmetini gör",
    relatedHeading: "Planlamaya devam et",
    relatedPlanEyebrow: "Tam rehber",
    relatedPlanTitle: "Galeri duvarı nasıl planlanır — baştan sona",
    relatedVintageEyebrow: "Vintage",
    relatedVintageTitle: "Çerçeve karışımı, paspartu derinliği ve 6 parçalık başlangıç ruhu",
    relatedTemplatesEyebrow: "Şablonlar",
    relatedTemplatesTitle: "Kopyalayabileceğin sekiz galeri duvarı düzeni",
    publishedPrefix: "Yayınlandı",
    updatedPrefix: "Güncellendi",
  },
};

export default async function FramesGuidePage({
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
    datePublished: "2026-05-07",
    dateModified: "2026-05-11",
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
    image: `${SITE_URL}/seo/gallery-wall-frames-og.jpg`,
  };

  const breadcrumbItems = [
    { name: c.breadcrumbHome, href: localePath(locale, "/") },
    { name: c.breadcrumbGuides, href: localePath(locale, PATH) },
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
            <p className="mt-4 text-text-muted text-[13px]">
              {c.byline}
            </p>

            <p className="mt-8 text-[16px] md:text-[17px] leading-relaxed text-text/90">
              {c.intro}
            </p>

            <Section title={c.sizeLadderTitle}>
              <p>{c.sizeLadderP1}</p>

              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-[14px]">
                  <thead className="bg-surface text-left text-[12px] uppercase tracking-[0.14em] font-bold text-text-muted">
                    <tr>
                      <th className="px-4 py-3">{c.sizeColImperial}</th>
                      <th className="px-4 py-3">{c.sizeColMetric}</th>
                      <th className="px-4 py-3">{c.sizeColUseCase}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text/90">
                    {c.sizeRows.map((row, i) => (
                      <tr key={i}>
                        <td className="px-4 py-3 font-semibold text-text">{row.imperial}</td>
                        <td className="px-4 py-3 font-semibold text-text">{row.metric}</td>
                        <td className="px-4 py-3">{row.useCase}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5">{c.sizeLadderP2}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.skipStepLabel}
                  </strong>
                  {c.skipStepBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.anchorDoubleLabel}
                  </strong>
                  {c.anchorDoubleBody}
                </li>
              </ul>
            </Section>

            <Section title={c.matTitle}>
              <p>{c.matP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.matNoneLabel}
                  </strong>
                  {c.matNoneBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.matThinLabel}
                  </strong>
                  {c.matThinBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.matMediumLabel}
                  </strong>
                  {c.matMediumBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.matDeepLabel}
                  </strong>
                  {c.matDeepBody}
                </li>
              </ul>
              <p className="mt-3">{c.matP2}</p>
            </Section>

            <Section title={c.finishTitle}>
              <p>{c.finishP1}</p>
              <p className="mt-3">{c.finishP2}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.dominantLabel}
                  </strong>
                  {c.dominantBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.supportingLabel}
                  </strong>
                  {c.supportingBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.accentLabel}
                  </strong>
                  {c.accentBody}
                </li>
              </ul>
              <p className="mt-3">{c.finishP3}</p>
            </Section>

            <Section title={c.setTitle}>
              <p>{c.setP1}</p>

              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-[14px]">
                  <thead className="bg-surface text-left text-[12px] uppercase tracking-[0.14em] font-bold text-text-muted">
                    <tr>
                      <th className="px-4 py-3">{c.setColApproach}</th>
                      <th className="px-4 py-3">{c.setColWins}</th>
                      <th className="px-4 py-3">{c.setColLoses}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-text/90">
                    {c.setRows.map((row, i) => (
                      <tr key={i}>
                        <td className="px-4 py-3 font-semibold text-text align-top">{row.approach}</td>
                        <td className="px-4 py-3 align-top">{row.wins}</td>
                        <td className="px-4 py-3 align-top">{row.loses}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-5">{c.setP2}</p>
            </Section>

            <Section title={c.sourceTitle}>
              <p>{c.sourceP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.ikeaLabel}
                  </strong>
                  {c.ikeaBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.estateLabel}
                  </strong>
                  {c.estateBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.onlineLabel}
                  </strong>
                  {c.onlineBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.antiqueLabel}
                  </strong>
                  {c.antiqueBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.customLabel}
                  </strong>
                  {c.customBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.etsyLabel}
                  </strong>
                  {c.etsyBody}
                </li>
              </ul>
            </Section>

            <Section title={c.widthTitle}>
              <p>{c.widthP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.thinLabel}
                  </strong>
                  {c.thinBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.wideLabel}
                  </strong>
                  {c.wideBody}
                </li>
              </ul>
              <p className="mt-3">{c.widthP2}</p>
            </Section>

            <Section title={c.mockTitle}>
              <p>{c.mockP1}</p>
              <p className="mt-3">
                {c.mockP2a}
                <Link
                  href={localePath(locale, "/")}
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.mockP2Link}
                </Link>
                {c.mockP2b}
              </p>
            </Section>

            <FaqSection items={c.faqItems} />

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.ctaPlannerTitle}
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                {c.ctaPlannerBody}
              </p>
              <Link
                href={localePath(locale, "/")}
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full bg-text hover:bg-text/85 text-bg text-sm font-bold transition-colors"
              >
                {c.ctaPlannerButton}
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
                {c.ctaServiceEyebrow}
              </p>
              <h2 className="mt-3 text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.ctaServiceTitle}
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                {c.ctaServiceBody}
              </p>
              <Link
                href={localePath(locale, "/services/gallery-wall-design")}
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-sm font-bold transition-colors"
              >
                {c.ctaServiceButton}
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
                {c.relatedHeading}
              </h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-3">
                <RelatedLink
                  href={localePath(locale, "/guides/how-to-plan-a-gallery-wall")}
                  eyebrow={c.relatedPlanEyebrow}
                  title={c.relatedPlanTitle}
                />
                <RelatedLink
                  href={localePath(locale, "/styles/vintage-gallery-wall")}
                  eyebrow={c.relatedVintageEyebrow}
                  title={c.relatedVintageTitle}
                />
                <RelatedLink
                  href={localePath(locale, "/templates/gallery-wall-layouts")}
                  eyebrow={c.relatedTemplatesEyebrow}
                  title={c.relatedTemplatesTitle}
                />
              </ul>
            </section>

            <p className="mt-12 text-[12px] text-text-muted">
              {c.publishedPrefix} {PUBLISHED}. {c.updatedPrefix} {PUBLISHED}.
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
