import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/ideas/gallery-wall-above-bed";

const META: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: "Wall art above the bed — safety, sizing, 5 layouts",
    description:
      "How to hang wall art over a headboard: glazing, hardware ratings, the 15-20 cm clearance rule, sit-up eye level, and five proven layouts.",
    ogDescription:
      "Glazing choice, hardware ratings, the 15-20 cm clearance rule, eye level for sit-up viewing, and five proven over-headboard layouts.",
  },
  tr: {
    title: "Yatak başı duvar sanatı — güvenlik, boyut ve 5 düzen",
    description:
      "Yatak başlığının üzerine duvar sanatı nasıl asılır: cam seçimi, montaj dayanımı, 15-20 cm boşluk kuralı, oturarak bakış göz hizası ve işe yarayan beş düzen.",
    ogDescription:
      "Cam seçimi, montaj dayanımı, 15-20 cm boşluk kuralı, oturarak bakış için göz hizası ve yatak başına yakışan beş güvenilir düzen.",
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
          url: "/seo/gallery-wall-above-bed-og.jpg",
          width: 1200,
          height: 630,
          alt:
            locale === "tr"
              ? "Alçak, doğal meşe bir yatak başlığının üzerinde duvar sanatı: cömert krem paspartulu, açık meşe çerçevelerden oluşan sıkı beş çerçeveli bir küme; içerikler dingin kıyı ve çayır manzara fotoğraflarını yumuşak tonlu bir soyut resim ve zarif bir botanik çizgi baskıyla harmanlıyor; alt kenar boyunca çıtır beyaz keten yastıklar görünüyor, başlıkla en alttaki çerçeve arasında belirgin bir nefes payı var."
              : "Wall art above a low natural oak headboard: a tight five-frame cluster of light oak frames with generous cream mats, contents blending muted coastal and meadow landscape photography with a soft tonal abstract painting and a delicate botanical line-art print; crisp white linen pillows visible across the bottom edge with clear breathing space between the headboard and the lowest frame.",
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

type Content = {
  eyebrow: string;
  h1: string;
  byline: string;
  heroAlt: string;
  intro: string;
  riskTitle: string;
  riskP1: string;
  riskP2: string;
  risk: { strong: string; rest: string }[];
  sizingTitle: string;
  sizingP1: string;
  sizing: { strong: string; rest: string }[];
  eyeTitle: string;
  eyeP1: string;
  eyeP2: string;
  eyeP3: string;
  layoutsTitle: string;
  layoutsIntro: string;
  layouts: { name: string; summary: string; detail: string }[];
  spacingTitle: string;
  spacingP1: string;
  spacingP2: string;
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
    eyebrow: "Above the bed",
    h1: "Wall art above the bed — safety, sizing, and 5 layouts that work over a headboard.",
    byline: "By Ömer İlhan · Updated May 11, 2026 · 9 min read",
    heroAlt:
      "Wall art above a low natural oak headboard: a tight five-frame cluster of light oak frames with generous cream mats, contents blending muted coastal and meadow landscape photography with a soft tonal abstract painting and a delicate botanical line-art print; crisp white linen pillows visible across the bottom edge with clear breathing space between the headboard and the lowest frame.",
    intro:
      "Of all the gallery walls in a home, the one above the bed is the one most worth getting right and most worth approaching cautiously. The wall sits over a sleeping head for eight hours every night. The materials, the hardware, and the sizing all matter more than they would on any other wall. The good news is that the rules are short. The bad news is that most popular above-bed compositions on Pinterest break at least two of them.",
    riskTitle: "The actual risk: glass over a sleeping head",
    riskP1:
      "The honest assessment of risk: under normal conditions a properly hung framed print does not fall off a wall. Under abnormal conditions — minor earthquakes, building shake from heavy traffic, an aggressive headboard bump — anything hung with a single drywall anchor at marginal weight rating can come loose. When it lands on a sleeping face, glass shards are the failure mode that turns a startle into an injury.",
    riskP2: "Mitigation in order of how much risk it actually removes:",
    risk: [
      {
        strong: "Replace glass glazing with acrylic.",
        rest: " Plexiglas, museum acrylic, or polystyrene glazing weighs a third as much as glass and shatters into large dull pieces rather than shards. Most online framers offer acrylic as a $10–30 upgrade per piece. This is the single highest-leverage decision you can make above a bed.",
      },
      {
        strong: "Use canvas or unframed prints",
        rest: " for any large piece. Canvas weighs almost nothing, has no glazing, and even a worst-case fall is bruise-level not cut-level.",
      },
      {
        strong: "Hang on studs, not drywall anchors,",
        rest: " for any frame over 30×40 cm. A stud finder and a 5 cm wood screw take 10 minutes and remove the most common failure point. Drywall anchors are fine for small lightweight frames; they're a gamble for anything heavier.",
      },
      {
        strong: "Cap frame size at 50×70 cm",
        rest: " for any single piece directly above the bed. Larger pieces belong on the wall opposite, not above.",
      },
      {
        strong: "Apply museum putty",
        rest: " to the bottom corners after hanging. The putty stops frames from drifting or tilting forward during routine shake. A $5 box treats the entire room.",
      },
    ],
    sizingTitle: "Sizing relative to the headboard",
    sizingP1: "Above-bed art has two width rules and one height rule:",
    sizing: [
      {
        strong: "Width matches the headboard, never overhangs.",
        rest: " Queen headboard (typically 165 cm): art spans 130–160 cm. King headboard (typically 200 cm): art spans 160–195 cm. Going wider than the headboard reads as visual overflow.",
      },
      {
        strong: "For a single piece, aim for two-thirds of headboard width.",
        rest: " A 165 cm queen headboard wants a 100–110 cm wide single piece. The remaining negative space frames it.",
      },
      {
        strong: "Bottom edge of lowest frame: 15–20 cm above headboard top.",
        rest: " Tighter visually merges art and headboard; wider visually separates them. The 15–20 cm window is the sweet spot.",
      },
    ],
    eyeTitle: "Eye level for sit-up viewing (different from gallery rule)",
    eyeP1:
      "The standard gallery eye-level rule (frame center at 145–155 cm from floor) assumes a viewer standing in front of the wall. Above-bed art is rarely viewed standing up. The viewer is usually in bed, sitting up against the headboard, looking across the room — not directly above their own head.",
    eyeP2:
      "Practical implication: above-bed art exists primarily for guests, for the room's composition seen from the doorway, and for the photograph the room takes when made up. The actual occupant rarely looks at it. This frees you from strict eye-level constraints — the only rule that matters is the 15–20 cm headboard clearance.",
    eyeP3:
      "Side note: if your bed faces a wall (rather than facing the door), the wall opposite the bed becomes the higher-impact gallery surface — that's the wall the occupant actually sees from bed.",
    layoutsTitle: "Five layouts that work over a headboard",
    layoutsIntro:
      "These are the five compositions we keep returning to over headboards. Each assumes a queen (152 cm mattress, 165 cm headboard) or king (193 cm mattress, 200 cm headboard).",
    layouts: [
      {
        name: "01 — Single statement piece (canvas)",
        summary: "One 80×120 cm canvas, centered above the headboard.",
        detail:
          "The safest above-bed layout. No glass, no glazing, low weight. Reads confident, modern, hotel-grade. Hangs 18 cm above headboard top. Best for landscape photography, large abstracts, or oversized botanicals.",
      },
      {
        name: "02 — Pair of acrylic-glazed prints",
        summary: "Two 40×50 cm framed prints with acrylic glazing, side by side, 8 cm gap.",
        detail:
          "The minimalist symmetric option. Total span ~88 cm, fits a queen cleanly, sits inside a king. Use a matched pair — same subject family, same frame finish. Reads as architecture, not as a gallery.",
      },
      {
        name: "03 — Horizontal triptych (small canvases)",
        summary: "Three 30×40 cm canvases in a single row, 5 cm gaps.",
        detail:
          "The calmest gallery option. Total span ~110 cm. Canvas avoids the glass-overhead concern entirely. Use a unified subject family — botanical, monochrome photography — for maximum calm.",
      },
      {
        name: "04 — Single oversized canvas (king)",
        summary: "One 100×150 cm canvas, centered above a king headboard.",
        detail:
          "The hotel-grade option for a king bed. Reads luxurious without busy-ness. Choose a horizontal-leaning composition — wide landscape, abstract with strong horizontal line — to echo the headboard width.",
      },
      {
        name: "05 — Three-piece asymmetric trio (small canvases)",
        summary: "One 50×70 cm anchor offset to one side, two 30×40 cm satellites stacked on the other.",
        detail:
          "The dynamic option. All canvas, no glass. Anchor's vertical center sits at headboard-top + 30 cm; satellites stack symmetrically beside it. Total span ~125 cm — fits queen, sits inside king.",
      },
    ],
    spacingTitle: "Spacing and grouping for over-headboard composition",
    spacingP1:
      "Above-bed groupings benefit from slightly tighter spacing than living-room groupings. The rule of thumb: 5 cm gaps for living-room galleries, 4 cm gaps over a bed. The tighter spacing helps the composition read as one unit, which the room reads as calm.",
    spacingP2:
      "The other above-bed-specific guidance: keep the composition centered horizontally on the headboard, not on the wall. If your bed sits off-center against the wall (because of a window or door constraint), the gallery follows the bed, not the wall — the bed is the visual anchor, the wall is just the surface.",
    mockTitle: "Mock the layout before you commit",
    mockP1:
      "The cost of hanging-and-rehanging above a bed is high — the wall sits in your line of sight every morning, drywall patches are visible, and rehanging usually means moving the bed temporarily. Mock the layout at scale before you commit.",
    mockLink: "Our free designer",
    mockAfter:
      " lets you set the wall to your headboard width, test layouts at real centimeters, and export the spacing measurements before nails. Faster than tape templates, easier to iterate.",
    ctaTitle: "Plan your over-headboard art on screen.",
    ctaBody:
      "Set the wall to your headboard width, test single pieces and multi-frame layouts at real scale, and preview the composition before you drive a single nail.",
    ctaButton: "Open the gallery wall designer",
    serviceEyebrow: "Custom design service",
    serviceTitle: "Want a designer to plan your above-bed wall?",
    serviceBody:
      "Send a photo of the wall and your headboard width. We design two layouts that respect head clearance, a measured hanging-guide PDF, and a vendor-neutral frame list — free 20-minute consult first.",
    serviceButton: "See the design service",
    keepPlanningTitle: "Keep planning",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Full guide",
        title: "How to plan a gallery wall — start to finish",
      },
      {
        href: "/ideas/bedroom-gallery-wall",
        eyebrow: "Bedroom",
        title: "Calm compositions, headboard rules, and 5 layouts",
      },
      {
        href: "/ideas/gallery-wall-above-couch",
        eyebrow: "Above the couch",
        title: "Sizing, spacing, and 5 layouts that work",
      },
    ],
    publishedLine: (d) => `Published ${d}. Updated ${d}.`,
    faq: [
      {
        question: "Is it safe to hang art above your bed?",
        answer:
          "Under normal conditions a properly hung framed print does not fall off a wall. Under abnormal conditions — minor earthquakes, building shake from heavy traffic, an aggressive headboard bump — anything hung with a single drywall anchor at marginal weight rating can come loose. Mitigate the risk by using acrylic glazing or canvas, hanging on studs (not drywall anchors) for any frame over 30×40 cm, and capping single-piece sizes at 50×70 cm.",
      },
      {
        question: "What's the safest material for over-bed art?",
        answer:
          "Canvas is the safest — no glazing, low weight, even a worst-case fall is bruise-level not cut-level. Second-best: framed prints with acrylic glazing (Plexiglas, museum acrylic, polystyrene). One-third the weight of glass, shatters into large dull pieces rather than shards. Most online framers offer acrylic as a $10–30 upgrade per piece.",
      },
      {
        question: "How wide should art be above a queen bed?",
        answer:
          "For multi-piece compositions: 130–160 cm wide, matching a typical 165 cm queen headboard or sitting slightly inside it. For a single statement piece: aim for two-thirds of headboard width, around 100–110 cm wide. The remaining negative space frames the piece. Never overhang the headboard.",
      },
      {
        question: "How wide should art be above a king bed?",
        answer:
          "For multi-piece compositions: 160–195 cm wide, matching a typical 200 cm king headboard. For a single statement piece: 130–150 cm wide. King headboards can carry larger statement pieces than queens — a 100×150 cm canvas works well centered above a king.",
      },
      {
        question: "How high above the headboard should art hang?",
        answer:
          "The bottom edge of the lowest frame sits 15–20 cm above the top of the headboard. Tighter visually merges art and headboard; wider visually separates them. The 15–20 cm window is the sweet spot. Standard gallery eye-level rules don't apply above a bed because viewing happens lying down or sitting up against the headboard, not standing.",
      },
      {
        question: "What size frames are safe above a bed?",
        answer:
          "Cap single-piece sizes at 50×70 cm. Larger pieces belong on the wall opposite the bed, not above it. For multi-piece compositions, stay within 30×40 to 50×70 cm — large enough to read, small enough that a fall won't cause real damage. Use heavy-duty hardware rated for at least 2× the frame weight, and prefer studs over drywall anchors.",
      },
    ],
  },
  tr: {
    eyebrow: "Yatak başı",
    h1: "Yatak başı duvar sanatı — güvenlik, boyut ve başlığın üzerinde işe yarayan 5 düzen.",
    byline: "Ömer İlhan · Güncelleme 11 Mayıs 2026 · 9 dk okuma",
    heroAlt:
      "Alçak, doğal meşe bir yatak başlığının üzerinde duvar sanatı: cömert krem paspartulu, açık meşe çerçevelerden oluşan sıkı beş çerçeveli bir küme; içerikler dingin kıyı ve çayır manzara fotoğraflarını yumuşak tonlu bir soyut resim ve zarif bir botanik çizgi baskıyla harmanlıyor; alt kenar boyunca çıtır beyaz keten yastıklar görünüyor, başlıkla en alttaki çerçeve arasında belirgin bir nefes payı var.",
    intro:
      "Bir evdeki tüm galeri duvarları arasında en doğru kurulması gereken ve en temkinli yaklaşılması gereken yatak başındaki duvardır. Bu duvar, her gece sekiz saat boyunca uyuyan bir başın üzerinde durur. Malzemeler, montaj donanımı ve boyutlandırma; başka herhangi bir duvarda olacağından daha çok önem taşır. İyi haber, kuralların kısa olması. Kötü haber ise Pinterest'teki popüler yatak başı kompozisyonlarının çoğunun bu kuralların en az ikisini çiğnemesi.",
    riskTitle: "Asıl risk: uyuyan bir başın üzerindeki cam",
    riskP1:
      "Riskin dürüst değerlendirmesi: normal koşullarda düzgün asılmış, çerçeveli bir baskı duvardan düşmez. Olağan dışı koşullarda — küçük depremler, yoğun trafiğin yapıda yarattığı sarsıntı, başlığa sert bir çarpma — sınırda bir ağırlık sınıfıyla, tek bir alçıpan dübeline asılmış her şey gevşeyebilir. Uyuyan bir yüze düştüğünde, irkilmeyi yaralanmaya çeviren arıza biçimi cam kırıklarıdır.",
    riskP2: "Riski gerçekte ne kadar azalttığına göre sıralanmış önlemler:",
    risk: [
      {
        strong: "Cam yüzeyi akrilikle değiştir.",
        rest: " Pleksiglas, müze akriliği ya da polistiren yüzey camın üçte biri ağırlığındadır ve keskin kıymıklar yerine büyük, kör parçalar hâlinde kırılır. Çevrimiçi çerçevecilerin çoğu akriliği parça başına 10–30 dolarlık bir yükseltme olarak sunar. Bu, yatak başında alabileceğin en etkili tek karardır.",
      },
      {
        strong: "Tuval ya da çerçevesiz baskı kullan",
        rest: " — büyük her parça için. Tuval neredeyse hiç ağırlık yapmaz, üzerinde cam yoktur ve en kötü ihtimalle düşmesi bile kesik değil, en fazla berelenme düzeyindedir.",
      },
      {
        strong: "Alçıpan dübeline değil, profillere as",
        rest: " — 30×40 cm'den büyük her çerçeve için. Bir profil dedektörü ve 5 cm'lik bir ahşap vida 10 dakikanı alır ve en sık görülen arıza noktasını ortadan kaldırır. Alçıpan dübelleri küçük ve hafif çerçeveler için yeterlidir; daha ağır her şey için kumardır.",
      },
      {
        strong: "Çerçeve boyutunu 50×70 cm ile sınırla",
        rest: " — doğrudan yatağın üzerindeki her tek parça için. Daha büyük parçaların yeri üstü değil, karşı duvardır.",
      },
      {
        strong: "Müze hamuru uygula",
        rest: " — astıktan sonra alt köşelere. Hamur, çerçevelerin gündelik sarsıntılarda kaymasını ya da öne eğilmesini engeller. 5 dolarlık bir kutu tüm odaya yeter.",
      },
    ],
    sizingTitle: "Başlığa göre boyutlandırma",
    sizingP1: "Yatak başı sanatının iki genişlik kuralı, bir de yükseklik kuralı vardır:",
    sizing: [
      {
        strong: "Genişlik başlıkla eşleşir, asla taşmaz.",
        rest: " Queen başlık (genellikle 165 cm): sanat 130–160 cm yer kaplar. King başlık (genellikle 200 cm): sanat 160–195 cm yer kaplar. Başlıktan daha geniş gitmek görsel taşma gibi okunur.",
      },
      {
        strong: "Tek parça için başlık genişliğinin üçte ikisini hedefle.",
        rest: " 165 cm'lik bir queen başlık, 100–110 cm genişliğinde tek bir parça ister. Kalan boşluk onu çerçeveler.",
      },
      {
        strong: "En alttaki çerçevenin alt kenarı: başlık üstünden 15–20 cm yukarıda.",
        rest: " Daha sıkı tutmak sanatla başlığı görsel olarak birleştirir; daha geniş tutmak onları ayırır. 15–20 cm aralığı tam kıvamıdır.",
      },
    ],
    eyeTitle: "Oturarak bakış için göz hizası (galeri kuralından farklı)",
    eyeP1:
      "Standart galeri göz hizası kuralı (çerçeve merkezi yerden 145–155 cm) duvarın önünde ayakta duran bir izleyiciyi varsayar. Yatak başı sanatına nadiren ayakta bakılır. İzleyici genellikle yataktadır, başlığa yaslanmış oturur ve kendi başının tam üzerine değil, odanın karşısına bakar.",
    eyeP2:
      "Pratik sonuç: yatak başı sanatı esas olarak misafirler için, odanın kapı eşiğinden görülen kompozisyonu için ve oda toplandığında çekilecek fotoğraf için vardır. Odanın asıl sakini ona nadiren bakar. Bu da seni katı göz hizası kısıtlarından kurtarır — önemli olan tek kural, 15–20 cm'lik başlık boşluğudur.",
    eyeP3:
      "Bir not: yatağın bir duvara bakıyorsa (kapıya değil), yatağın karşısındaki duvar daha etkili galeri yüzeyi olur — sakinin yataktan gerçekten gördüğü duvar odur.",
    layoutsTitle: "Başlığın üzerinde işe yarayan beş düzen",
    layoutsIntro:
      "Başlıkların üzerinde sürekli geri döndüğümüz beş kompozisyon bunlar. Her biri bir queen (152 cm yatak, 165 cm başlık) ya da king (193 cm yatak, 200 cm başlık) varsayar.",
    layouts: [
      {
        name: "01 — Tek iddialı parça (tuval)",
        summary: "Başlığın üzerine ortalanmış tek bir 80×120 cm tuval.",
        detail:
          "En güvenli yatak başı düzeni. Cam yok, yüzey yok, ağırlık düşük. Kendinden emin, modern ve otel kalitesinde okunur. Başlık üstünden 18 cm yukarıda asılır. Manzara fotoğrafları, büyük soyutlar ya da iri botanikler için en iyisi.",
      },
      {
        name: "02 — Akrilik yüzeyli baskı çifti",
        summary: "Akrilik yüzeyli iki 40×50 cm çerçeveli baskı, yan yana, 8 cm aralık.",
        detail:
          "Minimalist ve simetrik seçenek. Toplam genişlik ~88 cm; bir queen'e temiz oturur, bir king'in içinde kalır. Eşleşen bir çift kullan — aynı konu ailesi, aynı çerçeve dokusu. Galeri gibi değil, mimari gibi okunur.",
      },
      {
        name: "03 — Yatay üçleme (küçük tuvaller)",
        summary: "Tek sırada üç 30×40 cm tuval, 5 cm aralıklar.",
        detail:
          "En dingin galeri seçeneği. Toplam genişlik ~110 cm. Tuval, baş üstündeki cam endişesini tümüyle ortadan kaldırır. En yüksek sakinlik için bütünlüklü bir konu ailesi kullan — botanik, tek renk fotoğraf.",
      },
      {
        name: "04 — Tek iri tuval (king)",
        summary: "King başlığın üzerine ortalanmış tek bir 100×150 cm tuval.",
        detail:
          "Bir king yatak için otel kalitesinde seçenek. Karmaşaya düşmeden lüks okunur. Başlık genişliğini yansıtmak için yataya yatkın bir kompozisyon seç — geniş manzara, güçlü yatay çizgili bir soyut.",
      },
      {
        name: "05 — Üç parçalı asimetrik üçlü (küçük tuvaller)",
        summary: "Bir yana kaydırılmış tek bir 50×70 cm çapa, diğer yanda üst üste dizili iki 30×40 cm uydu.",
        detail:
          "Dinamik seçenek. Hepsi tuval, cam yok. Çapanın dikey merkezi başlık üstü + 30 cm hizasında durur; uydular onun yanında simetrik dizilir. Toplam genişlik ~125 cm — queen'e oturur, king'in içinde kalır.",
      },
    ],
    spacingTitle: "Başlık üstü kompozisyon için aralık ve gruplama",
    spacingP1:
      "Yatak başı grupları, oturma odası gruplarından biraz daha sıkı aralıktan fayda görür. Pratik kural: oturma odası galerilerinde 5 cm aralık, yatak üzerinde 4 cm aralık. Daha sıkı aralık, kompozisyonun tek bir bütün gibi okunmasına yardım eder; odaysa bunu dinginlik olarak okur.",
    spacingP2:
      "Yatak başına özgü diğer öneri: kompozisyonu yatay olarak duvara değil, başlığa ortala. Yatağın (bir pencere ya da kapı kısıtı yüzünden) duvara göre kaymış duruyorsa, galeri duvarı değil yatağı izler — görsel çapa yatak, duvar yalnızca yüzeydir.",
    mockTitle: "Karar vermeden önce düzeni dene",
    mockP1:
      "Yatak başında asıp yeniden asmanın bedeli yüksektir — duvar her sabah görüş alanındadır, alçıpan yamaları belli olur ve yeniden asmak genellikle yatağı geçici olarak çekmek demektir. Karar vermeden önce düzeni gerçek ölçekte dene.",
    mockLink: "Ücretsiz tasarlayıcımız",
    mockAfter:
      " duvarı başlık genişliğine ayarlamana, düzenleri gerçek santimetrelerde test etmene ve çividen önce aralık ölçülerini dışa aktarmana olanak tanır. Bant şablonlarından hızlı, üzerinde oynaması daha kolay.",
    ctaTitle: "Başlık üstü sanatını ekranda planla.",
    ctaBody:
      "Duvarı başlık genişliğine ayarla, tek parçaları ve çok çerçeveli düzenleri gerçek ölçekte test et ve tek bir çivi çakmadan önce kompozisyonu önizle.",
    ctaButton: "Galeri duvarı tasarlayıcısını aç",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceTitle: "Yatak başı duvarını bir tasarımcı mı planlasın?",
    serviceBody:
      "Duvarın bir fotoğrafını ve başlık genişliğini gönder. Baş boşluğuna saygı duyan iki düzen, ölçülü bir asma kılavuzu PDF'i ve markadan bağımsız bir çerçeve listesi tasarlarız — önce ücretsiz 20 dakikalık görüşme.",
    serviceButton: "Tasarım hizmetini gör",
    keepPlanningTitle: "Planlamaya devam et",
    related: [
      {
        href: "/guides/how-to-plan-a-gallery-wall",
        eyebrow: "Tam rehber",
        title: "Galeri duvarı nasıl planlanır — baştan sona",
      },
      {
        href: "/ideas/bedroom-gallery-wall",
        eyebrow: "Yatak odası",
        title: "Dingin kompozisyonlar, başlık kuralları ve 5 düzen",
      },
      {
        href: "/ideas/gallery-wall-above-couch",
        eyebrow: "Koltuk üstü",
        title: "İşe yarayan boyut, aralık ve 5 düzen",
      },
    ],
    publishedLine: (d) => `Yayınlandı ${d}. Güncellendi ${d}.`,
    faq: [
      {
        question: "Yatağın üzerine sanat asmak güvenli mi?",
        answer:
          "Normal koşullarda düzgün asılmış, çerçeveli bir baskı duvardan düşmez. Olağan dışı koşullarda — küçük depremler, yoğun trafiğin yapıda yarattığı sarsıntı, başlığa sert bir çarpma — sınırda bir ağırlık sınıfıyla tek bir alçıpan dübeline asılmış her şey gevşeyebilir. Riski azaltmak için akrilik yüzey ya da tuval kullan, 30×40 cm'den büyük her çerçeveyi (alçıpan dübeline değil) profillere as ve tek parça boyutlarını 50×70 cm ile sınırla.",
      },
      {
        question: "Yatak üstü sanat için en güvenli malzeme nedir?",
        answer:
          "En güvenlisi tuvaldir — yüzey camı yok, ağırlığı düşük, en kötü ihtimalle düşmesi bile kesik değil berelenme düzeyinde. İkinci en iyisi: akrilik yüzeyli (pleksiglas, müze akriliği, polistiren) çerçeveli baskılar. Camın üçte biri ağırlığında olup keskin kıymıklar yerine büyük, kör parçalar hâlinde kırılır. Çevrimiçi çerçevecilerin çoğu akriliği parça başına 10–30 dolarlık bir yükseltme olarak sunar.",
      },
      {
        question: "Queen yatağın üzerinde sanat ne kadar geniş olmalı?",
        answer:
          "Çok parçalı kompozisyonlarda: 130–160 cm genişlikte, tipik bir 165 cm queen başlıkla eşleşecek ya da hafifçe içinde kalacak şekilde. Tek iddialı parça için: başlık genişliğinin üçte ikisini, yani 100–110 cm genişliği hedefle. Kalan boşluk parçayı çerçeveler. Başlığı asla aşma.",
      },
      {
        question: "King yatağın üzerinde sanat ne kadar geniş olmalı?",
        answer:
          "Çok parçalı kompozisyonlarda: 160–195 cm genişlikte, tipik bir 200 cm king başlıkla eşleşecek şekilde. Tek iddialı parça için: 130–150 cm genişlik. King başlıklar queen'lerden daha büyük iddialı parçalar taşıyabilir — bir king'in üzerine ortalanmış 100×150 cm'lik bir tuval çok iyi durur.",
      },
      {
        question: "Sanat başlığın ne kadar üzerine asılmalı?",
        answer:
          "En alttaki çerçevenin alt kenarı, başlığın üst kenarından 15–20 cm yukarıda durur. Daha sıkı tutmak sanatla başlığı görsel olarak birleştirir; daha geniş tutmak onları ayırır. 15–20 cm aralığı tam kıvamıdır. Standart galeri göz hizası kuralları yatak üstünde geçerli değildir, çünkü buraya ayakta değil; uzanarak ya da başlığa yaslanıp oturarak bakılır.",
      },
      {
        question: "Yatağın üzerinde hangi çerçeve boyutları güvenlidir?",
        answer:
          "Tek parça boyutlarını 50×70 cm ile sınırla. Daha büyük parçaların yeri yatağın üstü değil, karşı duvardır. Çok parçalı kompozisyonlarda 30×40 ile 50×70 cm arasında kal — okunacak kadar büyük, düşmesi gerçek bir hasar vermeyecek kadar küçük. Çerçeve ağırlığının en az 2 katına dayanıklı, sağlam montaj donanımı kullan ve alçıpan dübeli yerine profilleri tercih et.",
      },
    ],
  },
};

export default async function AboveBedPage({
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
    image: `${SITE_URL}/seo/gallery-wall-above-bed.jpg`,
  };

  const breadcrumbItems = [
    { name: locale === "tr" ? "Ana Sayfa" : "Home", href: localePath(locale, "/") },
    { name: locale === "tr" ? "Fikirler" : "Ideas", href: localePath(locale, PATH) },
    { name: locale === "tr" ? "Yatak başı duvar sanatı" : "Wall art above the bed" },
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
                src="/seo/gallery-wall-above-bed.jpg"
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

            <Section title={c.riskTitle}>
              <p>{c.riskP1}</p>
              <p className="mt-3">{c.riskP2}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.risk.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={c.sizingTitle}>
              <p>{c.sizingP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.sizing.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={c.eyeTitle}>
              <p>{c.eyeP1}</p>
              <p className="mt-3">{c.eyeP2}</p>
              <p className="mt-3">{c.eyeP3}</p>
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

            <Section title={c.spacingTitle}>
              <p>{c.spacingP1}</p>
              <p className="mt-3">{c.spacingP2}</p>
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
