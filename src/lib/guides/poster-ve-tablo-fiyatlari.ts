import type { Guide } from "../guides";
import { BUNDLE_MAX, BUNDLE_MIN, BUNDLE_TIERS, bundleLinePrice, bundlePercent } from "../bundle";
import { FRAME_PRICE_FROM, FRAME_SIZES, priceLabel, sizeLabel } from "../frames";
import { DIGITAL_PRICE, PRINT_PRICES, framedPrice, printSizeCm, type PrintSizeCode } from "../printPrices";

// Every amount on this page is read from the price files, so the guide
// follows a price change by itself. Keep the wording free of comparisons
// that only hold at today's prices.

const CODES = Object.keys(PRINT_PRICES) as PrintSizeCode[];
const FIRST = CODES[0];
const LAST = CODES[CODES.length - 1];

const size = (code: PrintSizeCode) => {
  const { short, long } = printSizeCm(code);
  return `${short} × ${long} cm`;
};

// The worked example: three 50 × 70 posters bought as a set.
const SET_COUNT = 3;
const SET_CODE: PrintSizeCode = "50x70";
const setPercent = bundlePercent(SET_COUNT);
const setPrint = bundleLinePrice({ type: "print", size: SET_CODE }, setPercent);
const setFramed = bundleLinePrice({ type: "framed", size: SET_CODE }, setPercent);
const times = (tl: number) => priceLabel(tl * SET_COUNT);

export const guide: Guide = {
  slug: "poster-ve-tablo-fiyatlari",
  name: "Poster ve tablo fiyatları",
  title: "Poster ve çerçeveli tablo fiyatları",
  metaTitle: "Tablo fiyatları ve poster fiyatları · boyuta göre liste",
  description: `Poster fiyatları ${priceLabel(PRINT_PRICES[FIRST])}, çerçeveli tablo fiyatları ${priceLabel(framedPrice(FIRST))} ile başlar. Boyut boyut liste, çerçeve, dijital dosya ve set indirimi.`,
  teaser:
    "Aynı poster baskı, çerçeveli tablo ve dijital dosya olarak ne tutar? Beş boyutun fiyatını, yalnızca çerçevenin fiyatını ve üç posterlik bir sette ödeyeceğin tutarı tek sayfada görüyorsun.",
  lead:
    "Bir posterin fiyatını iki seçim belirler: boyutu ve çerçeveli olup olmadığı. Bu sayfada bütün boyutların baskı ve çerçeveli fiyatını, çerçevenin tek başına fiyatını ve set indirimini bulursun. Böylece duvarına ne ayıracağını sepete hiçbir şey eklemeden hesaplarsın.",
  cover: "negroni",
  photo: {
    file: "rehber/poster-ve-tablo-fiyatlari.webp",
    aspect: "3/2",
    alt: "Duvara yaslanmış, küçükten büyüğe sıralanmış beş çerçeveli poster",
    brief: "Beş baskı boyutumuzun çerçeveli hali, küçükten büyüğe yan yana, boş bir duvarın önünde yerde; boy farkı net görünsün, fiyat etiketi olmasın.",
  },
  published: "2026-12-19",
  blocks: [
    {
      heading: "Poster fiyatları ne kadar?",
      paragraphs: [
        `Çerçevesiz poster baskısı ${size(FIRST)} boyunda ${priceLabel(PRINT_PRICES[FIRST])}, en büyük boyumuz ${size(LAST)} için ${priceLabel(PRINT_PRICES[LAST])}. Fiyat posterin konusuna ya da sanatçısına göre değişmez; aynı boydaki bütün posterler aynı fiyattır. Baskılar 300 gram mat kuşe kâğıda, seçtiğin boyutta siparişine özel yapılır.`,
        "Her poster her boyda basılmaz, çünkü bazı kaynak dosyalar büyük baskıya yetmez. Posterin sayfasında yalnızca net basılan boyları görürsün; boyu seçtiğinde fiyat da değişir.",
      ],
      points: CODES.map((c) => `${size(c)} · baskı ${priceLabel(PRINT_PRICES[c])}`),
    },
    {
      heading: "Çerçeveli tablo fiyatları ne kadar?",
      paragraphs: [
        `Çerçeveli tablo fiyatı, baskı ile aynı boydaki ahşap çerçevenin toplamıdır. ${size(FIRST)} çerçeveli tablo ${priceLabel(framedPrice(FIRST))}, ${size(LAST)} çerçeveli tablo ${priceLabel(framedPrice(LAST))} tutar. Meşe, ceviz, huş ve siyah aynı fiyattır; rengi bütçeni düşünmeden, odana göre seçebilirsin. Poster çerçevesine yerleştirilmiş olarak gelir.`,
        "Çerçevenin önünde şeffaf koruma paneli, arkasında askı aparatı bulunur. Bunlar için ayrıca ücret ödemezsin; eve gelince duvara bir kanca takman yeter.",
      ],
      points: CODES.map((c) => `${size(c)} · baskı ${priceLabel(PRINT_PRICES[c])} · çerçeveli ${priceLabel(framedPrice(c))}`),
    },
    {
      heading: "Yalnızca çerçeve almak ne tutar?",
      paragraphs: [
        `Elinde bir poster ya da fotoğraf varsa çerçeveyi tek başına alabilirsin; fiyat ${priceLabel(FRAME_PRICE_FROM)} ile başlar ve boyuta göre artar. Dört rengin fiyatı aynıdır. Tek başına satılan çerçeve beyaz paspartusuyla gelir. Paspartuyla kullanırsan içine bir boy küçük baskı girer, bu yüzden önce elindeki baskıyı ölç.`,
      ],
      points: FRAME_SIZES.map((s) => `${sizeLabel(s)} çerçeve · ${priceLabel(s.price)} · paspartuyla ${s.mat.w} × ${s.mat.h} cm baskı için`),
    },
    {
      heading: "Dijital dosya ne kadar?",
      paragraphs: [
        `Posterin dijital dosyası ${priceLabel(DIGITAL_PRICE)} ve bu fiyat bütün posterlerde aynıdır. Yüksek çözünürlüklü dosya e-postana gönderilir, baskısını istediğin boyutta kendin yaptırırsın. Bütçeni hesaplarken baskıcının ücretini, kâğıdı ve istersen çerçeveyi de ekle; toplamı yukarıdaki baskı ve çerçeveli fiyatlarla karşılaştırdıktan sonra karar ver.`,
      ],
    },
    {
      heading: "Set alınca ne kadar indirim olur?",
      paragraphs: [
        `Poster seti sayfasında ${BUNDLE_MIN} ile ${BUNDLE_MAX} arasında poster seçersin, adet arttıkça indirim büyür. İndirim baskıya ve dijital dosyaya uygulanır, çerçevenin fiyatı aynı kalır. Posterlerin aynı boyda olması gerekmez. Örneğin üç adet ${size(SET_CODE)} baskı tek tek ${times(setPrint.list)} tutar; set olarak ${times(setPrint.now)} ödersin.`,
        `Aynı üç posteri çerçeveli alırsan liste toplamı ${times(setFramed.list)}, set toplamı ${times(setFramed.now)} olur. Aradaki fark iki durumda da aynıdır: ${times(setPrint.list - setPrint.now)}. Çünkü indirim yalnızca baskı payından düşer.`,
      ],
      points: BUNDLE_TIERS.map((t) => `${t.size} poster · baskı ve dijital fiyatında %${t.percent} indirim`),
    },
    {
      heading: "Kargo ve ödeme fiyata ne ekler?",
      paragraphs: [
        "Kargo ücretsizdir; sayfada gördüğün fiyata ayrıca gönderim bedeli eklenmez. Sitede online ödeme yok: ürünleri sepete eklersin, siparişin tek mesaj olarak WhatsApp'ta açılır ve ödemeyi orada konuşuruz. Sepetteki toplamı mesajı göndermeden önce görürsün; adedi değiştirebilir, ürünü çıkarıp başka bir boyla yeniden ekleyebilirsin. Kargoda kırılan ya da kaybolan ürünün yenisini göndeririz.",
        "Siparişe özel üretim yaptığımız için iade almıyoruz. Bu yüzden boyutu ve çerçeve rengini önce ücretsiz duvar tasarlayıcıda dene; duvarının ölçüsünü girince her boyun ne kadar yer kapladığını görürsün.",
      ],
    },
    {
      heading: "Bütçene göre nasıl seçersin?",
      paragraphs: [
        "Önce duvarın kaç santim istediğini bul, sonra o genişliği farklı boylarla kurup toplamları karşılaştır. Fiyatı boyut, parça sayısı ve çerçeve belirler. Bütçen sınırlıysa çerçeveyi sonraya bırakabilir, seti baskı olarak alabilirsin. Standart dışı bir ölçü gerekiyorsa özel istek sayfasından yaz; fiyatı ölçüne göre söyleriz.",
        "Aşağıda salonda sık karşılaşılan iki düzenin toplamı var. Duvarda dikey bir çift ile tek parça arasında kalırsan ikisini tasarlayıcıda yan yana aç.",
      ],
      points: [
        `İki ${size("50x70")} · baskı ${priceLabel(PRINT_PRICES["50x70"] * 2)} · çerçeveli ${priceLabel(framedPrice("50x70") * 2)}`,
        `Tek ${size("60x90")} · baskı ${priceLabel(PRINT_PRICES["60x90"])} · çerçeveli ${priceLabel(framedPrice("60x90"))}`,
      ],
    },
  ],
  related: [
    { href: "/posters", label: "Bütün posterler" },
    { href: "/set-olustur", label: "Poster seti oluştur" },
    { href: "/cerceveler", label: "Çerçeveler ve fiyatları" },
    { href: "/ozel-istek", label: "Özel ölçü ve özel istek" },
    { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
  ],
};
