import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/guides/how-to-plan-a-gallery-wall";

const META: Record<
  Locale,
  { title: string; description: string; ogTitle: string; ogDescription: string }
> = {
  en: {
    title: "How to plan a gallery wall — a step-by-step playbook",
    description:
      "A step-by-step gallery wall planning guide: measure, compose, frame, space, mock up, and hang. Free, opinionated, with real numbers and no fluff.",
    ogTitle: "How to plan a gallery wall — a step-by-step playbook",
    ogDescription:
      "Measure, compose, frame, space, mock up, and hang. A complete gallery wall planning guide with concrete numbers and zero fluff.",
  },
  tr: {
    title: "Galeri duvarı nasıl planlanır — adım adım bir kılavuz",
    description:
      "Adım adım galeri duvarı planlama rehberi: ölç, kurgula, çerçevele, aralık ver, prova et ve as. Ücretsiz, net bir bakış açısıyla, gerçek ölçülerle ve dolgu cümle olmadan.",
    ogTitle: "Galeri duvarı nasıl planlanır — adım adım bir kılavuz",
    ogDescription:
      "Ölç, kurgula, çerçevele, aralık ver, prova et ve as. Somut ölçülerle ve hiç dolgusuz, eksiksiz bir galeri duvarı planlama rehberi.",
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
      publishedTime: "2026-05-06T00:00:00.000Z",
      modifiedTime: "2026-05-06T00:00:00.000Z",
      authors: ["Ömer İlhan"],
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.ogDescription,
    },
  };
}

const PUBLISHED = "2026-05-06";

type HowToStepLd = { name: string; text: string };

const CONTENT: Record<
  Locale,
  {
    jsonLdName: string;
    jsonLdDescription: string;
    jsonLdSteps: HowToStepLd[];
    breadcrumbHome: string;
    breadcrumbGuides: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    h1: string;
    byline: string;
    intro1: string;
    introOff: string;
    intro2: string;
    step01Title: string;
    step01p1: string;
    step01p2: string;
    step02Title: string;
    step02p1: string;
    step02TightGridLabel: string;
    step02TightGridBody: string;
    step02SalonLabel: string;
    step02SalonBody: string;
    step02AnchorLabel: string;
    step02AnchorBody: string;
    step02SpotlightLabel: string;
    step02SpotlightBody: string;
    step02p2: string;
    step03Title: string;
    step03p1: string;
    step03p2: string;
    step03p3: string;
    step04Title: string;
    step04p1: string;
    step04p2: string;
    step04p3: string;
    step05Title: string;
    step05p1: string;
    step05p2a: string;
    step05p2Link: string;
    step05p2b: string;
    step05p3: string;
    step06Title: string;
    step06p1: string;
    step06p2: string;
    step06p3: string;
    step07Title: string;
    step07p1: string;
    couchLabel: string;
    couchBody: string;
    couchLink: string;
    couchBodyEnd: string;
    bedLabel: string;
    bedBody: string;
    bedLink: string;
    bedBodyEnd: string;
    bedroomLabel: string;
    bedroomBody: string;
    bedroomLink: string;
    bedroomBodyEnd: string;
    livingLabel: string;
    livingBody: string;
    livingLink: string;
    livingBodyEnd: string;
    staircaseLabel: string;
    staircaseBody: string;
    staircaseLink: string;
    staircaseBodyEnd: string;
    hallwayLabel: string;
    hallwayBody: string;
    step08Title: string;
    step08p1: string;
    step08p2: string;
    step08p3: string;
    ctaPlannerTitle: string;
    ctaPlannerBody: string;
    ctaPlannerButton: string;
    ctaServiceEyebrow: string;
    ctaServiceTitle: string;
    ctaServiceBody: string;
    ctaServiceButton: string;
    relatedHeading: string;
    relatedCouchEyebrow: string;
    relatedCouchTitle: string;
    relatedStaircaseEyebrow: string;
    relatedStaircaseTitle: string;
    relatedVintageEyebrow: string;
    relatedVintageTitle: string;
    publishedPrefix: string;
    updatedPrefix: string;
  }
> = {
  en: {
    jsonLdName: "How to plan a gallery wall",
    jsonLdDescription:
      "A step-by-step gallery wall planning guide: measure the wall, pick a composition style, choose frame sizes, decide spacing, mock the layout at real scale, anchor with the largest piece, mind the room context, and adjust before committing.",
    jsonLdSteps: [
      {
        name: "Measure your wall",
        text: "Measure the available wall in centimeters or inches. Note any obstructions (vents, switches, sconces). Mark the horizontal center with a light pencil tick — every layout decision orbits this point.",
      },
      {
        name: "Pick a composition style",
        text: "Choose one of four base styles before you place a single frame: tight grid (rigid, modern), salon-style (dense, eclectic), asymmetric anchor (a hero piece offset by smaller satellites), or spotlight (one statement frame in a sea of negative space).",
      },
      {
        name: "Choose frame sizes that compose well together",
        text: "Stick to two or three sizes from a standard ladder (8x10, 11x14, 16x20, 18x24, 24x36 in inches). Mixing too many sizes reads as noise; mixing too few reads as a furniture catalog.",
      },
      {
        name: "Decide spacing — and stick to it",
        text: "Use 5 cm (2 in) as your default gap between frames. Tighter (3 cm) reads as one composition; wider (8 cm) reads as separate pieces. Consistency matters more than the specific number — pick one and hold it.",
      },
      {
        name: "Mock the layout at real scale",
        text: "Either tape paper templates the size of each frame onto the wall, or use a digital gallery wall planner that previews the layout at room scale. The mock-up step is where 80% of mistakes get caught for free.",
      },
      {
        name: "Anchor with the largest piece",
        text: "Place the largest frame first, slightly off-center if you're going asymmetric, and build outward. Anchoring prevents the layout from drifting upward as you add pieces — a common rookie failure.",
      },
      {
        name: "Mind the room context",
        text: "Above a couch, the gallery should span roughly two-thirds of the couch width, with 20–25 cm of breathing room above the couch back. Above a bed, stay 15–20 cm above the headboard. On a staircase, follow the slope, not the eye-level rule.",
      },
      {
        name: "Step back, photograph, then commit to nails",
        text: "Stand 3 m back. Take a photo on your phone — the camera flattens the composition the way the eye does at distance and exposes any imbalance the in-person view hides. Adjust, then drive your nails.",
      },
    ],
    breadcrumbHome: "Home",
    breadcrumbGuides: "Guides",
    breadcrumbCurrent: "How to plan a gallery wall",
    eyebrow: "Gallery Wall Guide",
    h1: "How to plan a gallery wall — a free, room-by-room playbook.",
    byline: "By Ömer İlhan · Updated May 6, 2026 · 12 min read",
    intro1:
      "A gallery wall fails for two reasons: the math is wrong, or the math is right but you only checked once you'd already hammered nails into drywall. The whole job — measuring, composing, framing, spacing, mocking up, hanging — takes about two hours of focused work and saves the gut-punch of a finished wall that just feels ",
    introOff: "off",
    intro2:
      ". This guide walks you through it end to end. No softening, no padding, and a free planner you can mock the whole layout in before you touch a hammer.",
    step01Title: "Measure your wall (in real numbers, not guesses)",
    step01p1:
      "Pull a tape measure across the full available wall — from one hard edge to the other (a corner, a door frame, a window trim). Write down the width and the height in centimeters and inches. Then mark the obstructions: light switches, thermostats, vents, sconces, the top of the couch back, the height of the headboard. These are the things that constrain your composition later, and they are easier to draw on a notepad than to rediscover with a stud finder at 11pm.",
    step01p2:
      "Find the horizontal center of the usable wall and mark it with a light pencil tick. Almost every composition style — symmetric, asymmetric, even chaotic salon-style — orients itself relative to a center point. If you skip this step, your layout will drift, and you'll end up rehanging.",
    step02Title: "Pick a composition style before you place a frame",
    step02p1:
      "There are four base styles. Pick one before you start, because the style controls every downstream decision: how many pieces, what sizes, what spacing.",
    step02TightGridLabel: "Tight grid.",
    step02TightGridBody:
      " Identical frame sizes, identical spacing, in a 2x3 or 3x3 arrangement. Reads modern, calm, slightly editorial. The hardest one to mess up.",
    step02SalonLabel: "Salon-style.",
    step02SalonBody:
      " Dense, eclectic, mixed sizes. Frames almost touch. Reads collected, gallery-like, a bit maximalist. The hardest one to get right.",
    step02AnchorLabel: "Asymmetric anchor.",
    step02AnchorBody:
      " One large piece offset to one side, two or three smaller pieces on the other. Reads dynamic, intentional, and works in awkward spaces (next to a doorway, around a window).",
    step02SpotlightLabel: "Spotlight.",
    step02SpotlightBody:
      " A single statement piece, oversized, with deliberate negative space around it. Reads confident. Cheapest if the piece carries weight on its own.",
    step02p2:
      "If you're unsure, default to the tight grid. It's the safest first gallery wall and the easiest to evolve later.",
    step03Title: "Choose frame sizes that compose well together",
    step03p1:
      "The standard print ladder is 8x10, 11x14, 16x20, 18x24, and 24x36 inches (roughly 20x25, 28x36, 41x51, 46x61, and 61x91 cm). Stick to two or three sizes pulled from this ladder. Mixing five or six sizes reads as noise. Using only one size reads as a furniture-store print pack.",
    step03p2:
      "A workable starter: one 24x36 as your anchor, two 16x20 as supporting pieces, and three 11x14 as filler. That's six pieces, three sizes, and enough variety to feel composed.",
    step03p3:
      "Aspect ratios matter more than absolute size. Mixing tall portraits (2:3) with wide landscapes (3:2) and squares (1:1) is the single fastest way to make any layout feel intentional, even before the frames are chosen.",
    step04Title: "Decide spacing — and hold it",
    step04p1:
      "Use a 5 cm (2 in) gap between every pair of frames as your default. This is the sweet spot: tight enough that the wall reads as one composition, loose enough that each frame still gets its own breathing room.",
    step04p2:
      "Tighter spacing (3 cm) reads as a single dense composition — good for salon-style. Wider spacing (8 cm or more) reads as separate pieces sharing a wall — fine for spotlight, wrong for a grid. Whatever you pick, hold it across every gap. The inconsistency is what readers notice, not the specific centimeters.",
    step04p3:
      "Measure spacing center-to-center on the frames, not edge-to-edge. Edge-to-edge looks correct on the wall and wrong in a photograph because frames have visual weight beyond their physical edge.",
    step05Title: "Mock the layout at real scale",
    step05p1:
      "You have two real options. The first is to cut paper templates — kraft paper or newspaper, sized exactly to each frame — and tape them to the wall with painter's tape. Move them around for an hour. Live with the layout overnight. This is the time-honored approach and it works.",
    step05p2a:
      "The second is to use a free digital gallery wall planner — one that previews the layout at real centimeters on your screen, so a 60 cm-wide print on the screen is actually 60 cm wide on the wall. You can drag, swap, and reframe in seconds, then export a layout to follow when you hang. ",
    step05p2Link: "We built one",
    step05p2b:
      " because the paper-template approach took us a full afternoon every time and we kept eyeballing the spacing.",
    step05p3:
      "Whichever route you choose, mock the layout before you touch drywall. This single step prevents 80% of regret-driven rehangs.",
    step06Title: "Anchor with the largest piece, then build outward",
    step06p1:
      "Place the largest frame first. If you're going symmetric, center it on the horizontal center mark you made in Step 1. If you're going asymmetric, place it 15–20 cm off-center on the side that has more usable wall.",
    step06p2:
      "Build the rest of the layout outward from the anchor. Add the second-largest pieces next, balanced across the anchor. Fill in with the smallest pieces last. This order is what stops the layout from drifting upward — the most common mistake when people start small and add larger pieces over time.",
    step06p3:
      "The anchor's vertical center should sit at roughly 145–155 cm from the floor — gallery eye level. If the wall sits behind a sofa or bed, the anchor moves up to clear the furniture (see Step 7).",
    step07Title: "Mind the room context",
    step07p1:
      "A gallery wall is never just a gallery wall — it's a gallery wall above a sofa, above a bed, climbing a staircase, lining a hallway. Each of those rooms has its own ratio rules.",
    couchLabel: "Above a couch:",
    couchBody:
      " the gallery should span roughly two-thirds of the couch width. The bottom edge of the lowest frame should sit 20–25 cm above the couch back, no higher. Going wider than the couch reads cluttered; going narrower reads timid. ",
    couchLink: "Full above-the-couch guide",
    couchBodyEnd: ".",
    bedLabel: "Above a bed:",
    bedBody:
      " stay 15–20 cm above the headboard. Width matches the bed, never overhangs. Use canvas or acrylic glazing, not heavy glass — earthquakes and headboards have an unfortunate history. ",
    bedLink: "Full above-the-bed guide",
    bedBodyEnd: ".",
    bedroomLabel: "In a bedroom (side walls):",
    bedroomBody:
      " hang lower than the standard gallery rule because viewing happens from sitting up in bed. Bias the palette warm and low-saturation — the brain reads bright color even at low attention. ",
    bedroomLink: "Full bedroom guide",
    bedroomBodyEnd: ".",
    livingLabel: "In a living room:",
    livingBody:
      " pick exactly one focal wall (above-sofa is the default ~70% of the time), size to the dominant furniture rather than the wall, and plan around the room's lighting shifts. ",
    livingLink: "Full living-room guide",
    livingBodyEnd: ".",
    staircaseLabel: "On a staircase:",
    staircaseBody:
      " ignore the eye-level rule. Frame centers follow the slope of the stairs, not a horizontal line. Each frame center sits roughly 145 cm above its own tread. ",
    staircaseLink: "Full staircase guide",
    staircaseBodyEnd: ".",
    hallwayLabel: "In a hallway:",
    hallwayBody:
      " hang slightly higher than gallery eye-level (155–165 cm), because most viewers walk past rather than stand still. The pieces need to read at a glance.",
    step08Title: "Step back, photograph, then commit to nails",
    step08p1:
      "Once the mock-up looks right at arm's length, walk back 3 meters and look again. The eye reads the composition very differently at distance than up close. A gap that looked tight from a meter away can read as a hole from across the room.",
    step08p2:
      "Take a photo of the wall with your phone. The camera flattens the composition the way the eye does at distance, and exposes imbalances the in-person view forgives. Look at the photo on a small screen. If something feels heavy on one side, it is.",
    step08p3:
      "Adjust. Take another photo. When the photo looks right, commit to the nails. This is the last cheap moment in the process — everything after this involves drywall.",
    ctaPlannerTitle: "Plan it on screen before you commit.",
    ctaPlannerBody:
      "Our free gallery wall designer previews the layout at real wall-scale centimeters in your browser. Upload your prints, drag them into place, frame them, and export a layout you can hang from. No signup, runs entirely in your browser.",
    ctaPlannerButton: "Open the gallery wall designer",
    ctaServiceEyebrow: "Custom design service",
    ctaServiceTitle: "Don't want to plan it yourself?",
    ctaServiceBody:
      "A real designer takes your brief, photo, and dimensions and ships two to-scale layouts with a measured hanging-guide PDF and a curated frame list. Free 20-minute consult before any commitment.",
    ctaServiceButton: "See the design service",
    relatedHeading: "Related guides",
    relatedCouchEyebrow: "Above the couch",
    relatedCouchTitle: "Sizing, spacing, and 5 layouts that work",
    relatedStaircaseEyebrow: "Staircase",
    relatedStaircaseTitle: "Slope math, spacing, and ascending layouts",
    relatedVintageEyebrow: "Vintage",
    relatedVintageTitle: "Frame mixing, mat depth, and a 6-piece starter mood",
    publishedPrefix: "Published",
    updatedPrefix: "Updated",
  },
  tr: {
    jsonLdName: "Galeri duvarı nasıl planlanır",
    jsonLdDescription:
      "Adım adım galeri duvarı planlama rehberi: duvarı ölç, bir kompozisyon stili seç, çerçeve boyutlarını belirle, aralığa karar ver, düzeni gerçek ölçekte prova et, en büyük parçayla çapala, odanın bağlamını gözet ve asmadan önce ince ayar yap.",
    jsonLdSteps: [
      {
        name: "Duvarını ölç",
        text: "Boş duvarı santimetre ya da inç cinsinden ölç. Engelleri (havalandırma, anahtar, aplik) not al. Yatay merkezi hafif bir kurşunkalem işaretiyle belirle — her düzen kararı bu noktanın çevresinde döner.",
      },
      {
        name: "Bir kompozisyon stili seç",
        text: "Tek bir çerçeveyi yerleştirmeden önce dört temel stilden birini seç: sıkı ızgara (katı, modern), salon stili (yoğun, eklektik), asimetrik çapa (daha küçük uydularla dengelenen bir kahraman parça) ya da spot (negatif boşluk denizinde tek bir iddialı çerçeve).",
      },
      {
        name: "Birlikte iyi duran çerçeve boyutları seç",
        text: "Standart bir merdivenden iki ya da üç boyuta bağlı kal (inç olarak 8x10, 11x14, 16x20, 18x24, 24x36). Çok fazla boyutu karıştırmak gürültü gibi okunur; çok azını karıştırmak mobilya kataloğu gibi.",
      },
      {
        name: "Aralığa karar ver — ve sabit tut",
        text: "Çerçeveler arası varsayılan aralık olarak 5 cm (2 inç) kullan. Daha sıkısı (3 cm) tek kompozisyon, daha genişi (8 cm) ayrı parçalar gibi okunur. Belirli sayıdan çok tutarlılık önemli — birini seç ve koru.",
      },
      {
        name: "Düzeni gerçek ölçekte prova et",
        text: "Ya her çerçeve boyutunda kâğıt şablonları duvara yapıştır ya da düzeni oda ölçeğinde önizleyen dijital bir galeri duvarı planlayıcısı kullan. Prova adımı, hataların %80'inin bedava yakalandığı yerdir.",
      },
      {
        name: "En büyük parçayla çapala",
        text: "Önce en büyük çerçeveyi yerleştir, asimetrik gidiyorsan hafif merkez dışına koy ve dışa doğru kur. Çapalama, parçaları eklerken düzenin yukarı kaymasını önler — sık görülen acemi hatası.",
      },
      {
        name: "Odanın bağlamını gözet",
        text: "Koltuğun üstünde galeri, koltuk genişliğinin kabaca üçte ikisini kaplamalı ve koltuk arkasının üzerinde 20–25 cm nefes payı kalmalı. Yatağın üstünde başlıktan 15–20 cm yukarıda kal. Merdivende göz hizası kuralını değil, eğimi izle.",
      },
      {
        name: "Geri çekil, fotoğrafla, sonra çivilere geç",
        text: "3 m geri dur. Telefonunla bir fotoğraf çek — kamera kompozisyonu, gözün uzaktan yaptığı gibi düzleştirir ve yerinde bakışın gizlediği her dengesizliği açığa çıkarır. İnce ayar yap, sonra çivileri çak.",
      },
    ],
    breadcrumbHome: "Ana Sayfa",
    breadcrumbGuides: "Rehberler",
    breadcrumbCurrent: "Galeri duvarı nasıl planlanır",
    eyebrow: "Galeri Duvarı Rehberi",
    h1: "Galeri duvarı nasıl planlanır — ücretsiz, odadan odaya bir kılavuz.",
    byline: "Ömer İlhan · 6 Mayıs 2026 güncellendi · 12 dk okuma",
    intro1:
      "Bir galeri duvarı iki nedenle başarısız olur: ya hesap yanlıştır ya da hesap doğrudur ama bunu ancak alçıpana çivileri çaktıktan sonra kontrol etmişsindir. İşin tamamı — ölçme, kurgulama, çerçeveleme, aralık verme, prova etme, asma — yaklaşık iki saatlik odaklı çalışma alır ve bitmiş bir duvarın sırf ",
    introOff: "bir tuhaf",
    intro2:
      " durmasının verdiği hayal kırıklığından kurtarır. Bu kılavuz seni baştan sona elinden tutar. Yumuşatma yok, dolgu yok ve çekice dokunmadan önce tüm düzeni prova edebileceğin ücretsiz bir planlayıcı var.",
    step01Title: "Duvarını ölç (tahmin değil, gerçek sayılarla)",
    step01p1:
      "Şeritmetreyi boş duvarın tamamı boyunca çek — bir sert kenardan diğerine (köşe, kapı pervazı, pencere kenarı). Genişliği ve yüksekliği hem santimetre hem inç olarak yaz. Sonra engelleri işaretle: ışık anahtarları, termostatlar, havalandırmalar, aplikler, koltuk arkasının üstü, başlığın yüksekliği. Bunlar düzenini sonradan kısıtlayan şeyler ve bir not defterine çizmek, gece 11'de dübel dedektörüyle yeniden bulmaktan çok daha kolaydır.",
    step01p2:
      "Kullanılabilir duvarın yatay merkezini bul ve hafif bir kurşunkalem işaretiyle belirle. Neredeyse her kompozisyon stili — simetrik, asimetrik, hatta kaotik salon stili — kendini bir merkez noktasına göre konumlar. Bu adımı atlarsan düzenin kayar ve sonunda yeniden asarsın.",
    step02Title: "Bir çerçeve yerleştirmeden önce kompozisyon stilini seç",
    step02p1:
      "Dört temel stil var. Başlamadan önce birini seç, çünkü stil sonraki her kararı yönetir: kaç parça, hangi boyutlar, hangi aralık.",
    step02TightGridLabel: "Sıkı ızgara.",
    step02TightGridBody:
      " Aynı çerçeve boyutları, aynı aralık, 2x3 ya da 3x3 düzeninde. Modern, sakin, hafif editöryel okunur. İşi en zor bozulan stildir.",
    step02SalonLabel: "Salon stili.",
    step02SalonBody:
      " Yoğun, eklektik, karışık boyutlar. Çerçeveler neredeyse birbirine değer. Derlenmiş, galeri havasında, biraz maksimalist okunur. Doğru oturtması en zor olanıdır.",
    step02AnchorLabel: "Asimetrik çapa.",
    step02AnchorBody:
      " Bir tarafa kaydırılmış büyük bir parça, diğer tarafta iki ya da üç daha küçük parça. Dinamik, niyetli okunur ve zor alanlarda (kapı yanında, pencere çevresinde) işe yarar.",
    step02SpotlightLabel: "Spot.",
    step02SpotlightBody:
      " Tek, büyük boy, iddialı bir parça ve çevresinde bilinçli bir negatif boşluk. Özgüvenli okunur. Parça kendi başına ağırlığını taşıyorsa en uygun maliyetlisidir.",
    step02p2:
      "Kararsızsan varsayılan olarak sıkı ızgaraya git. İlk galeri duvarı için en güvenlisi ve sonradan geliştirmesi en kolayıdır.",
    step03Title: "Birlikte iyi duran çerçeve boyutları seç",
    step03p1:
      "Standart baskı merdiveni inç olarak 8x10, 11x14, 16x20, 18x24 ve 24x36'dır (kabaca 20x25, 28x36, 41x51, 46x61 ve 61x91 cm). Bu merdivenden iki ya da üç boyuta bağlı kal. Beş altı boyut karıştırmak gürültü gibi okunur. Tek boyut kullanmaksa mobilyacıdan alınma bir baskı seti gibi.",
    step03p2:
      "İşe yarar bir başlangıç: çapan olarak bir 24x36, destek parçaları olarak iki 16x20 ve dolgu olarak üç 11x14. Bu altı parça, üç boyut ve derli toplu hissettirecek kadar çeşitlilik demektir.",
    step03p3:
      "En-boy oranları, mutlak boyuttan daha çok önem taşır. Uzun dikey kareler (2:3) ile geniş yatay kareleri (3:2) ve kareleri (1:1) karıştırmak, çerçeveler daha seçilmeden bile herhangi bir düzeni niyetli hissettirmenin en hızlı yoludur.",
    step04Title: "Aralığa karar ver — ve koru",
    step04p1:
      "Her çerçeve çifti arasında varsayılan olarak 5 cm'lik (2 inç) bir aralık kullan. Bu tam kıvamıdır: duvarın tek kompozisyon olarak okunacak kadar sıkı, her çerçevenin kendi nefes payını koruyacak kadar gevşek.",
    step04p2:
      "Daha sıkı aralık (3 cm) tek ve yoğun bir kompozisyon gibi okunur — salon stili için iyidir. Daha geniş aralık (8 cm ya da fazlası) bir duvarı paylaşan ayrı parçalar gibi okunur — spot için uygun, ızgara için yanlış. Hangisini seçersen seç, her aralıkta koru. İzleyicinin fark ettiği şey belirli santimetreler değil, tutarsızlıktır.",
    step04p3:
      "Aralığı çerçevelerde kenardan kenara değil, merkezden merkeze ölç. Kenardan kenara duvarda doğru, fotoğrafta yanlış görünür çünkü çerçevelerin fiziksel kenarının ötesinde görsel bir ağırlığı vardır.",
    step05Title: "Düzeni gerçek ölçekte prova et",
    step05p1:
      "Gerçek anlamda iki seçeneğin var. İlki, kâğıt şablonlar kesmek — kraft kâğıt ya da gazete, tam her çerçeve boyutunda — ve maskeleme bandıyla duvara yapıştırmak. Bir saat boyunca onları gezdir. Düzenle bir gece geçir. Bu, zamana yenik düşmemiş bir yaklaşımdır ve işe yarar.",
    step05p2a:
      "İkincisi ise ücretsiz bir dijital galeri duvarı planlayıcısı kullanmaktır — düzeni ekranında gerçek santimetrelerde önizleyen biri, böylece ekrandaki 60 cm genişliğindeki bir baskı duvarda da gerçekten 60 cm geniştir. Saniyeler içinde sürükleyebilir, yer değiştirebilir ve yeniden çerçeveleyebilir, ardından asarken izleyeceğin bir düzeni dışa aktarabilirsin. ",
    step05p2Link: "Biz de bir tane yaptık",
    step05p2b:
      " çünkü kâğıt şablon yaklaşımı her seferinde bütün bir öğleden sonramızı alıyordu ve aralıkları sürekli göz kararı belirliyorduk.",
    step05p3:
      "Hangi yolu seçersen seç, alçıpana dokunmadan önce düzeni prova et. Bu tek adım, pişmanlıkla yapılan yeniden asmaların %80'ini önler.",
    step06Title: "En büyük parçayla çapala, sonra dışa doğru kur",
    step06p1:
      "Önce en büyük çerçeveyi yerleştir. Simetrik gidiyorsan onu 1. Adım'da yaptığın yatay merkez işaretine ortala. Asimetrik gidiyorsan, daha çok kullanılabilir duvarı olan tarafta merkezden 15–20 cm kaydırarak yerleştir.",
    step06p2:
      "Düzenin geri kalanını çapadan dışa doğru kur. Sırada ikinci en büyük parçalar gelsin, çapanın iki yanında dengeli olsun. En küçük parçalarla en son doldur. Bu sıralama, düzenin yukarı kaymasını engelleyen şeydir — insanların küçükten başlayıp zamanla daha büyük parçalar eklediğinde yaptığı en yaygın hata.",
    step06p3:
      "Çapanın dikey merkezi yerden kabaca 145–155 cm'de olmalı — galeri göz hizası. Duvar bir kanepenin ya da yatağın arkasındaysa, mobilyayı geçmek için çapa yukarı çıkar (bkz. 7. Adım).",
    step07Title: "Odanın bağlamını gözet",
    step07p1:
      "Bir galeri duvarı asla sadece bir galeri duvarı değildir — kanepe üstünde, yatak üstünde, merdiven boyunca tırmanan, koridor boyunca uzanan bir galeri duvarıdır. Bu odaların her birinin kendi oran kuralları vardır.",
    couchLabel: "Koltuğun üstünde:",
    couchBody:
      " galeri, koltuk genişliğinin kabaca üçte ikisini kaplamalı. En alttaki çerçevenin alt kenarı, koltuk arkasının 20–25 cm üzerinde olmalı, daha yukarıda değil. Koltuktan geniş gitmek dağınık, dar gitmek çekingen okunur. ",
    couchLink: "Koltuk üstü için tam rehber",
    couchBodyEnd: ".",
    bedLabel: "Yatağın üstünde:",
    bedBody:
      " başlıktan 15–20 cm yukarıda kal. Genişlik yatakla eşleşir, asla taşmaz. Ağır cam yerine kanvas ya da akrilik kaplama kullan — depremlerle başlıkların talihsiz bir geçmişi var. ",
    bedLink: "Yatak başı için tam rehber",
    bedBodyEnd: ".",
    bedroomLabel: "Yatak odasında (yan duvarlar):",
    bedroomBody:
      " standart galeri kuralından daha alçağa as, çünkü izleme yatağında otururken gerçekleşir. Paleti sıcak ve düşük doygunlukta tut — beyin, az dikkatle bile parlak rengi okur. ",
    bedroomLink: "Yatak odası için tam rehber",
    bedroomBodyEnd: ".",
    livingLabel: "Oturma odasında:",
    livingBody:
      " tam olarak tek bir odak duvar seç (zamanın ~%70'inde varsayılan kanepe üstüdür), boyutu duvara değil baskın mobilyaya göre ayarla ve odanın ışık değişimlerini hesaba katarak planla. ",
    livingLink: "Oturma odası için tam rehber",
    livingBodyEnd: ".",
    staircaseLabel: "Merdivende:",
    staircaseBody:
      " göz hizası kuralını boşver. Çerçeve merkezleri yatay bir çizgiyi değil, merdivenin eğimini izler. Her çerçeve merkezi kendi basamağının kabaca 145 cm üzerinde oturur. ",
    staircaseLink: "Merdiven için tam rehber",
    staircaseBodyEnd: ".",
    hallwayLabel: "Koridorda:",
    hallwayBody:
      " galeri göz hizasından biraz yukarı as (155–165 cm), çünkü izleyicilerin çoğu durup bakmak yerine yanından geçer. Parçaların bir bakışta okunabilmesi gerekir.",
    step08Title: "Geri çekil, fotoğrafla, sonra çivilere geç",
    step08p1:
      "Prova kol mesafesinde doğru göründüğünde, 3 metre geri yürü ve tekrar bak. Göz, kompozisyonu uzaktan, yakından çok farklı okur. Bir metreden sıkı görünen bir aralık, odanın öbür ucundan bir delik gibi okunabilir.",
    step08p2:
      "Duvarın bir fotoğrafını telefonunla çek. Kamera, kompozisyonu gözün uzaktan yaptığı gibi düzleştirir ve yerinde bakışın affettiği dengesizlikleri açığa çıkarır. Fotoğrafa küçük bir ekranda bak. Bir taraf ağır geliyorsa, gerçekten öyledir.",
    step08p3:
      "İnce ayar yap. Bir fotoğraf daha çek. Fotoğraf doğru göründüğünde çivilere geç. Bu, süreçteki son ucuz andır — bundan sonrası alçıpan demektir.",
    ctaPlannerTitle: "Karar vermeden önce ekranda planla.",
    ctaPlannerBody:
      "Ücretsiz galeri duvarı tasarlayıcımız, düzeni tarayıcında gerçek duvar ölçeğindeki santimetrelerle önizler. Baskılarını yükle, yerlerine sürükle, çerçevele ve asarken izleyebileceğin bir düzeni dışa aktar. Kayıt yok, tamamen tarayıcında çalışır.",
    ctaPlannerButton: "Galeri duvarı tasarlayıcısını aç",
    ctaServiceEyebrow: "Özel tasarım hizmeti",
    ctaServiceTitle: "Kendin planlamak istemiyor musun?",
    ctaServiceBody:
      "Gerçek bir tasarımcı; brifingini, fotoğrafını ve ölçülerini alır, ölçekli iki düzeni ölçülü bir asma kılavuzu PDF'i ve özenle seçilmiş bir çerçeve listesiyle teslim eder. Herhangi bir bağlayıcılık öncesi ücretsiz 20 dakikalık görüşme.",
    ctaServiceButton: "Tasarım hizmetini gör",
    relatedHeading: "İlgili rehberler",
    relatedCouchEyebrow: "Koltuğun üstü",
    relatedCouchTitle: "Boyutlandırma, aralık ve işe yarayan 5 düzen",
    relatedStaircaseEyebrow: "Merdiven",
    relatedStaircaseTitle: "Eğim hesabı, aralık ve yükselen düzenler",
    relatedVintageEyebrow: "Vintage",
    relatedVintageTitle: "Çerçeve karışımı, paspartu derinliği ve 6 parçalık başlangıç ruhu",
    publishedPrefix: "Yayınlandı",
    updatedPrefix: "Güncellendi",
  },
};

export default async function HowToPlanAGalleryWallPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: c.jsonLdName,
    description: c.jsonLdDescription,
    totalTime: "PT2H",
    author: {
      "@type": "Person",
      name: "Ömer İlhan",
    },
    step: c.jsonLdSteps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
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
          __html: JSON.stringify(howToJsonLd).replace(/</g, "\\u003c"),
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
              {c.intro1}
              <em className="not-italic font-medium text-text">{c.introOff}</em>
              {c.intro2}
            </p>

            <Step number="01" title={c.step01Title}>
              <p>{c.step01p1}</p>
              <p className="mt-3">{c.step01p2}</p>
            </Step>

            <Step number="02" title={c.step02Title}>
              <p>{c.step02p1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.step02TightGridLabel}
                  </strong>
                  {c.step02TightGridBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.step02SalonLabel}
                  </strong>
                  {c.step02SalonBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.step02AnchorLabel}
                  </strong>
                  {c.step02AnchorBody}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.step02SpotlightLabel}
                  </strong>
                  {c.step02SpotlightBody}
                </li>
              </ul>
              <p className="mt-3">{c.step02p2}</p>
            </Step>

            <Step number="03" title={c.step03Title}>
              <p>{c.step03p1}</p>
              <p className="mt-3">{c.step03p2}</p>
              <p className="mt-3">{c.step03p3}</p>
            </Step>

            <Step number="04" title={c.step04Title}>
              <p>{c.step04p1}</p>
              <p className="mt-3">{c.step04p2}</p>
              <p className="mt-3">{c.step04p3}</p>
            </Step>

            <Step number="05" title={c.step05Title}>
              <p>{c.step05p1}</p>
              <p className="mt-3">
                {c.step05p2a}
                <Link
                  href={localePath(locale, "/")}
                  className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.step05p2Link}
                </Link>
                {c.step05p2b}
              </p>
              <p className="mt-3">{c.step05p3}</p>
            </Step>

            <Step number="06" title={c.step06Title}>
              <p>{c.step06p1}</p>
              <p className="mt-3">{c.step06p2}</p>
              <p className="mt-3">{c.step06p3}</p>
            </Step>

            <Step number="07" title={c.step07Title}>
              <p>{c.step07p1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                <li>
                  <strong className="font-semibold text-text">
                    {c.couchLabel}
                  </strong>
                  {c.couchBody}
                  <Link
                    href={localePath(locale, "/ideas/gallery-wall-above-couch")}
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    {c.couchLink}
                  </Link>
                  {c.couchBodyEnd}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.bedLabel}
                  </strong>
                  {c.bedBody}
                  <Link
                    href={localePath(locale, "/ideas/gallery-wall-above-bed")}
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    {c.bedLink}
                  </Link>
                  {c.bedBodyEnd}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.bedroomLabel}
                  </strong>
                  {c.bedroomBody}
                  <Link
                    href={localePath(locale, "/ideas/bedroom-gallery-wall")}
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    {c.bedroomLink}
                  </Link>
                  {c.bedroomBodyEnd}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.livingLabel}
                  </strong>
                  {c.livingBody}
                  <Link
                    href={localePath(locale, "/ideas/living-room-gallery-wall")}
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    {c.livingLink}
                  </Link>
                  {c.livingBodyEnd}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.staircaseLabel}
                  </strong>
                  {c.staircaseBody}
                  <Link
                    href={localePath(locale, "/ideas/staircase-gallery-wall")}
                    className="font-semibold underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    {c.staircaseLink}
                  </Link>
                  {c.staircaseBodyEnd}
                </li>
                <li>
                  <strong className="font-semibold text-text">
                    {c.hallwayLabel}
                  </strong>
                  {c.hallwayBody}
                </li>
              </ul>
            </Step>

            <Step number="08" title={c.step08Title}>
              <p>{c.step08p1}</p>
              <p className="mt-3">{c.step08p2}</p>
              <p className="mt-3">{c.step08p3}</p>
            </Step>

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
                  href={localePath(locale, "/ideas/gallery-wall-above-couch")}
                  eyebrow={c.relatedCouchEyebrow}
                  title={c.relatedCouchTitle}
                />
                <RelatedLink
                  href={localePath(locale, "/ideas/staircase-gallery-wall")}
                  eyebrow={c.relatedStaircaseEyebrow}
                  title={c.relatedStaircaseTitle}
                />
                <RelatedLink
                  href={localePath(locale, "/styles/vintage-gallery-wall")}
                  eyebrow={c.relatedVintageEyebrow}
                  title={c.relatedVintageTitle}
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

function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 md:mt-16">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[14px] font-bold tracking-wider text-text-muted">
          {number}
        </span>
        <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight text-text">
          {title}
        </h2>
      </div>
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
