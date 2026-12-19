// The guides under /rehber: long reads that answer the questions people
// search before they buy a poster (how to build a gallery wall, which
// size for which room, how to frame a print). Facts follow the catalogue:
// the five print sizes and their prices (lib/posters.ts), the four frames
// (lib/frames.ts) and the paper (lib/productInfo.ts). Copy is ours; the
// reference stores were read only for the structure.

import { LIFESTYLE, type LifestyleSlot } from "./lifestyle";
import { guide as bauhausAfisleri } from "./guides/bauhaus-afisleri";
import { guide as cerceveliMi } from "./guides/cerceveli-mi-cercevesiz-mi";
import { guide as civisizAsma } from "./guides/civisiz-tablo-asma";
import { guide as dijitalPoster } from "./guides/dijital-poster";
import { guide as kafeDuvari } from "./guides/kafe-restoran-duvari";
import { guide as kanepeUstu } from "./guides/kanepe-ustu-tablo";
import { guide as ofisDuvari } from "./guides/ofis-duvari";
import { guide as posterKagidi } from "./guides/poster-kagidi";
import { guide as posterRehberi } from "./guides/poster-rehberi";
import { guide as kanvasFarki } from "./guides/poster-tablo-kanvas-farki";
import { guide as fiyatlar } from "./guides/poster-ve-tablo-fiyatlari";
import { guide as ucluSet } from "./guides/uclu-poster-seti";
import { guide as yatakBasi } from "./guides/yatak-basi-tablo";
import { guide as yildizliGece } from "./guides/yildizli-gece";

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
  /** Set when the text changes after publishing (Article dateModified). */
  updated?: string;
};

/** The first six, shown in the footer, on the home page and under the wall designer. */
export const CORE_GUIDES: readonly Guide[] = [
  {
    slug: "galeri-duvari",
    name: "Galeri duvarı",
    title: "Galeri duvarı nasıl kurulur",
    metaTitle: "Galeri duvarı nasıl kurulur · düzen, aralık, asma yüksekliği",
    description:
      "Galeri duvarı kurmanın adımları: tema seçme, duvarı ölçme, düzen tipleri, parçalar arası aralık, göz hizası, kanepe oranı, yerde dizme ve kâğıt şablonla asma.",
    teaser:
      "Kanepenin üstüne üç poster mi asılır, beş mi? Aralık kaç santim olsun, ilk çivi nereye çakılır? Bu rehber duvarı ölçmekle başlıyor; dört düzen tipini, 5 ile 8 cm aralık kuralını, 150 cm göz hizasını ve kâğıt şablonla deneme yöntemini sırayla anlatıyor. Okuduktan sonra duvarı tek seferde, yanlış delik açmadan kurarsın.",
    lead:
      "Galeri duvarı birkaç posterin aynı duvarda tek bir bütün gibi durmasıdır. İyi bir galeri duvarını eşit boşluklar, ortak hiza ve uyumlu çerçeveler kurar. Bu rehber duvarı ölçmekten son çiviye kadar sırayla gidiyor; her adımı ücretsiz duvar tasarlayıcıda kendi ölçülerinle deneyebilirsin.",
    cover: "colorful-energy",
    photo: LIFESTYLE.rehberGaleriDuvari,
    published: "2026-12-18",
    updated: "2026-12-19",
    blocks: [
      {
        heading: "Önce ortak bir fikir bul",
        paragraphs: [
          "Poster seçmeden önce duvarın ne anlatacağına karar ver. Bütün parçalarda tekrar eden tek bir şey yeter: bir renk (her posterde biraz kırmızı), bir dönem (1960'ların festival afişleri), bir konu (şehirler, yemek, caz) ya da bir sanatçı. Bu ortak öğe posterleri birbirine bağlar ve düzenin dağılmasını önler.",
          "Ortak öğe olduğu sürece ince bir çizimle iri harfli bir afiş aynı duvarda yan yana durabilir; zıtlık duvarı canlandırır.",
          "Beğendiğin posterleri bir yerde topla: telefonda bir albüm iş görür. On beş yirmi görsel birikince hangilerinin birbirine yakıştığı kendiliğinden ortaya çıkar; geri kalanını ele. Büyük, orta ve küçük boyları karıştırmayı bu aşamada düşün; hepsi aynı boy olan duvar ızgara ister, karışık boylar asimetrik düzen ister.",
        ],
        points: [
          "Tek ortak öğe: renk, dönem, konu ya da sanatçı",
          "Adayları bir albümde topla, sonra ele",
          "Boyları şimdiden düşün: aynı boy ızgara, karışık boy asimetrik düzen",
        ],
      },
      {
        heading: "Önce duvarı ölç",
        paragraphs: [
          "Metreyle duvarın genişliğini ve tavan yüksekliğini al; kanepe, yatak, konsol gibi duvarın önünde duran mobilyanın genişliğini ve üst kenarının yerden yüksekliğini de not et. Galeri duvarı mobilyanın üstündeki alana kurulur; asıl çalışma alanın mobilyanın üst kenarıyla tavan arasında kalan dikdörtgendir.",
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
          "Dört temel düzen var: ızgara, üçleme, yan yana ikili ve asimetrik düzen; çoğu galeri duvarı bunlardan birinin çeşitlemesi. Posterlerin hepsi aynı boydaysa ızgara ya da üçleme, iki büyük parçan varsa ikili, boylar karışıksa asimetrik düzen seç. İlk kez kuruyorsan ızgara ve üçleme en kolay hizalanan ikisidir.",
          "Izgara, aynı boyutta parçaların eşit aralıkla satır ve sütunlara dizilmesidir; en düzenli ve en kolay kurulan tip, modern ve sade odalarda iyi durur. Üçleme, aynı boyutta üç parçanın yan yana tek sıra halinde durmasıdır; kanepe ve yatak başı üstünde en çok kullanılan düzen bu. Yan yana ikili, iki büyük parçayla sakin bir etki verir; kanepe ve yemek masası üstü için uygun.",
          "Asimetrik düzen farklı boyutları karıştırır: ortada bir büyük parça, etrafında daha küçükler. En canlı görünen ama en çok özen isteyen tip. Kural basit: bütün parçaların birlikte oluşturduğu dış sınır bir dikdörtgen olsun, parçalar bu dikdörtgeni doldursun. Dış sınır düzgünse içerideki karışıklık düzen gibi okunur.",
        ],
        photo: LIFESTYLE.rehberGaleriDuvariAsimetrik,
      },
      {
        heading: "Aralık ve hiza",
        paragraphs: [
          "Parçalar arasındaki boşluk bütün düzende aynı olsun; 5 ile 8 cm arası çoğu duvar için doğru. Daha az aralık parçaları birbirine yapıştırır, daha çok aralık bütünlüğü bozar ve her parça tek başına asılmış gibi görünür. Küçük posterlerde alt sınıra, büyüklerde üst sınıra yakın tut; 60 × 90 cm'de 10 cm'ye çıkabilirsin.",
          "Hiza için bir referans çizgi seç ve ona sadık kal. Tek sıra düzenlerde parçaların orta çizgisi aynı yükseklikte olsun; farklı boyutlar karışıyorsa üst kenarları ya da alt kenarları hizala, ikisini birden değil. Izgarada hem satırlar hem sütunlar hizalı olduğundan 1 cm'lik kayma bile göze batar; şablonla çalışmanın en çok işe yaradığı düzen budur.",
        ],
      },
      {
        heading: "Doğru yükseklik",
        paragraphs: [
          "Galeri duvarının bütün olarak merkezi yerden 145 ile 150 cm yükseklikte olsun; bu, ayakta duran bir insanın göz hizasıdır. Düzen tek parçaysa parçanın merkezi, çok parçaysa dış dikdörtgenin merkezi bu çizgiye gelir. Tavan yüksek olsa da çizgi aynı yükseklikte kalır.",
          "Mobilyanın üstünde ise ikinci bir kural öne geçer: en alttaki parçanın alt kenarı kanepe sırtının 15 ile 25 cm, yatak başlığının 15 ile 20 cm üstünde dursun. Daha yukarısı duvarla mobilya arasında boşluk bırakır ve düzen havada kalır. Bu iki kural çelişirse mobilya kuralı kazanır.",
          "En sık yapılan hata fazla yükseğe asmaktır; ayakta dururken başını kaldırman gerekiyorsa düzen yüksektir. Evin bütün odalarında aynı merkez çizgisini kullanırsan, bir odadan diğerine geçerken duvarlar aynı hizada okunur ve ev daha derli toplu görünür.",
        ],
      },
      {
        heading: "Kanepe ve yatak başı oranı",
        paragraphs: [
          "Kanepe ya da yatağın üstündeki düzen, mobilyanın genişliğinin yaklaşık üçte ikisini kaplasın. 200 cm'lik bir kanepe için 130 ile 150 cm genişliğinde bir düzen gerekir; bu, yan yana iki 60 × 90 cm poster ya da üç 40 × 50 cm posterle sağlanır. Mobilyadan geniş bir düzen ağır, çok dar bir düzen cılız görünür.",
          "Posterleri duvara göre ortalama, mobilyanın ortasına hizala; duvarın ortası ile mobilyanın ortası farklıysa mobilyayı esas al. Yatak odasında başlığın iki yanına simetrik ikili, salonda kanepe üstüne üçleme en güvenli seçimlerdir.",
        ],
        photo: LIFESTYLE.rehberGaleriDuvariKanepe,
      },
      {
        heading: "Önce yerde diz",
        paragraphs: [
          "Çerçeveli parçaları duvarın önünde yere, asacağın düzende diz. Aralıkları metreyle ayarla, bir adım geri çekilip bak, yer değiştir. Yerde parça kaydırmak saniyeler sürer; duvarda her değişiklik yeni bir delik demektir. Düzen oturduğunda üstten bir fotoğrafını çek; asarken hangi parçanın nereye geldiğini bu fotoğraftan takip edersin.",
          "Gereken aletler az: bir metre, bir su terazisi (telefonun terazisi de olur), kurşun kalem, maskeleme bandı ve duvarına uygun kanca. Aralığı her seferinde ölçmek yerine seçtiğin aralık genişliğinde bir karton şerit kes; iki çerçevenin arasına tutunca boşluk her yerde aynı çıkar.",
        ],
        points: ["Metre, su terazisi, kurşun kalem, maskeleme bandı", "Aralık genişliğinde bir karton şerit", "Yerdeki düzenin fotoğrafı"],
      },
      {
        heading: "Kâğıt şablonla dene, sonra as",
        paragraphs: [
          "Çivi çakmadan önce her posterin dış ölçüsünde kâğıt kes (çerçeveliyse çerçeve ölçüsünde; bizim çerçevelerde dış ölçü baskıdan her yönde 1 cm geniştir) ve kâğıtları maskeleme bandıyla duvara yapıştır. Bir iki gün öyle kalsın; sabah ışığında ve akşam lambasında bak. Değiştirmek istediğin şey varsa kâğıdı kaydırmak çiviyi sökmekten kolaydır.",
          "Asarken en büyük ya da ortadaki parçadan başla, diğerlerini ona göre yerleştir. Çerçevelerimiz arkasında askı aparatıyla gelir ve tek kancayla asılır; kancanın yerini kâğıt şablonun üstünde işaretleyip şablonu sonra yırt. Düzeni ücretsiz duvar tasarlayıcıda kurduysan ölçülü PDF'i yanına al; duvarın ve her parçanın ölçüsü santimetre olarak yazar.",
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
          "Galeri duvarında çerçeveleri tek renkte tutmak düzeni toplar; dört ahşap rengimizden (meşe, ceviz, huş, siyah) birini seç ve hepsinde kullan. Posterlerin kendisi birbirinden farklı olabilir; ortak bir renk tonu ya da ortak bir tema (bir sanatçı, bir dönem, bir şehir) yeterli bağ kurar.",
          "Film afişi, ünlü tablo ve tipografi posterini aynı duvarda birleştirmek mümkün; o zaman çerçeve rengi ve aralık tek ortak dil olarak daha da önem kazanır.",
        ],
      },
    ],
    related: [
      { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
      { href: "/rehber/cerceveleme", label: "Poster nasıl çerçevelenir" },
      { href: "/rehber/poster-asma", label: "Poster nasıl asılır ve korunur" },
      { href: "/app/sablon", label: "Hazır duvar düzenleri" },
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
    updated: "2026-12-19",
    blocks: [
      {
        heading: "Beş boyut",
        paragraphs: [
          "Beş baskı boyutumuz var: 21 × 30, 30 × 40, 40 × 50, 50 × 70 ve 60 × 90 cm. Fiyatlar 790 TL'den başlayıp 60 × 90'da 3.900 TL'ye çıkar; çerçeveli tablo olarak alırsan baskının üstüne aynı boydaki ahşap çerçeve eklenir. Hangi posterin hangi boylarda olduğu kendi sayfasında fiyatıyla yazar.",
          "Her poster her boyda basılmaz: bir boy, posterin kaynak dosyası o boyda en az 150 DPI veriyorsa listelenir. 285 posterin 123'ü 60 × 90'a kadar çıkar. 60 × 90 cm baskının alanı 21 × 30 cm baskının yaklaşık sekiz buçuk katıdır.",
          "Kabaca bir kural: 21 × 30 ve 30 × 40 masa üstü, raf ve küçük duvar parçaları için; 40 × 50 galeri duvarının yapı taşı; 50 × 70 tek başına asılabilen ilk boy; 60 × 90 kanepe ve yatak başı üstünde tek parça olarak durabilen boy.",
        ],
      },
      {
        heading: "Poster boyutları tablosu",
        paragraphs: [
          "21 × 30 rafa ve çalışma masasına, 30 × 40 koridora ve komodin üstüne, 40 × 50 galeri duvarına uyar. 50 × 70 girişte, masa üstünde ve tek kişilik yatağın başında tek başına durur; 60 × 90 kanepe ve çift kişilik yatak üstü içindir. Aşağıdaki liste her boyu duvar, mobilya ve izleme mesafesiyle veriyor.",
          "İzleme mesafesi için pratik bir ölçü var: posterin köşegeninin yaklaşık bir buçuk ile iki katı kadar uzaktan bakınca bütünü tek seferde görürsün. Posterine genellikle nereden baktığını metreyle ölç; kanepe karşı duvardaysa oturduğun yerden, koridorda yürüdüğün çizgiden. Mesafe listedekinden uzunsa bir üst boya geç ya da aynı boydan iki üç posteri yan yana as. Mobilya üstünde üçte iki kuralı önceliklidir.",
        ],
        points: [
          "21 × 30 cm: dar duvar parçaları ve raf için. Kitaplık rafına yaslanır, çalışma masasının üstünde altılı ızgara kurar. 50 ile 75 cm'den, yani masa başından rahat görünür.",
          "30 × 40 cm: koridor ve dar geçişler için. Komodinlerin üstünde simetrik ikili, koridorda eşit aralıklı tek sıra olur. 75 cm ile 1 metre arasından bakılan duvara uygun.",
          "40 × 50 cm: orta genişlikte duvar ve galeri duvarı için. Üçü yan yana üçlü kanepeyi, ikisi 160 cm'lik yemek masasını ya da iki kişilik kanepeyi doldurur. Mesafe 1 ile 1,3 metre.",
          "50 × 70 cm: giriş, çalışma odası ve pencere arası için. Yemek masasının ya da tek kişilik yatağın üstünde tek parça, çift kişilik yatağın üstünde ikili asılır. Mesafe 1,3 ile 1,7 metre.",
          "60 × 90 cm: salonun ve yatak odasının ana duvarı için. Yatay tek parça iki kişilik kanepeyi ve çift kişilik yatağı, yan yana iki tanesi üçlü kanepeyi taşır. Mesafe 1,6 ile 2,2 metre.",
        ],
      },
      {
        heading: "Kanepe üstü",
        paragraphs: [
          "Kanepe üstündeki poster ya da poster grubu kanepe genişliğinin üçte ikisi kadar olsun. Standart üçlü kanepe 200 ile 230 cm arasındadır; tek bir 60 × 90 cm poster burada tek başına az kalır, yan yana iki 60 × 90 ya da üç 40 × 50 tam oturur.",
          "İki kişilik 160 cm'lik kanepede yatay tek bir 60 × 90 ya da yan yana iki 40 × 50 yeterli.",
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
          "Merdiven duvarında parçalar basamakları izleyerek çapraz çıkar; her parçanın merkezi bir önceki parçanın merkezinden aynı miktar yüksekte olsun. Burada farklı boyları karıştırmak doğal durur; dış sınır çizgisi düz bir eğik çizgi olduğu sürece düzen bozulmaz.",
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
          "Bir posterin sayfasında gördüğün her boy, o posterin kaynak dosyasının en az 150 DPI ile net bastığı boydur; listede olmayan boyu bu yüzden satmıyoruz. Katalogdan poster alırken ayrıca çözünürlük hesabı yapman gerekmez; fiyatıyla listelenen boylardan duvarına uyanı seçmen yeterli, küçük boyda da büyük boyda da baskı net çıkar.",
          "Kendi fotoğrafını bastırırken karar sana kalır: telefonla çekilmiş bir fotoğraf 30 × 40'ta net, 60 × 90'da yakından bakınca yumuşak görünebilir. Duvar tasarlayıcıya yüklediğin görselin yanında baskı kalitesi göstergesi, seçtiğin boyutta o görselin yeterli olup olmadığını söyler.",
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
    updated: "2026-12-19",
    blocks: [
      {
        heading: "Çerçevenin iki işi",
        paragraphs: [
          "Çerçeve iki iş görür: posteri gösterir ve korur. Göstermek için posterle yarışmaması gerekir; renkleri ve konuyu öne çıkaran, kendisi geri planda kalan çerçeve doğru çerçevedir. Korumak için baskının önünü kapatması, kâğıdı düz tutması ve köşelerini darbeden saklaması gerekir. Çerçevesiz asılan poster birkaç ay içinde köşelerinden kıvrılır, tozlanır ve bant izleriyle yıpranır.",
          "Karar veremiyorsan ince profilli açık ahşap, bizde meşe, en güvenli seçimdir: neredeyse her posterle ve her mobilyayla anlaşır, ev değiştirdiğinde ya da posteri yenilediğinde de yerinde durur.",
        ],
      },
      {
        heading: "Dört ahşap çerçeve",
        paragraphs: [
          "Çerçevelerimiz dört renkte gelir: meşe ve huş açık tonlu, ceviz koyu kahve, siyah mat. Hepsi aynı profildedir: ön yüzü 1 cm genişliğinde, derinliği 3 cm. Bu derinlik posteri duvardan öne çıkarır; ince ön yüz ise posterin önüne geçmez. Dört rengin fiyatı da aynıdır.",
        ],
      },
      {
        heading: "Rengi mobilyaya göre seç",
        paragraphs: [
          "Çerçeve rengini odadaki mobilyadan al; posteri sonradan değiştirsen de çerçeve odaya uyar. Açık ahşap ve beyaz mobilyada meşe ve huş en doğal eşleşmedir; koyu ahşap, ceviz ve kahve tonlu mobilyada ceviz çerçeve odanın diliyle konuşur. Metal ayaklı modern mobilyada ise siyah çerçeve seç.",
          "Siyah çerçeve metal ayaklı modern mobilyayla, beyaz duvarla ve film afişleriyle iyi anlaşır; tek bir büyük parçada posteri öne çıkarmanın en kestirme yolu da siyahtır.",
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
          "Her çerçeve arkasında askı aparatı takılı gelir ve tek kancayla asılır. Kancayı çerçevenin üst kenarından aparatın mesafesi kadar aşağıya çak; çerçevenin merkezi yerden 145 ile 150 cm'de olacak şekilde hesapla. Alçıpan duvarda alçıpan dübeli, tuğla ve sıvalı duvarda çelik çivi, betonda dübel ve vida kullan; 60 × 90 çerçeveyi her duvarda dübelle as.",
          "Çerçeveyi astıktan sonra alt köşelerine iki küçük keçe ya da silikon tampon yapıştır; duvarda düz durur ve kapı çarptığında kaymaz.",
        ],
      },
      {
        heading: "Işık ve yer",
        paragraphs: [
          "Poster asacağın duvarın gün içinde ne kadar güneş aldığına bak. Doğrudan güneş her baskının rengini zamanla açar; öğleden sonra güneşinin saatlerce vurduğu duvar yerine pencerenin yanındaki ya da karşı çaprazındaki duvarı seç. Aydınlık bir oda sorun değildir, sorun camdan gelip doğrudan baskıya düşen güneştir.",
          "Kaloriferin hemen üstü, ocağın yanı ve buharı dışarı atılmayan banyo kâğıdı dalgalandırır. Posteri bu duvarlara asma; kaloriferin üstünden başka yerin yoksa arada en az 30 cm bırak.",
          "Yerini bir kez seçtin diye orada kalmak zorunda değil. Koleksiyon büyüdükçe parçaların yerini değiştirmek işin keyifli tarafıdır; tek kancayla asılan çerçeve bunu kolaylaştırır.",
        ],
      },
      {
        heading: "Duvarda dene",
        paragraphs: [
          "Dört rengi duvarında görmenin en kısa yolu ücretsiz duvar tasarlayıcı: posteri ekle, çerçeve rengini değiştir, dört rengi karşılaştır. Duvarını gerçek ölçüsünde kurduğun için çerçevenin kaç santim yer kapladığını da aynı ekranda görürsün. Beğendiğin rengi ürün sayfasında seçip çerçeveli tablo olarak sipariş et.",
        ],
      },
    ],
    related: [
      { href: "/cerceveler", label: "Çerçeveler ve fiyatları" },
      { href: "/rehber/galeri-duvari", label: "Galeri duvarı nasıl kurulur" },
      { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
      { href: "/rehber/poster-asma", label: "Poster nasıl asılır ve korunur" },
      { href: "/posters/c/cerceveli", label: "Çerçeveli posterler" },
    ],
  },
  {
    slug: "salon-duvari",
    name: "Salon duvarı",
    title: "Salon duvarı nasıl dekore edilir",
    metaTitle: "Salon duvar dekorasyonu · kanepe üstü, TV duvarı, köşeler",
    description:
      "Salon duvar dekorasyonu için poster ve tablo rehberi: kanepe üstünde dört düzen, TV duvarı, yemek köşesi, renk seçimi ve her düzenin baskı ve çerçeveli fiyatı.",
    teaser:
      "Salonda poster nereye asılır: kanepenin arkasına mı, TV'nin yanına mı? Tek büyük tablo mu, üçlü mü, galeri duvarı mı? Kanepe üstü için dört düzeni santimetre ve fiyatıyla karşılaştırıyoruz; TV duvarını, yemek köşesini ve rengin halıyla, yastıkla nasıl bağlanacağını da anlatıyoruz.",
    lead:
      "Salon evin en çok görülen odasıdır ve çoğu salonda en büyük boş yüzey kanepenin arkasındaki duvardır. Bu rehber o duvardan başlıyor: tek parça mı, ikili mi, üçlü mü, galeri duvarı mı; hangisi kaç santim yer kaplar, kaça mal olur. Sonra TV duvarına, yemek köşesine ve renk seçimine geçiyor.",
    cover: "the-starry-night",
    photo: LIFESTYLE.rehberGaleriDuvariKanepe,
    published: "2026-12-18",
    updated: "2026-12-19",
    blocks: [
      {
        heading: "Hangi duvar",
        paragraphs: [
          "Salonda poster için üç aday duvar var. Birincisi kanepenin arkası: odaya girince ilk görülen yüzeydir ve en büyük düzeni kaldırır. İkincisi TV duvarı: zaten koyu bir dikdörtgen taşıdığı için dikkatli kurulmalıdır. Üçüncüsü pencereler arasındaki ya da kapı yanındaki dar duvarlar: tek bir dikey poster için biçilmiş kaftandır.",
          "Bütün duvarları doldurma. Bir ana duvar seç, en büyük düzeni oraya kur; diğer duvarlarda tek parçayla yetin ya da boş bırak. Her duvarı dolu olan salon kalabalık görünür ve hiçbir poster öne çıkmaz.",
        ],
      },
      {
        heading: "Kanepe üstü için dört düzen",
        paragraphs: [
          "Kanepe üstünde dört düzen iyi çalışır: tek büyük parça, yan yana ikili, üçleme ve altılı ızgara. Ölçü hepsinde aynı kuraldan çıkar: düzenin toplam genişliği kanepenin üçte ikisi kadar olsun. 210 cm'lik üçlü kanepede bu yaklaşık 140 cm eder; ikili ve üçleme bu genişliğe en yakın iki düzendir.",
          "İkili ve üçleme bu genişliği tutturur; tek parça ve altılı ızgara daha dardır, iki kişilik kanepeye uyar. Fiyatlar çerçevesiz baskı ve çerçeveli tablo olarak ayrı yazıldı.",
          "Tek büyük parça en sakin çözümdür ama 60 × 90 cm dikey asıldığında üçlü kanepede dar kalır; yatay bir posteri 60 × 90 basıp yatay asarsan 90 cm genişlik iki kişilik kanepeyi taşır. İkili, üçlü kanepenin klasik çözümüdür. Üçleme ritim verir ve bir seriyi (aynı sanatçı, aynı festival) göstermenin en iyi yoludur. Altılı ızgara en çok poster gösteren ve en düzenli duran seçenektir.",
        ],
        points: [
          "Tek parça, 60 × 90 cm yatay: 92 cm genişlik · baskı 3.900 TL, çerçeveli 6.900 TL",
          "İkili, iki 60 × 90 cm, 10 cm aralık: 134 cm genişlik · baskı 7.800 TL, çerçeveli 13.800 TL",
          "Üçleme, üç 40 × 50 cm, 7 cm aralık: 140 cm genişlik · baskı 4.050 TL, çerçeveli 10.050 TL",
          "Altılı ızgara, altı 30 × 40 cm, 6 cm aralık: 108 × 90 cm · baskı 5.670 TL, çerçeveli 14.670 TL",
        ],
        photo: LIFESTYLE.rehberGaleriDuvariAsimetrik,
      },
      {
        heading: "TV duvarı",
        paragraphs: [
          "Kapalı bir televizyon duvarda siyah bir dikdörtgendir; onu yok sayma, düzenin bir parçası say. En kolay yol TV'nin bir yanına iki ya da üç posteri dikey sütun halinde asmaktır: sütunun üst kenarı TV'nin üst kenarıyla, alt kenarı konsolla hizalanır. Siyah çerçeve ekranın siyahıyla bağ kurar ve TV düzenin dışında kalmış gibi görünmez.",
          "TV'nin tam üstüne poster asma; ekran açıkken göz ikisi arasında gider gelir ve boynun da yukarı bakmaktan yorulur. Posterle ekran arasında en az 15 cm boşluk bırak.",
        ],
      },
      {
        heading: "Yemek köşesi ve dar duvarlar",
        paragraphs: [
          "Yemek masasının yanındaki duvarda insanlar oturarak bakar; bu yüzden merkez çizgisini göz hizasının 10 ile 15 cm altına, 135 cm civarına indir. 160 cm'lik masa için tek 50 × 70 ya da yan yana iki 40 × 50 yeter. Yeme içme posterleri ve eski reklam afişleri bu köşenin alışılmış seçimidir.",
          "Pencereler arasındaki 60 ile 80 cm'lik dar duvara tek bir dikey 40 × 50 ya da 50 × 70 as. Kitaplığın bir rafına yaslanmış 21 × 30 ya da 30 × 40 çerçeve de çivi çakmadan duvar dekorasyonuna katılır.",
        ],
      },
      {
        heading: "Rengi odaya bağla",
        paragraphs: [
          "Posterin odaya ait görünmesi için odadaki bir rengi tekrar etmesi yeter. Halıdaki kiremit, yastıktaki hardal ya da koltuğun mavisi posterde küçük bir alanda bile geçiyorsa bağ kurulur. Liste sayfalarımızdaki renk filtresi tam bunun için: on renkten birini seç, o rengi taşıyan posterleri gör.",
          "Nötr bir salonda (bej, gri, beyaz) iki yol var. Renkli tek bir büyük poster odanın tek vurgusu olur; ya da siyah beyaz ve toprak tonlu posterlerle sakinliği korursun. İkisinin ortası, yani çok sayıda farklı renkli poster, nötr salonda en zor tutan seçimdir.",
        ],
      },
      {
        heading: "Salona ne asılır",
        paragraphs: [
          "Salon seçkimizdeki posterlerin çoğu tek başına duvar taşıyabilen işler: Van Gogh'un Yıldızlı Gece'si, Hokusai'nin Büyük Dalga'sı, Hopper'ın Nighthawks'ı, Miró ve Kandinsky'nin soyutları. Ünlü tablolar klasik ve ahşap ağırlıklı salonlarda, Bauhaus ve soyut işler modern salonlarda, film afişleri ve caz posterleri ise sahibinin zevkini göstermesini istediğin salonlarda iyi durur.",
          "Kararı duvarda ver: ücretsiz duvar tasarlayıcıya duvarının ölçüsünü gir, posteri seç, 50 × 70'i, bu boyda basılıyorsa 60 × 90'ı ve dört çerçeve rengini karşılaştır. Posterin dış genişliğini kanepeninkiyle kıyasla.",
        ],
      },
    ],
    related: [
      { href: "/posters/c/salon", label: "Salon için posterler" },
      { href: "/rehber/galeri-duvari", label: "Galeri duvarı nasıl kurulur" },
      { href: "/rehber/poster-boyutu", label: "Hangi odaya hangi boy poster" },
      { href: "/app/sablon", label: "Hazır duvar düzenleri" },
      { href: "/posters/c/60x90-poster", label: "60 × 90 posterler" },
    ],
  },
  {
    slug: "poster-asma",
    name: "Poster asma ve koruma",
    title: "Poster nasıl asılır ve korunur",
    metaTitle: "Poster nasıl asılır · duvar tipi, delmeden asma, koruma",
    description:
      "Poster asma rehberi: alçıpan, tuğla ve beton duvarda kanca seçimi, duvarı delmeden asma yolları, doğru yükseklik, güneş ve nemden koruma, temizlik ve saklama.",
    teaser:
      "Alçıpan duvara çivi tutar mı, kiracıyken duvarı delmeden çerçeve asılır mı, poster güneşte solar mı? Duvar tipine göre kanca seçimini, delmeden asmanın üç yolunu, 150 cm kuralını ve posterin yıllarca ilk günkü gibi kalması için yapılacakları sırayla anlatıyoruz.",
    lead:
      "Posteri seçmek işin yarısı; diğer yarısı onu duvara doğru asmak ve yıllarca iyi durmasını sağlamak. Bu rehber duvarının tipine göre hangi kancayı kullanacağını, duvarı delmek istemiyorsan ne yapabileceğini, posteri güneşten ve nemden nasıl koruyacağını ve taşınırken nasıl saklayacağını anlatıyor.",
    cover: "nighthawks",
    photo: LIFESTYLE.rehberPosterBoyutuKoridor,
    published: "2026-12-18",
    updated: "2026-12-19",
    blocks: [
      {
        heading: "Çerçeveli mi, çerçevesiz mi",
        paragraphs: [
          "Posteri uzun süre aynı duvarda tutacaksan çerçeveli as; geçici bir duvar ya da sık değişen bir köşe için çerçevesiz asmak yeterlidir. Çerçeve kâğıdı düz tutar, önünü kapatır ve köşelerini korur. Çerçevesiz asarken bant, raptiye ya da ahşap çıta kullanırsın; her biri kâğıtta bir miktar iz bırakır ya da kenarları açıkta bırakır.",
          "Çerçevesiz poster asmanın yolları var: maskeleme bandı, çift taraflı bant, raptiye, mıknatıslı ahşap çıtalar. Hepsinin bir bedeli olur. Bant kâğıdın arkasında iz bırakır ve sökerken yüzeyi kaldırabilir; raptiye köşeleri deler; çıta posteri yalnızca üstten ve alttan tutar, kenarlar zamanla içe kıvrılır. Geçici bir duvar, öğrenci evi ya da sık değişen bir köşe için bunlar yeterlidir.",
          "Kalıcı bir yer için doğru yol olan çerçeve tek kancayla asılır. Bizim çerçevelerde cam yerine kırılmaz şeffaf panel var; düşse bile dağılmaz.",
        ],
      },
      {
        heading: "Duvarına göre kanca",
        paragraphs: [
          "Kancayı duvarın tipi belirler: tuğla ve sıvalı duvarda çelik çivi, betonda dübel ve vida, alçıpanda alçıpan dübeli ya da alçıpan kancası kullan. 60 × 90 gibi büyük bir çerçeveyi hangi duvarda olursa olsun dübelle as. Duvarının hangi tipte olduğunu bilmiyorsan parmağınla vurup sesini dinlemen yeterli.",
          "Önce duvarın tipini öğren: parmağınla vur. Tok ses beton ya da tuğladır, boş ve davul gibi ses alçıpandır. Tuğla ve sıvalı duvarda çelik çivi çoğu çerçeve için yeterlidir; çiviyi düz değil, yukarıdan aşağıya 45 derece eğimle çak ki yük çiviyi duvara bastırsın. Sert betonda çivi eğilir; 6 mm matkap ucuyla delip plastik dübel ve vida kullan.",
          "Alçıpanda düz çivi tutmaz, zamanla deliği genişletir. Alçıpan dübeli (kelebek ya da burgulu tip) kullan; küçük çerçeveler için çapraz çakılan ince çivili alçıpan kancaları da iş görür.",
        ],
        points: [
          "Tuğla ve sıva: çelik çivi, 45 derece eğimle",
          "Beton: 6 mm matkap, plastik dübel, vida",
          "Alçıpan: alçıpan dübeli ya da alçıpan kancası",
        ],
      },
      {
        heading: "Duvarı delmeden asmak",
        paragraphs: [
          "Kiracıysan ya da fayansa, boyalı ahşaba asacaksan üç yol var. Birincisi yapışkanlı askı şeritleri: duvara ve çerçevenin arkasına yapışır, talimatına göre sökülünce sağlam boyada çoğunlukla iz bırakmaz. Paketin üstünde taşıma kapasitesi yazar; çerçevenin ağırlığını tart ve kapasitesi en az iki katı olan şeridi seç. Pürüzlü, nemli ya da yeni boyanmış duvarda tutmaz.",
          "Bizim çerçevelerin 1 cm'lik pervazı şerit için dardır; önce yapışkanlı kancayı ya da yaslamayı düşün.",
          "İkincisi yaslamak: çerçeveyi konsolun, şöminenin ya da kitaplık rafının üstüne duvara yaslayarak koy. Farklı boyda iki üç çerçeveyi üst üste bindirerek yaslamak başlı başına bir düzendir ve yer değiştirmek bir saniye sürer. Üçüncüsü resim rafı: duvara tek bir ince raf asılır, çerçeveler rafa dizilir; iki vida deliğiyle on posterlik yer açılır.",
        ],
      },
      {
        heading: "Doğru yükseklik",
        paragraphs: [
          "Posterin merkezi yerden 145 ile 150 cm yükseklikte olsun; müze ve galerilerin kullandığı göz hizası budur. Kancanın yerini bulmak için çerçevenin yüksekliğinin yarısını 150'ye ekle, sonra çerçevenin üst kenarıyla askı aparatı arasındaki mesafeyi çıkar. 52 × 72 cm'lik çerçevede aparat üstten 5 cm aşağıdaysa kanca 150 + 36 - 5 = 181 cm'ye gelir.",
          "Mobilyanın üstünde kural değişir: çerçevenin alt kenarı kanepe sırtının ya da konsolun 15 ile 25 cm, yatak başlığının 15 ile 20 cm üstünde dursun. Yemek masası yanı gibi oturarak bakılan yerlerde merkezi 135 cm'ye indir. Asınca su terazisiyle kontrol et; alt köşelere yapıştırılan iki küçük keçe tampon çerçevenin kaymasını önler.",
        ],
      },
      {
        heading: "Güneş, nem ve ısı",
        paragraphs: [
          "Bir posteri en çok üç şey yıpratır. Doğrudan güneş renkleri açar; güneşin saatlerce vurduğu duvar yerine yan duvarı seç. Nem kâğıdı dalgalandırır; buharlı banyoya ve ocağın yakınına poster asma. Isı kâğıdı kurutur ve sarartır; kaloriferin tam üstüne asacaksan arada en az 30 cm bırak.",
          "Posterlerimiz 300 g mat kuşe kâğıda basılır; kalın kâğıt ince afiş kâğıdına göre daha az dalgalanır ve mat yüzey parmak izini parlak kâğıt kadar göstermez. Yine de baskı yüzeyine çıplak elle dokunmamak en iyisidir.",
        ],
      },
      {
        heading: "Temizlik",
        paragraphs: [
          "Çerçevenin koruma panelini kuru ya da hafif nemli mikrofiber bezle sil. Cam temizleyici sprey, alkol ve aşındırıcı temizleyici paneli matlaştırır; bezi hafifçe nemlendir, çerçeveye doğrudan bir şey sıkma. Ahşap pervazın tozunu kuru bezle al. Çerçevesiz posterin tozu yumuşak, kuru bir fırçayla alınır; ıslak bez baskıya değmemeli.",
        ],
      },
      {
        heading: "Saklama ve taşıma",
        paragraphs: [
          "Asmadığın posteri düz sakla: iki temiz karton arasında, yatay, üstüne ağırlık koymadan. Düz saklayacak yerin yoksa baskı yüzü dışa gelecek şekilde geniş bir rulo yap ve koli tüpünde tut; dar sarılan rulo kâğıtta kalıcı kıvrım bırakır. Rulodan çıkan posteri ters yöne hafifçe sarıp bir gün temiz bir yüzeyde, köşelerinde kitaplarla beklet; düzelir.",
          "Taşınırken çerçeveleri yüz yüze, aralarına karton koyarak dik taşı; yatay üst üste dizilirse alttakinin paneli çizilir. Köşeleri baloncuklu naylonla sar.",
        ],
      },
    ],
    related: [
      { href: "/rehber/cerceveleme", label: "Poster nasıl çerçevelenir" },
      { href: "/rehber/galeri-duvari", label: "Galeri duvarı nasıl kurulur" },
      { href: "/cerceveler", label: "Çerçeveler ve fiyatları" },
      { href: "/posters/c/cerceveli", label: "Çerçeveli posterler" },
    ],
  },
  {
    slug: "film-afisi-koleksiyonu",
    name: "Film afişi koleksiyonu",
    title: "Film afişi koleksiyonu nasıl kurulur",
    metaTitle: "Film afişi koleksiyonu · yönetmen, festival, düzen, boyut",
    description:
      "Film afişi koleksiyonu kurma rehberi: yönetmene, festivale ya da döneme göre seçki, doğru boyut ve çerçeve, üçleme ve ızgara düzenleri, katalogdan örnek setler.",
    teaser:
      "Sevdiğin on filmin afişini yan yana asınca neden dağınık duruyor? Koleksiyonu bir eksene oturtmak gerekiyor: bir yönetmen, bir festival ya da bir dönem. Katalogdaki 35 film afişinden örnek setlerle seçkiyi, neredeyse her afişte bulunan 50 × 70 boyunu, siyah çerçeveyi ve üçleme ile ızgara düzenini anlatıyoruz.",
    lead:
      "Film afişi duvara asılan en kişisel şeylerden biridir: ne izlediğini, neyi sevdiğini söyler. Ama sevilen filmlerin afişleri yan yana geldiğinde çoğu zaman birbirine uymaz; biri fotoğraf, biri illüstrasyon, biri kırmızı, biri pastel. Bu rehber koleksiyonu bir eksene oturtmayı, doğru boyu ve çerçeveyi seçmeyi ve afişleri duvarda bir seri gibi göstermeyi anlatıyor.",
    cover: "the-french-dispatch",
    photo: LIFESTYLE.rehberGaleriDuvari,
    published: "2026-12-18",
    updated: "2026-12-19",
    blocks: [
      {
        heading: "Bir eksen seç",
        paragraphs: [
          "Koleksiyon, ortak bir şeyi olan parçalardır; film afişinde bu ortaklığı dört eksenden biri kurar: yönetmen, festival, dönem ya da renk. Birini seç ve yeni afiş alırken ona sadık kal. Hangisinden başlayacağını bilmiyorsan en çok sevdiğin filmin yönetmenine bak; aynı yönetmenin iki filmi iyi bir başlangıçtır.",
          "Yönetmen: aynı yönetmenin filmleri konuşur; katalogda Jacques Tati'nin Playtime ve Jour de fête'i, Yorgos Lanthimos'un The Lobster ve The Killing of a Sacred Deer'ı, John Cassavetes'in Gloria ve The Killing of a Chinese Bookie'si yan yana durmaya hazır ikililer. Festival: Cannes'ın 2017, 2021, 2022 ve 2023 afişleri aynı festivalin dört yılını taşır ve dörtlü bir seri kurar.",
          "Dönem: Casablanca, Jules and Jim, L'Avventura ve Zorba the Greek 1940'lardan 1960'lara uzanan klasiklerdir; afişlerinin renkleri farklı olduğu için onları aynı boy ve aynı çerçeve rengiyle bir araya getir. Renk: konusu ne olursa olsun aynı renk ailesindeki afişler bir arada durur; liste sayfasındaki renk filtresiyle kırmızı ya da sarı ağırlıklı afişleri ayırabilirsin.",
        ],
        points: [
          "Yönetmen: Tati, Lanthimos, Cassavetes ikilileri",
          "Festival: Cannes 2017, 2021, 2022, 2023",
          "Dönem: Casablanca, Jules and Jim, L'Avventura, Zorba the Greek",
          "Renk: liste sayfasındaki renk filtresiyle",
        ],
      },
      {
        heading: "Fotoğraf mı, illüstrasyon mu",
        paragraphs: [
          "İkisi de olur, ama bir duvarda birini seç. Afişler iki aileye ayrılır: oyuncu fotoğrafı taşıyanlar ve çizim ya da tipografiyle kurulanlar. İki aileyi aynı sırada karıştırmak düzeni böler; tek aileyle kurulan duvar seri gibi okunur. İkisini de istiyorsan fotoğraflı afişleri bir sıraya, illüstrasyonları diğer sıraya koy.",
          "The French Dispatch, Anatomy of a Fall ve Zorba the Greek gibi çizim ağırlıklı afişler filmi izlememiş birine de poster olarak hitap eder; misafir odası ve salon için daha kolay seçimlerdir. Fotoğraflı afişler filmi bilen için güçlüdür; çalışma odası ve koridor onlara daha uygun.",
        ],
      },
      {
        heading: "Boyut",
        paragraphs: [
          "Film afişi koleksiyonunun ortak boyu 50 × 70'tir: neredeyse her afiş bu boyda var ve tek başına da seri halinde de duvarı taşır. Küçük bir köşe ya da raf için 21 × 30'luk bir seri kurabilirsin. Hangi boyu seçersen seç, seride bütün afişler aynı boy olsun; farklı boylar seriyi böler.",
          "Katalogdaki 35 film afişinin hepsi 21 × 30 cm, 34'ü 50 × 70 cm basılır; 30 × 40'ta 16, 40 × 50'de 12, 60 × 90'da 7 afiş var. Bir boy, afişin kaynak dosyası o boyda net basıyorsa listelenir; hangi afişin hangi boylarda olduğu kendi sayfasında fiyatıyla yazar.",
          "60 × 90 isteyen için seçenek az ama var: The French Dispatch, Anatomy of a Fall ve Zorba the Greek bu boya çıkan afişlerden.",
        ],
      },
      {
        heading: "Çerçeve",
        paragraphs: [
          "Film afişinin alışılmış çerçevesi siyahtır: sinema salonunun karanlığını hatırlatır, afişin renklerini duvardan ayırır ve farklı afişleri tek bir seri gibi gösterir. Eski filmlerin krem ve sepya tonlu afişlerinde ceviz de iyi durur. Koleksiyonda bütün çerçeveler aynı renk olsun; afişler zaten birbirinden farklı, onları bağlayan şey çerçevedir.",
          "Ürün sayfasından çerçeveli tablo seçtiğinde afiş çerçeveye paspartusuz, kenardan kenara yerleşir; film afişi için doğru olan da budur.",
        ],
      },
      {
        heading: "Duvarda düzen",
        paragraphs: [
          "Düzeni afiş sayısı belirler: üç afiş tek sıra üçleme, dört afiş 2 × 2 ızgara, altı afiş iki sıralı ızgara olur. Aralığı bütün düzende aynı tut ve afişleri aynı boyda al. Sayı sürekli artacaksa çivi çakmak yerine resim rafı kur; yeni afişi rafa eklemek düzeni bozmaz.",
          "Üç afiş için üçleme: 50 × 70 boyunda üç afiş, 8 cm aralıkla tek sıra, 172 cm genişlik; üçlü kanepenin ya da uzun bir konsolun üstüne oturur. Aynı yönetmenin üç filmi ya da bir festivalin üç yılı için ideal. Dört Cannes afişi 40 × 50 boyunda 2 × 2 ızgarada 90 × 110 cm'lik bir blok olur. Altı afişlik 21 × 30 ızgara, iki sıra üçer afiş, 5 cm aralıkla yalnızca 79 × 69 cm yer kaplar; çalışma masasının üstü için doğru ölçü.",
          "Koleksiyon büyüyecekse resim rafı düşün: afişler rafa yaslanır, yeni gelen eskinin önüne geçer, duvarda yeni delik açılmaz. Düzeni asmadan önce ücretsiz duvar tasarlayıcıda kur; hazır düzenlerden birini açıp çerçeveleri kendi afişlerinle doldurabilirsin.",
        ],
      },
      {
        heading: "Nereye asılır",
        paragraphs: [
          "Koridor film afişinin doğal yeridir: yakından bakılır, künye ve oyuncu adları okunur. TV duvarında ekranın yanına dikey bir sütun, sinema köşesi hissi verir. Çalışma odasında masanın karşısına tek 60 × 90, her gün görmek istediğin film için iyi bir yer. Yatak odasında korku ve gerilim afişlerinden uzak dur; sakin renkli bir festival afişi daha rahat durur.",
        ],
      },
    ],
    related: [
      { href: "/posters/c/film-posters", label: "Film afişleri" },
      { href: "/posters/c/festival-afisleri", label: "Festival afişleri" },
      { href: "/app/sablon", label: "Hazır duvar düzenleri" },
      { href: "/rehber/galeri-duvari", label: "Galeri duvarı nasıl kurulur" },
      { href: "/posters/c/60x90-poster", label: "60 × 90 posterler" },
    ],
  },
];

/** Every guide, in the order /rehber lists them. The newer ones live in lib/guides/, one file each. */
export const GUIDES: readonly Guide[] = [
  posterRehberi,
  ...CORE_GUIDES,
  cerceveliMi,
  fiyatlar,
  kanvasFarki,
  posterKagidi,
  dijitalPoster,
  kanepeUstu,
  ucluSet,
  yatakBasi,
  civisizAsma,
  ofisDuvari,
  kafeDuvari,
  yildizliGece,
  bauhausAfisleri,
];

/** The six guides after this one in the list (wrapping round), so every guide gets links from six others. */
export function nextGuides(slug: string, n = 6): Guide[] {
  const i = GUIDES.findIndex((g) => g.slug === slug);
  return Array.from({ length: n }, (_, k) => GUIDES[(i + 1 + k) % GUIDES.length]);
}

export const getGuide = (slug: string): Guide | undefined => GUIDES.find((g) => g.slug === slug);
