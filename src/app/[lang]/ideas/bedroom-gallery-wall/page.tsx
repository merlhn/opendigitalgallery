import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/ideas/bedroom-gallery-wall";

const META: Record<Locale, { title: string; description: string; ogTitle: string; ogDescription: string }> = {
  en: {
    title: "Bedroom gallery wall — calm compositions, 5 layouts",
    description:
      "How to plan a bedroom gallery wall: headboard clearance and width rules, safer materials over a sleeping head, color choices for sleep, and five layouts.",
    ogTitle: "Bedroom gallery wall — calm compositions, 5 layouts",
    ogDescription:
      "Headboard clearance and width rules, safer materials over a sleeping head, color choices for sleep, and five proven bedroom layouts.",
  },
  tr: {
    title: "Yatak odası galeri duvarı — sakin kompozisyonlar, 5 düzen",
    description:
      "Yatak odası galeri duvarı nasıl planlanır: yatak başlığı boşluğu ve genişlik kuralları, uyuyan başın üstünde daha güvenli malzemeler, uyku için renk seçimleri ve beş düzen.",
    ogTitle: "Yatak odası galeri duvarı — sakin kompozisyonlar, 5 düzen",
    ogDescription:
      "Yatak başlığı boşluğu ve genişlik kuralları, uyuyan başın üstünde daha güvenli malzemeler, uyku için renk seçimleri ve kanıtlanmış beş yatak odası düzeni.",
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
          url: "/seo/bedroom-gallery-wall-og.jpg",
          width: 1200,
          height: 630,
          alt: "A calm warm-neutral bedroom: a tight two-by-four grid of eight light oak frames above a low natural oak headboard, contents are muted coastal landscape photography, soft tonal abstract paintings, and a delicate botanical line-art print; cream walls, a low ceramic table lamp glowing on a walnut nightstand, sage linen pillows and a muted terracotta lumbar pillow on crisp white bedding.",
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
  headboardTitle: string;
  headboardIntro: string;
  headboardItems: StrongItem[];
  headboardOutro: string;
  materialsTitle: string;
  materialsIntro: string;
  materialsItems: StrongItem[];
  colorTitle: string;
  colorIntro: string;
  colorItems: StrongItem[];
  layoutsTitle: string;
  layoutsIntro: string;
  layouts: { name: string; summary: string; detail: string }[];
  sideTitle: string;
  sideP1: string;
  sideP2: string;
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
    jsonLdHeadline: "Bedroom gallery wall — calm compositions, 5 layouts",
    jsonLdDescription:
      "A practical guide to planning a bedroom gallery wall: headboard clearance and width rules, safer materials over a sleeping head, color choices for sleep, and five proven bedroom layouts.",
    breadcrumbHome: "Home",
    breadcrumbIdeas: "Ideas",
    breadcrumbCurrent: "Bedroom gallery wall",
    eyebrow: "Bedroom",
    h1: "Bedroom gallery wall — calm compositions, headboard rules, and 5 layouts.",
    byline: "By Ömer İlhan · Updated May 11, 2026 · 9 min read",
    imageAlt:
      "A calm warm-neutral bedroom: a tight two-by-four grid of eight light oak frames above a low natural oak headboard, contents are muted coastal landscape photography, soft tonal abstract paintings, and a delicate botanical line-art print; cream walls, a low ceramic table lamp glowing on a walnut nightstand, sage linen pillows and a muted terracotta lumbar pillow on crisp white bedding.",
    intro:
      "The bedroom is the one room a gallery wall has to actively help you sleep in. That sounds soft until you remember that your brain reads visual complexity even with eyes closed — there's a reason hotel rooms run two muted prints over the bed and never a salon-style cluster. The bedroom rules diverge from the living-room ones almost completely: composition gets calmer, materials get safer, color gets quieter, and the headboard dictates everything.",
    headboardTitle: "The headboard rule (clearance and width)",
    headboardIntro:
      "Above the bed, the gallery rules are tighter than any other room in the house. Two non-negotiables:",
    headboardItems: [
      {
        strong: "Clearance:",
        text: " the bottom edge of the lowest frame sits 15–20 cm above the top of the headboard. Tighter than 15 cm and the gallery visually collides with the headboard; wider than 20 cm and the headboard and gallery feel disconnected.",
      },
      {
        strong: "Width:",
        text: " the gallery should match the headboard width or sit slightly inside it. Never overhang the headboard. A gallery wider than the headboard reads as visual overflow — the eye finds the edge before it finds the composition.",
      },
    ],
    headboardOutro:
      "If you don't have a headboard, treat the mattress width as the headboard width. A queen mattress (152 cm) wants a 130–150 cm wide gallery; a king (193 cm) wants 165–190 cm.",
    materialsTitle: "Safer materials over a sleeping head",
    materialsIntro:
      "A framed print falling onto a face during a 3am earthquake or building shake is the rare gallery-wall failure mode that turns into a real injury. Five mitigations, in order of how much risk they remove:",
    materialsItems: [
      {
        strong: "Use canvas or framed prints with acrylic glazing",
        text: " (Plexiglas, museum acrylic) instead of framed prints with glass. Acrylic shatters less catastrophically and weighs a third as much. Most online framers offer this as a glazing option for $10–30 extra per piece.",
      },
      {
        strong: "Use heavy-duty hardware",
        text: " rated for at least 2× the frame weight. D-rings + wire on studs (not drywall anchors) for anything over 30×40 cm.",
      },
      {
        strong: "Keep frame size modest.",
        text: " Above-bed isn't the place for a 100×140 cm anchor. 30×40 to 50×70 is the safe range — large enough to read, small enough that a fall won't cause real damage.",
      },
      {
        strong: "Use shadow-mount tape",
        text: " on the bottom corners after hanging — small museum-grade putty pads keep frames from swinging or tilting forward during minor shakes.",
      },
      {
        strong: "Avoid heavy ornate frames",
        text: " in earthquake zones (California, Japan, Turkey, Italy). Lightweight thin-profile frames over the bed; save the ornate gilt for living-room walls.",
      },
    ],
    colorTitle: "Color and content choices for sleep",
    colorIntro:
      "The brain reads color and content even at low conscious attention. A bedroom gallery should support sleep, not compete with it. Three guidelines that consistently work:",
    colorItems: [
      {
        strong: "Lower saturation across the board.",
        text: " Faded photographs, muted watercolors, ink drawings, line art. Skip electric-blue abstracts and high-contrast graphics — fine for a hallway, wrong for a bedroom.",
      },
      {
        strong: "Avoid faces looking at you.",
        text: " Portraits with direct eye contact pull the brain into social-attention mode. Profile portraits, figures looking away, or non-figurative work (landscapes, abstracts, botanicals) all work. Wedding photos go on a dresser, not a gallery above the bed.",
      },
      {
        strong: "Bias warm and earthy.",
        text: " Warm neutrals, terracotta, dusty greens, soft browns. The palette of a sunset or a forest, not the palette of a retail store. Cool tones work too if your bedroom is already warm-bias, but warm + cool together feels unresolved.",
      },
    ],
    layoutsTitle: "Five bedroom layouts that work",
    layoutsIntro:
      "These are the five compositions we keep returning to in bedrooms. Each assumes a queen or king bed with a 150–200 cm wide headboard.",
    layouts: [
      {
        name: "01 — Horizontal triptych",
        summary: "Three 30×40 cm framed prints in a single row, 5 cm gaps.",
        detail:
          "The calmest bedroom gallery. Total span ~110 cm, fits a queen headboard cleanly. Use a single subject family — botanical, photography, or watercolor — for maximum calm. Hangs 18 cm above headboard top.",
      },
      {
        name: "02 — Two-piece pair",
        summary: "Two 40×50 cm framed prints, side by side, 8 cm gap.",
        detail:
          "The minimalist option. Reads as a pair, not a gallery. Perfect for small bedrooms or for couples who want to split the wall into a his/hers symmetry without it feeling literal. Total span ~88 cm.",
      },
      {
        name: "03 — Single statement piece",
        summary: "One 60×90 cm framed print, centered above the headboard.",
        detail:
          "The cheapest bedroom layout if the piece carries weight. Best for landscape photography, minimalist abstracts, or large-format botanicals. Hangs 18 cm above headboard. Confidence over complexity.",
      },
      {
        name: "04 — Tight grid (2×2)",
        summary:
          "Four identical 30×40 cm framed prints in a 2x2 grid, 5 cm gaps.",
        detail:
          "The disciplined option. Reads modern and architectural. Works well over a king bed or against a tall headboard. Total span ~85 cm × 85 cm. Skip if your bedroom already has strong patterns elsewhere — the grid will feel like extra geometry.",
      },
      {
        name: "05 — Asymmetric pair",
        summary:
          "One 50×70 cm anchor offset to one side, one 30×40 cm satellite stacked above and to the other side.",
        detail:
          "The dynamic option. Best for bedrooms where the bed is offset against the wall (one side closer to a corner). The asymmetry mirrors the room's geometry without being chaotic. Anchor's vertical center sits at gallery eye level.",
      },
    ],
    sideTitle: "Above-bed vs. side-of-bed walls",
    sideP1:
      "If the wall above your bed is too short, too sloped, or otherwise wrong for a gallery, the side walls are an underrated alternative. A small gallery on the wall opposite the bed becomes the first thing you see when you wake up — a role the above-bed wall can't play (you can't see what's above you).",
    sideP2:
      "Side-wall galleries follow the standard gallery eye-level rule (145–155 cm from floor). Width matches the wall, not the bed. Mount lower than living-room galleries because viewing happens from sitting up in bed (eye level ~130 cm) rather than standing.",
    mockTitle: "Mock the layout before you commit",
    mockP1:
      "Bedrooms are where layout iteration matters most, because the space invites you to live with the wall every morning and evening. Mock up before nails go in. Either tape paper templates to the wall or use a digital planner.",
    mockP2LinkText: "Our free designer",
    mockP2After:
      " lets you set the wall to your headboard width, drag prints into place at real scale, and preview the composition before you commit. No signup, runs in your browser.",
    faqItems: [
      {
        question: "What's the best gallery wall layout for a bedroom?",
        answer:
          "Calmer layouts win in bedrooms. Five workable options: horizontal triptych (three identical landscape prints), two-piece pair (two matched frames side by side), single statement piece (one large piece centered), tight 2×2 grid (four identical frames), and asymmetric pair (one anchor + one satellite). Skip salon-style clusters — too much visual complexity for a sleep environment.",
      },
      {
        question: "Is it safe to hang art with glass above a bed?",
        answer:
          "It's the rare gallery-wall failure mode that turns into real injury during minor earthquakes or building shake. Replace glass glazing with acrylic (Plexiglas, museum acrylic) — one-third the weight, shatters into dull pieces rather than shards. Most online framers offer it as a $10–30 upgrade per piece. Or use canvas or unframed prints, which sidestep the question entirely.",
      },
      {
        question: "How wide should a bedroom gallery wall be?",
        answer:
          "Match the headboard width or sit slightly inside it. Never overhang the headboard — a gallery wider than the headboard reads as visual overflow. Queen headboard (typically 165 cm): gallery 130–160 cm wide. King headboard (typically 200 cm): 160–195 cm. Without a headboard, treat the mattress width as the headboard width.",
      },
      {
        question: "What colors work best in a bedroom gallery?",
        answer:
          "Lower-saturation art across the board: faded photographs, muted watercolors, ink drawings, line art. Bias warm and earthy — warm neutrals, terracotta, dusty greens, soft browns. Skip electric-blue abstracts, high-contrast graphics, and saturated primaries. The brain reads color even at low conscious attention; calm colors support sleep, busy colors compete with it.",
      },
      {
        question: "Should I avoid faces in bedroom art?",
        answer:
          "Direct eye contact in portraits pulls the brain into social-attention mode. For above-bed art, skip portraits with direct eye contact. Profile portraits, figures looking away, and non-figurative work (landscapes, abstracts, botanicals) all work. Wedding photos and family portraits belong on a dresser, not in a gallery above the bed.",
      },
      {
        question: "How high above the headboard should art hang?",
        answer:
          "The bottom edge of the lowest frame sits 15–20 cm above the top of the headboard. Tighter than 15 cm and the gallery visually collides with the headboard; wider than 20 cm and the headboard and gallery feel disconnected. Measure from the headboard top, not the mattress.",
      },
    ],
    ctaTitle: "Plan your bedroom gallery on screen.",
    ctaText:
      "Set the wall to your headboard width, drag prints into place, and preview the composition at real centimeters before you drive a single nail.",
    ctaButton: "Open the gallery wall designer",
    serviceEyebrow: "Custom design service",
    serviceTitle: "Want a designer to plan your bedroom wall instead?",
    serviceText:
      "Send your wall photo, headboard width, and the prints you want to feature. We deliver two to-scale layouts, a measured hanging-guide PDF, and a vendor-neutral frame list. Free 20-minute consult, no signup.",
    serviceButton: "See the design service",
    keepPlanningTitle: "Keep planning",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Full guide",
        title: "How to plan a gallery wall — start to finish",
      },
      {
        href: "/ideas/gallery-wall-above-bed",
        eyebrow: "Above the bed",
        title: "Safety, sizing, 5 layouts that work over a headboard",
      },
      {
        href: "/ideas/living-room-gallery-wall",
        eyebrow: "Living room",
        title: "Composition, sizing, and 5 layouts that anchor the room",
      },
    ],
    publishedLine: (date) => `Published ${date}. Updated ${date}.`,
  },
  tr: {
    jsonLdHeadline:
      "Yatak odası galeri duvarı — sakin kompozisyonlar, 5 düzen",
    jsonLdDescription:
      "Yatak odası galeri duvarı planlamak için pratik bir rehber: yatak başlığı boşluğu ve genişlik kuralları, uyuyan başın üstünde daha güvenli malzemeler, uyku için renk seçimleri ve kanıtlanmış beş yatak odası düzeni.",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbIdeas: "Fikirler",
    breadcrumbCurrent: "Yatak odası galeri duvarı",
    eyebrow: "Yatak odası",
    h1: "Yatak odası galeri duvarı — sakin kompozisyonlar, yatak başlığı kuralları ve 5 düzen.",
    byline: "Ömer İlhan · 11 Mayıs 2026 güncellendi · 9 dk okuma",
    imageAlt:
      "Sakin, sıcak nötr tonlu bir yatak odası: alçak doğal meşe bir yatak başlığının üstünde açık meşe sekiz çerçeveden oluşan sıkı bir iki-çarpı-dört ızgara; içerikler dingin kıyı manzarası fotoğrafları, yumuşak tonlu soyut resimler ve narin botanik bir çizgi sanatı baskısı; krem duvarlar, ceviz bir komodinde parıldayan alçak seramik bir masa lambası, adaçayı keten yastıklar ve kıvrımsız beyaz nevresimde dingin kiremit rengi bir bel yastığı.",
    intro:
      "Yatak odası, bir galeri duvarının seni uyutmaya etkin biçimde yardım etmesi gereken tek odadır. Beynin gözlerin kapalıyken bile görsel karmaşıklığı okuduğunu hatırlayana dek bu kulağa hassas gelir — otel odalarının yatak üstüne iki dingin baskı koyup hiçbir zaman salon usulü küme koymamasının bir nedeni var. Yatak odası kuralları, oturma odası kurallarından neredeyse tümüyle ayrılır: kompozisyon sakinleşir, malzemeler güvenlileşir, renk yumuşar ve yatak başlığı her şeyi belirler.",
    headboardTitle: "Yatak başlığı kuralı (boşluk ve genişlik)",
    headboardIntro:
      "Yatak üstünde galeri kuralları, evdeki diğer odalardan daha sıkıdır. İki tartışmasız nokta:",
    headboardItems: [
      {
        strong: "Boşluk:",
        text: " en alttaki çerçevenin alt kenarı, yatak başlığının üstünden 15–20 cm yukarıda durur. 15 cm'den dar olursa galeri görsel olarak yatak başlığıyla çarpışır; 20 cm'den geniş olursa yatak başlığı ile galeri kopuk hisseder.",
      },
      {
        strong: "Genişlik:",
        text: " galeri, yatak başlığı genişliğiyle eşleşmeli ya da onun biraz içinde durmalı. Yatak başlığını asla aşma. Yatak başlığından geniş bir galeri görsel taşma gibi okunur — göz, kompozisyonu bulmadan önce kenarı bulur.",
      },
    ],
    headboardOutro:
      "Yatak başlığın yoksa, yatak genişliğini yatak başlığı genişliği say. Bir çift kişilik yatak (152 cm) için 130–150 cm genişliğinde bir galeri uygundur; geniş bir çift kişilik (193 cm) için 165–190 cm.",
    materialsTitle: "Uyuyan başın üstünde daha güvenli malzemeler",
    materialsIntro:
      "Gece 3'te bir deprem ya da bina sarsıntısı sırasında çerçeveli bir baskının bir yüze düşmesi, galeri duvarının gerçek bir yaralanmaya dönüşen nadir başarısızlık biçimidir. Riski ne kadar azalttıklarına göre beş önlem:",
    materialsItems: [
      {
        strong: "Camlı çerçeveli baskılar yerine tuval ya da akrilik camlı çerçeveli baskılar kullan",
        text: " (Pleksiglas, müze akriliği). Akrilik daha az yıkıcı kırılır ve üçte bir ağırlıktadır. Çoğu çevrimiçi çerçeveci bunu parça başına 10–30 dolar fazlaya bir cam seçeneği olarak sunar.",
      },
      {
        strong: "Ağır hizmet donanımı kullan",
        text: " — çerçeve ağırlığının en az 2 katına dayanıklı. 30×40 cm üstündeki her şey için dübel değil, dikmelere D-halka + tel.",
      },
      {
        strong: "Çerçeve boyutunu mütevazı tut.",
        text: " Yatak üstü, 100×140 cm'lik bir çapanın yeri değildir. 30×40 ile 50×70 güvenli aralıktır — okunacak kadar büyük, düştüğünde gerçek hasar vermeyecek kadar küçük.",
      },
      {
        strong: "Gölge montaj bandı kullan",
        text: " — asma sonrası alt köşelere; küçük müze sınıfı macun pedleri, hafif sarsıntılarda çerçevelerin sallanmasını ya da öne devrilmesini önler.",
      },
      {
        strong: "Ağır, süslü çerçevelerden kaçın",
        text: " deprem bölgelerinde (Kaliforniya, Japonya, Türkiye, İtalya). Yatak üstünde hafif, ince profilli çerçeveler; süslü yaldızı oturma odası duvarlarına sakla.",
      },
    ],
    colorTitle: "Uyku için renk ve içerik seçimleri",
    colorIntro:
      "Beyin, düşük bilinçli dikkatte bile rengi ve içeriği okur. Bir yatak odası galerisi uykuyu desteklemeli, onunla yarışmamalı. Tutarlı biçimde işe yarayan üç yönerge:",
    colorItems: [
      {
        strong: "Baştan sona daha düşük doygunluk.",
        text: " Solmuş fotoğraflar, dingin suluboyalar, mürekkep çizimleri, çizgi sanatı. Elektrik mavisi soyutları ve yüksek kontrastlı grafikleri es geç — bir koridor için uygun, bir yatak odası için yanlış.",
      },
      {
        strong: "Sana bakan yüzlerden kaçın.",
        text: " Doğrudan göz teması kuran portreler, beyni sosyal dikkat moduna çeker. Profil portreler, başka yöne bakan figürler ya da figüratif olmayan işler (manzaralar, soyutlar, botanikler) hepsi işe yarar. Düğün fotoğrafları yatak üstündeki bir galeriye değil, bir şifonyere gider.",
      },
      {
        strong: "Sıcak ve toprak tonuna eğil.",
        text: " Sıcak nötrler, kiremit, tozlu yeşiller, yumuşak kahveler. Bir mağazanın değil, bir gün batımının ya da ormanın paleti. Yatak odan zaten sıcağa eğilimliyse soğuk tonlar da işe yarar, ama sıcak ve soğuğun bir arada olması çözümsüz hisseder.",
      },
    ],
    layoutsTitle: "Yatak odasında işe yarayan beş düzen",
    layoutsIntro:
      "İşte yatak odalarında tekrar tekrar döndüğümüz beş kompozisyon. Her biri, 150–200 cm genişliğinde yatak başlığı olan bir çift ya da geniş çift kişilik yatağı varsayar.",
    layouts: [
      {
        name: "01 — Yatay üçleme",
        summary: "Bir sırada üç 30×40 cm çerçeveli baskı, 5 cm boşluklarla.",
        detail:
          "En sakin yatak odası galerisi. Toplam genişlik ~110 cm, bir çift kişilik yatak başlığına temiz oturur. En yüksek dinginlik için tek bir konu ailesi kullan — botanik, fotoğraf ya da suluboya. Yatak başlığının üstünden 18 cm yukarıda asılır.",
      },
      {
        name: "02 — İkili çift",
        summary: "İki 40×50 cm çerçeveli baskı, yan yana, 8 cm boşlukla.",
        detail:
          "Minimalist seçenek. Galeri değil, bir çift gibi okunur. Küçük yatak odaları için ya da duvarı, literal hissetmeden onunki/bunki simetrisine bölmek isteyen çiftler için kusursuz. Toplam genişlik ~88 cm.",
      },
      {
        name: "03 — Tek iddialı parça",
        summary: "Yatak başlığının üstünde ortalanmış bir 60×90 cm çerçeveli baskı.",
        detail:
          "Parça ağırlığını taşıyorsa en ucuz yatak odası düzeni. Manzara fotoğrafı, minimalist soyutlar ya da büyük formatlı botanikler için en iyisi. Yatak başlığının 18 cm üstünde asılır. Karmaşıklıktan çok özgüven.",
      },
      {
        name: "04 — Sıkı ızgara (2×2)",
        summary:
          "2x2 ızgarada dört özdeş 30×40 cm çerçeveli baskı, 5 cm boşluklarla.",
        detail:
          "Disiplinli seçenek. Modern ve mimari okunur. Geniş bir çift kişilik yatak üstünde ya da yüksek bir yatak başlığına karşı iyi çalışır. Toplam genişlik ~85 cm × 85 cm. Yatak odanda zaten başka yerde güçlü desenler varsa es geç — ızgara fazladan geometri gibi hissedilir.",
      },
      {
        name: "05 — Asimetrik çift",
        summary:
          "Bir yana kaydırılmış bir 50×70 cm çapa, öbür yana üstte dizilmiş bir 30×40 cm uydu.",
        detail:
          "Dinamik seçenek. Yatağın duvara göre kaydırıldığı (bir yanı köşeye daha yakın) yatak odaları için en iyisi. Asimetri, kaos olmadan odanın geometrisini yansıtır. Çapanın dikey merkezi galeri göz hizasında durur.",
      },
    ],
    sideTitle: "Yatak üstü ile yatak yanı duvarları",
    sideP1:
      "Yatağının üstündeki duvar bir galeri için fazla kısa, fazla eğimli ya da başka bir biçimde uygunsuzsa, yan duvarlar hafife alınan bir alternatiftir. Yatağın karşısındaki duvarda küçük bir galeri, uyandığında ilk gördüğün şey olur — yatak üstü duvarın oynayamayacağı bir rol (üstündekini göremezsin).",
    sideP2:
      "Yan duvar galerileri standart galeri göz hizası kuralını izler (yerden 145–155 cm). Genişlik yatakla değil, duvarla eşleşir. Oturma odası galerilerinden daha alçağa as, çünkü bakış ayakta değil, yatakta doğrulmuş hâlde gerçekleşir (göz hizası ~130 cm).",
    mockTitle: "Karar vermeden önce düzeni dene",
    mockP1:
      "Yatak odaları, düzen yinelemesinin en çok önemli olduğu yerdir, çünkü mekân duvarla her sabah ve akşam yaşamana davet eder. Çiviler girmeden önce dene. Ya kâğıt şablonları duvara yapıştır ya da bir dijital planlayıcı kullan.",
    mockP2LinkText: "Ücretsiz tasarlayıcımız",
    mockP2After:
      " duvarı yatak başlığı genişliğine ayarlamana, baskıları gerçek ölçekte yerine sürüklemene ve karar vermeden önce kompozisyonu önizlemene izin verir. Kayıt yok, tarayıcında çalışır.",
    faqItems: [
      {
        question: "Yatak odası için en iyi galeri duvarı düzeni nedir?",
        answer:
          "Yatak odalarında daha sakin düzenler kazanır. İşe yarayan beş seçenek: yatay üçleme (üç özdeş yatay baskı), ikili çift (yan yana iki eşli çerçeve), tek iddialı parça (ortalanmış bir büyük parça), sıkı 2×2 ızgara (dört özdeş çerçeve) ve asimetrik çift (bir çapa + bir uydu). Salon usulü kümeleri es geç — bir uyku ortamı için fazla görsel karmaşıklık.",
      },
      {
        question: "Yatağın üstüne camlı sanat asmak güvenli mi?",
        answer:
          "Hafif depremler ya da bina sarsıntısı sırasında gerçek bir yaralanmaya dönüşen, galeri duvarının nadir başarısızlık biçimidir. Cam yerine akrilik kullan (Pleksiglas, müze akriliği) — üçte bir ağırlık, parçacık değil donuk parçalar hâlinde kırılır. Çoğu çevrimiçi çerçeveci bunu parça başına 10–30 dolarlık bir yükseltme olarak sunar. Ya da soruyu tümüyle aşan tuval veya çerçevesiz baskılar kullan.",
      },
      {
        question: "Yatak odası galeri duvarı ne kadar geniş olmalı?",
        answer:
          "Yatak başlığı genişliğiyle eşleştir ya da onun biraz içinde dur. Yatak başlığını asla aşma — ondan geniş bir galeri görsel taşma gibi okunur. Çift kişilik yatak başlığı (genellikle 165 cm): galeri 130–160 cm genişlik. Geniş çift kişilik yatak başlığı (genellikle 200 cm): 160–195 cm. Yatak başlığı yoksa, yatak genişliğini yatak başlığı genişliği say.",
      },
      {
        question: "Bir yatak odası galerisinde hangi renkler en iyi çalışır?",
        answer:
          "Baştan sona daha düşük doygunluklu sanat: solmuş fotoğraflar, dingin suluboyalar, mürekkep çizimleri, çizgi sanatı. Sıcak ve toprak tonuna eğil — sıcak nötrler, kiremit, tozlu yeşiller, yumuşak kahveler. Elektrik mavisi soyutları, yüksek kontrastlı grafikleri ve doygun ana renkleri es geç. Beyin, düşük bilinçli dikkatte bile rengi okur; sakin renkler uykuyu destekler, yoğun renkler onunla yarışır.",
      },
      {
        question: "Yatak odası sanatında yüzlerden kaçınmalı mıyım?",
        answer:
          "Portrelerde doğrudan göz teması, beyni sosyal dikkat moduna çeker. Yatak üstü sanat için doğrudan göz teması kuran portreleri es geç. Profil portreler, başka yöne bakan figürler ve figüratif olmayan işler (manzaralar, soyutlar, botanikler) hepsi işe yarar. Düğün fotoğrafları ve aile portreleri, yatak üstündeki bir galeriye değil, bir şifonyere aittir.",
      },
      {
        question: "Sanat, yatak başlığının ne kadar üstüne asılmalı?",
        answer:
          "En alttaki çerçevenin alt kenarı, yatak başlığının üstünden 15–20 cm yukarıda durur. 15 cm'den dar olursa galeri görsel olarak yatak başlığıyla çarpışır; 20 cm'den geniş olursa yatak başlığı ile galeri kopuk hisseder. Yataktan değil, yatak başlığının üstünden ölç.",
      },
    ],
    ctaTitle: "Yatak odası galerini ekranda planla.",
    ctaText:
      "Duvarı yatak başlığı genişliğine ayarla, baskıları yerine sürükle ve tek bir çivi çakmadan önce kompozisyonu gerçek santimetrelerde önizle.",
    ctaButton: "Galeri duvarı tasarlayıcısını aç",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceTitle: "Bunun yerine yatak odası duvarını bir tasarımcının planlamasını ister misin?",
    serviceText:
      "Duvar fotoğrafını, yatak başlığı genişliğini ve öne çıkarmak istediğin baskıları gönder. Ölçekli iki düzen, ölçülü bir asma kılavuzu PDF'i ve markadan bağımsız bir çerçeve listesi teslim ediyoruz. Ücretsiz 20 dakikalık görüşme, kayıt yok.",
    serviceButton: "Tasarım hizmetine bak",
    keepPlanningTitle: "Planlamaya devam et",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Tam rehber",
        title: "Galeri duvarı nasıl planlanır — baştan sona",
      },
      {
        href: "/ideas/gallery-wall-above-bed",
        eyebrow: "Yatak üstü",
        title: "Güvenlik, ölçü ve yatak başlığı üstünde işe yarayan 5 düzen",
      },
      {
        href: "/ideas/living-room-gallery-wall",
        eyebrow: "Oturma odası",
        title: "Kompozisyon, ölçü ve odayı toparlayan 5 düzen",
      },
    ],
    publishedLine: (date) => `${date} yayımlandı. ${date} güncellendi.`,
  },
};

export default async function BedroomPage({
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
    image: "https://opendigitalgallery.com/seo/bedroom-gallery-wall.jpg",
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
                src="/seo/bedroom-gallery-wall.jpg"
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

            <Section title={c.headboardTitle}>
              <p>{c.headboardIntro}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.headboardItems.map((item) => (
                  <li key={item.strong}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.text}
                  </li>
                ))}
              </ul>
              <p className="mt-3">{c.headboardOutro}</p>
            </Section>

            <Section title={c.materialsTitle}>
              <p>{c.materialsIntro}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.materialsItems.map((item) => (
                  <li key={item.strong}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.text}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={c.colorTitle}>
              <p>{c.colorIntro}</p>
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

            <Section title={c.sideTitle}>
              <p>{c.sideP1}</p>
              <p className="mt-3">{c.sideP2}</p>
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
