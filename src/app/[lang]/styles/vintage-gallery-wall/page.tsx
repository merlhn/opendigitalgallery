import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import FaqSection, { type FaqItem } from "@/components/seo/FaqSection";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/styles/vintage-gallery-wall";

const META: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: "Vintage gallery wall — frame mixing and a starter mood",
    description:
      "What makes a gallery wall read vintage: frame mixing rules, mat depth as the unifier, color stories, and a 6-piece starter mood.",
    ogDescription:
      "Frame mixing rules, mat depth as the unifier, color stories, sourcing, and a 6-piece starter mood.",
  },
  tr: {
    title: "Vintage galeri duvarı — çerçeve karışımı ve başlangıç havası",
    description:
      "Bir galeri duvarını vintage gösteren nedir: çerçeve karıştırma kuralları, birleştirici olarak paspartu derinliği, renk hikâyeleri ve 6 parçalık bir başlangıç havası.",
    ogDescription:
      "Çerçeve karıştırma kuralları, birleştirici olarak paspartu derinliği, renk hikâyeleri, tedarik ve 6 parçalık bir başlangıç havası.",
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
          url: "/seo/vintage-gallery-wall-og.jpg",
          width: 1200,
          height: 630,
          alt:
            locale === "tr"
              ? "Deri bir chesterfield kanepenin üzerinde, yaldızlı çerçeveli botanik baskılar, yağlıboya portreler, eski haritalar ve küçük oval bir aynayla tıka basa dolu bir vintage galeri duvarı."
              : "A vintage gallery wall above a leather chesterfield sofa, packed with gilt-framed botanical prints, oil portraits, antique maps, and a small oval mirror",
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

type Item = { strong: string; rest: string };
type Content = {
  eyebrow: string;
  h1: string;
  byline: string;
  heroAlt: string;
  intro: string;
  readsTitle: string;
  readsP1: string;
  reads: Item[];
  readsP2: string;
  mixTitle: string;
  mixP1: string;
  mixP2: string;
  mix: Item[];
  mixP3: string;
  mixP4: string;
  matTitle: string;
  matP1: string;
  mat: string[];
  matP2: string;
  colorTitle: string;
  colorP1: string;
  colorP2: string;
  color: string[];
  colorP3: string;
  sourceTitle: string;
  sourceP1: string;
  source: Item[];
  sourceP2: string;
  starterTitle: string;
  starterP1: string;
  layouts: { name: string; summary: string; detail: string }[];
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
    eyebrow: "Vintage style",
    h1: "Vintage gallery wall — frame mixing, mat depth, and a 6-piece starter mood.",
    byline: "By Ömer İlhan · Updated May 6, 2026 · 9 min read",
    heroAlt:
      "A vintage gallery wall above a leather chesterfield sofa, packed with gilt-framed botanical prints, oil portraits, antique maps, and a small oval mirror",
    intro:
      "A vintage gallery wall is the easiest style to want and the hardest style to execute. The reference photos on Pinterest all show clusters of mismatched gilded frames, faded botanicals, and dusty oils — beautiful, casually composed, and apparently effortless. They are not effortless. There is real geometry and a small set of unifying decisions hiding under the casual look. Get those right and a vintage gallery wall comes together in an afternoon. Skip them and you end up with a thrift-store wall that just looks confused.",
    readsTitle: "What actually reads as vintage",
    readsP1:
      "Three signals do most of the work, in order of importance: frame finish, mat treatment, and color story.",
    reads: [
      {
        strong: "Frame finish:",
        rest: " warm metallics (antique gold, burnished brass, aged brown), distressed wood, or chipped paint. Modern matte-black or chrome frames break the spell instantly.",
      },
      {
        strong: "Mat treatment:",
        rest: " off-white, cream, or warm beige mats — never bright white. Mat depth is generous (5–8 cm), which signals craft and age.",
      },
      {
        strong: "Color story:",
        rest: " warm neutrals, muted golds, faded sepia, dusty greens, burgundy, navy. Saturated primaries and cool blues read contemporary and break the mood.",
      },
    ],
    readsP2:
      "If your reference image looks vintage but you can't place why, look at those three first.",
    mixTitle: "Frame mixing rules — three finishes, no more",
    mixP1:
      "The defining mistake people make with vintage gallery walls is collecting too many frame finishes. The wall reads as noise instead of as a curated collection. The fix is a hard limit: three finishes maximum across the entire composition.",
    mixP2: "A workable trio:",
    mix: [
      {
        strong: "Antique gold (gilded):",
        rest: " the dominant finish, used on the largest pieces. Carries the room.",
      },
      {
        strong: "Distressed dark wood:",
        rest: " the supporting finish, used on medium pieces. Grounds the gold.",
      },
      {
        strong: "Off-white painted (chipped):",
        rest: " the accent finish, used on the smallest pieces. Lifts the composition and breaks up density.",
      },
    ],
    mixP3:
      "Roughly 50% of the frames carry the dominant finish, 30% the supporting, and 20% the accent. Hold this ratio even as you swap individual pieces.",
    mixP4:
      "Within each finish, mix profiles freely — ornate carved gilt next to flat gilt, plain dark wood next to deeply molded dark wood. Variety inside one finish reads as a collection; variety across finishes reads as chaos.",
    matTitle: "Mat depth as the unifier",
    matP1:
      "The single fastest way to make a vintage gallery wall cohere is to give every framed piece a deep mat — 5–8 cm wide, in off-white or warm cream. The mat does three things at once.",
    mat: [
      "Visually expands smaller pieces so they hold their own next to the anchors.",
      "Creates a continuous off-white border around every piece, which the eye reads as a unifying element across mismatched frames.",
      "Signals craft. Deep mats are expensive and time-consuming in real life, so the eye reads them as “this was curated.”",
    ],
    matP2:
      "Use the same mat color across every framed piece. Variation in mat color across the wall defeats the unifying effect entirely.",
    colorTitle: "Color story — warm and faded, not bright",
    colorP1:
      "The color palette is the third leg. Vintage prints, photographs, and oils all share a faded, slightly warm quality — the kind of color shift that a hundred years of light exposure produces naturally. Modern prints in vintage frames break the mood unless the color palette cooperates.",
    colorP2: "The palette to stay inside:",
    color: [
      "Warm neutrals: cream, ivory, oat, bone.",
      "Muted metals: dull gold, brass, copper, bronze.",
      "Faded sepia and warm browns.",
      "Dusty greens, faded burgundy, muted navy, soft terracotta.",
    ],
    colorP3:
      "Avoid: pure black, pure white, electric blue, hot pink, any high-saturation color. One warning sign: if the palette would look at home in a 1970s color sample card, you're in the right place. If it would look at home in a 2020s phone case, you're not.",
    sourceTitle: "Where to source vintage frames",
    sourceP1:
      "Authentic vintage frames come from four reliable sources, roughly in order of cost.",
    source: [
      {
        strong: "Estate sales:",
        rest: " the cheapest source. You buy frames as a lot, get most of what you need at one stop, and walk away with a story for each frame.",
      },
      {
        strong: "Thrift stores:",
        rest: " patient hunting required. Look for ornate gilt frames hung high or in the housewares back-corner. Most are $5–20.",
      },
      {
        strong: "Antique malls:",
        rest: " curated, marked up, faster. Expect $25–80 per frame depending on the booth.",
      },
      {
        strong: "Etsy / eBay:",
        rest: " the slowest but most predictable. Filter by “antique picture frame” and sort by lowest price. Shipping is the tax.",
      },
    ],
    sourceP2:
      "If the vintage hunt isn't your hobby, IKEA's Knoppäng line in dark wood plus a few thrift-store gilt frames will pass for a vintage wall at half the cost and a tenth of the time.",
    starterTitle: "A 6-piece starter mood",
    starterP1:
      "Here is a specific six-piece composition we keep recommending as a first vintage gallery wall. Total span ~120 cm wide × 90 cm tall. Works above a console table or a low credenza, or as the right half of a salon-style cluster.",
    layouts: [
      {
        name: "01 — Anchor",
        summary: "40×50 cm framed botanical print, antique gold ornate frame, 7 cm cream mat.",
        detail: "Centered slightly low-left in the composition. Carries the visual weight.",
      },
      {
        name: "02 — Secondary",
        summary: "30×40 cm vintage map (faded sepia), distressed dark wood frame, 5 cm cream mat.",
        detail: "Upper right of the anchor. Different finish, similar color story.",
      },
      {
        name: "03 — Secondary",
        summary: "30×40 cm faded portrait or figure study, antique gold flat frame, 5 cm cream mat.",
        detail: "Upper left, balancing the map. Same finish family as the anchor, simpler profile.",
      },
      {
        name: "04 — Filler",
        summary: "20×25 cm pressed flower or botanical detail, off-white painted frame (chipped), 4 cm cream mat.",
        detail: "Lower right. The accent finish enters here.",
      },
      {
        name: "05 — Filler",
        summary: "20×25 cm vintage postcard or illustration, antique gold thin frame, 4 cm cream mat.",
        detail: "Lower left. Returns to the dominant finish to ground the bottom edge.",
      },
      {
        name: "06 — Filler",
        summary: "15×20 cm ornament — small framed mirror, oval gilt frame, no mat.",
        detail: "Tucked into the composition, breaks the rectangular rhythm. Mirror catches room light, adds depth.",
      },
    ],
    mockTitle: "Mock it before you commit",
    mockP1:
      "Vintage gallery walls reward patience and punish guesses. Frame profiles are heavier than modern frames, mat depths vary, and the composition takes time to settle. Mock the whole layout at scale — paper templates on the wall, or a digital planner that previews at real centimeters — before you commit to nail holes.",
    mockLink: "Our free designer",
    mockAfter:
      " lets you set the wall dimensions, drag every framed piece into place, and adjust frame and mat width per piece. It runs entirely in your browser, no signup, and we built it because mocking up a six-frame vintage cluster on paper takes a full afternoon.",
    ctaTitle: "Plan your vintage cluster on screen.",
    ctaBody:
      "Set the wall dimensions, drag each framed piece into place, set frame width and mat depth per piece, and preview at real centimeters before you commit.",
    ctaButton: "Open the gallery wall designer",
    serviceEyebrow: "Custom design service",
    serviceTitle: "Want a designer to plan your vintage wall?",
    serviceBody:
      "Vintage walls need careful frame-mixing and tight spacing math. Send the prints; we design two layouts, deliver a measured hanging-guide PDF, and a vendor-neutral frame list.",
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
        href: "/ideas/staircase-gallery-wall",
        eyebrow: "Staircase",
        title: "Slope math, spacing, and ascending layouts",
      },
    ],
    publishedLine: (d) => `Published ${d}. Updated ${d}.`,
    faq: [
      {
        question: "What frames make a gallery wall look vintage?",
        answer:
          "Three frame finishes carry the vintage signal: warm metallics (antique gold, burnished brass, aged brown), distressed wood, and chipped paint. Modern matte-black or chrome frames break the spell instantly. Mat treatment matters too — off-white, cream, or warm beige mats with generous depth (5–8 cm) signal craft and age the way bright white mats can't.",
      },
      {
        question: "How do I mix vintage frame finishes without it looking chaotic?",
        answer:
          "Hold to three finishes maximum across the entire wall: a dominant finish on roughly 50% of pieces (typically antique gold), a supporting finish on 30% (distressed dark wood), and an accent finish on 20% (off-white painted, often chipped). Within each finish, mix profiles freely — ornate carved gilt next to flat gilt, plain dark wood next to deeply molded dark wood. Variety inside one finish reads as a collection; variety across finishes reads as chaos.",
      },
      {
        question: "What mat color should I use for a vintage gallery wall?",
        answer:
          "Off-white, cream, or warm beige — never bright white. The same color across every framed piece. Mat depth should be generous (5–8 cm), which signals craft and age. The continuous off-white border the eye sees around every piece is what unifies a wall of mismatched frames into one composition.",
      },
      {
        question: "Where can I source authentic vintage frames?",
        answer:
          "Estate sales are the cheapest source — you buy frames as a lot and walk away with most of what you need at one stop. Thrift stores require patience but yield $5–20 ornate gilt frames. Antique malls are curated and marked up ($25–80 per frame). Etsy and eBay are slowest but most predictable. If the hunt isn't your hobby, IKEA's Knoppäng line in dark wood plus a few thrift-store gilt frames will pass for vintage at half the cost.",
      },
      {
        question: "How many vintage frames make a gallery wall?",
        answer:
          "Six is the sweet spot for a starter vintage cluster. One large anchor (40×50 cm), two medium secondaries (30×40), and three small fillers (15–25 cm) give enough variety to feel composed without overwhelming the wall. Anything over ten pieces requires confidence and a deliberate salon-style approach.",
      },
      {
        question: "Can I mix vintage and modern art in a vintage gallery wall?",
        answer:
          "Yes, as long as the color palette stays warm and faded. The frames carry the vintage signal; the art inside them can be modern. The constraint is palette: warm neutrals, muted golds, dusty greens, faded sepia, soft burgundy. Saturated primaries and electric blues read contemporary and break the vintage mood, regardless of what frame they sit in.",
      },
    ],
  },
  tr: {
    eyebrow: "Vintage stil",
    h1: "Vintage galeri duvarı — çerçeve karışımı, paspartu derinliği ve 6 parçalık başlangıç havası.",
    byline: "Ömer İlhan · Güncelleme 6 Mayıs 2026 · 9 dk okuma",
    heroAlt:
      "Deri bir chesterfield kanepenin üzerinde, yaldızlı çerçeveli botanik baskılar, yağlıboya portreler, eski haritalar ve küçük oval bir aynayla tıka basa dolu bir vintage galeri duvarı",
    intro:
      "Vintage galeri duvarı, istenmesi en kolay, uygulanması en zor stildir. Pinterest'teki referans fotoğrafların hepsi birbirine uymayan yaldızlı çerçeve, solmuş botanik ve tozlu yağlıboya kümeleri gösterir — güzel, gelişigüzel kurgulanmış ve görünüşte zahmetsiz. Zahmetsiz değiller. O rahat görüntünün altında saklanan gerçek bir geometri ve küçük bir dizi birleştirici karar var. Bunları doğru kur, vintage bir galeri duvarı bir öğleden sonrada toparlansın. Atla, elinde yalnızca kafası karışmış görünen bir ikinci el dükkânı duvarı kalsın.",
    readsTitle: "Gerçekte vintage olarak okunan nedir",
    readsP1:
      "İşin çoğunu, önem sırasına göre üç sinyal yapar: çerçeve dokusu, paspartu işçiliği ve renk hikâyesi.",
    reads: [
      {
        strong: "Çerçeve dokusu:",
        rest: " sıcak metalikler (antika altın, parlatılmış pirinç, eskitilmiş kahve), eskitilmiş ahşap ya da dökülmüş boya. Modern mat siyah ya da krom çerçeveler büyüyü bir anda bozar.",
      },
      {
        strong: "Paspartu işçiliği:",
        rest: " kırık beyaz, krem ya da sıcak bej paspartular — asla parlak beyaz. Paspartu derinliği cömerttir (5–8 cm); bu da işçiliğin ve yaşın işaretidir.",
      },
      {
        strong: "Renk hikâyesi:",
        rest: " sıcak nötrler, soluk altınlar, solmuş sepya, tozlu yeşiller, bordo, lacivert. Doygun ana renkler ve soğuk maviler çağdaş okunur ve havayı bozar.",
      },
    ],
    readsP2:
      "Referans görselin vintage görünüyor ama nedenini koyamıyorsan, önce bu üçüne bak.",
    mixTitle: "Çerçeve karıştırma kuralları — üç doku, fazlası yok",
    mixP1:
      "İnsanların vintage galeri duvarlarında yaptığı tanımlayıcı hata, fazla çerçeve dokusu toplamaktır. Duvar, özenle seçilmiş bir koleksiyon yerine gürültü gibi okunur. Çözüm net bir sınır: tüm kompozisyon boyunca en fazla üç doku.",
    mixP2: "İşe yarayan bir üçlü:",
    mix: [
      {
        strong: "Antika altın (yaldızlı):",
        rest: " baskın doku, en büyük parçalarda kullanılır. Odayı taşır.",
      },
      {
        strong: "Eskitilmiş koyu ahşap:",
        rest: " destekleyici doku, orta parçalarda kullanılır. Altını yere bağlar.",
      },
      {
        strong: "Kırık beyaz boyalı (dökülmüş):",
        rest: " vurgu dokusu, en küçük parçalarda kullanılır. Kompozisyonu hafifletir ve yoğunluğu kırar.",
      },
    ],
    mixP3:
      "Çerçevelerin kabaca %50'si baskın dokuyu, %30'u destekleyiciyi ve %20'si vurguyu taşır. Tek tek parçaları değiştirsen bile bu oranı koru.",
    mixP4:
      "Her dokunun içinde profilleri serbestçe karıştır — oymalı yaldızın yanına düz yaldız, sade koyu ahşabın yanına derin kabartmalı koyu ahşap. Tek dokunun içindeki çeşitlilik koleksiyon gibi okunur; dokular arası çeşitlilik kaos gibi okunur.",
    matTitle: "Birleştirici olarak paspartu derinliği",
    matP1:
      "Vintage bir galeri duvarını bir araya getirmenin en hızlı yolu, çerçeveli her parçaya derin bir paspartu vermektir — 5–8 cm genişlikte, kırık beyaz ya da sıcak krem. Paspartu aynı anda üç iş yapar.",
    mat: [
      "Küçük parçaları görsel olarak büyütür; böylece çapaların yanında kendilerini tutarlar.",
      "Her parçanın çevresinde sürekli, kırık beyaz bir kenar oluşturur; gözün bunu birbirine uymayan çerçeveler arasında birleştirici bir öğe olarak okur.",
      "İşçiliğin işaretidir. Gerçek hayatta derin paspartular pahalı ve zaman alıcıdır, bu yüzden göz onları “bu özenle seçilmiş” diye okur.",
    ],
    matP2:
      "Çerçeveli her parçada aynı paspartu rengini kullan. Duvar boyunca paspartu renginin değişmesi, birleştirici etkiyi tümüyle bozar.",
    colorTitle: "Renk hikâyesi — parlak değil, sıcak ve soluk",
    colorP1:
      "Renk paleti üçüncü ayaktır. Vintage baskılar, fotoğraflar ve yağlıboyalar ortak bir solgun, hafif sıcak nitelik taşır — yüz yıllık ışık maruziyetinin doğal olarak ürettiği türden bir renk kayması. Vintage çerçevelerdeki modern baskılar, renk paleti uyum sağlamadıkça havayı bozar.",
    colorP2: "İçinde kalınacak palet:",
    color: [
      "Sıcak nötrler: krem, fildişi, yulaf, kemik.",
      "Soluk metaller: donuk altın, pirinç, bakır, bronz.",
      "Solmuş sepya ve sıcak kahveler.",
      "Tozlu yeşiller, solmuş bordo, donuk lacivert, yumuşak kiremit.",
    ],
    colorP3:
      "Kaçın: saf siyah, saf beyaz, elektrik mavisi, fosforlu pembe, yüksek doygunlukta her renk. Bir uyarı işareti: palet 1970'lerin bir renk kartelasında evinde gibi duruyorsa, doğru yerdesin. 2020'lerin bir telefon kılıfında evinde gibi duruyorsa, değilsin.",
    sourceTitle: "Vintage çerçeveler nereden bulunur",
    sourceP1:
      "Hakiki vintage çerçeveler, kabaca maliyet sırasıyla dört güvenilir kaynaktan gelir.",
    source: [
      {
        strong: "Tereke satışları:",
        rest: " en ucuz kaynak. Çerçeveleri toplu alırsın, ihtiyacının çoğunu tek durakta bulursun ve her çerçeve için bir hikâyeyle ayrılırsın.",
      },
      {
        strong: "İkinci el dükkânları:",
        rest: " sabırlı arama gerektirir. Yükseğe asılmış ya da ev gereçleri köşesinin arkasında duran oymalı yaldızlı çerçeveleri ara. Çoğu 5–20 dolar.",
      },
      {
        strong: "Antika pasajları:",
        rest: " seçilmiş, fiyatlandırılmış, daha hızlı. Tezgâha göre çerçeve başına 25–80 dolar bekle.",
      },
      {
        strong: "Etsy / eBay:",
        rest: " en yavaş ama en öngörülebilir olanı. “antika resim çerçevesi” diye filtrele ve en düşük fiyata göre sırala. Kargo, ödenen bedeldir.",
      },
    ],
    sourceP2:
      "Vintage avı senin hobin değilse, IKEA'nın koyu ahşap Knoppäng serisi ve ikinci elden birkaç yaldızlı çerçeve, yarı maliyete ve onda bir zamanda bir vintage duvar yerine geçer.",
    starterTitle: "6 parçalık bir başlangıç havası",
    starterP1:
      "İlk vintage galeri duvarı olarak önermeyi sürdürdüğümüz, altı parçalık belirli bir kompozisyon işte burada. Toplam ~120 cm genişlik × 90 cm yükseklik. Bir konsol masasının ya da alçak bir büfenin üzerinde veya salon tarzı bir kümenin sağ yarısı olarak işe yarar.",
    layouts: [
      {
        name: "01 — Çapa",
        summary: "40×50 cm çerçeveli botanik baskı, antika altın oymalı çerçeve, 7 cm krem paspartu.",
        detail: "Kompozisyonda hafifçe sol alta ortalanmış. Görsel ağırlığı taşır.",
      },
      {
        name: "02 — İkincil",
        summary: "30×40 cm vintage harita (solmuş sepya), eskitilmiş koyu ahşap çerçeve, 5 cm krem paspartu.",
        detail: "Çapanın sağ üstünde. Farklı doku, benzer renk hikâyesi.",
      },
      {
        name: "03 — İkincil",
        summary: "30×40 cm solmuş portre ya da figür etüdü, antika altın düz çerçeve, 5 cm krem paspartu.",
        detail: "Sol üstte, haritayı dengeler. Çapayla aynı doku ailesi, daha sade profil.",
      },
      {
        name: "04 — Dolgu",
        summary: "20×25 cm kurutulmuş çiçek ya da botanik detay, kırık beyaz boyalı çerçeve (dökülmüş), 4 cm krem paspartu.",
        detail: "Sağ altta. Vurgu dokusu buradan girer.",
      },
      {
        name: "05 — Dolgu",
        summary: "20×25 cm vintage kartpostal ya da illüstrasyon, antika altın ince çerçeve, 4 cm krem paspartu.",
        detail: "Sol altta. Alt kenarı yere bağlamak için baskın dokuya geri döner.",
      },
      {
        name: "06 — Dolgu",
        summary: "15×20 cm süs öğesi — küçük çerçeveli ayna, oval yaldızlı çerçeve, paspartusuz.",
        detail: "Kompozisyonun içine sıkıştırılmış, dikdörtgen ritmi kırar. Ayna oda ışığını yakalar, derinlik katar.",
      },
    ],
    mockTitle: "Karar vermeden önce dene",
    mockP1:
      "Vintage galeri duvarları sabrı ödüllendirir, tahmini cezalandırır. Çerçeve profilleri modern çerçevelerden ağırdır, paspartu derinlikleri değişir ve kompozisyonun oturması zaman alır. Çivi deliklerine karar vermeden önce tüm düzeni gerçek ölçekte dene — duvarda kâğıt şablonlar ya da gerçek santimetrelerde önizleyen bir dijital planlayıcı.",
    mockLink: "Ücretsiz tasarlayıcımız",
    mockAfter:
      " duvar ölçülerini ayarlamana, çerçeveli her parçayı yerine sürüklemene ve her parça için çerçeve ile paspartu genişliğini ayarlamana olanak tanır. Tümüyle tarayıcında çalışır, kayıt yok; ve onu, altı çerçeveli bir vintage kümeyi kâğıtta denemek koca bir öğleden sonra aldığı için yaptık.",
    ctaTitle: "Vintage kümeni ekranda planla.",
    ctaBody:
      "Duvar ölçülerini ayarla, çerçeveli her parçayı yerine sürükle, parça başına çerçeve kalınlığını ve paspartu derinliğini belirle ve karar vermeden önce gerçek santimetrelerde önizle.",
    ctaButton: "Galeri duvarı tasarlayıcısını aç",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceTitle: "Vintage duvarını bir tasarımcı mı planlasın?",
    serviceBody:
      "Vintage duvarlar dikkatli çerçeve karışımı ve sıkı aralık matematiği ister. Baskıları gönder; iki düzen tasarlar, ölçülü bir asma kılavuzu PDF'i ve markadan bağımsız bir çerçeve listesi sunarız.",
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
        href: "/ideas/staircase-gallery-wall",
        eyebrow: "Merdiven",
        title: "Eğim matematiği, aralık ve çıkışlı düzenler",
      },
    ],
    publishedLine: (d) => `Yayınlandı ${d}. Güncellendi ${d}.`,
    faq: [
      {
        question: "Bir galeri duvarını hangi çerçeveler vintage gösterir?",
        answer:
          "Vintage sinyalini üç çerçeve dokusu taşır: sıcak metalikler (antika altın, parlatılmış pirinç, eskitilmiş kahve), eskitilmiş ahşap ve dökülmüş boya. Modern mat siyah ya da krom çerçeveler büyüyü bir anda bozar. Paspartu işçiliği de önemlidir — cömert derinlikte (5–8 cm) kırık beyaz, krem ya da sıcak bej paspartular, parlak beyaz paspartuların yapamadığı biçimde işçiliğin ve yaşın işaretini verir.",
      },
      {
        question: "Vintage çerçeve dokularını kaotik göstermeden nasıl karıştırırım?",
        answer:
          "Tüm duvar boyunca en fazla üç dokuda kal: parçaların kabaca %50'sinde baskın bir doku (genellikle antika altın), %30'unda destekleyici bir doku (eskitilmiş koyu ahşap) ve %20'sinde vurgu dokusu (çoğu zaman dökülmüş, kırık beyaz boyalı). Her dokunun içinde profilleri serbestçe karıştır — oymalı yaldızın yanına düz yaldız, sade koyu ahşabın yanına derin kabartmalı koyu ahşap. Tek dokunun içindeki çeşitlilik koleksiyon gibi okunur; dokular arası çeşitlilik kaos gibi okunur.",
      },
      {
        question: "Vintage bir galeri duvarı için hangi paspartu rengini kullanmalıyım?",
        answer:
          "Kırık beyaz, krem ya da sıcak bej — asla parlak beyaz. Çerçeveli her parçada aynı renk. Paspartu derinliği cömert olmalı (5–8 cm); bu da işçiliğin ve yaşın işaretidir. Gözün her parçanın çevresinde gördüğü sürekli, kırık beyaz kenar, birbirine uymayan çerçevelerden oluşan bir duvarı tek bir kompozisyonda birleştiren şeydir.",
      },
      {
        question: "Hakiki vintage çerçeveleri nereden bulabilirim?",
        answer:
          "En ucuz kaynak tereke satışlarıdır — çerçeveleri toplu alır ve ihtiyacının çoğuyla tek durakta ayrılırsın. İkinci el dükkânları sabır ister ama 5–20 dolarlık oymalı yaldızlı çerçeveler verir. Antika pasajları seçilmiş ve fiyatlandırılmıştır (çerçeve başına 25–80 dolar). Etsy ve eBay en yavaş ama en öngörülebilir olanlardır. Av senin hobin değilse, IKEA'nın koyu ahşap Knoppäng serisi ve ikinci elden birkaç yaldızlı çerçeve, yarı maliyete vintage yerine geçer.",
      },
      {
        question: "Bir galeri duvarını kaç vintage çerçeve oluşturur?",
        answer:
          "Başlangıç vintage kümesi için tatlı nokta altıdır. Bir büyük çapa (40×50 cm), iki orta ikincil (30×40) ve üç küçük dolgu (15–25 cm), duvarı boğmadan kurgulu hissettirecek kadar çeşitlilik verir. On parçanın üzerindeki her şey özgüven ve bilinçli, salon tarzı bir yaklaşım ister.",
      },
      {
        question: "Vintage bir galeri duvarında vintage ve modern sanatı karıştırabilir miyim?",
        answer:
          "Evet, renk paleti sıcak ve soluk kaldığı sürece. Vintage sinyalini çerçeveler taşır; içlerindeki sanat modern olabilir. Kısıt palettedir: sıcak nötrler, soluk altınlar, tozlu yeşiller, solmuş sepya, yumuşak bordo. Doygun ana renkler ve elektrik mavileri, hangi çerçevede otururlarsa otursunlar çağdaş okunur ve vintage havayı bozar.",
      },
    ],
  },
};

export default async function VintagePage({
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
    image: `${SITE_URL}/seo/vintage-gallery-wall.jpg`,
  };

  const breadcrumbItems = [
    { name: locale === "tr" ? "Ana Sayfa" : "Home", href: localePath(locale, "/") },
    { name: locale === "tr" ? "Stiller" : "Styles", href: localePath(locale, PATH) },
    { name: locale === "tr" ? "Vintage galeri duvarı" : "Vintage gallery wall" },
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
                src="/seo/vintage-gallery-wall.jpg"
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

            <Section title={c.readsTitle}>
              <p>{c.readsP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.reads.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
              <p className="mt-3">{c.readsP2}</p>
            </Section>

            <Section title={c.mixTitle}>
              <p>{c.mixP1}</p>
              <p className="mt-3">{c.mixP2}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.mix.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
              <p className="mt-3">{c.mixP3}</p>
              <p className="mt-3">{c.mixP4}</p>
            </Section>

            <Section title={c.matTitle}>
              <p>{c.matP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.mat.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="mt-3">{c.matP2}</p>
            </Section>

            <Section title={c.colorTitle}>
              <p>{c.colorP1}</p>
              <p className="mt-3">{c.colorP2}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.color.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="mt-3">{c.colorP3}</p>
            </Section>

            <Section title={c.sourceTitle}>
              <p>{c.sourceP1}</p>
              <ul className="mt-3 list-disc pl-5 space-y-2">
                {c.source.map((item, i) => (
                  <li key={i}>
                    <strong className="font-semibold text-text">
                      {item.strong}
                    </strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
              <p className="mt-3">{c.sourceP2}</p>
            </Section>

            <Section title={c.starterTitle}>
              <p>{c.starterP1}</p>

              {c.layouts.map((l, i) => (
                <Layout
                  key={i}
                  name={l.name}
                  summary={l.summary}
                  detail={l.detail}
                />
              ))}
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
