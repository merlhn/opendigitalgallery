// The guides under /rehber: long reads that answer the questions people
// search before they buy a poster (how to build a gallery wall, which
// size for which room, how to frame a print). Facts follow the catalogue:
// the five print sizes and their prices (lib/posters.ts), the four frames
// (lib/frames.ts) and the paper (lib/productInfo.ts). Copy is ours; the
// reference stores were read only for the structure.

import { LIFESTYLE, type LifestyleSlot } from "./lifestyle";


export type GuideBlock = {
  heading: string;
  paragraphs: string[];
  /** Short, scannable points after the paragraphs. */
  points?: string[];
  /** A room photograph after the text (lib/lifestyle.ts). */
  photo?: LifestyleSlot;
};

export type Guide = {
  slug: string;
  /** Short name for menus and lists. */
  name: string;
  /** The h1. */
  title: string;
  /** ≤ 60 characters without the brand. */
  metaTitle: string;
  /** ≤ 160 characters. */
  description: string;
  /** One sentence under the list entry. */
  teaser: string;
  /** The opening paragraph. */
  lead: string;
  /** Poster shown on the hub and the share image fallback. */
  cover: string;
  /** The opening photograph, under the lead; also the hub row's picture. */
  photo: LifestyleSlot;
  blocks: GuideBlock[];
  /** Where to go next. */
  related: { href: string; label: string }[];
  /** First published; the sitemap and Article schema use it. */
  published: string;
};

export const GUIDES: readonly Guide[] = [
  {
    slug: "galeri-duvari",
    name: "Galeri duvarı",
    title: "Galeri duvarı nasıl kurulur",
    metaTitle: "Galeri duvarı nasıl kurulur · düzen, aralık, asma yüksekliği",
    description:
      "Galeri duvarı kurmanın adımları: duvarı ölçme, düzen tipleri, parçalar arası aralık, göz hizası, kanepe ve yatak başı oranları, kâğıt şablonla asma.",
    teaser:
      "Kanepenin üstüne üç poster mi asılır, beş mi? Aralık kaç santim olsun, ilk çivi nereye çakılır? Bu rehber duvarı ölçmekle başlıyor; dört düzen tipini, 5 ile 8 cm aralık kuralını, 150 cm göz hizasını ve kâğıt şablonla deneme yöntemini sırayla anlatıyor. Okuduktan sonra duvarı tek seferde, yanlış delik açmadan kurarsın.",
    lead:
      "Galeri duvarı birkaç posterin aynı duvarda tek bir bütün gibi durmasıdır. İyi bir galeri duvarının sırrı posterlerin kendisinde değil, aralarındaki boşlukta, ortak hizada ve çerçevelerin uyumunda. Bu rehber duvarı ölçmekten son çiviye kadar sırayla gidiyor; her adımı ücretsiz duvar tasarlayıcıda kendi ölçülerinle deneyebilirsin.",
    cover: "colorful-energy",
    photo: LIFESTYLE.rehberGaleriDuvari,
    published: "2026-12-18",
    blocks: [
      {
        heading: "Önce duvarı ölç",
        paragraphs: [
          "Metreyle duvarın genişliğini ve tavan yüksekliğini al; kanepe, yatak, konsol gibi duvarın önünde duran mobilyanın genişliğini ve üst kenarının yerden yüksekliğini de not et. Galeri duvarı boş duvara değil, o mobilyanın üstündeki alana kurulur; bu yüzden asıl çalışma alanın mobilyanın üst kenarıyla tavan arasındaki dikdörtgendir.",
          "Priz, anahtar, kapı kasası ve pencere kenarı gibi sabit noktaları da işaretle. Düzenin bu noktalara en az 10 cm uzak durması gerekir; aksi halde en iyi yerleşim bile dağınık görünür.",
        ],
        points: [
          "Duvar genişliği ve yüksekliği",
          "Mobilyanın genişliği ve üst kenarının yerden yüksekliği",
          "Priz, anahtar ve kapı kasasının yerleri",
        ],
      },
      {
        heading: "Bir düzen tipi seç",
        paragraphs: [
          "Dört temel düzen var ve çoğu galeri duvarı bunlardan birinin çeşitlemesi. Izgara, aynı boyutta parçaların eşit aralıkla satır ve sütunlara dizilmesidir; en düzenli ve en kolay kurulan tip, modern ve sade odalarda iyi durur. Üçleme, aynı boyutta üç parçanın yan yana tek sıra halinde durmasıdır; kanepe ve yatak başı üstünde en çok kullanılan düzen bu. Yan yana ikili, iki büyük parçayla sakin bir etki verir; koridor ve yemek masası üstü için uygun.",
          "Asimetrik düzen farklı boyutları karıştırır: ortada bir büyük parça, etrafında daha küçükler. En canlı görünen ama en çok özen isteyen tip. Kural basit: bütün parçaların birlikte oluşturduğu dış sınır bir dikdörtgen olsun, parçalar bu dikdörtgeni doldursun. Dış sınır düzgünse içerideki karışıklık düzen gibi okunur.",
        ],
        photo: LIFESTYLE.rehberGaleriDuvariAsimetrik,
      },
      {
        heading: "Aralık ve hiza",
        paragraphs: [
          "Parçalar arasındaki boşluk bütün düzende aynı olsun; 5 ile 8 cm arası çoğu duvar için doğru. Daha az aralık parçaları birbirine yapıştırır, daha çok aralık bütünlüğü bozar ve her parça tek başına asılmış gibi görünür. Büyük posterlerde aralığı üst sınıra, küçüklerde alt sınıra yakın tut.",
          "Hiza için bir referans çizgi seç ve ona sadık kal. Tek sıra düzenlerde parçaların orta çizgisi aynı yükseklikte olsun; farklı boyutlar karışıyorsa üst kenarları ya da alt kenarları hizala, ikisini birden değil. Izgarada hem satırlar hem sütunlar hizalı olduğundan 1 cm'lik kayma bile göze batar; şablonla çalışmanın en çok işe yaradığı düzen budur.",
        ],
      },
      {
        heading: "Doğru yükseklik",
        paragraphs: [
          "Galeri duvarının bütün olarak merkezi yerden 145 ile 150 cm yükseklikte olsun; bu, ayakta duran bir insanın göz hizasıdır. Düzen tek parçaysa parçanın merkezi, çok parçaysa dış dikdörtgenin merkezi bu çizgiye gelir. Tavanın yüksek olması çizgiyi yukarı taşımaz; galeri duvarı insana göre asılır, tavana göre değil.",
          "Mobilyanın üstünde ise ikinci bir kural öne geçer: en alttaki parçanın alt kenarı kanepe sırtının ya da yatak başlığının 15 ile 25 cm üstünde dursun. Daha yukarısı duvarla mobilya arasında boşluk bırakır ve düzen havada kalır. Bu iki kural çelişirse mobilya kuralı kazanır.",
        ],
      },
      {
        heading: "Kanepe ve yatak başı oranı",
        paragraphs: [
          "Kanepe ya da yatağın üstündeki düzen, mobilyanın genişliğinin yaklaşık üçte ikisini kaplasın. 200 cm'lik bir kanepe için 130 ile 150 cm genişliğinde bir düzen gerekir; bu, yan yana iki 60 × 90 cm poster ya da üç 40 × 50 cm posterle sağlanır. Mobilyadan geniş bir düzen ağır, çok dar bir düzen cılız görünür.",
          "Posterleri mobilyanın tam ortasına değil, mobilyanın ortasına hizala; duvarın ortası ile mobilyanın ortası farklıysa mobilya kazanır. Yatak odasında başlığın iki yanına simetrik ikili, salonda kanepe üstüne üçleme en güvenli seçimlerdir.",
        ],
        photo: LIFESTYLE.rehberGaleriDuvariKanepe,
      },
      {
        heading: "Kâğıt şablonla dene, sonra as",
        paragraphs: [
          "Çivi çakmadan önce her posterin dış ölçüsünde kâğıt kes (çerçeveliyse çerçeve ölçüsünde; bizim çerçevelerde dış ölçü baskıdan her yönde 1 cm geniştir) ve kâğıtları maskeleme bandıyla duvara yapıştır. Bir iki gün öyle kalsın; sabah ışığında ve akşam lambasında bak. Değiştirmek istediğin şey varsa kâğıdı kaydırmak çiviyi sökmekten kolaydır.",
          "Asarken en büyük ya da ortadaki parçadan başla, diğerlerini ona göre yerleştir. Çerçevelerimiz arkasında askı aparatıyla gelir ve tek kancayla asılır; kancanın yerini kâğıt şablonun üstünde işaretleyip şablonu sonra yırt. Düzeni ücretsiz duvar tasarlayıcıda kurduysan ölçülü PDF'i yanına al; her parçanın duvar üstündeki yeri santimetre olarak yazar.",
        ],
        points: [
          "Kâğıt şablon: posterin dış ölçüsünde, maskeleme bandıyla",
          "Bir iki gün bekle, farklı ışıklarda bak",
          "Büyükten küçüğe, tek kancayla as",
        ],
      },
      {
        heading: "Çerçeve ve tema",
        paragraphs: [
          "Galeri duvarında çerçeveleri tek renkte tutmak düzeni toplar; dört ahşap rengimizden (meşe, ceviz, huş, siyah) birini seç ve hepsinde kullan. Posterlerin kendisi birbirinden farklı olabilir; ortak bir renk tonu ya da ortak bir tema (bir sanatçı, bir dönem, bir şehir) yeterli bağ kurar. Film afişi, ünlü tablo ve tipografi posterini aynı duvarda birleştirmek mümkün; o zaman çerçeve rengi ve aralık tek ortak dil olarak daha da önem kazanır.",
        ],
      },
    ],
    related: [
      { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
      { href: "/rehber/cerceveleme", label: "Poster nasıl çerçevelenir" },
      { href: "/posters/c/salon", label: "Salon posterleri" },
      { href: "/cerceveler", label: "Çerçeveler" },
    ],
  },
  {
    slug: "poster-boyutu",
    name: "Poster boyutu",
    title: "Hangi odaya hangi boy poster",
    metaTitle: "Hangi odaya hangi boy poster · kanepe, yatak başı, koridor",
    description:
      "21 × 30'dan 60 × 90 cm'ye beş poster boyutu: kanepe üstü, yatak başı, koridor, mutfak ve ofis için doğru boy, fiyatlarıyla.",
    teaser:
      "Poster alırken en sık yapılan hata küçük almak. 200 cm kanepenin üstüne hangi boy gider, yatak başına tek 60 × 90 mı yoksa yan yana iki 50 × 70 mi, dar koridorda hangi boy yormadan görünür? Beş baskı boyutumuzu oda oda, fiyatlarıyla karşılaştırıyoruz; sonunda hangi boyu alacağını biliyorsun.",
    lead:
      "Poster alırken en çok yapılan hata küçük almaktır. Ekranda büyük görünen 30 × 40 cm'lik bir baskı üç metrelik duvarda kaybolur; 60 × 90 ise çoğu insanın gözünde korkutucu durur ama duvarda tam doğru gelir. Bu rehber beş baskı boyutumuzu karşılaştırıyor ve her oda için hangi boyun işe yaradığını söylüyor.",
    cover: "city-on-the-move",
    photo: LIFESTYLE.rehberPosterBoyutu,
    published: "2026-12-18",
    blocks: [
      {
        heading: "Beş boyut",
        paragraphs: [
          "Beş baskı boyutumuz var: 21 × 30, 30 × 40, 40 × 50, 50 × 70 ve 60 × 90 cm. Fiyatlar 790 TL'den başlayıp 60 × 90'da 3.900 TL'ye çıkar; çerçeveli tablo olarak alırsan baskının üstüne aynı boydaki ahşap çerçeve eklenir. Her poster her boyda basılmaz: bir boy, posterin kaynak dosyası o boyda en az 150 DPI veriyorsa listelenir. 285 posterin 123'ü 60 × 90'a kadar çıkar; hangi posterin hangi boylarda olduğu kendi sayfasında fiyatıyla yazar. 21 × 30 ile 60 × 90 arasındaki fark bir kâğıt boyu değil, duvarın yarısı kadardır.",
          "Kabaca bir kural: 21 × 30 ve 30 × 40 masa üstü, raf ve küçük duvar parçaları için; 40 × 50 galeri duvarının yapı taşı; 50 × 70 tek başına asılabilen ilk boy; 60 × 90 kanepe ve yatak başı üstünde tek parça olarak durabilen boy.",
        ],
      },
      {
        heading: "Kanepe üstü",
        paragraphs: [
          "Kanepe üstündeki poster ya da poster grubu kanepe genişliğinin üçte ikisi kadar olsun. Standart üçlü kanepe 200 ile 230 cm arasındadır; tek bir 60 × 90 cm poster burada tek başına az kalır, yan yana iki 60 × 90 ya da üç 40 × 50 tam oturur. İki kişilik 160 cm'lik kanepede tek 60 × 90 ya da yan yana iki 40 × 50 yeterli.",
          "Yatay posterler kanepe üstünde dikeylerden daha rahat durur; 60 × 90'ı yatay asmak tek parçayla da kanepeyi taşıyabilir. Posterin alt kenarı kanepe sırtının 15 ile 25 cm üstünde kalsın.",
        ],
      },
      {
        heading: "Yatak başı",
        paragraphs: [
          "Çift kişilik yatak 160 ile 180 cm genişliğindedir; başlığın üstüne tek parça olarak 60 × 90 (yatay) ya da yan yana iki 50 × 70 gelir. Tek kişilik yatakta 50 × 70 tek başına yeterli. Yatak odasında göz hizası kuralı gevşer: posteri başlığın 15 ile 20 cm üstüne, biraz daha alçağa asmak odayı sakinleştirir.",
          "Başlığın iki yanına simetrik ikili düzen (komodinlerin üstünde birer 30 × 40) yatak üstündeki büyük parçayı tamamlar; o zaman ortadaki parçayı 50 × 70 ile sınırla ki üçü birden duvarı boğmasın.",
        ],
        photo: LIFESTYLE.rehberPosterBoyutuYatak,
      },
      {
        heading: "Koridor, giriş ve merdiven",
        paragraphs: [
          "Koridor dar olduğu için poster yakından görülür; burada büyük boy gerekmez, 30 × 40 ve 40 × 50 tek sıra halinde iyi çalışır. Uzun koridorda aynı boyda posterleri eşit aralıkla sıralamak, duvarı kısa parçalara bölmekten iyidir. Girişte tek bir 50 × 70 eve karakter verir.",
          "Merdiven duvarında parçalar basamakları izleyerek çapraz çıkar; her parçanın merkezi bir önceki basamağın merkezinden aynı miktar yüksekte olsun. Burada farklı boyları karıştırmak doğal durur; dış sınır çizgisi düz bir eğik çizgi olduğu sürece düzen bozulmaz.",
        ],
        photo: LIFESTYLE.rehberPosterBoyutuKoridor,
      },
      {
        heading: "Mutfak ve yemek alanı",
        paragraphs: [
          "Mutfakta buhar ve yağ posteri yorar; baskıyı çerçeveli al ve ocağın yakınına asma. Yemek masasının üstünde masanın genişliğine göre karar ver: 160 cm'lik masa için 50 × 70 ya da yan yana iki 40 × 50. Yeme-içme temalı posterler ve vintage afişler bu alanın klasik seçimleridir.",
        ],
      },
      {
        heading: "Çalışma odası ve ofis",
        paragraphs: [
          "Masanın karşısındaki ya da arkasındaki duvar için 50 × 70 tek parça ya da 40 × 50'lerden bir ızgara. Görüntülü görüşmelerde kamerada görünecek duvarda tek büyük parça, küçük parçalardan oluşan kalabalık bir düzenden daha derli toplu görünür. Tipografi ve soyut sanat posterleri odayı yormadan karakter verir.",
          "İşletmeler için ofis, kafe ve otel duvarlarında toplu sipariş ve özel ölçü var; işletmeler sayfasından ücretsiz danışmanlık isteyebilirsin.",
        ],
      },
      {
        heading: "Baskı kalitesi ve boyut",
        paragraphs: [
          "Bir posterin sayfasında gördüğün her boy, o posterin kaynak dosyasının en az 150 DPI ile net bastığı boydur; listede olmayan boyu bu yüzden satmıyoruz. Kendi fotoğrafını bastırırken karar sana kalır: telefonla çekilmiş bir fotoğraf 30 × 40'ta net, 60 × 90'da yakından bakınca yumuşak görünebilir. Duvar tasarlayıcıya yüklediğin görselin yanında baskı kalitesi göstergesi, seçtiğin boyutta o görselin yeterli olup olmadığını söyler.",
          "Kararsız kaldığında bir boy büyük al. Duvarda büyük gelen poster nadirdir; küçük gelen poster her gün görünür.",
        ],
      },
    ],
    related: [
      { href: "/rehber/galeri-duvari", label: "Galeri duvarı nasıl kurulur" },
      { href: "/rehber/cerceveleme", label: "Poster nasıl çerçevelenir" },
      { href: "/posters/c/60x90-poster", label: "60 × 90 posterler" },
      { href: "/posters/c/50x70-poster", label: "50 × 70 posterler" },
      { href: "/posters/c/yatak-odasi", label: "Yatak odası posterleri" },
    ],
  },
  {
    slug: "cerceveleme",
    name: "Çerçeveleme",
    title: "Poster nasıl çerçevelenir",
    metaTitle: "Poster nasıl çerçevelenir · çerçeve rengi, paspartu, asma",
    description:
      "Posterini çerçeveletmenin yolu: meşe, ceviz, huş ve siyah çerçeveyi mobilyayla eşleştirme, paspartulu ve paspartusuz fark, koruma paneli, dış ölçüler, asma.",
    teaser:
      "Aynı poster siyah çerçevede grafik, meşe çerçevede sıcak durur. Hangi renk hangi mobilyayla gider, paspartulu mu paspartusuz mu, cam yerine koruma paneli ne fark eder, 50 × 70 çerçevenin dış ölçüsü kaç? Dört ahşap çerçevemizi fiyat ve dış ölçü tablosuyla anlatıyoruz; kancayı nereye çakacağını da.",
    lead:
      "Çerçeve posterin yarısıdır. Aynı baskı siyah çerçevede grafik, meşe çerçevede sıcak, huş çerçevede neredeyse duvarın parçası gibi görünür. Bu rehber dört ahşap çerçevemizi, paspartulu ve paspartusuz farkı, cam yerine kullandığımız koruma panelini ve çerçeveli tabloyu nasıl asacağını anlatıyor.",
    cover: "bauhaus-single-eye",
    photo: LIFESTYLE.rehberCerceveleme,
    published: "2026-12-18",
    blocks: [
      {
        heading: "Dört ahşap çerçeve",
        paragraphs: [
          "Çerçevelerimiz dört renkte gelir: meşe ve huş açık tonlu, ceviz koyu kahve, siyah mat. Hepsi aynı profildedir: 1 cm genişliğinde, 3 cm derinliğinde ahşap kasa. Derin kasa çerçeveye duvardan ayrı bir cisim gibi durma hissi verir; ince ön yüz ise posterin önüne geçmez.",
        ],
      },
      {
        heading: "Rengi mobilyaya göre seç",
        paragraphs: [
          "Çerçeve rengini posterden değil odadan seç; poster değişebilir, mobilya kalır. Açık ahşap ve beyaz mobilyada meşe ve huş en doğal eşleşmedir; koyu ahşap, ceviz ve kahve tonlu mobilyada ceviz çerçeve odanın diliyle konuşur. Siyah çerçeve metal ayaklı modern mobilyayla, beyaz duvarla ve film afişleriyle iyi anlaşır; tek bir büyük parçada posteri öne çıkarmanın en kestirme yolu da siyahtır.",
          "Açık çerçeve (huş, meşe) posteri duvarla kaynaştırır, koyu çerçeve (ceviz, siyah) posteri duvardan ayırır. Sakin bir yatak odasında ilkini, karakter istenen salonda ikincisini tercih et. Galeri duvarında bütün çerçeveler tek renk olsun; renk karıştırmak düzeni her zaman dağıtır.",
        ],
        photo: LIFESTYLE.rehberCercevelemeAcik,
      },
      {
        heading: "Paspartulu mu, paspartusuz mu",
        paragraphs: [
          "Paspartu, çerçeveyle baskı arasındaki beyaz karton çerçevedir. Baskıyı çerçeveden ayırır, etrafına nefes alanı açar ve küçük bir baskıyı daha büyük bir çerçevede göstermeye yarar; klasik tablolar ve fotoğraflar paspartuyla daha iyi durur. Paspartusuz çerçevede ise poster çerçevenin iç kenarına kadar gider; afişler, grafik posterler ve büyük boylar böyle daha güçlü görünür.",
          "Bizde iki yol var. Ürün sayfasından çerçeveli tablo seçersen poster seçtiğin boyda basılır ve aynı boydaki çerçeveye paspartusuz, kenardan kenara yerleştirilir; 50 × 70 posterin dış ölçüsü 52 × 72 cm olur. Çerçeveyi tek başına alırsan beyaz paspartusuyla gelir ve pencere bir boy küçük baskı gösterir: 50 × 70 çerçevede 40 × 50 cm baskı, 30 × 40 çerçevede 21 × 30. Elindeki baskıya çerçeve arıyorsan ikinci yol, yeni bir poster alıyorsan ilk yol daha doğru.",
        ],
        points: [
          "Çerçeveli tablo: baskı + aynı boyda çerçeve, paspartusuz, dış ölçü baskıdan 2 cm geniş",
          "Tek başına çerçeve: beyaz paspartulu, bir boy küçük baskı penceresi",
          "Galeri duvarında hepsi aynı tip olsun; paspartulu ve paspartusuz karışmasın",
        ],
      },
      {
        heading: "Cam yerine koruma paneli",
        paragraphs: [
          "Çerçevelerimizde cam yerine şeffaf plastik koruma paneli kullanıyoruz. Kırılmaz; bu, kargo ve çocuklu ev için başlı başına bir sebep. Camdan hafiftir, tek kancaya daha az yük biner. Yansıması cama göre azdır; pencere karşısındaki duvarda poster görünür kalır. Yumuşak bir bezle silinir; aşındırıcı temizleyici kullanma.",
          "Baskının kendisi 300 g mat kuşe kâğıttır; parlak kâğıt gibi ışığı yansıtmaz, panelin arkasında renkler olduğu gibi okunur.",
        ],
      },
      {
        heading: "Boyutlar, dış ölçüler ve fiyat",
        paragraphs: [
          "Çerçeveler beş poster boyutunda, siparişin üzerine yapılır. Fiyat renge değil boyuta göre değişir: 21 × 30 için 1.000 TL'den başlar, 60 × 90'da 3.000 TL'dir; çerçeveli tablonun fiyatı baskı ile çerçevenin toplamıdır ve ürün sayfasında boyutu seçtiğin anda görünür. Dış ölçü, pervaz 1 cm olduğu için, baskı ölçüsünden her yönde 1 cm geniştir.",
        ],
        points: [
          "21 × 30 cm baskı → 23 × 32 cm dış ölçü · 1.000 TL",
          "30 × 40 cm baskı → 32 × 42 cm dış ölçü · 1.500 TL",
          "40 × 50 cm baskı → 42 × 52 cm dış ölçü · 2.000 TL",
          "50 × 70 cm baskı → 52 × 72 cm dış ölçü · 2.500 TL",
          "60 × 90 cm baskı → 62 × 92 cm dış ölçü · 3.000 TL",
        ],
      },
      {
        heading: "Asma",
        paragraphs: [
          "Her çerçeve arkasında askı aparatı takılı gelir ve tek kancayla asılır. Kancayı çerçevenin üst kenarından aparatın mesafesi kadar aşağıya çak; çerçevenin merkezi yerden 145 ile 150 cm'de olacak şekilde hesapla. Alçıpan duvarda dübelli kanca, tuğla ve beton duvarda çelik çivi yeterlidir; 60 × 90 çerçeve için dübel kullan.",
          "Çerçeveyi astıktan sonra alt köşelerine iki küçük keçe ya da silikon tampon yapıştır; duvarda düz durur ve kapı çarptığında kaymaz.",
        ],
      },
      {
        heading: "Duvarda dene",
        paragraphs: [
          "Dört rengi duvarında görmenin en kısa yolu ücretsiz duvar tasarlayıcı: posteri ekle, çerçeve rengini değiştir, kanepe ya da yatağının ölçüsüne göre karşılaştır. Beğendiğin rengi ürün sayfasında seçip çerçeveli tablo olarak sipariş et.",
        ],
      },
    ],
    related: [
      { href: "/cerceveler", label: "Çerçeveler ve fiyatları" },
      { href: "/rehber/galeri-duvari", label: "Galeri duvarı nasıl kurulur" },
      { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
      { href: "/posters/c/cerceveli", label: "Çerçeveli posterler" },
    ],
  },
];

export const getGuide = (slug: string): Guide | undefined => GUIDES.find((g) => g.slug === slug);
