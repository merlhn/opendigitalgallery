// Ready wall layouts: each is a page under /app/sablon and a starting
// point in the designer (/app?sablon=slug opens it as empty frames).
// Every piece is a print size we sell in the frame we sell, so the outer
// measures and the totals on the page are what arrives at the door.

import { DEFAULT_FRAME_HEX, FRAME_MOULDING_CM } from "./frames";
import { PRINT_PRICES, framedPrice, printSizeCm, type PrintSizeCode } from "./printPrices";
import type { WallItem, WallSize } from "./types";

export const TEMPLATE_WALL: WallSize = { width: 400, height: 250 };

/** A frame on the wall: outer rectangle in cm, measured from the layout's top-left. */
export type TemplatePiece = { code: PrintSizeCode; landscape: boolean; x: number; y: number; w: number; h: number };

export type WallTemplate = {
  slug: string;
  /** Short name for lists. */
  name: string;
  /** The h1. */
  title: string;
  /** ≤ 60 characters without the brand. */
  metaTitle: string;
  /** ≤ 160 characters. */
  description: string;
  lead: string;
  /** Where it fits and how to hang it. */
  body: string[];
  /** Hanging plan: hook spacing, heights and variations. Every number follows
      from the layout's pieces and the rules in lib/guides.ts. */
  guide: string[];
  /** Gap between frames, cm. */
  gap: number;
  pieces: TemplatePiece[];
  /** Listing to pick posters from. */
  posters: { href: string; label: string };
};

const outer = (code: PrintSizeCode, landscape = false) => {
  const { short, long } = printSizeCm(code);
  const w = (landscape ? long : short) + 2 * FRAME_MOULDING_CM;
  const h = (landscape ? short : long) + 2 * FRAME_MOULDING_CM;
  return { w, h };
};

function row(code: PrintSizeCode, count: number, gap: number): TemplatePiece[] {
  const { w, h } = outer(code);
  return Array.from({ length: count }, (_, i) => ({ code, landscape: false, x: i * (w + gap), y: 0, w, h }));
}

function grid(code: PrintSizeCode, cols: number, rows: number, gap: number): TemplatePiece[] {
  const { w, h } = outer(code);
  return Array.from({ length: cols * rows }, (_, i) => ({
    code,
    landscape: false,
    x: (i % cols) * (w + gap),
    y: Math.floor(i / cols) * (h + gap),
    w,
    h,
  }));
}

// One 60 × 90 with two 30 × 40 stacked beside it: 92 cm = 42 + 8 + 42.
function anchorAndPair(gap: number): TemplatePiece[] {
  const big = outer("60x90");
  const small = outer("30x40");
  return [
    { code: "60x90", landscape: false, x: 0, y: 0, ...big },
    { code: "30x40", landscape: false, x: big.w + gap, y: 0, ...small },
    { code: "30x40", landscape: false, x: big.w + gap, y: small.h + gap, ...small },
  ];
}

export const WALL_TEMPLATES: readonly WallTemplate[] = [
  {
    slug: "uclu-50x70",
    name: "Üçleme, 50 × 70",
    title: "Kanepe üstü üçleme: üç 50 × 70 cm poster",
    metaTitle: "Üçlü tablo düzeni · kanepe üstü üç 50 × 70 cm poster",
    description:
      "Üç 50 × 70 cm posterle kanepe üstü üçleme: 8 cm aralık, 172 cm genişlik, asma yüksekliği ve fiyatı. Düzeni ücretsiz tasarlayıcıda kendi duvarında aç.",
    lead:
      "Aynı boyda üç poster, tek sıra, eşit aralık. Galeri duvarının en çok kullanılan ve en zor bozulan düzeni; bir seriyi, bir sanatçıyı ya da aynı renk ailesinden üç işi göstermek için.",
    body: [
      "172 cm genişlik 230 ile 260 cm arasındaki üçlü ve köşe kanepeler için doğru ölçü; daha kısa kanepede aynı düzeni 40 × 50 boyuyla kur, 8 cm aralıkla 142 cm eder. Alt kenarlar kanepe sırtının 15 ile 25 cm üstünde dursun, üç çerçevenin orta çizgisi aynı yükseklikte olsun.",
      "Asarken ortadaki çerçeveden başla: onu kanepenin ortasına hizala, sonra 8 cm'lik bir karton şeritle sağdaki ve soldaki çerçevenin yerini işaretle.",
    ],
    guide: [
      "Düzen çerçeveleriyle birlikte 172 cm genişlik, 72 cm yükseklik ister. Kapı, pencere ve priz gibi sabit noktalara iki yanda en az 10 cm bırakırsan duvarda 192 cm'lik boş bir alan yeter.",
      "Çerçevelerin dış genişliği 52 cm, aralık 8 cm olduğu için kancalar arasında tam 60 cm vardır. Kanepenin ortasını duvarda işaretle, sağına ve soluna 60'ar santim ölç; üç kancanın yatay yeri hazır. Yükseklik için kanepe sırtından başla: sırt yerden 85 cm ise ve 20 cm boşluk bırakırsan alt kenar 105, üst kenar 177 cm'ye gelir.",
      "Önünde mobilya olmayan bir duvarda düzenin merkezini yerden 145 ile 150 cm'ye koy. 150 cm'de alt kenar 114, üst kenar 186 cm olur.",
      "Yatak başında önce yatağın genişliğine bak. 172 cm, 180 cm'lik yatağın neredeyse tamamını kaplar ve ağır durur; orada üç 40 × 50 ya da iki 50 × 70 daha dengeli. Sıralamada en koyu ya da en dolu posteri ortaya al, iki yanına daha sade olanları yerleştir.",
    ],
    gap: 8,
    pieces: row("50x70", 3, 8),
    posters: { href: "/posters/c/50x70-poster", label: "50 × 70 cm posterler" },
  },
  {
    slug: "ikili-60x90",
    name: "İkili, 60 × 90",
    title: "Yan yana iki büyük poster: iki 60 × 90 cm",
    metaTitle: "İkili tablo düzeni · yan yana iki 60 × 90 cm poster",
    description:
      "Yan yana iki 60 × 90 cm poster: 10 cm aralık, 134 cm genişlik, kanepe ve yatak başı için ölçüler ve fiyat. Düzeni ücretsiz tasarlayıcıda dene.",
    lead:
      "İki büyük parça, aralarında 10 cm. Az parçayla büyük duvarı dolduran sakin düzen; birbirinin devamı olan iki iş ya da aynı sanatçının iki tablosu için.",
    body: [
      "134 cm genişlik 200 cm'lik kanepenin tam üçte ikisidir; 160 ve 180 cm'lik çift kişilik yatağın başlığı üstünde de oturur. Büyük parçalarda aralığı dar tutma: 10 cm iki posteri bir çift olarak gösterir, 5 cm birbirine yapıştırır.",
      "60 × 90 çerçeveyi hangi duvarda olursa olsun dübelle as. Her posterin 60 × 90 boyu yok; bu boya çıkan posterleri aşağıdaki listede bulursun.",
    ],
    guide: [
      "İki çerçevenin her biri dıştan 62 × 92 cm; 10 cm aralıkla düzen 134 cm genişlik, 92 cm yükseklik kaplar. Kancalar arası 72 cm'dir: mobilyanın ortasını işaretle, 36 cm sağına ve 36 cm soluna birer kanca gelecek.",
      "Bu düzende asıl sınır yüksekliktir. Sırtı 85 cm olan bir kanepenin 20 cm üstünden başlarsan üst kenar 197 cm'ye çıkar, rahat bir yükseklik. 110 cm'lik yatak başlığının 15 cm üstünden başladığında ise üst kenar 217 cm olur; 240 cm tavanda yukarıda 23 cm kalır. Başlığın daha yüksekse iki 50 × 70 ile kur, düzen 20 cm kısalır.",
      "Yemek masasının arkasında 200 cm'lik bir masa bu genişliği taşır. Boş bir koridor duvarında merkezi yerden 150 cm'ye al; çerçeveler 104 ile 196 cm arasında durur.",
      "İki poster yan yana geldiğinde göz hemen karşılaştırır. Ufuk çizgisi, boşluk oranı ya da zemin rengi yakın iki iş seç. İki kancanın yüksekliğini aynı su terazisi çizgisinden al; bu boyda yarım santimlik fark bile üst kenarda görünür.",
    ],
    gap: 10,
    pieces: row("60x90", 2, 10),
    posters: { href: "/posters/c/60x90-poster", label: "60 × 90 cm posterler" },
  },
  {
    slug: "izgara-alti-30x40",
    name: "Altılı ızgara, 30 × 40",
    title: "Altılı ızgara: iki sıra, altı 30 × 40 cm poster",
    metaTitle: "Altılı tablo düzeni · iki sıra altı 30 × 40 cm poster",
    description:
      "Altı 30 × 40 cm posterle iki sıralı ızgara: 6 cm aralık, 108 × 90 cm, hizalama ipuçları ve fiyat. Düzeni ücretsiz tasarlayıcıda kendi duvarında aç.",
    lead:
      "Üçer posterlik iki sıra, satırlar ve sütunlar hizalı. En çok poster gösteren ve en düzenli duran düzen; bir koleksiyonu, altı film afişini ya da bir illüstrasyon serisini tek blokta toplar.",
    body: [
      "108 × 90 cm'lik blok iki kişilik kanepenin, konsolun ya da çalışma masasının üstüne sığar. Izgarada 1 cm'lik kayma göze batar; bu yüzden kâğıt şablonla çalış ve her sırayı su terazisiyle kontrol et.",
      "Altı posterin ortak bir yanı olsun: aynı sanatçı, aynı dönem ya da aynı renk. Çerçeveleri tek renkte tut; ızgarayı ızgara yapan şey tekrar eden çerçevedir.",
    ],
    guide: [
      "Altı çerçevenin her biri dıştan 32 × 42 cm. 6 cm aralıkla kancalar yatayda 38, dikeyde 48 cm arayla dizilir. Üst sıranın ortasındaki kancayı mobilyanın ortasına hizala; diğer beşinin yerini bu iki ölçüyle duvarda işaretle.",
      "160 cm'lik iki kişilik kanepede 108 cm genişlik üçte iki oranını tutturur. Kanepe sırtı 85 cm ise 20 cm boşlukla blok 105 cm'den başlar, 195 cm'de biter ve merkezi 150 cm'ye, göz hizasına denk gelir. Üçlü kanepede bu ızgara dar kalır; orada üçleme ya da ikili düzen daha uygun.",
      "Duvarın dar ama yüksekse aynı altı posteri ikişerden üç sıraya çevir: blok 70 cm genişliğe, 138 cm yüksekliğe geçer. Kapı yanı ve iki pencere arası için işe yarar.",
      "Posterleri yerleştirirken koyu olanları aynı sıraya toplama, çapraz dağıt. Altısını önce yerde iki sıra halinde diz ve yukarıdan fotoğrafını çek; hangi köşenin ağır kaldığını fotoğrafta daha kolay görürsün. Çerçevelerin arkasına, alt köşelere birer keçe tampon yapıştır; ızgara zamanla kaymaz.",
    ],
    gap: 6,
    pieces: grid("30x40", 3, 2, 6),
    posters: { href: "/posters/c/30x40-poster", label: "30 × 40 cm posterler" },
  },
  {
    slug: "izgara-dort-40x50",
    name: "Dörtlü ızgara, 40 × 50",
    title: "Dörtlü ızgara: 2 × 2 dört 40 × 50 cm poster",
    metaTitle: "Dörtlü tablo düzeni · 2 × 2 dört 40 × 50 cm poster",
    description:
      "Dört 40 × 50 cm posterle 2 × 2 ızgara: 6 cm aralık, 90 × 110 cm, dar duvar ve yemek köşesi için ölçüler ve fiyat. Düzeni ücretsiz tasarlayıcıda dene.",
    lead:
      "İki sıra, ikişer poster; neredeyse kare bir blok. Dört parçalık bir seri için, örneğin bir festivalin dört yılı ya da dört mevsim.",
    body: [
      "90 × 110 cm'lik blok genişlikten çok yükseklik ister: yemek masasının yanındaki duvar, koridorun sonu ve iki pencere arasındaki 120 cm'lik duvar için doğru ölçü. Bloğun merkezi yerden 145 ile 150 cm'de olsun.",
      "Önce üst sıranın iki çerçevesini as, sonra 6 cm'lik karton şeritle alt sıranın yerini işaretle.",
    ],
    guide: [
      "Dört çerçevenin dış ölçüsü 42 × 52 cm. 6 cm aralıkla kancalar yatayda 48, dikeyde 58 cm arayla gelir; dört nokta küçük bir dikdörtgen çizer. Duvara önce bu dikdörtgeni kurşun kalemle işaretlersen posterleri asarken yeniden ölçmezsin.",
      "Boş bir duvarda merkezi 150 cm'ye koyduğunda blok 95 cm'den başlar, 205 cm'de biter. Yemek köşesinde insanlar oturarak baktığı için merkez 135 cm'ye inebilir. Masa duvara dayalıysa alt kenara dikkat et: 75 cm'lik masanın 15 cm üstü 90 cm eder, bu durumda merkez 145 cm'de kalır.",
      "Koridorun sonundaki duvar en az 110 cm genişlikteyse blok iki yanında 10'ar santim boşlukla oturur. Uzun bir kanepenin üstünde ise 90 cm az gelir; 200 cm ve üstü kanepelerde üçleme ya da yan yana iki büyük poster seç.",
      "Dört poster bir yıl sırası ya da seri numarası taşıyorsa sol üstten başlayıp satır satır sırala. Sıra yoksa renge göre yerleştir: birbirine en yakın iki posteri çapraz köşelere koy, blok her yönden dengeli görünür.",
    ],
    gap: 6,
    pieces: grid("40x50", 2, 2, 6),
    posters: { href: "/posters/c/festival-afisleri", label: "Festival afişleri" },
  },
  {
    slug: "buyuk-ve-ikili",
    name: "Bir büyük, iki küçük",
    title: "Bir büyük, iki küçük: 60 × 90 cm ve iki 30 × 40 cm",
    metaTitle: "Asimetrik tablo düzeni · bir 60 × 90, iki 30 × 40 cm",
    description:
      "Bir 60 × 90 cm poster ve yanında üst üste iki 30 × 40 cm: 8 cm aralık, 102 × 92 cm asimetrik düzen, ölçüler ve fiyat. Ücretsiz tasarlayıcıda dene.",
    lead:
      "Solda tek büyük poster, sağında üst üste iki küçük. İki küçük çerçeve ve aralarındaki 8 cm tam büyük çerçevenin boyu kadardır; dış sınır düzgün bir dikdörtgen olduğu için karışık boylar düzenli okunur.",
    body: [
      "102 × 92 cm'lik blok iki kişilik kanepe, komodin ya da giriş konsolu üstüne oturur. Büyük parçaya en sevdiğin işi koy; küçükler onu tamamlasın: aynı sanatçının iki küçük işi ya da büyük posterdeki bir rengi tekrar eden iki poster.",
      "Düzeni ayna gibi çevirip büyük parçayı sağa da alabilirsin; büyük parça odanın boş tarafına, küçükler mobilyanın kalabalık tarafına baksın.",
    ],
    guide: [
      "Büyük çerçeve dıştan 62 × 92, küçükler 32 × 42 cm. Üç parça 8 cm aralıkla 102 × 92 cm'lik bir dikdörtgeni doldurur; üst ve alt kenarlar iki sütunda da aynı hizadadır.",
      "Bloğu mobilyaya ortalarken büyük posteri ortalama, dikdörtgenin tamamını ortala. Mobilyanın ortasını işaretle: büyük çerçevenin kancası bu noktanın 20 cm soluna, küçüklerin kancaları 35 cm sağına gelir. Küçük çerçevelerin merkezleri arasında 50 cm vardır; biri büyük çerçevenin merkezinden 25 cm yukarıda, diğeri 25 cm aşağıdadır.",
      "80 cm'lik bir giriş konsolunun 20 cm üstünden başlarsan blok 100 ile 192 cm arasında durur, merkezi 146 cm olur. Kanepe üstünde 102 cm genişlik 150 ile 160 cm arasındaki iki kişilik modellere uyar. Daha uzun bir kanepede sol tarafa da iki küçük poster ekle: toplam genişlik 142 cm'ye çıkar ve düzen simetrik hale gelir.",
      "Asmaya büyük parçadan başla, dübel kullan. Ardından üstteki küçüğü büyük çerçevenin üst kenarına, alttakini alt kenarına hizala; aradaki 8 cm kendiliğinden çıkar.",
    ],
    gap: 8,
    pieces: anchorAndPair(8),
    posters: { href: "/posters/c/salon", label: "Salon için posterler" },
  },
  {
    slug: "koridor-besli-30x40",
    name: "Koridor beşlisi, 30 × 40",
    title: "Koridor beşlisi: tek sıra beş 30 × 40 cm poster",
    metaTitle: "Koridor tablo düzeni · tek sıra beş 30 × 40 cm poster",
    description:
      "Beş 30 × 40 cm posterle koridor düzeni: 8 cm aralık, 192 cm uzunluk, asma yüksekliği ve fiyat. Düzeni ücretsiz tasarlayıcıda kendi duvarında aç.",
    lead:
      "Aynı boyda beş poster, tek sıra. Uzun ve dar duvarlar için: koridor, merdiven sahanlığı, uzun bir konsolun ya da kitaplığın üstü.",
    body: [
      "192 cm'lik sıra 2,5 metrelik bir koridor duvarını iki ucunda pay bırakarak doldurur. Koridorda posterlere yakından bakılır; 30 × 40 burada yeterince büyüktür ve dar geçişte omuza çarpmaz. Orta çizgiyi 150 cm'ye koy ve beş çerçevede de aynı tut.",
      "Duvar daha uzunsa aralığı açma, parça ekle: yedi poster aynı aralıkla 272 cm eder.",
    ],
    guide: [
      "Beş çerçeve 8 cm aralıkla 192 cm uzunlukta, 42 cm yükseklikte ince bir şerit oluşturur. Çerçevenin dış genişliği 32 cm olduğu için kancalar 40 cm arayla gelir. 250 cm'lik bir duvarda iki uçta 29'ar santim kalır; ilk kanca duvarın kenarından 45 cm içeride olur.",
      "Merkez çizgisi yerden 150 cm olduğunda posterler 129 ile 171 cm arasında durur. Kancanın yüksekliğini bulmak için 150'ye çerçeve boyunun yarısını, 21 cm'yi ekle, sonra üst kenarla askı aparatı arasındaki mesafeyi çıkar. Aparat 5 cm aşağıdaysa beş kanca da 166 cm'ye çakılır. Çizgiyi zeminden her noktada ayrı ölçmek yerine su terazisiyle uzat; eski evlerde zemin düz olmayabilir.",
      "Duvarın 2 metreyse dört posterle kur, 152 cm yer kaplar. Merdiven boyunca asacaksan sıra basamakları izlesin: her çerçevenin merkezi bir öncekinden aynı miktar yüksekte olsun.",
      "Beş poster yürürken sırayla görülür, bu yüzden dizinin bir yönü olabilir: gezdiğin şehirler, bir yönetmenin filmleri ya da açıktan koyuya giden renkler. Koridor az ışık alıyorsa açık zeminli posterler daha rahat seçilir.",
    ],
    gap: 8,
    pieces: row("30x40", 5, 8),
    posters: { href: "/posters/c/30x40-poster", label: "30 × 40 cm posterler" },
  },
];

export const getWallTemplate = (slug: string) => WALL_TEMPLATES.find((t) => t.slug === slug);

/** Outer width and height of the whole layout, cm. */
export function templateSize(t: WallTemplate) {
  return {
    w: Math.max(...t.pieces.map((p) => p.x + p.w)),
    h: Math.max(...t.pieces.map((p) => p.y + p.h)),
  };
}

/** Pieces grouped by print size, largest first, with the two totals. */
export function templateTotals(t: WallTemplate) {
  const counts = new Map<PrintSizeCode, number>();
  for (const p of t.pieces) counts.set(p.code, (counts.get(p.code) ?? 0) + 1);
  const sizes = [...counts].sort((a, b) => PRINT_PRICES[b[0]] - PRINT_PRICES[a[0]]).map(([code, count]) => ({ code, count }));
  return {
    sizes,
    print: sizes.reduce((sum, s) => sum + s.count * PRINT_PRICES[s.code], 0),
    framed: sizes.reduce((sum, s) => sum + s.count * framedPrice(s.code), 0),
  };
}

/** The layout as empty frames, centred on the designer's default wall. */
export function templateItems(t: WallTemplate): Array<Omit<WallItem, "id">> {
  const { w, h } = templateSize(t);
  const ox = (TEMPLATE_WALL.width - w) / 2;
  const oy = (TEMPLATE_WALL.height - h) / 2;
  return t.pieces.map((p) => ({
    x: ox + p.x + FRAME_MOULDING_CM,
    y: oy + p.y + FRAME_MOULDING_CM,
    width: p.w - 2 * FRAME_MOULDING_CM,
    height: p.h - 2 * FRAME_MOULDING_CM,
    rotation: 0,
    frameColor: DEFAULT_FRAME_HEX,
    frameWidth: FRAME_MOULDING_CM,
  }));
}
