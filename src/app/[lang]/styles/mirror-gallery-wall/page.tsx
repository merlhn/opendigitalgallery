import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/styles/mirror-gallery-wall";

const META: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: "Mirror gallery wall — light, depth, mixed-frame layouts",
    description:
      "How to plan a mirror gallery wall: the one-per-four mirror density rule, finish coordination, room applications, and five mixed-mirror layouts.",
    ogDescription:
      "The mirror density rule, finish coordination, room-specific applications, and five mixed-mirror layouts.",
  },
  tr: {
    title: "Aynalı galeri duvarı — ışık, derinlik, karma çerçeve düzenleri",
    description:
      "Aynalı galeri duvarı nasıl planlanır: dörtte bir ayna yoğunluğu kuralı, doku uyumu, odaya göre uygulamalar ve beş karma ayna düzeni.",
    ogDescription:
      "Ayna yoğunluğu kuralı, doku uyumu, odaya özgü uygulamalar ve beş karma ayna düzeni.",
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
      publishedTime: "2026-05-07T00:00:00.000Z",
      modifiedTime: "2026-05-11T00:00:00.000Z",
      authors: ["Ömer İlhan"],
      images: [
        {
          url: "/seo/mirror-gallery-wall-og.jpg",
          width: 1200,
          height: 630,
          alt:
            locale === "tr"
              ? "Modern bir giriş konsolu duvarında asimetrik bir ayna galerisi: merkezden kaymış çapa olarak pirinç çerçeveli tek bir kemerli duvar aynası; çevresinde doğal meşe, ince sıcak pirinç, ceviz ve bir mat siyah dokusunda, cömert açık krem paspartulu altı çerçeveli parça; içerikler dingin manzara fotoğrafları, zarif botanik çizgi sanatı ve yumuşak nötr soyut resimler; ayna dingin krem bir duvarı ve yan pencereden sızan bir gün ışığı dilimini yansıtıyor; aşağıdaki soluk doğal meşe konsol masada kuru dalların durduğu seramik bir vazo var."
              : "A modern entryway console wall with an asymmetric mirror gallery: a single arched brass-rimmed wall mirror as the off-center anchor flanked by six framed pieces in mixed natural oak, slim warm brass, walnut, and one matte-black finish with generous light cream mats; contents are muted landscape photography, delicate botanical line-art, and soft neutral abstract paintings; the mirror reflects a calm cream wall and a sliver of daylight from a side window; a pale natural-oak console table below holds a ceramic vase of dried branches.",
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

const PUBLISHED = "2026-05-07";

type Item = { strong: string; rest: string };
type Content = {
  eyebrow: string;
  h1: string;
  byline: string;
  heroAlt: string;
  intro: string;
  doesTitle: string;
  doesP1: string;
  does: Item[];
  densityTitle: string;
  densityP1: string;
  densityP2: string;
  densityP3: string;
  finishTitle: string;
  finishP1: string;
  finish: Item[];
  finishP2: string;
  roomTitle: string;
  roomP1: string;
  room: Item[];
  layoutsTitle: string;
  layoutsIntro: string;
  layouts: { name: string; summary: string; detail: string }[];
  mistakesTitle: string;
  mistakes: Item[];
  mockTitle: string;
  mockP1: string;
  mockLink: string;
  mockAfter: string;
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
    eyebrow: "Mirror style",
    h1: "Mirror gallery wall — light, depth, and a mixed-frame approach that works.",
    byline: "By Ömer İlhan · Updated May 11, 2026 · 9 min read",
    heroAlt:
      "A modern entryway console wall with an asymmetric mirror gallery: a single arched brass-rimmed wall mirror as the off-center anchor flanked by six framed pieces in mixed natural oak, slim warm brass, walnut, and one matte-black finish with generous light cream mats; contents are muted landscape photography, delicate botanical line-art, and soft neutral abstract paintings; the mirror reflects a calm cream wall and a sliver of daylight from a side window; a pale natural-oak console table below holds a ceramic vase of dried branches.",
    intro:
      "A mirror gallery wall is one of the most under-used compositions in interior design. Done right, mirrors do three things at once that no other gallery element can: they bounce real light into dim corners, they read as art without committing to a subject, and they create the illusion of a room twice the actual size. Done badly, mirrors fight the rest of the wall — too many mirrors and the composition reads as a fitting room. The difference is one rule and a small set of finish decisions.",
    doesTitle: "What a mirror gallery wall does for a room",
    doesP1:
      "Mirrors solve specific room problems. Knowing which problem you're solving determines the layout.",
    does: [
      {
        strong: "Bouncing light:",
        rest: " a mirror across from a window doubles the apparent brightness of a room. In a dim corner, a single well-placed mirror can change the perceived light level more than three new lamps.",
      },
      {
        strong: "Faking square footage:",
        rest: " a mirror cluster on a long wall in a narrow room makes the room read as wider. The reflection extends the visual depth perpendicular to the wall.",
      },
      {
        strong: "Pulling in views:",
        rest: " a mirror angled at a window or doorway captures the view in another part of the room and re-frames it on a different wall. Underrated trick — works especially well for compositions opposite a kitchen window or a doorway with a view.",
      },
      {
        strong: "Adding depth without adding subject:",
        rest: " in a room with too many decisions already (busy fabric, bold rug, strong color), mirrors add visual interest without piling on more subject matter. The reflection becomes the content.",
      },
    ],
    densityTitle: "The mirror density rule (one per four frames)",
    densityP1:
      "The single most useful rule for a mirror gallery wall: the ratio of mirrors to framed pieces should sit at roughly 1:4 or sparser. One mirror in a six-piece composition reads as an accent. Two mirrors read as a deliberate pair. Three or more mirrors on the same wall read as a fitting room or a hotel lobby.",
    densityP2:
      "The 1:4 ratio holds across composition styles. Tight grids, salon clusters, asymmetric arrangements all follow it. The exception is a composition built explicitly around mirrors — three to five mirrors of varying shapes and sizes with no framed pieces — but that's a different design exercise from a mirror gallery wall, which by definition mixes mirrors with framed art.",
    densityP3:
      "The mirror should be one of the two largest pieces in the composition. A small accent mirror in a sea of large frames reads as an afterthought; a large mirror among small frames reads as the anchor it's meant to be.",
    finishTitle: "Frame finish coordination across mirror and frames",
    finishP1:
      "The mirror frame and the framed-art frames need to belong to the same finish family or the wall reads as two unrelated galleries. Three approaches that work consistently:",
    finish: [
      {
        strong: "Match exactly.",
        rest: " Mirror frame and at least one framed-art frame share an identical finish (both gold, both matte black, both natural wood). Reads intentional, almost matched-set.",
      },
      {
        strong: "Echo within a family.",
        rest: " Mirror in antique gold, frames in burnished brass or aged wood — different exact finishes but same warm/cool family. Reads as collected over time.",
      },
      {
        strong: "Frameless mirror as accent.",
        rest: " A frameless or thin-edge mirror reads as a window, not as a competing frame. The mirror disappears into the wall while reflecting the room. Works in modern compositions where ornate framing would clash.",
      },
    ],
    finishP2:
      "The mistake to avoid: contrasting finishes across mirror and frames (matte black mirror + gold frames, for example). The contrast pulls the eye to the mirror as a separate element and the gallery loses cohesion.",
    roomTitle: "Room-specific applications",
    roomP1: "Mirror galleries work better in some rooms than others.",
    room: [
      {
        strong: "Entryway:",
        rest: " the highest-impact room for a mirror gallery. The mirror doubles as a useful object (last-look check before leaving the house). Compose with 3–4 small framed pieces and one mid-sized mirror at face height.",
      },
      {
        strong: "Dining room:",
        rest: " mirror across from a window reflects candlelight or pendant fixtures during meals. Use one large mirror as the anchor; framed art surrounds it.",
      },
      {
        strong: "Hallway:",
        rest: " long narrow hallways benefit from mirrors that visually widen the space. Two mirrors spaced along the hallway, paired with framed art between them.",
      },
      {
        strong: "Living room:",
        rest: " cautious yes — works best when the mirror sits opposite a window so the reflection doubles natural light. Avoid if the mirror would reflect a TV.",
      },
      {
        strong: "Bedroom:",
        rest: " cautious no for above-bed. A mirror reflecting your face while you sleep is a personal-preference call (some cultures and superstitions advise against it; others don't care). Side walls are safer.",
      },
    ],
    layoutsTitle: "Five mixed-mirror layouts that work",
    layoutsIntro:
      "These are the five compositions we keep returning to in mixed-mirror walls. Each holds the 1:4 mirror-to-frame density.",
    layouts: [
      {
        name: "01 — Mirror anchor, four frame satellites",
        summary: "One 60×80 cm mirror centered, four 30×40 cm framed prints arranged around it.",
        detail:
          "The classic mirror-gallery composition. Mirror is the anchor; frames orbit. Best for entryways and dining rooms. Mirror sits at adult eye height (155–165 cm from floor).",
      },
      {
        name: "02 — Asymmetric trio with offset mirror",
        summary: "One 50×70 cm mirror offset to one side, three 30×40 cm frames stacked on the other.",
        detail:
          "Reads dynamic, intentional. Best for narrow walls or compositions that need to balance against an architectural feature (doorway, window). Mirror's reflection captures whatever sits at the offset side of the room.",
      },
      {
        name: "03 — Tall narrow mirror flanked by two columns of frames",
        summary: "One 40×120 cm leaner-style mirror centered, two columns of three 25×35 cm frames flanking.",
        detail:
          "Reads architectural, formal. Best for entryways and dining rooms with high ceilings. The vertical mirror counters the horizontal pull of the framed columns.",
      },
      {
        name: "04 — Round mirror in salon-style cluster",
        summary: "One 50 cm-diameter round mirror as the anchor, surrounded by 6–8 mixed-size framed pieces at salon-style density (3 cm gaps).",
        detail:
          "Reads vintage, collected, eclectic. The round mirror breaks the rectangular rhythm of the salon cluster. Best for vintage gallery walls and rooms with strong existing visual character.",
      },
      {
        name: "05 — Sunburst mirror centerpiece",
        summary: "One 60 cm sunburst or starburst mirror centered, four 25×30 cm framed prints in a cross pattern around it.",
        detail:
          "The most decorative option. Reads warm, mid-century, deliberately styled. Best for rooms with mid-century furniture or warm metallic palettes. Skip if the room is otherwise minimalist.",
      },
    ],
    mistakesTitle: "Common mirror gallery mistakes",
    mistakes: [
      {
        strong: "Too many mirrors.",
        rest: " More than one in a six-piece composition; more than two in any composition. Hard cap.",
      },
      {
        strong: "Mirror reflects something ugly.",
        rest: " Walk in front of the wall before hanging the mirror. Whatever the mirror reflects becomes a visible part of the composition. A mirror reflecting a TV, a radiator, or a cluttered shelf is a permanent design flaw.",
      },
      {
        strong: "Frame-finish mismatch.",
        rest: " Mirror and frames in completely different finishes (matte black mirror + gold frames). Stick to one finish family.",
      },
      {
        strong: "Mirror too small.",
        rest: " A 30×40 cm mirror in a wall full of 50×70 frames reads as an oversight. The mirror should be one of the two largest pieces.",
      },
    ],
    mockTitle: "Mock the layout before you commit",
    mockP1:
      "Mirrors are heavier than frames at equivalent size, which makes them less forgiving to rehang. Mock the composition before committing.",
    mockLink: "Our free designer",
    mockAfter:
      " lets you set the wall, drag mirrors and frames into place, and preview the composition at real wall scale before you touch a hammer. Faster than tape templates, especially for heavy-mirror layouts.",
    ctaTitle: "Plan your mirror gallery on screen.",
    ctaBody:
      "Set the wall, drag mirrors and frames into place, and preview the composition at real centimeters before you drive a single nail.",
    ctaButton: "Open the gallery wall designer",
    serviceEyebrow: "Custom design service",
    serviceTitle: "Want a designer to plan your mirror wall?",
    serviceBody:
      "Mirror walls live or die on weight, eye-line, and reflection angles. We design the layout to the centimeter and deliver a measured hanging-guide PDF — free 20-minute consult first.",
    serviceButton: "See the design service",
    keepPlanningTitle: "Keep planning",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Full guide",
        title: "How to plan a gallery wall — start to finish",
      },
      {
        href: "/styles/vintage-gallery-wall",
        eyebrow: "Vintage",
        title: "Frame mixing, mat depth, and a 6-piece starter mood",
      },
      {
        href: "/ideas/living-room-gallery-wall",
        eyebrow: "Living room",
        title: "Composition, sizing, and 5 layouts that anchor the room",
      },
    ],
    publishedLine: (d) => `Published ${d}. Updated ${d}.`,
    faq: [
      {
        question: "How many mirrors should be on a gallery wall?",
        answer:
          "The mirror-to-frame ratio should sit at roughly 1:4 or sparser. One mirror in a six-piece composition reads as an accent. Two mirrors read as a deliberate pair. Three or more mirrors on the same wall read as a fitting room or hotel lobby. The mirror should be one of the two largest pieces in the composition.",
      },
      {
        question: "What rooms work best for a mirror gallery wall?",
        answer:
          "Entryways are highest-impact (the mirror doubles as a useful object). Dining rooms benefit from mirrors opposite windows that reflect candlelight or pendant fixtures. Long narrow hallways gain perceived width from spaced mirrors. Living rooms work cautiously when the mirror sits opposite a window. Bedrooms work on side walls but not above the bed (a mirror reflecting your face during sleep is a personal-preference call).",
      },
      {
        question: "Should mirror frames match the picture frames?",
        answer:
          "They need to belong to the same finish family. Three approaches work: match exactly (mirror frame and at least one art frame share an identical finish), echo within a family (mirror in antique gold, frames in burnished brass or aged wood), or use a frameless mirror that disappears into the wall. Avoid contrasting finishes across mirror and frames — matte black mirror + gold frames pulls the eye to the mirror as a separate element.",
      },
      {
        question: "Where should I place a mirror in a gallery wall?",
        answer:
          "The mirror should be one of the two largest pieces in the composition, anchored at adult eye height (155–165 cm from floor) when the wall is for entryways or dining rooms. In asymmetric compositions, offset the mirror to one side and let smaller frames balance against it. Walk in front of the wall before hanging — whatever the mirror reflects becomes a permanent visible part of the composition.",
      },
      {
        question: "Can I have only mirrors on a gallery wall?",
        answer:
          "Technically yes — three to five mirrors of varying shapes and sizes can compose a deliberate mirror-only wall. But that's a different design exercise from a mirror gallery wall, which by definition mixes mirrors with framed art. Mirror-only walls work best in entryways and powder rooms; mixed-mirror compositions are more flexible across rooms.",
      },
      {
        question: "Does a mirror gallery wall make a room look bigger?",
        answer:
          "Yes, when placed correctly. A mirror across from a window doubles the apparent brightness of a room. A mirror cluster on the long wall of a narrow room makes the room read as wider. The reflection extends visual depth perpendicular to the wall. Mirrors angled at a window or doorway can pull a view from another part of the room into the composition.",
      },
    ],
  },
  tr: {
    eyebrow: "Ayna stili",
    h1: "Aynalı galeri duvarı — ışık, derinlik ve işe yarayan karma çerçeve yaklaşımı.",
    byline: "Ömer İlhan · Güncelleme 11 Mayıs 2026 · 9 dk okuma",
    heroAlt:
      "Modern bir giriş konsolu duvarında asimetrik bir ayna galerisi: merkezden kaymış çapa olarak pirinç çerçeveli tek bir kemerli duvar aynası; çevresinde doğal meşe, ince sıcak pirinç, ceviz ve bir mat siyah dokusunda, cömert açık krem paspartulu altı çerçeveli parça; içerikler dingin manzara fotoğrafları, zarif botanik çizgi sanatı ve yumuşak nötr soyut resimler; ayna dingin krem bir duvarı ve yan pencereden sızan bir gün ışığı dilimini yansıtıyor; aşağıdaki soluk doğal meşe konsol masada kuru dalların durduğu seramik bir vazo var.",
    intro:
      "Aynalı galeri duvarı, iç tasarımdaki en az kullanılan kompozisyonlardan biridir. Doğru yapıldığında aynalar, başka hiçbir galeri öğesinin yapamayacağı üç şeyi aynı anda yapar: loş köşelere gerçek ışık yansıtırlar, bir konuya bağlanmadan sanat gibi okunurlar ve odanın gerçek boyutunun iki katı olduğu yanılsamasını yaratırlar. Kötü yapıldığında aynalar duvarın geri kalanına ters düşer — fazla ayna olunca kompozisyon bir prova kabini gibi okunur. Aradaki fark, tek bir kural ve küçük bir dizi doku kararıdır.",
    doesTitle: "Aynalı galeri duvarının bir odaya kattığı",
    doesP1:
      "Aynalar belirli oda sorunlarını çözer. Hangi sorunu çözdüğünü bilmek düzeni belirler.",
    does: [
      {
        strong: "Işığı yansıtmak:",
        rest: " bir pencerenin karşısındaki ayna, odanın görünür parlaklığını ikiye katlar. Loş bir köşede, iyi yerleştirilmiş tek bir ayna, algılanan ışık düzeyini üç yeni lambadan daha çok değiştirebilir.",
      },
      {
        strong: "Metrekare hilesi:",
        rest: " dar bir odanın uzun duvarındaki bir ayna kümesi, odayı daha geniş gösterir. Yansıma, görsel derinliği duvara dik olarak uzatır.",
      },
      {
        strong: "Manzarayı içeri çekmek:",
        rest: " bir pencereye ya da kapıya açıyla yerleştirilen ayna, odanın başka bir köşesindeki manzarayı yakalar ve farklı bir duvarda yeniden çerçeveler. Hak ettiği değeri görmeyen bir numara — özellikle mutfak penceresinin ya da manzaralı bir kapının karşısındaki kompozisyonlarda çok iyi işler.",
      },
      {
        strong: "Konu eklemeden derinlik katmak:",
        rest: " halihazırda fazla karar barındıran bir odada (yoğun kumaş, iddialı halı, güçlü renk), aynalar daha fazla konu yığmadan görsel ilgi katar. İçeriği yansımanın kendisi olur.",
      },
    ],
    densityTitle: "Ayna yoğunluğu kuralı (dört çerçeveye bir ayna)",
    densityP1:
      "Aynalı bir galeri duvarı için en yararlı tek kural: aynaların çerçeveli parçalara oranı kabaca 1:4 ya da daha seyrek olmalı. Altı parçalı bir kompozisyondaki tek ayna vurgu gibi okunur. İki ayna bilinçli bir çift gibi okunur. Aynı duvardaki üç ya da daha fazla ayna bir prova kabini ya da otel lobisi gibi okunur.",
    densityP2:
      "1:4 oranı tüm kompozisyon stillerinde geçerlidir. Sıkı ızgaralar, salon kümeleri, asimetrik diziler hepsi buna uyar. İstisna, doğrudan aynalar üzerine kurulu bir kompozisyondur — çerçeveli parça olmadan, farklı biçim ve boyutlarda üç ila beş ayna — ama bu, tanımı gereği aynaları çerçeveli sanatla harmanlayan aynalı galeri duvarından farklı bir tasarım çalışmasıdır.",
    densityP3:
      "Ayna, kompozisyondaki en büyük iki parçadan biri olmalı. Büyük çerçeveler denizindeki küçük bir vurgu aynası sonradan akla gelmiş gibi okunur; küçük çerçeveler arasındaki büyük bir ayna ise olması gerektiği gibi, çapa olarak okunur.",
    finishTitle: "Ayna ile çerçeveler arasında doku uyumu",
    finishP1:
      "Ayna çerçevesi ile sanat çerçeveleri aynı doku ailesine ait olmalı, yoksa duvar birbiriyle ilgisiz iki galeri gibi okunur. Tutarlı biçimde işe yarayan üç yaklaşım:",
    finish: [
      {
        strong: "Birebir eşleştir.",
        rest: " Ayna çerçevesiyle en az bir sanat çerçevesi aynı dokuyu paylaşır (ikisi de altın, ikisi de mat siyah, ikisi de doğal ahşap). Özenli, neredeyse takım gibi okunur.",
      },
      {
        strong: "Aile içinde yankılat.",
        rest: " Ayna antika altın, çerçeveler parlatılmış pirinç ya da eskitilmiş ahşap — farklı dokular ama aynı sıcak/soğuk aile. Zamanla biriktirilmiş gibi okunur.",
      },
      {
        strong: "Vurgu olarak çerçevesiz ayna.",
        rest: " Çerçevesiz ya da ince kenarlı bir ayna, yarışan bir çerçeve değil, bir pencere gibi okunur. Ayna, odayı yansıtırken duvara karışır. Oymalı çerçevelemenin ters düşeceği modern kompozisyonlarda işe yarar.",
      },
    ],
    finishP2:
      "Kaçınılması gereken hata: ayna ile çerçeveler arasında zıt dokular (örneğin mat siyah ayna + altın çerçeveler). Bu zıtlık gözü ayrı bir öğe olarak aynaya çeker ve galeri bütünlüğünü yitirir.",
    roomTitle: "Odaya özgü uygulamalar",
    roomP1: "Ayna galerileri kimi odalarda diğerlerinden daha iyi işler.",
    room: [
      {
        strong: "Giriş:",
        rest: " ayna galerisi için en etkili oda. Ayna işlevsel bir nesne görevi görür (evden çıkmadan önce son bir bakış). 3–4 küçük çerçeveli parça ve yüz hizasında orta boy bir aynayla kurgula.",
      },
      {
        strong: "Yemek odası:",
        rest: " pencerenin karşısındaki ayna, yemek sırasında mum ışığını ya da sarkıt armatürleri yansıtır. Çapa olarak tek bir büyük ayna kullan; çerçeveli sanat onu çevreler.",
      },
      {
        strong: "Koridor:",
        rest: " uzun, dar koridorlar, alanı görsel olarak genişleten aynalardan fayda görür. Koridor boyunca aralıklı iki ayna, aralarında çerçeveli sanatla eşlenir.",
      },
      {
        strong: "Oturma odası:",
        rest: " temkinli bir evet — en iyi, ayna bir pencerenin karşısında durup yansıma doğal ışığı ikiye katladığında işler. Ayna bir televizyonu yansıtacaksa kaçın.",
      },
      {
        strong: "Yatak odası:",
        rest: " yatak üstü için temkinli bir hayır. Uyurken yüzünü yansıtan bir ayna, kişisel tercih meselesidir (kimi kültür ve inanışlar bundan kaçınmayı önerir; kimileri aldırmaz). Yan duvarlar daha güvenlidir.",
      },
    ],
    layoutsTitle: "İşe yarayan beş karma ayna düzeni",
    layoutsIntro:
      "Karma ayna duvarlarında sürekli geri döndüğümüz beş kompozisyon bunlar. Her biri 1:4 ayna-çerçeve yoğunluğunu korur.",
    layouts: [
      {
        name: "01 — Ayna çapa, dört çerçeve uydu",
        summary: "Ortalanmış tek bir 60×80 cm ayna, çevresine dizilmiş dört 30×40 cm çerçeveli baskı.",
        detail:
          "Klasik ayna galerisi kompozisyonu. Ayna çapadır; çerçeveler etrafında döner. Girişler ve yemek odaları için en iyisi. Ayna yetişkin göz hizasında durur (yerden 155–165 cm).",
      },
      {
        name: "02 — Kaydırılmış aynayla asimetrik üçlü",
        summary: "Bir yana kaydırılmış tek bir 50×70 cm ayna, diğer yanda üst üste dizili üç 30×40 cm çerçeve.",
        detail:
          "Dinamik, bilinçli okunur. Dar duvarlar ya da bir mimari öğeye (kapı, pencere) karşı dengelenmesi gereken kompozisyonlar için en iyisi. Aynanın yansıması, odanın kaydırılan yanında ne varsa onu yakalar.",
      },
      {
        name: "03 — İki çerçeve sütunu arasında uzun, dar ayna",
        summary: "Ortalanmış tek bir 40×120 cm yaslamalı ayna, iki yanında üçer 25×35 cm çerçeveden iki sütun.",
        detail:
          "Mimari, resmi okunur. Yüksek tavanlı girişler ve yemek odaları için en iyisi. Dikey ayna, çerçeve sütunlarının yatay çekimine karşı koyar.",
      },
      {
        name: "04 — Salon tarzı kümede yuvarlak ayna",
        summary: "Çapa olarak 50 cm çapında yuvarlak bir ayna, çevresinde salon tarzı yoğunlukta (3 cm aralık) 6–8 karma boyutlu çerçeveli parça.",
        detail:
          "Vintage, biriktirilmiş, eklektik okunur. Yuvarlak ayna, salon kümesinin dikdörtgen ritmini kırar. Vintage galeri duvarları ve güçlü mevcut görsel karaktere sahip odalar için en iyisi.",
      },
      {
        name: "05 — Güneş ışını aynası merkez parça",
        summary: "Ortalanmış tek bir 60 cm güneş ışını ya da yıldız patlaması aynası, çevresinde haç deseninde dört 25×30 cm çerçeveli baskı.",
        detail:
          "En dekoratif seçenek. Sıcak, mid-century, bilinçle kurgulanmış okunur. Mid-century mobilyalı ya da sıcak metalik paletli odalar için en iyisi. Oda başka türlü minimalse atla.",
      },
    ],
    mistakesTitle: "Sık yapılan ayna galerisi hataları",
    mistakes: [
      {
        strong: "Fazla ayna.",
        rest: " Altı parçalı bir kompozisyonda birden fazla; herhangi bir kompozisyonda ikiden fazla. Net sınır.",
      },
      {
        strong: "Ayna çirkin bir şey yansıtıyor.",
        rest: " Aynayı asmadan önce duvarın önünde yürü. Ayna ne yansıtırsa kompozisyonun görünür bir parçası olur. Bir televizyonu, kaloriferi ya da dağınık bir rafı yansıtan ayna, kalıcı bir tasarım kusurudur.",
      },
      {
        strong: "Doku uyumsuzluğu.",
        rest: " Ayna ve çerçeveler tümüyle farklı dokularda (mat siyah ayna + altın çerçeveler). Tek bir doku ailesinde kal.",
      },
      {
        strong: "Ayna çok küçük.",
        rest: " 50×70 çerçevelerle dolu bir duvardaki 30×40 cm'lik bir ayna gözden kaçmış gibi okunur. Ayna, en büyük iki parçadan biri olmalı.",
      },
    ],
    mockTitle: "Karar vermeden önce düzeni dene",
    mockP1:
      "Aynalar eşit boyuttaki çerçevelerden daha ağırdır; bu da onları yeniden asması daha az bağışlayıcı kılar. Karar vermeden önce kompozisyonu dene.",
    mockLink: "Ücretsiz tasarlayıcımız",
    mockAfter:
      " duvarı ayarlamana, aynaları ve çerçeveleri yerine sürüklemene ve bir çekice dokunmadan önce kompozisyonu gerçek duvar ölçeğinde önizlemene olanak tanır. Bant şablonlarından hızlı, özellikle ağır ayna düzenlerinde.",
    ctaTitle: "Ayna galerini ekranda planla.",
    ctaBody:
      "Duvarı ayarla, aynaları ve çerçeveleri yerine sürükle ve tek bir çivi çakmadan önce kompozisyonu gerçek santimetrelerde önizle.",
    ctaButton: "Galeri duvarı tasarlayıcısını aç",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceTitle: "Ayna duvarını bir tasarımcı mı planlasın?",
    serviceBody:
      "Ayna duvarları ağırlık, göz çizgisi ve yansıma açılarıyla yaşar ya da batar. Düzeni santimetresine kadar tasarlar ve ölçülü bir asma kılavuzu PDF'i sunarız — önce ücretsiz 20 dakikalık görüşme.",
    serviceButton: "Tasarım hizmetini gör",
    keepPlanningTitle: "Planlamaya devam et",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Tam rehber",
        title: "Galeri duvarı nasıl planlanır — baştan sona",
      },
      {
        href: "/styles/vintage-gallery-wall",
        eyebrow: "Vintage",
        title: "Çerçeve karışımı, paspartu derinliği ve 6 parçalık başlangıç havası",
      },
      {
        href: "/ideas/living-room-gallery-wall",
        eyebrow: "Oturma odası",
        title: "Odayı sabitleyen kompozisyon, boyut ve 5 düzen",
      },
    ],
    publishedLine: (d) => `Yayınlandı ${d}. Güncellendi ${d}.`,
    faq: [
      {
        question: "Bir galeri duvarında kaç ayna olmalı?",
        answer:
          "Ayna-çerçeve oranı kabaca 1:4 ya da daha seyrek olmalı. Altı parçalı bir kompozisyondaki tek ayna vurgu gibi okunur. İki ayna bilinçli bir çift gibi okunur. Aynı duvardaki üç ya da daha fazla ayna bir prova kabini ya da otel lobisi gibi okunur. Ayna, kompozisyondaki en büyük iki parçadan biri olmalı.",
      },
      {
        question: "Aynalı galeri duvarı için hangi odalar en iyisi?",
        answer:
          "Girişler en etkilisidir (ayna işlevsel bir nesne görevi de görür). Yemek odaları, mum ışığını ya da sarkıt armatürleri yansıtan, pencere karşısı aynalardan fayda görür. Uzun, dar koridorlar aralıklı aynalarla algılanan genişlik kazanır. Oturma odaları, ayna bir pencerenin karşısında durduğunda temkinli biçimde işler. Yatak odaları yan duvarlarda işler ama yatak üstünde işlemez (uyurken yüzünü yansıtan ayna kişisel tercih meselesidir).",
      },
      {
        question: "Ayna çerçeveleri resim çerçeveleriyle eşleşmeli mi?",
        answer:
          "Aynı doku ailesine ait olmaları gerekir. Üç yaklaşım işler: birebir eşleştir (ayna çerçevesi ve en az bir sanat çerçevesi aynı dokuyu paylaşır), aile içinde yankılat (ayna antika altın, çerçeveler parlatılmış pirinç ya da eskitilmiş ahşap) ya da duvara karışan çerçevesiz bir ayna kullan. Ayna ile çerçeveler arasında zıt dokulardan kaçın — mat siyah ayna + altın çerçeveler, gözü ayrı bir öğe olarak aynaya çeker.",
      },
      {
        question: "Bir galeri duvarında aynayı nereye yerleştirmeliyim?",
        answer:
          "Ayna, kompozisyondaki en büyük iki parçadan biri olmalı; duvar girişler ya da yemek odaları içinse yetişkin göz hizasında (yerden 155–165 cm) sabitlenmeli. Asimetrik kompozisyonlarda aynayı bir yana kaydır ve küçük çerçevelerin ona karşı dengelenmesine izin ver. Asmadan önce duvarın önünde yürü — ayna ne yansıtırsa kompozisyonun kalıcı, görünür bir parçası olur.",
      },
      {
        question: "Bir galeri duvarında yalnızca ayna olabilir mi?",
        answer:
          "Teknik olarak evet — farklı biçim ve boyutlarda üç ila beş ayna, bilinçli, yalnızca aynadan oluşan bir duvar kurabilir. Ama bu, tanımı gereği aynaları çerçeveli sanatla harmanlayan aynalı galeri duvarından farklı bir tasarım çalışmasıdır. Yalnızca aynadan oluşan duvarlar en iyi girişlerde ve misafir tuvaletlerinde işler; karma ayna kompozisyonları odalar arasında daha esnektir.",
      },
      {
        question: "Aynalı galeri duvarı bir odayı daha büyük gösterir mi?",
        answer:
          "Evet, doğru yerleştirildiğinde. Pencerenin karşısındaki bir ayna, odanın görünür parlaklığını ikiye katlar. Dar bir odanın uzun duvarındaki bir ayna kümesi, odayı daha geniş gösterir. Yansıma, görsel derinliği duvara dik olarak uzatır. Bir pencereye ya da kapıya açıyla yerleştirilen aynalar, odanın başka bir köşesindeki manzarayı kompozisyona çekebilir.",
      },
    ],
  },
};

export default async function MirrorPage({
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
    image: `${SITE_URL}/seo/mirror-gallery-wall.jpg`,
  };

  const breadcrumbItems = [
    { name: locale === "tr" ? "Ana Sayfa" : "Home", href: localePath(locale, "/") },
    { name: locale === "tr" ? "Stiller" : "Styles", href: localePath(locale, PATH) },
    { name: locale === "tr" ? "Aynalı galeri duvarı" : "Mirror gallery wall" },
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
                src="/seo/mirror-gallery-wall.jpg"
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

            <Section title={c.doesTitle}>
              <p>{c.doesP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.does.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={c.densityTitle}>
              <p>{c.densityP1}</p>
              <p className="mt-3">{c.densityP2}</p>
              <p className="mt-3">{c.densityP3}</p>
            </Section>

            <Section title={c.finishTitle}>
              <p>{c.finishP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.finish.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
              <p className="mt-3">{c.finishP2}</p>
            </Section>

            <Section title={c.roomTitle}>
              <p>{c.roomP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.room.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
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

            <Section title={c.mistakesTitle}>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.mistakes.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={c.mockTitle}>
              <p>{c.mockP1}</p>
              <p className="mt-3">
                <Link
                  href={localePath(locale, "/")}
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.mockLink}
                </Link>
                {c.mockAfter}
              </p>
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
