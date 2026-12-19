import type { Guide } from "../guides";
import { priceLabel } from "../frames";
import { DIGITAL_PRICE, PRINT_PRICES, printSizeCm, type PrintSizeCode } from "../printPrices";

// Pixels a print needs: cm / 2.54 × DPI, worked out for our five sizes.
const px = (cm: number, dpi: number) => Math.round((cm / 2.54) * dpi).toLocaleString("tr-TR");

const pixelPoints = (Object.keys(PRINT_PRICES) as PrintSizeCode[]).map((code) => {
  const { short, long } = printSizeCm(code);
  return `${short} × ${long} cm · 300 DPI için ${px(short, 300)} × ${px(long, 300)} piksel · en az (150 DPI) ${px(short, 150)} × ${px(long, 150)} piksel`;
});

export const guide: Guide = {
  slug: "dijital-poster",
  name: "Dijital poster",
  title: "Dijital poster nedir, nasıl bastırılır",
  metaTitle: "Dijital poster nedir, nasıl bastırılır · çözünürlük, boyut",
  description:
    "Dijital poster nedir, dosyayı nasıl alırsın ve nerede bastırırsın? Her baskı boyutu için gereken piksel, kâğıt seçimi ve baskıcıya söylemen gerekenler.",
  teaser:
    "Dosyan 60 × 90 cm basmaya yeter mi, ev yazıcısı ne kadarını basar, fotoğrafçıya ne söylemelisin? Piksel tablosuyla dosyanı hangi boyutta bastırabileceğini kendin hesaplıyorsun.",
  lead:
    "Dijital poster alırsan baskıyı sen yönetirsin: boyutu, kâğıdı ve baskı yerini kendin seçersin. Bu rehber dosyanın ne olduğunu, hangi boyuta kadar net basılacağını ve baskıcıya giderken ne söyleyeceğini anlatıyor.",
  cover: "fun",
  photo: {
    file: "rehber/dijital-poster.webp",
    aspect: "3/2",
    alt: "Masada dizüstü bilgisayar ekranında bir poster, yanında aynı posterin baskısı",
    brief: "Çalışma masasında ekranında bir posterimiz açık dizüstü bilgisayar, yanında aynı posterin kâğıt baskısı ve bir metre; üstten hafif açılı çekim.",
  },
  published: "2026-12-19",
  blocks: [
    {
      heading: "Dijital poster nedir?",
      paragraphs: [
        "Dijital poster, bir posterin baskıya uygun yüksek çözünürlüklü dosyasıdır. Kâğıt ya da çerçeve içermez; dosyayı alır, istediğin boyutta kendin bastırırsın. Ölçüsü pikselle verilir; ne kadar büyük basılabileceğini bu piksel sayısı belirler. Evinin yakınında güvendiğin bir baskıcı varsa ya da listemizde olmayan bir boyut istiyorsan işine yarar.",
        "Baskıyla uğraşmak istemiyorsan aynı posteri kâğıda basılmış ya da çerçeveli olarak da alabilirsin. Bu durumda boyut, kâğıt ve kesim bize kalır.",
      ],
    },
    {
      heading: "Dijital dosyayı bizden nasıl alırsın?",
      paragraphs: [
        `Posterin sayfasında tür olarak Dijital'i seç ve sepete ekle. Fiyat bütün posterlerde aynıdır: ${priceLabel(DIGITAL_PRICE)}. Sepetteki siparişin tek mesaj olarak WhatsApp'ta açılır, ödemeyi aynı sohbette konuşuruz. Yüksek çözünürlüklü dosya e-postana gönderilir. Dosyayı kişisel kullanımın için istediğin boyutta, dilediğin baskıcıda bastırabilirsin.`,
        "Birden fazla dosya alacaksan poster seti sayfasına bak. İki posterden başlayan setlerde indirim dijital dosyaya da uygulanır; sette bir posteri dijital, diğerini baskı olarak seçebilirsin.",
      ],
    },
    {
      heading: "Dosya hangi boyuta kadar net basılır?",
      paragraphs: [
        "Baskıda 300 DPI hedeflenir, yani her 2,54 santimetreye 300 piksel. Büyük posterlere uzaktan bakıldığı için 150 DPI da yeterli olur; bunun altında kenarlar ve yazılar bulanıklaşır. Hesap kolay: posterin santimetre ölçüsünü 2,54'e böl, 300 ile çarp. Çıkan sayı dosyanda varsa o boyut nettir.",
        "Posterin sayfasında Dijital'i seçtiğinde dosyanın piksel ölçüsü yazar; aşağıdaki listeyle karşılaştır. Aynı sayfadaki baskı boyutları da iyi bir ipucudur, çünkü bir boyu yalnızca kaynak dosyası en az 150 DPI verdiğinde listeliyoruz. Dosyanın DPI değerini bir programda yükseltmek yeni ayrıntı eklemez; belirleyici olan piksel sayısıdır.",
      ],
      points: pixelPoints,
    },
    {
      heading: "Dosyanın oranı kâğıda uymazsa ne olur?",
      paragraphs: [
        "Dosya ile kâğıdın en boy oranı farklıysa ya posterin kenarı kesilir ya da kâğıtta beyaz pay kalır. Örneğin 60 × 90 cm oranındaki bir dosya 50 cm genişliğe küçültülünce 75 cm boy ister; 50 × 70 kâğıtta 5 cm fazla gelir. Baskıdan önce hangisini istediğine sen karar ver.",
        "Posterin kenarında yazı ya da imza varsa kesme, beyaz pay bırak. Oranı korumak istersen dosyanın iki kenarını aynı sayıya böl: 60 × 90 oranındaki bir dosya 40 × 60 ve 20 × 30 cm'ye hiç kesilmeden oturur. Çerçeven hazırsa önce onun iç ölçüsünü al, baskıyı ona göre iste.",
        "Beyaz pay bırakacaksan dört kenarda da pay olmasını, karşılıklı kenarların eşit durmasını iste. Kâğıdın yalnızca iki kenarında kalan ince bir şerit kesim hatası gibi görünür; dört yanda en az 3 cm bırakılan pay ise paspartu etkisi verir. Bunun için baskıcıdan görseli biraz küçültüp kâğıda ortalamasını istemen yeter.",
      ],
    },
    {
      heading: "Dijital poster nerede bastırılır?",
      paragraphs: [
        "Boyut ve adet baskı yerini belirler. Fotoğrafçı küçük ve orta boylar için pratiktir, dijital baskı merkezi ya da matbaa 50 × 70 ve üstünü basar. Ev yazıcısı çoğunlukla A4 ile sınırlıdır ve kenarda beyaz boşluk bırakır. Gitmeden önce istediğin boyutu ve kalın mat kâğıdı basıp basmadıklarını sor.",
        "Dosyayı mesajlaşma uygulamasında fotoğraf olarak gönderme; uygulama onu küçültür ve pikselleri kaybedersin. E-posta eki, bulut bağlantısı ya da USB bellek kullan. Ekran ışıklı olduğu için baskı ekrandan bir ton koyu çıkabilir. Büyük boyu bastırmadan önce küçük bir deneme baskısı istersen rengi ucuza görmüş olursun.",
      ],
      points: [
        "Ölçüyü santimetreyle söyle, çıktının yüzde 100 ölçekte olmasını iste",
        "Kesilsin mi, beyaz pay mı kalsın; baştan belirt",
        "Keskinleştirme ve otomatik renk düzeltmesi istemediğini söyle",
      ],
    },
    {
      heading: "Hangi kâğıda bastırmalısın?",
      paragraphs: [
        "Duvara asacağın poster için mat ve kalın bir kâğıt iste; 200 gramın üstü elde tok durur ve çerçevede daha az dalgalanır. Biz kendi baskılarımızda 300 gram mat kuşe kullanıyoruz, aynı sonucu istiyorsan baskıcıya bunu söylemen yeterli. Parlak kâğıt renkleri canlı gösterir ama lambayı ve pencereyi yansıtır.",
        "Evde basacaksan önce yazıcının kılavuzunda en fazla kaç gram kâğıt aldığına bak; birçok ev modeli 300 gramı çekmez. Baskıyı aldıktan sonra yüzeyine dokunmadan kurumaya bırak, sonra çerçevele.",
      ],
    },
    {
      heading: "Dijital mi alsan, basılmış mı?",
      paragraphs: [
        "Farklı bir boyut istiyorsan, baskıcın hazırsa ya da posteri geçici bir yere asacaksan dijital dosya al. Posterin duvara asılmaya hazır gelmesini istiyorsan çerçeveli baskıyı seç. Karar verirken yalnızca dosyanın fiyatına bakma; baskıcının ücretini, kâğıdı ve çerçeveyi de ekleyip ürün sayfasındaki çerçeveli fiyatla karşılaştır.",
        "Kendi tasarımını ya da fotoğrafını bastırmak istiyorsan özel istek sayfasından dosyanı gönder. Dosyayı kontrol eder, uygun boyutu ve fiyatı WhatsApp'tan söyleriz.",
      ],
    },
  ],
  related: [
    { href: "/posters", label: "Bütün posterler" },
    { href: "/set-olustur", label: "Poster seti oluştur" },
    { href: "/ozel-istek", label: "Kendi tasarımını bastır" },
    { href: "/rehber/poster-kagidi", label: "Poster kâğıdı nasıl seçilir" },
    { href: "/rehber/poster-ve-tablo-fiyatlari", label: "Poster ve tablo fiyatları" },
  ],
};
