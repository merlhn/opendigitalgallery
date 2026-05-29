import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/ideas/living-room-gallery-wall";

const META: Record<Locale, { title: string; description: string; ogTitle: string; ogDescription: string }> = {
  en: {
    title: "Living room gallery wall — sizing, 5 layouts that anchor",
    description:
      "How to plan a gallery wall that anchors a living room: pick the focal wall, size to the dominant furniture, manage lighting, and copy five proven layouts.",
    ogTitle: "Living room gallery wall — sizing, 5 layouts that anchor",
    ogDescription:
      "Pick the focal wall, size to the dominant furniture, manage lighting, and copy five proven living-room layouts.",
  },
  tr: {
    title: "Oturma odası galeri duvarı — ölçü ve odayı toparlayan 5 düzen",
    description:
      "Oturma odasını toparlayan bir galeri duvarı nasıl planlanır: odak duvarı seç, baskın mobilyaya göre ölçeklendir, ışığı yönet ve kanıtlanmış beş düzeni kopyala.",
    ogTitle: "Oturma odası galeri duvarı — ölçü ve odayı toparlayan 5 düzen",
    ogDescription:
      "Odak duvarı seç, baskın mobilyaya göre ölçeklendir, ışığı yönet ve kanıtlanmış beş oturma odası düzenini kopyala.",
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
          url: "/seo/living-room-gallery-wall-og.jpg",
          width: 1200,
          height: 630,
          alt: "A modern living room gallery wall: ten mixed-size frames in natural oak with two slim black accents, generous cream mats, contents blending coastal landscape photography with a muted abstract painting and small minimalist typographic prints; a low cream linen sofa visible along the bottom edge.",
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

type StrongItem = { strong: string; text: string };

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
  focalTitle: string;
  focalIntro: string;
  focalItems: StrongItem[];
  focalOutro: string;
  sizeTitle: string;
  sizeP1: string;
  sizeP2Before: string;
  sizeP2Link: string;
  sizeP2After: string;
  sizeP3: string;
  sizeP4: string;
  lightingTitle: string;
  lightingIntro: string;
  lightingItems: StrongItem[];
  layoutsTitle: string;
  layoutsIntro: string;
  layouts: { name: string; summary: string; detail: string }[];
  colorTitle: string;
  colorP1: string;
  colorP2: string;
  colorItems: StrongItem[];
  mockTitle: string;
  mockP1: string;
  mockP2LinkText: string;
  mockP2After: string;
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
    jsonLdHeadline: "Living room gallery wall — sizing, 5 layouts that anchor",
    jsonLdDescription:
      "A practical guide to planning a living room gallery wall: choosing the focal wall, sizing relative to the dominant furniture, managing lighting interactions, and five proven layouts.",
    breadcrumbHome: "Home",
    breadcrumbIdeas: "Ideas",
    breadcrumbCurrent: "Living room gallery wall",
    eyebrow: "Living room",
    h1: "Living room gallery wall — composition, sizing, and 5 layouts that anchor the room.",
    byline: "By Ömer İlhan · Updated May 11, 2026 · 10 min read",
    imageAlt:
      "A modern living room gallery wall: ten mixed-size frames in natural oak with two slim black accents, generous cream mats, contents blending coastal landscape photography with a muted abstract painting and small minimalist typographic prints; a low cream linen sofa visible along the bottom edge.",
    intro:
      "The living room gallery wall is the one most people get wrong, and the one most people see. It anchors the most-used room in the house, sits at the height every guest scans within their first minute on the sofa, and competes with the TV, the fireplace, and the largest piece of furniture in the home for visual control of the space. The design problem is real and the rules are unforgiving. Here is how to think about composition, sizing, and the five layouts that solve more living-room walls than the rest put together.",
    focalTitle: "Pick the focal wall first",
    focalIntro:
      "Most living rooms have only one wall that can carry a gallery without fighting another focal point. Identify it before you think about composition. The candidates, in order of how often they win:",
    focalItems: [
      {
        strong: "The wall above the main sofa.",
        text: " The default for ~70% of living rooms, because the sofa defines the room and the wall above it is the eye's natural anchor when seated.",
      },
      {
        strong: "The wall opposite the main sofa.",
        text: " Works when the opposite wall is uninterrupted (no doors, windows, TV) and the room is symmetric. Reads as a cross-room conversation between sofa and art.",
      },
      {
        strong: "The wall flanking the fireplace.",
        text: " Two galleries, one on each side of the fireplace. High effort, high payoff. Avoid putting a gallery directly above a fireplace — a single statement piece reads stronger there.",
      },
      {
        strong: "The TV wall.",
        text: " Only works if the TV is recessed into the wall or mounted flush, with the gallery composed around it. Otherwise the TV reads as a black void in the middle of a busy composition.",
      },
    ],
    focalOutro:
      "Pick exactly one. A second living-room gallery wall halves the impact of the first.",
    sizeTitle: "Size to the dominant furniture, not the wall",
    sizeP1:
      "The most common sizing mistake is to size a gallery to the wall's width. The wall is usually larger than the room wants the gallery to be. Size it to the dominant piece of furniture below it instead.",
    sizeP2Before:
      "Above a sofa: the gallery spans roughly two-thirds of the sofa width. A 220 cm sofa wants a gallery 145–165 cm wide. We covered the full math in the ",
    sizeP2Link: "above-the-couch guide",
    sizeP2After: ".",
    sizeP3:
      "Above a console table or credenza: gallery width should match the furniture width, not exceed it. A 120 cm console wants a 120 cm-wide gallery. Wider reads cluttered; narrower reads timid.",
    sizeP4:
      "Standalone wall (no furniture below): the gallery should occupy roughly half to two-thirds of the wall's width, centered horizontally. Going edge-to-edge on a standalone wall reads as wallpaper, not as a composition.",
    lightingTitle: "Manage the lighting interaction",
    lightingIntro:
      "Living rooms get the most varied lighting in the house: morning sun, evening lamps, ceiling fixtures, screen glow from the TV. Each interacts with framed art differently, and the interactions are easy to miss in the planning phase.",
    lightingItems: [
      {
        strong: "Direct sunlight on glass:",
        text: " any gallery on a wall opposite a large window will glare for part of the day. Either accept the glare and pick lower-glare glazing (acrylic museum glass — expensive but solves it), or move the gallery to a perpendicular wall.",
      },
      {
        strong: "Lamp light direction:",
        text: " table lamps next to a sofa cast their light upward at the gallery wall. Plan the gallery's vertical center to align with the brightest lamp arc, so the lighting actually lifts the composition at night rather than washing out the bottom edge.",
      },
      {
        strong: "TV screen glow:",
        text: " if the gallery sits on a wall adjacent to the TV, dark prints read as black voids when the TV is on. Lighter-tone work or matted prints handle this much better than dark heavy art.",
      },
    ],
    layoutsTitle: "Five living-room layouts that work",
    layoutsIntro:
      "These are the five compositions we keep returning to in living rooms. Each assumes a 200–230 cm sofa or a 120–150 cm console table as the dominant furniture below the wall.",
    layouts: [
      {
        name: "01 — Tight grid (3×2)",
        summary:
          "Six identical 30×40 cm framed prints in two rows of three, 5 cm gaps.",
        detail:
          "The safest living-room gallery. Reads modern, calm, and almost architectural. Use a single subject family — botanicals, photography, abstract — to keep the grid disciplined. Over a 220 cm sofa: gallery spans ~95 cm wide × 80 cm tall, sits 22 cm above couch back.",
      },
      {
        name: "02 — Asymmetric anchor",
        summary:
          "One 60×80 cm hero piece offset to the left; three 30×40 cm satellites stacked to the right.",
        detail:
          "Reads dynamic and intentional. Best for rooms where the sofa is offset against the wall (one armrest closer to a corner). The asymmetry mirrors the room's geometry. Anchor's vertical center sits at gallery eye level (165–180 cm from floor).",
      },
      {
        name: "03 — Salon-style cluster",
        summary:
          "One 50×70 cm anchor surrounded by 6–8 mixed pieces in three sizes, packed at 3 cm spacing.",
        detail:
          "The maximalist option. Reads collected, intentional, requires more confidence. Best for rooms with strong existing visual vocabulary — bold rugs, mixed-era furniture. Avoid in minimalist rooms; the cluster will feel out of place.",
      },
      {
        name: "04 — Horizontal triptych",
        summary:
          "Three 40×30 cm landscape-oriented prints in a single row, 5 cm gaps.",
        detail:
          "The calmest layout. Echoes the horizontal line of the sofa or console below. Reads almost like architectural detail — a frieze of art. Total span ~140 cm, fits a 180–220 cm sofa cleanly.",
      },
      {
        name: "05 — Spotlight (single oversized piece)",
        summary:
          "One 100×140 cm statement piece, centered above the sofa with deliberate negative space.",
        detail:
          "The cheapest layout if the piece carries weight. Best for rooms with a strong existing color story — the single piece becomes the room's visual exclamation point. Hangs at 30 cm above couch back to maintain presence without dominating the lower half of the room.",
      },
    ],
    colorTitle: "Color stories and frame mixing for living rooms",
    colorP1:
      "A living room gallery sits in conversation with the most pieces of furniture, fabric, and decor of any wall in the house. The frame and color choices matter more here than they do in a bedroom or hallway.",
    colorP2: "Three patterns that work consistently:",
    colorItems: [
      {
        strong: "Frames echo the largest fabric tone.",
        text: " Cream upholstery wants warm gold or natural-wood frames. Gray upholstery wants matte-black or dark-wood frames. Direct match, not contrast.",
      },
      {
        strong: "Two-finish ceiling.",
        text: " Hold the gallery to two frame finishes maximum. Three or more reads as noise in a living room because the room already has many other textures (rug, throws, cushions).",
      },
      {
        strong: "Color story matches one room accent.",
        text: " Pick a single accent color from the room (a cushion, the rug border, a ceramic) and bias the gallery's art selection toward that color. Creates intentional harmony without being literal.",
      },
    ],
    mockTitle: "Mock the layout before you commit",
    mockP1:
      "Living rooms are where commitment matters most. The wall you hang on is the one that gets photographed, the one that gets rearranged when you swap a sofa, the one that anchors the room until you move. Mock the layout — paper templates or a digital planner — before you drive a single nail.",
    mockP2LinkText: "Our free designer",
    mockP2After:
      " lets you set the wall to your sofa's width, drag prints into place, frame them per piece, and preview at real centimeters before you commit. Faster than paper for any composition with more than three frames, and you can iterate in seconds rather than untaping templates and starting over.",
    faqItems: [
      {
        question: "Which living room wall is best for a gallery?",
        answer:
          "The wall above the main sofa wins ~70% of the time because the sofa defines the room and the wall above it is the eye's natural anchor when seated. Other workable options: the wall opposite the sofa (when uninterrupted), the walls flanking a fireplace, or the TV wall (only if the TV is recessed or flush). Pick exactly one — a second living-room gallery halves the impact of the first.",
      },
      {
        question: "How big should a living room gallery wall be?",
        answer:
          "Size to the dominant furniture, not the wall. Above a sofa, the gallery spans roughly two-thirds of the sofa width. Above a console table or credenza, it should match the furniture width and never exceed it. On a standalone wall, occupy half to two-thirds of the wall, centered. Going edge-to-edge on a standalone wall reads as wallpaper, not as a composition.",
      },
      {
        question: "Can I put a gallery wall above the TV?",
        answer:
          "Only if the TV is recessed into the wall or mounted flush, with the gallery composed around it. Otherwise the TV reads as a black void in the middle of a busy composition. A safer alternative: hang a single large statement piece above the TV instead of a multi-frame gallery.",
      },
      {
        question: "What's the best gallery wall layout for a living room?",
        answer:
          "Five layouts solve most living rooms: tight grid (3×2) for safe modern, asymmetric anchor for dynamic compositions, salon-style cluster for maximalist rooms, horizontal triptych for calm architectural reads, and spotlight (single oversized piece) when one strong piece is enough. The tight grid is the safest first choice.",
      },
      {
        question: "How do I avoid glare on living room gallery art?",
        answer:
          "Direct sunlight on glass causes glare for part of the day. Either accept it and pick lower-glare glazing (acrylic museum glass — expensive but solves it), or move the gallery to a perpendicular wall. The simplest fix is to plan around natural light: place the gallery on a wall that doesn't directly face the largest window during high-use hours.",
      },
      {
        question:
          "Should living room gallery wall frames match the room's furniture?",
        answer:
          "Match the largest fabric tone, not contrast it. Cream upholstery wants warm gold or natural-wood frames; gray upholstery wants matte-black or dark-wood frames. Hold to two frame finishes maximum across the gallery — three or more reads as noise in a living room because the room already has many other textures (rug, throws, cushions).",
      },
    ],
    ctaTitle: "Plan your living room gallery on screen.",
    ctaText:
      "Set the wall to your sofa's width, drag prints into place, frame them per piece, and preview at real centimeters before you commit.",
    ctaButton: "Open the gallery wall designer",
    serviceEyebrow: "Custom design service",
    serviceTitle: "Want a designer to plan your living-room wall?",
    serviceText:
      "Send your wall photo and the furniture sitting in front of it. Two custom layouts, a measured hanging-guide PDF, and a vendor-neutral frame list — delivered in 3–5 business days.",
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
        href: "/ideas/bedroom-gallery-wall",
        eyebrow: "Bedroom",
        title: "Calm compositions, headboard rules, and 5 layouts",
      },
    ],
    publishedLine: (date) => `Published ${date}. Updated ${date}.`,
  },
  tr: {
    jsonLdHeadline:
      "Oturma odası galeri duvarı — ölçü ve odayı toparlayan 5 düzen",
    jsonLdDescription:
      "Oturma odası galeri duvarı planlamak için pratik bir rehber: odak duvarı seçmek, baskın mobilyaya göre ölçeklendirmek, ışık etkileşimlerini yönetmek ve kanıtlanmış beş düzen.",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbIdeas: "Fikirler",
    breadcrumbCurrent: "Oturma odası galeri duvarı",
    eyebrow: "Oturma odası",
    h1: "Oturma odası galeri duvarı — kompozisyon, ölçü ve odayı toparlayan 5 düzen.",
    byline: "Ömer İlhan · 11 Mayıs 2026 güncellendi · 10 dk okuma",
    imageAlt:
      "Modern bir oturma odası galeri duvarı: doğal meşe çerçevelerle iki ince siyah aksanın karıştığı, bol krem paspartulu, farklı boyutlarda on çerçeve; içerikler kıyı manzarası fotoğraflarını dingin bir soyut resimle ve küçük minimalist tipografik baskılarla harmanlıyor; alt kenarda alçak krem keten bir kanepe görünüyor.",
    intro:
      "Oturma odası galeri duvarı, çoğu kişinin yanlış yaptığı ve çoğu kişinin gördüğü duvardır. Evin en çok kullanılan odasını toparlar, her konuğun kanepedeki ilk dakikasında taradığı yükseklikte durur ve mekânın görsel kontrolü için televizyonla, şömineyle ve evdeki en büyük mobilya parçasıyla yarışır. Tasarım sorunu gerçektir ve kurallar affetmez. İşte kompozisyon, ölçü ve geri kalan hepsinden daha çok oturma odası duvarını çözen beş düzen hakkında nasıl düşünüleceği.",
    focalTitle: "Önce odak duvarını seç",
    focalIntro:
      "Çoğu oturma odasında, başka bir odak noktasıyla çatışmadan bir galeri taşıyabilecek tek bir duvar vardır. Kompozisyonu düşünmeden önce onu belirle. Adaylar, ne sıklıkla kazandıklarına göre:",
    focalItems: [
      {
        strong: "Ana kanepenin üstündeki duvar.",
        text: " Oturma odalarının ~%70'inde varsayılan, çünkü kanepe odayı tanımlar ve üstündeki duvar, oturulduğunda gözün doğal çapasıdır.",
      },
      {
        strong: "Ana kanepenin karşısındaki duvar.",
        text: " Karşı duvar kesintisizse (kapı, pencere, televizyon yok) ve oda simetrikse işe yarar. Kanepe ile sanat arasında odanın iki ucundan bir sohbet gibi okunur.",
      },
      {
        strong: "Şöminenin iki yanındaki duvar.",
        text: " İki galeri, şöminenin her iki yanında birer tane. Yüksek emek, yüksek getiri. Doğrudan şöminenin üstüne galeri koymaktan kaçın — orada tek bir iddialı parça daha güçlü okunur.",
      },
      {
        strong: "Televizyon duvarı.",
        text: " Yalnızca televizyon duvara gömülüyse ya da hizalı monte edilmişse ve galeri onun çevresinde kurgulanmışsa işe yarar. Aksi hâlde televizyon, yoğun bir kompozisyonun ortasında siyah bir boşluk gibi okunur.",
      },
    ],
    focalOutro:
      "Yalnızca bir tane seç. İkinci bir oturma odası galeri duvarı, ilkinin etkisini yarıya indirir.",
    sizeTitle: "Duvara değil, baskın mobilyaya göre ölçeklendir",
    sizeP1:
      "En sık yapılan ölçü hatası, galeriyi duvarın genişliğine göre ölçeklendirmektir. Duvar genellikle, odanın galeriden istediğinden daha büyüktür. Onun yerine altındaki baskın mobilya parçasına göre ölçeklendir.",
    sizeP2Before:
      "Kanepe üstünde: galeri, kanepe genişliğinin kabaca üçte ikisine yayılır. 220 cm'lik bir kanepe için 145–165 cm genişliğinde bir galeri uygundur. Tüm hesabı ",
    sizeP2Link: "koltuk üstü rehberinde",
    sizeP2After: " ele aldık.",
    sizeP3:
      "Konsol masası ya da büfe üstünde: galeri genişliği mobilya genişliğiyle eşleşmeli, onu aşmamalı. 120 cm'lik bir konsol için 120 cm genişliğinde bir galeri uygundur. Daha geniş olması dağınık, daha dar olması çekingen okunur.",
    sizeP4:
      "Bağımsız duvar (altında mobilya yok): galeri, duvar genişliğinin kabaca yarısı ile üçte ikisini, yatayda ortalanmış biçimde kaplamalı. Bağımsız bir duvarda kenardan kenara gitmek, kompozisyon değil, duvar kâğıdı gibi okunur.",
    lightingTitle: "Işık etkileşimini yönet",
    lightingIntro:
      "Oturma odaları evin en çeşitli ışığını alır: sabah güneşi, akşam lambaları, tavan armatürleri, televizyonun ekran parıltısı. Her biri çerçeveli sanatla farklı etkileşir ve bu etkileşimleri planlama aşamasında gözden kaçırmak kolaydır.",
    lightingItems: [
      {
        strong: "Cama vuran doğrudan güneş ışığı:",
        text: " büyük bir pencerenin karşısındaki duvara asılan her galeri, günün bir bölümünde parlayacaktır. Ya parlamayı kabul edip daha az parlayan bir cam seç (akrilik müze camı — pahalı ama sorunu çözer) ya da galeriyi dik bir duvara taşı.",
      },
      {
        strong: "Lamba ışığının yönü:",
        text: " kanepenin yanındaki masa lambaları, ışığını galeri duvarına doğru yukarı atar. Galerinin dikey merkezini en parlak lamba yayıyla hizala ki ışık geceleri alt kenarı soldurmak yerine kompozisyonu gerçekten yukarı kaldırsın.",
      },
      {
        strong: "Televizyon ekran parıltısı:",
        text: " galeri televizyona komşu bir duvarda duruyorsa, televizyon açıkken koyu baskılar siyah boşluklar gibi okunur. Açık tonlu işler ya da paspartulu baskılar bunu koyu ve ağır sanattan çok daha iyi karşılar.",
      },
    ],
    layoutsTitle: "Oturma odasında işe yarayan beş düzen",
    layoutsIntro:
      "İşte oturma odalarında tekrar tekrar döndüğümüz beş kompozisyon. Her biri, duvarın altındaki baskın mobilya olarak 200–230 cm'lik bir kanepeyi ya da 120–150 cm'lik bir konsol masasını varsayar.",
    layouts: [
      {
        name: "01 — Sıkı ızgara (3×2)",
        summary:
          "Üçerli iki sırada altı özdeş 30×40 cm çerçeveli baskı, 5 cm boşluklarla.",
        detail:
          "En güvenli oturma odası galerisi. Modern, sakin ve neredeyse mimari okunur. Izgarayı disiplinli tutmak için tek bir konu ailesi kullan — botanik, fotoğraf, soyut. 220 cm'lik bir kanepe üstünde: galeri ~95 cm genişlik × 80 cm yüksekliğe yayılır, koltuk arkalığının 22 cm üstünde durur.",
      },
      {
        name: "02 — Asimetrik çapa",
        summary:
          "Sola kaydırılmış bir 60×80 cm ana parça; sağda üst üste dizilmiş üç 30×40 cm uydu.",
        detail:
          "Dinamik ve bilinçli okunur. Kanepenin duvara göre kaydırıldığı (bir kolçağı köşeye daha yakın) odalar için en iyisi. Asimetri, odanın geometrisini yansıtır. Çapanın dikey merkezi galeri göz hizasında durur (yerden 165–180 cm).",
      },
      {
        name: "03 — Salon usulü küme",
        summary:
          "Üç boyutta 6–8 karışık parçayla çevrelenmiş bir 50×70 cm çapa, 3 cm aralıkla sıkı yerleşik.",
        detail:
          "Maksimalist seçenek. Toparlanmış, bilinçli okunur ve daha fazla özgüven ister. Güçlü bir görsel dile sahip odalar için en iyisi — iddialı halılar, farklı dönemlerden mobilyalar. Minimalist odalarda kaçın; küme yersiz hissedilir.",
      },
      {
        name: "04 — Yatay üçleme",
        summary:
          "Bir sırada üç 40×30 cm yatay yönelimli baskı, 5 cm boşluklarla.",
        detail:
          "En sakin düzen. Altındaki kanepe ya da konsolun yatay hattını yankılar. Neredeyse mimari bir detay gibi okunur — bir sanat frizi. Toplam genişlik ~140 cm, 180–220 cm'lik bir kanepeye temiz oturur.",
      },
      {
        name: "05 — Spot ışığı (tek büyük parça)",
        summary:
          "Kanepenin üstünde, bilinçli boş alanla ortalanmış bir 100×140 cm iddialı parça.",
        detail:
          "Parça ağırlığını taşıyorsa en ucuz düzen. Güçlü bir renk hikâyesi olan odalar için en iyisi — tek parça odanın görsel ünlemi olur. Odanın alt yarısına hükmetmeden varlığını koruması için koltuk arkalığının 30 cm üstünde asılır.",
      },
    ],
    colorTitle: "Oturma odaları için renk hikâyeleri ve çerçeve karışımı",
    colorP1:
      "Bir oturma odası galerisi, evdeki herhangi bir duvardan daha fazla mobilya, kumaş ve dekor parçasıyla sohbet hâlindedir. Çerçeve ve renk seçimleri burada bir yatak odası ya da koridordan daha çok önem taşır.",
    colorP2: "Tutarlı biçimde işe yarayan üç örüntü:",
    colorItems: [
      {
        strong: "Çerçeveler en büyük kumaş tonunu yankılar.",
        text: " Krem döşeme, sıcak altın ya da doğal ahşap çerçeve ister. Gri döşeme, mat siyah ya da koyu ahşap çerçeve ister. Zıtlık değil, doğrudan eşleşme.",
      },
      {
        strong: "İki doku tavanı.",
        text: " Galeriyi en fazla iki çerçeve dokusuyla sınırla. Üç ya da daha fazlası oturma odasında gürültü gibi okunur, çünkü oda zaten birçok başka dokuya sahiptir (halı, şal, yastık).",
      },
      {
        strong: "Renk hikâyesi tek bir oda aksanıyla eşleşir.",
        text: " Odadan tek bir aksan rengi seç (bir yastık, halının kenarı, bir seramik) ve galerinin sanat seçimini o renge doğru eğ. Literal olmadan bilinçli bir uyum yaratır.",
      },
    ],
    mockTitle: "Karar vermeden önce düzeni dene",
    mockP1:
      "Bağlılığın en çok önemli olduğu yer oturma odalarıdır. Astığın duvar; fotoğraflanan, kanepeni değiştirdiğinde yeniden düzenlenen, taşınana dek odayı toparlayan duvardır. Tek bir çivi çakmadan önce düzeni dene — kâğıt şablonlar ya da bir dijital planlayıcı.",
    mockP2LinkText: "Ücretsiz tasarlayıcımız",
    mockP2After:
      " duvarı kanepenin genişliğine ayarlamana, baskıları yerine sürüklemene, her parçayı ayrı çerçevelemene ve karar vermeden önce gerçek santimetrelerde önizlemene izin verir. Üçten fazla çerçeveli her kompozisyonda kâğıttan hızlıdır ve şablonları söküp baştan başlamak yerine saniyeler içinde yineleyebilirsin.",
    faqItems: [
      {
        question: "Galeri için en iyi oturma odası duvarı hangisi?",
        answer:
          "Ana kanepenin üstündeki duvar zamanın ~%70'inde kazanır, çünkü kanepe odayı tanımlar ve üstündeki duvar, oturulduğunda gözün doğal çapasıdır. İşe yarayan diğer seçenekler: kanepenin karşısındaki duvar (kesintisiz olduğunda), şöminenin iki yanındaki duvarlar ya da televizyon duvarı (yalnızca televizyon gömülü ya da hizalıysa). Yalnızca bir tane seç — ikinci bir oturma odası galerisi ilkinin etkisini yarıya indirir.",
      },
      {
        question: "Oturma odası galeri duvarı ne kadar büyük olmalı?",
        answer:
          "Duvara değil, baskın mobilyaya göre ölçeklendir. Kanepe üstünde galeri, kanepe genişliğinin kabaca üçte ikisine yayılır. Konsol masası ya da büfe üstünde mobilya genişliğiyle eşleşmeli ve onu asla aşmamalı. Bağımsız bir duvarda, ortalanmış olarak duvarın yarısı ile üçte ikisini kapla. Bağımsız bir duvarda kenardan kenara gitmek, kompozisyon değil, duvar kâğıdı gibi okunur.",
      },
      {
        question: "Televizyonun üstüne galeri duvarı koyabilir miyim?",
        answer:
          "Yalnızca televizyon duvara gömülüyse ya da hizalı monte edilmişse ve galeri onun çevresinde kurgulanmışsa. Aksi hâlde televizyon, yoğun bir kompozisyonun ortasında siyah bir boşluk gibi okunur. Daha güvenli bir alternatif: televizyonun üstüne çok çerçeveli bir galeri yerine tek büyük iddialı bir parça as.",
      },
      {
        question: "Oturma odası için en iyi galeri duvarı düzeni nedir?",
        answer:
          "Beş düzen çoğu oturma odasını çözer: güvenli modern için sıkı ızgara (3×2), dinamik kompozisyonlar için asimetrik çapa, maksimalist odalar için salon usulü küme, sakin mimari okumalar için yatay üçleme ve tek güçlü bir parça yeterli olduğunda spot ışığı (tek büyük parça). Sıkı ızgara en güvenli ilk seçimdir.",
      },
      {
        question:
          "Oturma odası galeri sanatında parlamayı nasıl önlerim?",
        answer:
          "Cama vuran doğrudan güneş ışığı, günün bir bölümünde parlamaya yol açar. Ya bunu kabul edip daha az parlayan bir cam seç (akrilik müze camı — pahalı ama sorunu çözer) ya da galeriyi dik bir duvara taşı. En basit çözüm doğal ışığa göre planlamaktır: galeriyi, yoğun kullanım saatlerinde en büyük pencereye doğrudan bakmayan bir duvara yerleştir.",
      },
      {
        question:
          "Oturma odası galeri duvarı çerçeveleri odanın mobilyasıyla eşleşmeli mi?",
        answer:
          "Zıtlık değil, en büyük kumaş tonuyla eşleşmeli. Krem döşeme sıcak altın ya da doğal ahşap çerçeve ister; gri döşeme mat siyah ya da koyu ahşap çerçeve ister. Galeri boyunca en fazla iki çerçeve dokusuyla sınırlı kal — üç ya da daha fazlası oturma odasında gürültü gibi okunur, çünkü oda zaten birçok başka dokuya sahiptir (halı, şal, yastık).",
      },
    ],
    ctaTitle: "Oturma odası galerini ekranda planla.",
    ctaText:
      "Duvarı kanepenin genişliğine ayarla, baskıları yerine sürükle, her parçayı ayrı çerçevele ve karar vermeden önce gerçek santimetrelerde önizle.",
    ctaButton: "Galeri duvarı tasarlayıcısını aç",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceTitle: "Oturma odası duvarını bir tasarımcının planlamasını ister misin?",
    serviceText:
      "Duvar fotoğrafını ve önündeki mobilyayı gönder. İki özel düzen, ölçülü bir asma kılavuzu PDF'i ve markadan bağımsız bir çerçeve listesi — 3–5 iş gününde teslim.",
    serviceButton: "Tasarım hizmetine bak",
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
        title: "Ölçü, aralık ve işe yarayan 5 düzen",
      },
      {
        href: "/ideas/bedroom-gallery-wall",
        eyebrow: "Yatak odası",
        title: "Sakin kompozisyonlar, yatak başlığı kuralları ve 5 düzen",
      },
    ],
    publishedLine: (date) => `${date} yayımlandı. ${date} güncellendi.`,
  },
};

export default async function LivingRoomPage({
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
      url: "https://opendigitalgallery.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://opendigitalgallery.com${localePath(locale, PATH)}`,
    },
    image: "https://opendigitalgallery.com/seo/living-room-gallery-wall.jpg",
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
                src="/seo/living-room-gallery-wall.jpg"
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

            <Section title={c.focalTitle}>
              <p>{c.focalIntro}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.focalItems.map((item) => (
                  <li key={item.strong}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.text}
                  </li>
                ))}
              </ul>
              <p className="mt-3">{c.focalOutro}</p>
            </Section>

            <Section title={c.sizeTitle}>
              <p>{c.sizeP1}</p>
              <p className="mt-3">
                {c.sizeP2Before}
                <Link
                  href={localePath(locale, "/ideas/gallery-wall-above-couch")}
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.sizeP2Link}
                </Link>
                {c.sizeP2After}
              </p>
              <p className="mt-3">{c.sizeP3}</p>
              <p className="mt-3">{c.sizeP4}</p>
            </Section>

            <Section title={c.lightingTitle}>
              <p>{c.lightingIntro}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.lightingItems.map((item) => (
                  <li key={item.strong}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.text}
                  </li>
                ))}
              </ul>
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

            <Section title={c.colorTitle}>
              <p>{c.colorP1}</p>
              <p className="mt-3">{c.colorP2}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.colorItems.map((item) => (
                  <li key={item.strong}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.text}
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
                  {c.mockP2LinkText}
                </Link>
                {c.mockP2After}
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
