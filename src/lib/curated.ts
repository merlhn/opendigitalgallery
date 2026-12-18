import { POSTERS, getPoster, type Poster } from "@/lib/posters";
import { POSTER_PRINT_SIZES } from "@/lib/posterPrintSizes";
import type { PrintSizeCode } from "@/lib/printPrices";

// Curated listings beyond the 13 categories: artist pages (/posters/a/…)
// and collections by format, period and room (/posters/c/…). Each one is
// a hand-picked list of catalog slugs plus the search copy for its page.
// A slug that is not in the catalog throws at module load, so a renamed
// poster can't silently empty a page.

export type Curated = {
  slug: string;
  /** Short name for menus, footer and breadcrumbs. */
  name: string;
  h1: string;
  /** <title> without the brand suffix. */
  title: string;
  description: string;
  heroBody: string;
  /** Poster on the collection card and in the share image. */
  cover: string;
  /** Artist pages: the sanatçı's Wikipedia page, for the Person schema's sameAs. */
  wikipedia?: string;
  intro: string[];
  posters: Poster[];
};

type CuratedDef = Omit<Curated, "posters"> & { slugs: readonly string[] | (() => Poster[]) };

function resolve(def: CuratedDef): Curated {
  const posters =
    typeof def.slugs === "function"
      ? def.slugs()
      : def.slugs.map((slug) => {
          const p = getPoster(slug);
          if (!p) throw new Error(`curated.ts: unknown poster "${slug}" in "${def.slug}"`);
          return p;
        });
  if (!getPoster(def.cover)) throw new Error(`curated.ts: unknown cover "${def.cover}" in "${def.slug}"`);
  const { slugs: _slugs, ...rest } = def;
  void _slugs;
  return { ...rest, posters };
}

// ---------------------------------------------------------------- artists

const ARTIST_DEFS: CuratedDef[] = [
  {
    slug: "van-gogh",
    name: "Van Gogh",
    h1: "Van Gogh posterleri",
    title: "Van Gogh posterleri · Yıldızlı Gece, Ayçiçekleri, İrisler",
    description:
      "Vincent van Gogh'un 11 tablosu poster ve çerçeveli tablo olarak: Yıldızlı Gece, Café Terrace, Irises, Ayçiçekleri, Roses ve 1887 otoportresi. 300 g mat kağıda baskı.",
    heroBody: "Vincent van Gogh'un on bir tablosu poster ve çerçeveli tablo olarak: De sterrennacht (Yıldızlı Gece), Terrasse du café le soir, Vase with Twelve Sunflowers, Irises, Roses ve 1887 otoportresi. Müze taramalarından 300 gram mat kağıda baskı; salon için 50 × 70 ve 60 × 90 cm.",
    wikipedia: "https://en.wikipedia.org/wiki/Vincent_van_Gogh",
    cover: "the-starry-night",
    slugs: [
      "the-starry-night",
      "cafe-terrace-at-night",
      "vase-with-twelve-sunflowers",
      "irises-van-gogh",
      "roses-van-gogh",
      "vase-with-pink-roses",
      "van-gogh-self-portrait-1887",
      "portrait-of-joseph-roulin",
      "langlois-bridge-at-arles",
      "farmhouse-in-provence",
      "bleachery-at-scheveningen",
    ],
    intro: [
      "Vincent van Gogh (1853–1890) on yıllık kısa bir dönemde resim yaptı ve bugün dünyanın en çok tanınan tablolarını bıraktı. Bu sayfadaki on bir eser, Hollanda yıllarından Scheveningen'deki çamaşırhane (1882) ile başlıyor; Paris dönemi 1887 otoportresi, Arles yılı Terrasse du café le soir, Langlois Köprüsü, Provence'ta bir çiftlik evi, Vase with Twelve Sunflowers ve postacı Joseph Roulin'in portresiyle devam ediyor.",
      "Saint-Rémy'de yaptığı De sterrennacht (Yıldızlı Gece, 1889) ve Irises ile son yılı 1890'dan Roses ve Vase with Pink Roses koleksiyonu tamamlıyor. Her tablonun sayfasında eserin tarihi, nerede yapıldığı ve hikâyesi yazar.",
      "Van Gogh'un kalın fırça darbeleri ve doygun renkleri büyük boyutta en iyi görünür: salon için 50 × 70 ya da 60 × 90 cm tek parça, koridor için 30 × 40 cm'lik ikili seri. Baskılar 300 gram mat kuşe kağıda yapılır; meşe çerçeve sarı ve mavileri ısıtır, siyah çerçeve Yıldızlı Gece'yi keskinleştirir. Satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Van Gogh posteri seçerken odaya göre git: Yıldızlı Gece ve Irises mavi ağırlıklı, salon ve çalışma odasında koyu ya da lacivert duvarla güçlenir; Ayçiçekleri ve Roses sıcak tonlu, mutfak ve yemek odasında ışık alan duvara yakışır. Terrasse du café le soir ikisinin arasında durur ve kafe duvarlarının klasiğidir. Üçlü seri için aynı dönemden üç tablo (Arles 1888: Café Terrace, Ayçiçekleri, Roulin) aynı çerçevede yan yana en tutarlı sonucu verir. Fırça dokusu mat kağıtta parlak kağıttan daha iyi okunur. Her sayfada beş boyut, dört çerçeve rengi ve dijital dosya seçeneği var.",
    ],
  },
  {
    slug: "matisse",
    name: "Matisse",
    h1: "Matisse posterleri",
    title: "Matisse posterleri · Nu bleu II, Jazz, kâğıt kesmeler",
    description:
      "Henri Matisse'in 7 eseri poster ve çerçeveli tablo olarak: Nu bleu II, Jazz 1947, Le Cœur, Madame de Pompadour ve Berggruen sergi afişleri. 300 g mat baskı.",
    heroBody: "Henri Matisse'in yedi eseri poster ve çerçeveli tablo olarak: Nu bleu II, Jazz (1947), Le Cœur, Madame de Pompadour ve Berggruen sergi afişleri. Kâğıt kesme serisinin düz renkleri modern salon ve yatak odası için; huş ve meşe çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Henri_Matisse",
    cover: "blue-nude-ii",
    slugs: [
      "blue-nude-ii",
      "matisse-jazz-1947",
      "matisse-the-heart",
      "madame-de-pompadour-matisse",
      "matisse-nu-se-reposant",
      "matisse-berggruen-1953",
      "interior-with-etruscan-vase",
    ],
    intro: [
      "Henri Matisse (1869–1954) son yıllarında fırçayı bırakıp boyalı kâğıtları makasla kesmeye başladı; bu sayfadaki eserlerin çoğu o dönemden. Nu bleu II (1952) kâğıt kesme serisinin en tanınan figürü, Jazz (1947) aynı tekniğin kitap hâli, Le Cœur ve Madame de Pompadour (1951) yine bu seriden. Intérieur au vase étrusque (1940) ise Nice yıllarının renkli bir iç mekânı.",
      "Berggruen & Cie'nin Paris'teki Matisse sergileri için hazırlanan 1953 afişi ve Nu se reposant posteri, sanatçının çizgisini sergi afişi olarak taşıyor. Her eserin sayfasında tarih ve hikâye yazar.",
      "Matisse'in kesme kâğıtları düz renk ve sade biçimle çalıştığı için modern mobilyayla kolay anlaşır; salon ve yatak odası için 50 × 70 cm, koridor ve banyo girişi için 30 × 40 cm iyi çalışır. Baskılar 300 gram mat kuşe kağıda yapılır; huş ve meşe çerçeve maviyi ve sarıyı en temiz gösteren seçeneklerdir.",
      "Matisse'in kâğıt kesmeleri az renkle çalışır; bu yüzden duvar rengiyle ilişkisi önemli. Nu bleu II beyaz ve açık gri duvarda en net durur, Jazz'ın turuncu ve siyahı krem duvarla ısınır, Le Cœur'ün kırmızısı tek başına küçük bir duvarı taşır. Berggruen sergi afişleri yazı içerdiği için çalışma odası ve antre için daha uygundur. İkili düzende Nu bleu II ile Jazz aynı huş çerçevede klasik bir çifttir; üçlü için Le Cœur ortaya alınır. Kesme kâğıdın düz renkleri mat yüzeyde guaj boyaya en yakın görünümü verir. Her sayfada boyutlar, çerçeve renkleri ve dijital dosya seçeneği listelenir.",
    ],
  },
  {
    slug: "hopper",
    name: "Edward Hopper",
    h1: "Edward Hopper posterleri",
    title: "Edward Hopper posterleri · Nighthawks, Chop Suey",
    description:
      "Edward Hopper'ın 7 tablosu poster ve çerçeveli tablo olarak: Nighthawks, Early Sunday Morning, Chop Suey, Ground Swell, Lighthouse Hill. 300 g mat baskı.",
    heroBody: "Edward Hopper'ın yedi tablosu poster ve çerçeveli tablo olarak: Nighthawks, Early Sunday Morning, Chop Suey, Ground Swell ve Lighthouse Hill. Geniş yatay kompozisyonlar kanepe üstü, yemek odası ve kafe duvarı için; ceviz ve siyah çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Edward_Hopper",
    cover: "nighthawks",
    slugs: ["nighthawks", "early-sunday-morning", "chop-suey-hopper", "sunlight-in-a-cafeteria", "ground-swell", "lighthouse-hill", "blackwells-island"],
    intro: [
      "Edward Hopper (1882–1967) Amerikan şehir hayatının sessiz anlarını resmetti: boş bir sokak, gece açık bir lokanta, güneş alan bir cephe. Bu sayfada Nighthawks (1942), Early Sunday Morning (1930), Chop Suey (1929), Sunlight in a Cafeteria (1958) ve Blackwell's Island (1928) şehir tarafını; Ground Swell (1939) ile Lighthouse Hill (1927) deniz ve kıyı tarafını temsil ediyor.",
      "Hopper'ın geniş yatay kompozisyonları kanepe üstü ve yemek odası duvarı için biçilmiş kaftandır; Nighthawks ve Chop Suey kafe ve restoran duvarlarında da çok tercih edilir. Her tablonun sayfasında tarih ve hikâye yazar.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; ceviz ve siyah çerçeve Hopper'ın gölgeli paletini güçlendirir. Boyutlar ve fiyatlar tablonun sayfasında; satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Hopper'ın tabloları ışığın yönüyle okunur; asarken odanın pencere tarafını düşün. Early Sunday Morning ve Sunlight in a Cafeteria sabah ışığı resmeder, doğu cepheli odalarda doğal durur. Nighthawks ve Chop Suey gece ve iç mekân sahneleridir; bar, kafe ve loş salon için. Ground Swell ve Lighthouse Hill deniz ışığı taşır, yatak odası ve yazlık için en sakin ikisidir. Hopper'ın kompozisyonları yatay olduğu için kanepe ve konsol üstünde tek parça, 70 × 50 ya da 90 × 60 cm olarak en güçlü sonucu verir. Her sayfada boyutlar, çerçeveler ve dijital dosya seçeneği var.",
    ],
  },
  {
    slug: "hokusai",
    name: "Hokusai",
    h1: "Hokusai posterleri",
    title: "Hokusai posterleri · Büyük Dalga ve Fuji baskıları",
    description:
      "Hokusai'nin 5 ukiyo-e baskısı poster ve çerçeveli olarak: Büyük Dalga, Kırmızı Fuji, Sanka hakuu, Kajikazawa ve Goten'yama. Japon baskısı, 300 g mat kağıt.",
    heroBody: "Katsushika Hokusai'nin Fuji Dağı'nın Otuz Altı Görünümü serisinden beş ukiyo-e baskısı: Büyük Dalga (Kanagawa-oki nami ura), Kırmızı Fuji, Sanka hakuu, Kajikazawa ve Goten'yama. Japon baskısı posteri 300 gram mat kağıda; huş ve meşe çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Hokusai",
    cover: "great-wave-off-kanagawa",
    slugs: ["great-wave-off-kanagawa", "fine-wind-clear-morning", "thunderstorm-beneath-the-summit", "kajikazawa-in-kai-province", "goten-yama-hill"],
    intro: [
      "Katsushika Hokusai (1760–1849) yetmişli yaşlarında Fuji Dağı'nın Otuz Altı Görünümü serisini yaptı ve Japon ahşap baskısının en tanınan eserlerini verdi. Bu sayfadaki beş baskı o seriden: Kanagawa-oki nami ura (Büyük Dalga, y. 1831), Gaifū kaisei (Kırmızı Fuji), Sanka hakuu (Zirvenin altında fırtına), Kōshū Kajikazawa ve Tōkaidō Shinagawa Goten'yama.",
      "Ukiyo-e baskıları düz renk alanları ve net çizgileriyle hem geleneksel hem modern iç mekânlarda çalışır; Büyük Dalga mavi tonlu salon ve çalışma odalarının klasiğidir. Beş baskı yan yana koridor için güçlü bir seri oluşturur.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; huş ve meşe çerçeve Japon baskısının kağıt dokusuna en yakın görünümü verir. Boyutlar ve fiyatlar her baskının sayfasında; ücretsiz duvar tasarlayıcıda seriyi gerçek ölçekte dene.",
      "Ukiyo-e baskıları kağıt üzerine düşünülmüş eserlerdir; mat kağıt ve açık ahşap çerçeve bu kökene en yakın sunumdur. Büyük Dalga tek başına odanın merkezi olur; Kırmızı Fuji ve Sanka hakuu aynı dağın sabah ve fırtına hâlidir, ikisi yan yana güçlü bir çift verir. Kajikazawa ve Goten'yama daha sakin sahnelerdir, yatak odası ve koridor için uygundur. Beş baskıyı aynı boyutta (30 × 40 ya da 40 × 50 cm) tek sıra hâlinde asmak seriyi müze duvarı gibi okutur. Her baskının sayfasında boyutlar, çerçeve renkleri ve dijital dosya seçeneği listelenir.",
    ],
  },
  {
    slug: "schiele",
    name: "Egon Schiele",
    h1: "Egon Schiele posterleri",
    title: "Egon Schiele posterleri · 1915 figür çizimleri",
    description:
      "Egon Schiele'nin 1915 tarihli 4 çalışması poster ve çerçeveli tablo olarak: Sitzendes Paar, Two Women Embracing, Lovemaking ve Schiele's Wife with Her Little Nephew.",
    heroBody: "Egon Schiele'nin 1915 tarihli dört figür çalışması poster ve çerçeveli olarak: Sitzendes Paar, Two Women Embracing, Lovemaking ve Edith ile yeğeni. Viyana dışavurumculuğunun açık zeminli çizgisi yatak odası ve çalışma odası için; huş ya da siyah çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Egon_Schiele",
    cover: "seated-couple-schiele",
    slugs: ["seated-couple-schiele", "two-women-embracing-schiele", "lovemaking-schiele", "schieles-wife-with-nephew"],
    intro: [
      "Egon Schiele (1890–1918) Viyana'da Klimt'in çevresinde yetişti ve yirmi sekiz yıllık ömrüne dışavurumcu figür resminin en keskin çizgilerini sığdırdı. Bu sayfadaki dört çalışma 1915'ten: Sitzendes Paar (Oturan Çift), Two Women Embracing, Lovemaking ve eşi Edith ile küçük yeğenini resmeden portre.",
      "Schiele'nin kâğıt üzerine kalem ve guaj çalışmaları açık zeminli, kırılgan çizgili eserlerdir; yatak odası ve çalışma odası için 30 × 40 ve 40 × 50 cm boyutlarında, huş ya da siyah çerçevede iyi çalışır. Dört çalışma yan yana güçlü bir seri oluşturur.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her çalışmanın sayfasında tarih ve hikâye yazar. Satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Schiele'nin çizimleri kağıt dokusuyla yaşar; mat kağıt, açık paspartu ve ince çerçeve bu işlerin doğal sunumudur. Sitzendes Paar ve Two Women Embracing figürlerin birbirine yaslandığı sakin kompozisyonlardır, yatak odası için ikisi birlikte düşünülebilir. Lovemaking daha hareketli bir çizgi taşır; tek başına çalışma odası ya da koridor için. Edith ile yeğenin portresi serinin en yumuşak parçasıdır. Dördünü 30 × 40 cm'de aynı huş çerçevede yan yana asmak sanatçının aynı yıl içindeki çizgisini bir arada gösterir. Her sayfada boyutlar, çerçeveler ve dijital dosya seçeneği var.",
    ],
  },
  {
    slug: "keith-haring",
    name: "Keith Haring",
    h1: "Keith Haring posterleri",
    title: "Keith Haring posterleri · Crack Is Wack, Montreux 1983",
    description:
      "Keith Haring'in 9 afişi poster ve çerçeveli olarak: Crack Is Wack, Montreux Jazz 1983, New York Is Book Country, Tokyo 83, Absolut Haring, Paris Review.",
    heroBody: "Keith Haring'in dokuz afişi pop art posteri olarak: Crack Is Wack, Montreux Jazz 1983, New York Is Book Country, Tony Shafrazi ve Tokyo 83 sergi afişleri, Absolut Haring, The Paris Review. Genç odası, çalışma alanı ve kafe duvarı için; baskı ya da siyah çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Keith_Haring",
    cover: "crack-is-wack",
    slugs: [
      "crack-is-wack",
      "crack-is-wack-white",
      "montreux-jazz-1983",
      "new-york-book-country",
      "keith-haring-tony-shafrazi",
      "keith-haring-83-tokyo",
      "absolut-haring",
      "crack-down-haring",
      "paris-review",
    ],
    intro: [
      "Keith Haring (1958–1990) New York metrosunun boş reklam panolarına tebeşirle çizerek başladı ve on yılda dünyanın en tanınan çizgisine dönüştü. Bu sayfadaki dokuz afiş onun kamusal işlerinden: 1986 tarihli Crack Is Wack duvar resminin iki versiyonu, Crack Down! kampanya afişi, 1985 New York Is Book Country, 1983 Montreux Jazz Festivali afişi, Tony Shafrazi Gallery 1983–84 ve Tokyo 1983 sergi afişleri, Absolut Haring (1986) ve The Paris Review posteri.",
      "Haring'in kalın siyah çizgisi ve ana renkleri genç odalar, çalışma alanları, kafe ve ofis duvarları için en canlı seçeneklerden; siyah çerçeve çizgiyi güçlendirir, beyaz zeminli afişler huş çerçevede hafifler. İki üç afiş yan yana koridor için iyi çalışır.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her afişin sayfasında tarih ve kaynak yazar. Satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Haring afişleri yazı içerir; bu yüzden kompozisyon kadar metin de duvarda okunur. Crack Is Wack ve Crack Down! kamu kampanyası afişleridir, mesajlarıyla birlikte asılır. Montreux Jazz 1983 ve Tokyo 83 sergi afişleri daha sade, renk ağırlıklıdır ve salon için en uygun ikisidir. New York Is Book Country ve The Paris Review okuma köşesi ve kütüphane duvarının doğal seçimidir. Absolut Haring tek başına bar duvarı için. Siyah çerçeve Haring'in konturunu devam ettirir; beyaz zeminli afişlerde huş çerçeve kağıdı hafifletir. Her afişin sayfasında boyutlar ve dijital dosya seçeneği listelenir.",
    ],
  },
  {
    slug: "miro",
    name: "Joan Miró",
    h1: "Joan Miró posterleri",
    title: "Joan Miró posterleri · Granollers, El Sol, Maeght",
    description:
      "Joan Miró'nun 6 sergi afişi poster ve çerçeveli tablo olarak: Granollers 1971, El Sol 1949, Lyngby 1966, Paris 1958, Tokyo 1966 ve Galerie Maeght.",
    heroBody: "Joan Miró'nun altı sergi afişi soyut sanat posteri olarak: Granollers 1971, El Sol 1949, Lyngby 1966, Paris 1958, Tokyo 1966 ve Galerie Maeght. Beyaz zemin üzerine ana renkler; modern salon ve çalışma odası için, baskı ya da meşe çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Joan_Mir%C3%B3",
    cover: "joan-miro-granollers",
    slugs: ["joan-miro-granollers", "joan-miro-1949", "miro-galerie-maeght-colour", "joan-miro-1966", "miro-paris-1958", "miro-tokyo-1966"],
    intro: [
      "Joan Miró (1893–1983) Katalan sürrealizminin yıldız, kuş ve güneş işaretlerini elli yıl boyunca sergi afişlerine de taşıdı; o afişler bugün soyut sanat posterinin klasikleri. Bu sayfada Granollers 1971, El Sol 1949, Lyngby Rådhus 1966, Paris 1958, Tokyo 1966 ve Galerie Maeght sergileri için yapılmış altı afiş var.",
      "Miró'nun beyaz zemin üzerine ana renkli, az sayıda biçimle kurduğu kompozisyonlar modern salon ve çalışma odalarında tek başına güçlü durur; iki Miró afişi aynı meşe çerçevede yan yana klasik bir ikilidir.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her afişin sayfasında sergi ve yıl bilgisi yazar. Satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Miró afişleri düz beyaz zemin üzerine birkaç renk ve işaretle kurulur; duvarda nefes alanı ister. Tek Miró afişini geniş bir duvarın ortasına, etrafı boş bırakarak asmak en güçlü sonucu verir. Granollers 1971 ve Tokyo 1966 en renkli ikisidir, salon için; El Sol 1949 ve Paris 1958 daha sade, çalışma odası ve antre için. Lyngby 1966 ile Galerie Maeght afişi sergi tipografisiyle koridorda yan yana iyi çalışır. Meşe çerçeve Miró'nun sıcak sarısını ve kırmızısını taşır, siyah çerçeve işaretleri keskinleştirir. Her afişin sayfasında boyutlar ve dijital dosya seçeneği var.",
    ],
  },
  {
    slug: "bauhaus",
    name: "Bauhaus",
    h1: "Bauhaus posterleri",
    title: "Bauhaus posterleri · 1919–1923 sergi afişleri",
    description:
      "18 Bauhaus posteri baskı ya da çerçeveli tablo olarak: Weimar 1923 sergi afişi, Bauhaus-Archiv posterleri, daire ve üçgen kompozisyonları, Less Is More.",
    heroBody: "On sekiz Bauhaus posteri: Weimar 1919 ve 1923 sergi afişlerinin yorumları, Bauhaus-Archiv Berlin posterleri, daire, nokta ve üçgen kompozisyonları, Less Is More tipografisi. Çalışma odası, ofis ve koridor için üçlü seri; baskı ya da siyah ve meşe çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Bauhaus",
    cover: "bauhaus-ausstellung-weimar-1923",
    slugs: [
      "bauhaus-ausstellung-weimar-1923",
      "bauhaus-exhibition-1923-blocks",
      "bauhaus-archiv-vom-bauhaus",
      "bauhaus-archiv-bestande",
      "bauhaus-ausstellung-stripes",
      "bauhaus-1919-circles",
      "bauhaus-1919-dots",
      "bauhaus-1919-teal-orange",
      "bauhaus-1923-triangle",
      "bauhaus-juli-1923",
      "bauhaus-three-circles",
      "bauhaus-geometric-orange",
      "bauhaus-double-eye",
      "bauhaus-single-eye",
      "bauhaus-riot",
      "bauhaus-alternative",
      "bauhaus-sketch",
      "less-is-more",
    ],
    intro: [
      "Bauhaus, 1919'da Weimar'da kurulan ve 1933'te kapatılana kadar Dessau ve Berlin'de süren tasarım okulu; daire, kare ve üçgenle ana renkleri birleştiren dili bugün hâlâ modern iç mekânın temel taşı. Bu sayfada okulun 1919 ve 1923 sergi afişlerinin yorumları, Bauhaus-Archiv Berlin'in posterleri ve okulun geometrisinden türetilmiş kompozisyonlar var; Less Is More tipografisi de Bauhaus harfleriyle kurulmuş.",
      "Bauhaus posterleri aynı siyah ya da meşe çerçevede üçlü seri olarak en iyi sonucu verir: çalışma odası, ofis ve koridor için klasik düzen budur. Krem zeminli afişler açık duvarda, lacivert ve turuncu kompozisyonlar koyu mobilyayla öne çıkar.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her posterin sayfasında boyutlar ve fiyatlar listelenir. Ücretsiz duvar tasarlayıcıda üçlü seriyi gerçek ölçekte dene.",
      "Bauhaus posteri seçerken üç ana aileyi ayır: sergi afişleri (Weimar 1923, Juli 1923) yazı ve tarih taşır, çalışma odası ve ofis için; geometrik kompozisyonlar (daireler, noktalar, üçgen, üç daire) yazısızdır ve salon için en sakin seçeneklerdir; Bauhaus-Archiv posterleri arşiv tipografisiyle koridor ve antre için. Üçlü düzende bir sergi afişi ile iki geometrik kompozisyon aynı siyah çerçevede dengeli durur. Krem zeminli afişler beyaz duvarda hafif, lacivert ve turuncu kompozisyonlar koyu duvarda güçlü görünür. Her posterin sayfasında boyutlar, çerçeve renkleri ve dijital dosya seçeneği listelenir.",
    ],
  },
  {
    slug: "warhol",
    name: "Andy Warhol",
    h1: "Andy Warhol posterleri",
    title: "Andy Warhol posterleri · Bergman ve Grace Kelly",
    description:
      "Andy Warhol'un 1985 Düsseldorf serisinden 4 portre poster ve çerçeveli olarak: Grace Kelly, Ingrid Bergman (Herself, The Nun, With Hat).",
    heroBody: "Andy Warhol'un 1985 Düsseldorf serisinden dört portre pop art posteri olarak: Grace Kelly ve üç Ingrid Bergman (Herself, The Nun, With Hat). Parlak renk blokları beyaz duvarda tek başına yeter; baskı ya da siyah çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Andy_Warhol",
    cover: "grace-kelly-warhol",
    slugs: ["grace-kelly-warhol", "ingrid-bergman-herself-warhol", "ingrid-bergman-the-nun-warhol", "ingrid-bergman-with-hat-warhol"],
    intro: [
      "Andy Warhol (1928–1987) serigrafi portreleriyle pop art'ın yüzü oldu. Bu sayfadaki dört afiş 1985 tarihli Düsseldorf sergisinden: Grace Kelly ve üç Ingrid Bergman portresi (Herself, The Nun, With Hat). Warhol'un parlak renk blokları ve tekrar eden yüzleri, sade bir duvara en hızlı karakter katan şeylerden.",
      "Üç Bergman portresi yan yana koridor ya da salon için hazır bir seri; tek bir Grace Kelly siyah çerçevede çalışma odası için iyi çalışır.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her afişin sayfasında tarih ve kaynak yazar. Satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Warhol portreleri tekrar üzerine kuruludur; bu yüzden tek başına değil seri hâlinde en güçlü sonucu verir. Üç Ingrid Bergman portresi (Herself, The Nun, With Hat) aynı yüzün üç ele alınışıdır ve yan yana asıldığında sanatçının yöntemini anlatır. Grace Kelly tek başına, siyah çerçevede, bir çalışma odası ya da giyinme odası duvarı için uygundur. Parlak renkler açık gri ve beyaz duvarda en temiz okunur; koyu duvarda siyah çerçeve kaybolur, meşe tercih edilir. Her afişin sayfasında boyutlar, çerçeve renkleri ve dijital dosya seçeneği var.",
    ],
  },
  {
    slug: "penfield",
    name: "Edward Penfield",
    h1: "Edward Penfield posterleri",
    title: "Edward Penfield posterleri · 1890'lar vintage afiş",
    description:
      "Edward Penfield'ın 4 afişi vintage poster olarak: Bicycle Road Maps 1895, Man Riding a Bicycle 1894, Man and Woman Sending a Letter, Metropolitan for July.",
    heroBody: "Edward Penfield'ın 1890'lar afişleri vintage poster olarak: Bicycle Road Maps 1895, Man Riding a Bicycle 1894, Man and Woman Sending a Letter ve Metropolitan for July. Amerikan afiş sanatının kurucusu; çalışma odası ve antre için, ceviz çerçeveyle.",
    wikipedia: "https://en.wikipedia.org/wiki/Edward_Penfield",
    cover: "bicycle-road-maps",
    slugs: ["bicycle-road-maps", "man-riding-bicycle-penfield", "man-and-woman-sending-letter", "metropolitan-for-july"],
    intro: [
      "Edward Penfield (1866–1925) Harper's dergisinin sanat yönetmeniyken yaptığı aylık afişlerle Amerikan poster sanatını başlattı. Bu sayfadaki dört afiş 1890'lardan: Bicycle Road Maps (1895), Man Riding a Bicycle (1894), Man and Woman Sending a Letter ve Metropolitan for July dergi afişi.",
      "Penfield'ın düz renk alanları ve sakin figürleri çalışma odası, antre ve bisiklet meraklılarının duvarı için iyi çalışır; ceviz çerçeve dönemin havasını korur.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her afişin sayfasında tarih yazar. Satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Penfield afişleri dergi kapağı ölçeğinde tasarlanmıştır; büyütüldüğünde düz renk alanları ve kalın konturlar bozulmadan taşır. Bicycle Road Maps ve Man Riding a Bicycle bisiklet temasıyla antre, garaj girişi ve spor köşesi için; Man and Woman Sending a Letter ile Metropolitan for July daha gündelik sahnelerdir, çalışma odası ve koridor için. Dördü aynı ceviz çerçevede 30 × 40 cm'de yan yana 1890'lar Amerika'sından bir sıra oluşturur. Krem kağıt rengi afişin parçasıdır; beyaz paspartu bu rengi öne çıkarır. Her afişin sayfasında boyutlar, çerçeve renkleri ve dijital dosya seçeneği listelenir.",
    ],
  },
];

export const ARTISTS: Curated[] = ARTIST_DEFS.map(resolve);
export const ARTIST_SLUGS = ARTISTS.map((a) => a.slug);
export function getArtist(slug: string): Curated | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}

// ------------------------------------------------------------ collections

const bySize = (code: PrintSizeCode) => () => POSTERS.filter((p) => POSTER_PRINT_SIZES[p.slug]?.includes(code));

const COLLECTION_DEFS: CuratedDef[] = [
  {
    slug: "cerceveli",
    name: "Çerçeveli posterler",
    h1: "Çerçeveli posterler",
    title: "Çerçeveli posterler · meşe, ceviz, huş, siyah çerçeve",
    description:
      "Bütün posterler meşe, ceviz, huş ya da siyah ahşap çerçeveyle duvara asılmaya hazır çerçeveli tablo olarak. 21 × 30'dan 60 × 90 cm'ye beş boyut, 1.790 TL'den.",
    heroBody: "Katalogdaki her poster meşe, ceviz, huş ya da siyah ahşap çerçeve ve yansıma yapmayan koruma paneliyle, duvara asılmaya hazır çerçeveli tablo olarak. Posterin sayfasında listelenen boylarda, 21 × 30'dan 60 × 90 cm'ye; çerçeveli baskı 1.790 TL'den başlar.",
    cover: "cafe-terrace-at-night",
    slugs: () => POSTERS,
    intro: [
      "Çerçeveli poster, baskı ile aynı boyuttaki ahşap çerçevenin bir arada gelmesi: çerçeveletmekle uğraşmazsın, koruma paneli ve arkasındaki askı aparatıyla duvara hazır gelir. Katalogdaki her poster çerçeveli alınabilir; bu sayfada hepsi bir arada.",
      "Dört çerçeve var: meşe (açık, sıcak), ceviz (koyu, klasik), huş (çok açık, modern) ve siyah. Ön yüzde cam yerine yansıma yapmayan plastik koruma paneli kullanılır; hem hafiftir hem kargoda kırılmaz. Çerçeveler 21 × 30, 30 × 40, 40 × 50, 50 × 70 ve 60 × 90 cm boyutlarında, siparişin üzerine yapılır.",
      "Çerçeveli baskının fiyatı baskı ile çerçevenin toplamıdır: 21 × 30 cm 1.790 TL'den 60 × 90 cm 6.900 TL'ye. Posterin sayfasında çerçeve rengini seçip fiyatı görürsün; çerçeveleri ayrıca çerçeveler sayfasında inceleyebilirsin. Satın almadan önce ücretsiz duvar tasarlayıcıda çerçeve renklerini duvarında karşılaştır.",
      "Çerçeveli poster alırken üç karar var: boyut, çerçeve rengi ve paspartu. Boyutu duvara göre seç: kanepe üstü için 50 × 70 ya da 60 × 90, koridor ve seri için 30 × 40. Çerçeve rengini mobilyaya göre seç: meşe ve huş açık mobilyayla, ceviz koyu ahşapla, siyah metal ve beyaz mobilyayla uyumludur. Paspartu her çerçevede standarttır; baskıyı çerçeveden bir boy küçük tutar ve esere nefes alanı verir. Çerçeveler siparişin üzerine yapılır, arka yüzde askı aparatı takılı gelir, tek kancayla asılır. Siparişte poster sayfasından boyutu ve çerçeve rengini seçersin; fiyat baskı ile çerçevenin toplamıdır ve anında görünür.",
    ],
  },
  {
    slug: "vintage",
    name: "Vintage posterler",
    h1: "Vintage ve retro posterler",
    title: "Vintage posterler · retro reklam ve seyahat afişleri",
    description:
      "Vintage poster seçkisi: 1890'ların reklam afişleri, Londra metrosu ve havayolu seyahat posterleri, klasik film ve caz afişleri. Retro poster baskı ya da çerçeveli.",
    heroBody: "Vintage ve retro poster seçkisi: 1890'ların reklam afişleri, Londra metrosu ve havayolu seyahat posterleri, Olimpiyat afişleri, klasik film ve caz konser afişleri. Müze arşivlerinden reprodüksiyon, 300 gram mat kağıda baskı ya da ceviz ve siyah çerçeveyle.",
    cover: "brightest-london",
    slugs: [
      "bitter-campari",
      "la-chaine-simpson",
      "job-cigarette-papers",
      "bicycle-road-maps",
      "man-riding-bicycle-penfield",
      "man-and-woman-sending-letter",
      "metropolitan-for-july",
      "enjoy-summer-more-read-books",
      "a-channel-is-born",
      "brightest-london",
      "lure-of-the-underground",
      "wait-in-the-tube",
      "pan-am-london",
      "new-york-fly-twa",
      "southend-on-sea",
      "to-new-orleans-braniff",
      "city-and-suburban-architecture",
      "european-architecture-1894",
      "one-sutton-place-1921",
      "tokyo-1964-kamekura",
      "montreal-1976",
      "madrid-1982",
      "brubeck-and-basie",
      "montreux-jazz-festival-10th",
      "jazz-jamboree-1972",
      "miles-davis-quintet-1967",
      "nina-simone-apollo-theatre",
      "temple-music-festival-1975",
      "casablanca",
      "cabinet-of-dr-caligari",
      "zorba-the-greek",
      "jules-and-jim",
      "lavventura",
      "gloria",
      "killing-of-a-chinese-bookie",
      "grey-gardens",
      "raging-bull",
      "jour-de-fete",
      "playtime-tati",
      "the-tricolor-balloon",
      "a-nymph-surprised",
      "a-palm-beach",
      "sporting-watch",
      "thirty-hour-clock",
      "abigail-currier",
      "hot-and-fresh-coffee",
      "coffee-club",
      "vintage-paella",
      "vintage-tapas",
    ],
    intro: [
      "Vintage poster, bir duvara zaman katmanın en kolay yolu. Bu seçki katalogdaki retro afişleri tek sayfada topluyor: Cappiello'nun Bitter Campari'si ve Toulouse-Lautrec'in La Chaîne Simpson'ı gibi 1890–1920 reklam afişleri, Brightest London ve The Lure of the Underground gibi Londra metrosu posterleri, Pan Am, TWA ve Braniff'in havayolu afişleri, Tokyo 1964 ve Montréal 1976 Olimpiyat posterleri.",
      "Caz tarafında Brubeck & Basie (1962), Miles Davis Quintet 1967 ve Nina Simone'un 1961 Apollo konseri; sinema tarafında Casablanca, Das Cabinet des Dr. Caligari, Jules et Jim, L'Avventura ve Tati'nin Playtime'ı var. 1874 tarihli The Tricolor Balloon ve Index of American Design levhaları seçkiyi tamamlıyor.",
      "Retro afişler ceviz ve siyah çerçevede dönemin havasını korur; meşe çerçeve daha hafif, çağdaş bir görünüm verir. Baskılar 300 gram mat kuşe kağıda yapılır; her posterin sayfasında tasarımcı, yıl, boyutlar ve fiyatlar yazar. Ücretsiz duvar tasarlayıcıda seriyi gerçek ölçekte dene.",
      "Vintage poster seçerken dönemi ve mekânı eşleştir. 1890'ların Fransız reklam afişleri (Cappiello, Toulouse-Lautrec) bar, kafe ve mutfak duvarının klasiğidir. 1920–1930 Londra metrosu posterleri (Brightest London, The Lure of the Underground) antre ve çalışma odası için; havayolu afişleri (Pan Am, TWA, Braniff) seyahat köşesi ve yatak odası için uygundur. Olimpiyat afişleri (Tokyo 1964, Montréal 1976, Madrid 1982) spor köşesi ve genç odası için. Caz ve sinema afişleri salon duvarında tek parça güçlü durur. Aynı dönemden iki üç afişi aynı çerçevede asmak seriyi tutarlı kılar; farklı dönemleri karıştırırken çerçeve rengini sabit tut.",
    ],
  },
  {
    slug: "festival-afisleri",
    name: "Festival afişleri",
    h1: "Festival afişleri",
    title: "Festival afişleri · Cannes, Montreux Jazz, Tokyo",
    description:
      "Cannes 2017–2023, Tokyo Film Festivali, Montreux Jazz 1976–2022, Chicago Jazz ve Jazz Jamboree afişleri; 19 festival posteri baskı ya da çerçeveli tablo olarak.",
    heroBody: "Film ve caz festivallerinin resmi afişleri: Cannes 2017–2023 edisyonları, Tokyo Film Festivali, Montreux Jazz 1976–2022, Chicago Jazz Festival ve Jazz Jamboree. Salon ve çalışma odası için tek parça, koridor için yıl yıl seri; baskı ya da çerçeveli.",
    cover: "cannes-2017",
    slugs: [
      "cannes-2017",
      "cannes-2021",
      "cannes-2022",
      "cannes-2023",
      "tokyo-film-festival-26th",
      "anatomy-of-a-fall",
      "parasite",
      "climax",
      "melancholia",
      "lavventura",
      "gloria",
      "killing-of-a-sacred-deer",
      "killing-of-a-sacred-deer-alt",
      "montreux-jazz-1983",
      "montreux-jazz-festival-10th",
      "montreux-jazz-festival-2022",
      "chicago-jazz-festival",
      "jazz-jamboree-1972",
      "temple-music-festival-1975",
    ],
    intro: [
      "Festival afişi, bir filmin ya da konserin değil bir etkinliğin posteridir; bu yüzden standart afişlerden daha grafik, daha az yazılı ve duvarda daha rahat durur. Seçkide Cannes Film Festivali'nin 70. (2017), 74. (2021), 75. (2022) ve 76. (2023) edisyon afişleri, Tokyo Film Festivali'nin 26. edisyonu ve Cannes'da ödül almış filmlerin festival afişleri var: Parasite ve Anatomie d'une chute (Altın Palmiye), L'Avventura (Jüri Ödülü), Melancholia, Climax ve The Killing of a Sacred Deer.",
      "Caz tarafında Keith Haring'in 1983 Montreux Jazz afişi, Montreux'nün 10. edisyonu (1976) ve 2022 afişi, Chicago Jazz Festival, Varşova'nın Jazz Jamboree 1972'si ve Temple University Music Festival 1975 var.",
      "Festival afişleri salon ve çalışma odası için tek başına, koridor için yıl yıl seri hâlinde iyi çalışır; siyah çerçeve film afişlerini, meşe çerçeve caz afişlerini öne çıkarır. Baskılar 300 gram mat kuşe kağıda yapılır; her afişin sayfasında boyutlar ve fiyatlar listelenir.",
      "Festival afişi seçerken yılın tasarımına bak: Cannes her edisyonda bir film karesi ya da yıldız fotoğrafı kullanır; 2017 Claudia Cardinale, 2022 The Truman Show, 2023 Catherine Deneuve. Seçtiğin afiş o yılın hatırasını taşır. Montreux Jazz her yıl bir sanatçıya afiş yaptırır; 1983 afişi Keith Haring'in. Chicago Jazz ve Jazz Jamboree afişleri Amerikan ve Doğu Avrupa afiş okullarının farkını gösterir. Film afişlerini siyah çerçevede, caz afişlerini meşe çerçevede asmak iki seriyi ayırır. Her afişin sayfasında edisyon, yıl, boyutlar ve dijital dosya seçeneği listelenir.",
    ],
  },
  {
    slug: "30x40-poster",
    name: "30 × 40 cm posterler",
    h1: "30 × 40 cm posterler",
    title: "30x40 poster · 30 × 40 cm baskı ve çerçeveli tablo",
    description:
      "30 × 40 cm boyutunda basılan bütün posterler: baskı 945 TL, çerçeveli 2.445 TL. Koridor, masa üstü ve üçlü galeri duvarı için en çok tercih edilen boyut.",
    heroBody: "30 × 40 cm'de basılan bütün posterler; galeri duvarının, koridorun ve masa üstünün en çok kullanılan boyutu. Baskı 945 TL, meşe, ceviz, huş ya da siyah çerçeveyle çerçeveli 2.445 TL.",
    cover: "colorful-energy",
    slugs: bySize("30x40"),
    intro: [
      "30 × 40 cm, galeri duvarlarının en çok kullanılan boyutu: tek başına küçük kalır ama iki, üç ya da beş parçalık bir seride her poster okunur ve duvar dolmaz. Koridor, merdiven boşluğu, çalışma masasının üstü ve mutfak için de ilk tercih budur. Bu sayfada 30 × 40 cm'de basılan bütün posterler var.",
      "Baskı 945 TL, meşe, ceviz, huş ya da siyah çerçeveyle çerçeveli baskı 2.445 TL. Çerçevenin dış ölçüsü posterden 2 cm büyüktür. Yatay posterler aynı boyutta yan çevrilmiş olarak (40 × 30 cm) basılır.",
      "Ücretsiz duvar tasarlayıcıda 30 × 40'lık üçlü ve beşli düzenleri duvarının gerçek ölçüsünde dene; düzeni PDF olarak indirip asarken kullanabilirsin.",
      "30 × 40 cm'de en iyi sonucu veren posterler net çizgili ve az detaylı olanlardır: tipografi, Bauhaus, Miró, Matisse kesmeleri, film afişleri. Ünlü tabloların detaylı olanları (Bruegel, Vermeer) bu boyutta küçük kalabilir; onlar için 50 × 70 öneririz. Üçlü düzende üç dikey 30 × 40'ı 6–8 cm aralıkla, alt kenarları hizalı asmak en temiz görünümü verir; beşli galeri duvarında bir 50 × 70'i merkeze, dört 30 × 40'ı etrafına yerleştirmek klasik düzendir. Çerçeveli alırsan paspartu penceresi 21 × 30 cm'dir, dış ölçü 32 × 42 cm. Ücretsiz duvar tasarlayıcı bu düzenleri duvarının ölçüsünde PDF olarak verir.",
    ],
  },
  {
    slug: "50x70-poster",
    name: "50 × 70 cm posterler",
    h1: "50 × 70 cm posterler",
    title: "50x70 poster · 50 × 70 cm baskı ve çerçeveli tablo",
    description:
      "50 × 70 cm boyutunda basılan bütün posterler: baskı 1.995 TL, çerçeveli 4.495 TL. Kanepe üstü, yatak başı ve yemek odası için tek parça poster boyutu.",
    heroBody: "50 × 70 cm'de basılan bütün posterler; kanepe üstü, yatak başı ve yemek odası için tek parça boyut. Baskı 1.995 TL, ahşap çerçeveyle çerçeveli 4.495 TL.",
    cover: "the-french-dispatch",
    slugs: bySize("50x70"),
    intro: [
      "50 × 70 cm, bir duvarı tek posterle taşıyabilen ilk boyut: kanepe üstü, yatak başı, yemek odası ve antre için en çok tercih edilen ölçü. İkili olarak da geniş bir salon duvarını dengeler. Bu sayfada 50 × 70 cm'de basılan bütün posterler var.",
      "Baskı 1.995 TL, meşe, ceviz, huş ya da siyah çerçeveyle çerçeveli baskı 4.495 TL. Çerçevenin dış ölçüsü 52 × 72 cm, paspartu penceresi 40 × 50 cm'dir. Yatay posterler 70 × 50 cm olarak basılır.",
      "Ücretsiz duvar tasarlayıcıda 50 × 70'i tek başına ve ikili olarak duvarının gerçek ölçüsünde dene.",
      "50 × 70 cm, tek başına bir duvarı taşıyan ilk boyuttur ve en çok tercih edilen ölçüdür. Kanepe üstünde tek 50 × 70, altındaki kanepenin genişliğinin üçte ikisini kaplar; üç kişilik kanepede ikili 50 × 70 gerekir. Yatak başında tek 50 × 70 çift kişilik yatağın ortasına hizalanır. Yemek masasının duvarı ve antre için de uygun ölçüdür. Detaylı tablolar (Bruegel, Vermeer, Van Gogh) bu boyutta fırça dokusuyla okunur. Çerçeveli alırsan paspartu penceresi 40 × 50 cm'dir, dış ölçü 52 × 72 cm, tek kancayla asılır. Ücretsiz duvar tasarlayıcıda kanepeni ve duvarını ölçüleriyle girip 50 × 70'i yerinde gör.",
    ],
  },
  {
    slug: "60x90-poster",
    name: "60 × 90 cm posterler",
    h1: "60 × 90 cm posterler",
    title: "60x90 poster · 60 × 90 cm büyük boy baskı ve tablo",
    description:
      "60 × 90 cm boyutunda basılan bütün posterler: baskı 3.900 TL, çerçeveli 6.900 TL. Geniş salon duvarı, köşe kanepe üstü ve ofis için büyük boy poster.",
    heroBody: "60 × 90 cm'de basılan bütün posterler; geniş salon duvarı, köşe kanepe üstü ve ofis resepsiyonu için büyük boy. Baskı 3.900 TL, ahşap çerçeveyle çerçeveli 6.900 TL.",
    cover: "the-starry-night",
    slugs: bySize("60x90"),
    intro: [
      "60 × 90 cm kataloğun en büyük boyutu; geniş salon duvarları, köşe kanepe üstü, yemek odası ve ofis resepsiyonu için tek parça boyut. Bu boyutta yalnızca yüksek çözünürlüklü dosyası büyük baskıya uygun posterler basılır; bu sayfada hepsi var.",
      "Baskı 3.900 TL, meşe, ceviz, huş ya da siyah çerçeveyle çerçeveli baskı 6.900 TL. Çerçevenin dış ölçüsü 62 × 92 cm, paspartu penceresi 50 × 70 cm'dir. Yatay posterler 90 × 60 cm olarak basılır.",
      "Büyük boyutta çerçeve rengi duvarın karakterini belirler: siyah çerçeve keskin ve galeri havasında, meşe ve huş daha hafif. Ücretsiz duvar tasarlayıcıda 60 × 90'ı duvarının gerçek ölçüsünde dene.",
      "60 × 90 cm büyük boy posterdir; yalnızca dosyası bu boyuta yetecek çözünürlükte olan posterler basılır, bu yüzden liste kataloğun tamamından kısadır. Geniş salon duvarı, köşe kanepe üstü, yemek odası ve ofis resepsiyonu için tek parça çözümdür; en az 2,5 metre genişliğinde duvar önerilir. Yıldızlı Gece, Büyük Dalga ve Nighthawks gibi müze taramaları bu boyutta en iyi görünür. Çerçeveli alırsan paspartu penceresi 50 × 70 cm'dir, dış ölçü 62 × 92 cm, arka yüzde askı aparatı takılı gelir. Ücretsiz duvar tasarlayıcıda 60 × 90'ı duvarının ölçüsünde dene; büyük boyutta birkaç santim fark görünümü değiştirir.",
    ],
  },
  {
    slug: "salon",
    name: "Salon",
    h1: "Salon için posterler",
    title: "Salon için poster ve tablo · oturma odası seçkisi",
    description:
      "Salon duvarı için seçilmiş posterler ve tablolar: Yıldızlı Gece, Büyük Dalga, Nighthawks, Miró ve Kandinsky; kanepe üstü için 50 × 70 ve 60 × 90 cm çerçeveli tablo.",
    heroBody: "Salon ve oturma odası duvarı için seçilmiş poster ve çerçeveli tablolar: Van Gogh'un Yıldızlı Gece'si, Hokusai'nin Büyük Dalga'sı, Hopper'ın Nighthawks'ı ve modern soyut afişler. Kanepe üstü için 50 × 70 ve 60 × 90 cm, geniş duvar için ikili ve üçlü seriler; baskı ya da meşe, ceviz, huş, siyah çerçeveyle.",
    cover: "the-starry-night",
    slugs: [
      "the-starry-night",
      "cafe-terrace-at-night",
      "great-wave-off-kanagawa",
      "nighthawks",
      "girl-with-a-pearl-earring",
      "hunters-in-the-snow",
      "the-harvesters-bruegel",
      "the-kiss-hayez",
      "vase-with-twelve-sunflowers",
      "irises-van-gogh",
      "view-of-the-golden-horn-preziosi",
      "yeni-cami-and-port-of-istanbul",
      "joan-miro-granollers",
      "kleine-welten-v",
      "hantai-fondation-maeght",
      "max-bill",
      "colorful-energy",
      "matisse-jazz-1947",
      "early-sunday-morning",
      "ground-swell",
      "city-on-the-move",
      "sketch-of-manhattan",
      "brightest-london",
      "the-lantern-bearers",
    ],
    intro: [
      "Salon duvarı evin en çok bakılan duvarı; buraya asılan tablo odanın tonunu belirler. Bu seçki kanepe üstü ve oturma odası için tek parça güçlü duran posterleri topluyor: Van Gogh'un Yıldızlı Gece'si ve Terrasse du café le soir'ı, Hokusai'nin Büyük Dalga'sı, Hopper'ın Nighthawks'ı, Vermeer'in İnci Küpeli Kız'ı, Bruegel'in kış manzaraları, İstanbul'u resmeden Preziosi ve Hilaire.",
      "Modern bir salon için Miró, Kandinsky, Hantaï ve Max Bill'in soyut afişleri, Matisse'in Jazz'ı ve City on the Move gibi şehir eskizleri var. Koyu mobilyada açık zeminli soyut afişler, açık mobilyada doygun renkli tablolar öne çıkar.",
      "Kanepe üstü için 50 × 70 ya da 60 × 90 cm tek parça, geniş duvar için ikili 50 × 70 ya da üçlü 40 × 50 cm seri iyi çalışır; tablo kanepenin genişliğinin yaklaşık üçte ikisini kaplamalı. Baskılar 300 gram mat kuşe kağıda yapılır; ücretsiz duvar tasarlayıcıda kanepeni ve duvarını gerçek ölçüde kurup dene.",
      "Salon duvarını kurarken sırayla git: önce duvar, sonra boyut, sonra eser. Kanepe üstü duvar için tabloyu kanepenin genişliğinin üçte ikisi kadar seç; 2 metrelik kanepeye 60 × 90 ya da ikili 50 × 70. Televizyon duvarına tablo asma; karşı duvar daha iyi çalışır. Konsol ve şömine üstü için tek 50 × 70, yemek köşesi için 40 × 50. Eseri odanın ana rengine göre seç: mavi ve yeşil tonlu bir salonda Hokusai ve Van Gogh'un mavileri, bej ve kahve tonlu salonda Hopper ve Bruegel, beyaz ve gri salonda Miró ve Kandinsky'nin ana renkleri öne çıkar. Çerçeveyi mobilyaya göre seç: meşe ve ceviz ahşap mobilyayla, siyah metal ayaklı modern mobilyayla. Ücretsiz duvar tasarlayıcıda kanepeni, duvarını ve tabloyu ölçüleriyle yerleştirip PDF al.",
    ],
  },
  {
    slug: "yatak-odasi",
    name: "Yatak odası",
    h1: "Yatak odası için posterler",
    title: "Yatak odası için poster ve tablo · yatak başı seçkisi",
    description:
      "Yatak odası için sakin posterler: Matisse Nu bleu II, Van Gogh gülleri, Hokusai, William Morris desenleri, botanik levhalar ve Schiele; baskı ya da çerçeveli.",
    heroBody: "Yatak odası ve yatak başı duvarı için sakin tonlu poster ve tablolar: Matisse'in Nu bleu II'si, Van Gogh'un gülleri, William Morris desenleri, botanik levhalar ve Schiele çizimleri. Az kontrast, yumuşak renk; 300 gram mat kağıda baskı ya da huş ve meşe çerçeveyle.",
    cover: "blue-nude-ii",
    slugs: [
      "blue-nude-ii",
      "matisse-nu-se-reposant",
      "vase-with-pink-roses",
      "roses-van-gogh",
      "fine-wind-clear-morning",
      "kajikazawa-in-kai-province",
      "seated-couple-schiele",
      "two-women-embracing-schiele",
      "william-morris-apple",
      "william-morris-fruit",
      "cocos-weddelliana",
      "pink-flamingo-audubon",
      "summer-people",
      "winter-people",
      "home-is-where-the-heart-is",
      "carnation-lily-lily-rose",
      "two-girls-on-a-lawn",
      "in-the-garden-homer",
      "vase-of-flowers-de-heem",
      "beach-at-cabasson",
      "venice-cross-1903",
      "women-with-a-dog-bonnard",
    ],
    intro: [
      "Yatak odası duvarı sakin olmalı: az kontrast, yumuşak renk, dinlendiren konu. Bu seçki ona göre kuruldu: Matisse'in Nu bleu II'si, Van Gogh'un gül natürmortları, Hokusai'nin Kırmızı Fuji'si, William Morris'in Apple ve Fruit desenleri, Audubon'un flamingosu ve botanik levhalar, Sargent'ın bahçe sahneleri, Cross'un Akdeniz kıyıları ve Schiele'nin açık zeminli çizimleri.",
      "Yatak başı için tek parça 50 × 70 cm ya da yatağın genişliğine göre ikili 40 × 50 cm; komodin üstleri için 21 × 30 ve 30 × 40 cm iyi çalışır. Huş ve meşe çerçeve yatak odasında siyah çerçeveden daha yumuşak durur.",
      "Baskılar 300 gram mat kuşe kağıda yapılır, mat yüzey gece lambasında yansıma yapmaz. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda yatak başını gerçek ölçüde kurup dene.",
      "Yatak odası duvarı için iki kural: az kontrast, sakin konu. Göz yatakta uzanırken duvara bakar; parlak kırmızı ve siyah ağırlıklı afişler burada yorar, Matisse'in mavisi, Van Gogh'un gül pembesi, Morris'in yeşili ve botanik levhaların krem zemini dinlendirir. Yatak başına tek 50 × 70 ya da ikili 40 × 50; posterin alt kenarı başlığın 15–20 cm üstünde olmalı. Komodin üstlerine 21 × 30 küçük parçalar, giyinme köşesine Schiele'nin açık zeminli çizimleri uyar. Çerçeveyi yatak başlığına göre seç: ahşap başlıkta meşe ya da ceviz, kumaş başlıkta huş. Mat kağıt gece lambasında yansıma yapmaz. Ücretsiz duvar tasarlayıcıda yatağını ölçüleriyle girip yatak başını yerinde gör.",
    ],
  },
  {
    slug: "ofis",
    name: "Çalışma odası ve ofis",
    h1: "Çalışma odası ve ofis için posterler",
    title: "Ofis ve çalışma odası için poster · Bauhaus, tipografi",
    description:
      "Çalışma odası ve ofis için posterler: Bauhaus afişleri, Less Is More ve Now Is Now tipografileri, Miró, Keith Haring, New York çizimleri; baskı ya da çerçeveli.",
    heroBody: "Çalışma odası, ofis ve toplantı odası duvarı için posterler: Bauhaus sergi afişleri, Less Is More ve Now Is Now tipografileri, Miró ve Keith Haring afişleri, New York mimari çizimleri. Masanın arkası için tek 50 × 70 ya da üçlü 30 × 40 cm seri; işletmeler için toplu sipariş ve özel ölçü.",
    cover: "bauhaus-ausstellung-weimar-1923",
    slugs: [
      "bauhaus-ausstellung-weimar-1923",
      "bauhaus-archiv-vom-bauhaus",
      "bauhaus-exhibition-1923-blocks",
      "bauhaus-1919-circles",
      "less-is-more",
      "now-is-now",
      "art-will-live-on",
      "max-bill",
      "joan-miro-1949",
      "miro-paris-1958",
      "new-york-book-country",
      "keith-haring-tony-shafrazi",
      "paris-review",
      "bicycle-road-maps",
      "metropolitan-for-july",
      "early-sunday-morning",
      "blackwells-island",
      "city-and-suburban-architecture",
      "one-sutton-place-1921",
      "sketch-of-manhattan",
      "tokyo-1964-kamekura",
      "examples-of-chinese-ornament",
      "military-philosophers",
      "new-yorker-coffee-break",
    ],
    intro: [
      "Çalışma odası ve ofis duvarı, günde en uzun bakılan duvar; sade, düzenli ve enerjik olmalı. Bu seçki Bauhaus'un geometrik afişleriyle başlıyor, Less Is More ve Now Is Now tipografileriyle, Miró ve Max Bill'in sergi afişleriyle, Keith Haring'in New York Is Book Country ve The Paris Review posterleriyle devam ediyor. Penfield'ın 1890'lar afişleri, Hopper'ın Early Sunday Morning'i ve 1921 tarihli One Sutton Place mimari çizimi gibi sakin parçalar da var.",
      "Masanın arkasına tek 50 × 70 cm ya da üçlü 30 × 40 cm seri video görüşmelerde iyi bir arka plan olur; toplantı odası ve resepsiyon için 60 × 90 cm tek parça. Siyah ve meşe çerçeve ofiste en çok tercih edilenler. Kafe, otel ve ofisler için toplu sipariş ve özel ölçü işletmeler sayfasında.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her posterin sayfasında boyutlar ve fiyatlar listelenir. Ücretsiz duvar tasarlayıcıda masanın arkasını gerçek ölçüde kurup dene.",
      "Çalışma odası ve ofiste poster üç iş görür: masanın arkasında video görüşme arka planı, toplantı odasında odak, resepsiyonda karşılama. Masanın arkası için az yazılı, düz renkli afişler kamerada temiz durur: Bauhaus geometrisi, Miró, Max Bill. Toplantı odası için 60 × 90 tek parça ya da aynı seriden üçlü 40 × 50; Less Is More ve Now Is Now tipografileri burada en çok tercih edilenlerdir. Resepsiyon ve bekleme alanı için Hopper'ın sakin sahneleri ve New York mimari çizimleri. Siyah çerçeve ofiste en çok tercih edilen renk; açık ahşap mobilyada meşe de iyi çalışır. Koruma paneli cam gibi kırılmaz, ofis taşınmalarında güvenlidir. Kafe, ofis ve otel için toplu sipariş ve özel ölçü işletmeler sayfasında.",
    ],
  },
  {
    slug: "mutfak",
    name: "Mutfak",
    h1: "Mutfak için posterler",
    title: "Mutfak için poster · kahve, kokteyl, natürmort",
    description:
      "Mutfak için posterler: kahve ve kokteyl afişleri, Negroni, Türk kahvesi, Pizza Menù, Van Huysum ve Ding Fuzhi natürmortları, Bitter Campari; baskı ya da çerçeveli.",
    heroBody: "Mutfak, kahvaltı köşesi ve yemek masası duvarı için posterler: kahve ve kokteyl afişleri, Negroni, Türk kahvesi, Pizza Menù ve Van Huysum'dan Ding Fuzhi'ye meyve natürmortları. 21 × 30 ve 30 × 40 cm'de baskı ya da koruma panelli çerçeveyle.",
    cover: "negroni",
    slugs: [
      "turkish-coffee",
      "negroni",
      "aperol-spritz",
      "feed-me-negroni",
      "coffee-club",
      "coffee-addicts",
      "coffee-oclock",
      "hot-and-fresh-coffee",
      "wake-up-and-smell-the-coffee",
      "cafe-pour-le-petit-dejeuner",
      "croissant-sil-vous-plait-blue",
      "un-croissant-sil-vous-plait-orange",
      "bonjour-paris",
      "pizza-menu",
      "food-and-wine",
      "vintage-paella",
      "vintage-tapas",
      "cin-cin",
      "real-friends-bring-wine",
      "absolut-creative",
      "floresta-donut",
      "bitter-campari",
      "fruit-ding-fuzhi",
      "lychees-ding-fuzhi",
      "dish-of-iced-summer-fruit",
      "still-life-with-assorted-fruit",
      "fruit-piece-van-huysum",
      "round-yellow-fruit",
      "william-morris-fruit",
    ],
    intro: [
      "Mutfak duvarı küçük ama her gün önünden geçilen bir duvar; bir kahve ya da kokteyl afişi orada büyük iş görür. Bu seçki yeme-içme posterlerini meyve natürmortlarıyla birleştiriyor: Turkish Coffee, Negroni, Aperol Spritz, Coffee Club ve Café pour le petit déjeuner gibi afişler; Jan van Huysum'un 1722 meyve natürmortu, Pieter Claesz'in natürmortu, Ding Fuzhi'nin liçi ve meyve resimleri, William Morris'in Fruit deseni ve Cappiello'nun Bitter Campari'si.",
      "Mutfak için 21 × 30 ve 30 × 40 cm en çok tercih edilen boyutlar; kahvaltı köşesi ya da yemek masasının duvarı için 40 × 50 cm. Çerçeveli baskıda koruma paneli kağıdı buhar ve sıçramadan korur; ocağın tam üstü yerine masanın duvarını öneririz. Beyaz zeminli çizgi afişler açık mutfakta, renkli afişler koyu dolaplı mutfakta öne çıkar.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her posterin sayfasında boyutlar ve fiyatlar listelenir. Ücretsiz duvar tasarlayıcıda mutfak duvarını gerçek ölçüde kurup dene.",
      "Mutfakta poster asılacak doğru duvar ocağın ve lavabonun uzağıdır: kahvaltı köşesi, yemek masasının duvarı, dolap arası boş duvar. Koruma panelli çerçeve buhar ve sıçramaya karşı korur; çerçevesiz baskıyı mutfakta koruma olmadan asmanı önermeyiz. Konuyu mutfağın karakterine göre seç: İtalyan köşesi için Pizza Menù, Cin Cin, Bitter Campari; kahve köşesi için Turkish Coffee, Coffee Club, Café pour le petit déjeuner; Fransız havası için Croissant s'il vous plaît ve Bonjour Paris; klasik için Van Huysum ve Claesz'in natürmortları. Boyut 21 × 30 ve 30 × 40 cm; ikili 30 × 40 yemek masasının üstünde dengeli durur. Beyaz mutfakta siyah çerçeve kontrast verir, ahşap mutfakta meşe kaybolmadan uyar.",
    ],
  },
  {
    slug: "kafe-restoran",
    name: "Kafe ve restoran",
    h1: "Kafe ve restoran için posterler",
    title: "Kafe ve restoran için poster · bar ve restoran duvarı",
    description:
      "Kafe, bar ve restoran duvarı için posterler: Hopper'ın Nighthawks'ı, Bitter Campari, Toulouse-Lautrec, caz afişleri, Negroni, Pizza Menù; toplu siparişe özel fiyat.",
    heroBody: "Kafe, bar ve restoran duvarı için seçilmiş posterler: Hopper'ın Nighthawks ve Chop Suey'i, Cappiello'nun Bitter Campari'si, caz konser afişleri, Negroni ve Pizza Menù gibi menü posterleri. Toplu sipariş, özel ölçü ve mekâna göre seçki için işletmeler sayfasından yaz; kurumsal fatura kesilir.",
    cover: "nighthawks",
    slugs: [
      "nighthawks",
      "chop-suey-hopper",
      "sunlight-in-a-cafeteria",
      "in-a-roman-osteria",
      "cafe-terrace-at-night",
      "bitter-campari",
      "la-chaine-simpson",
      "job-cigarette-papers",
      "brubeck-and-basie",
      "montreux-jazz-1983",
      "nina-simone-apollo-theatre",
      "miles-davis-quintet-1967",
      "chicago-jazz-festival",
      "negroni",
      "aperol-spritz",
      "feed-me-negroni",
      "coffee-club",
      "hot-and-fresh-coffee",
      "pizza-menu",
      "food-and-wine",
      "bonjour-paris",
      "cin-cin",
      "cafe-pour-le-petit-dejeuner",
      "coffee-oclock",
      "hot-dog-spot-london",
      "vintage-paella",
      "vintage-tapas",
      "cannes-2017",
    ],
    intro: [
      "Kafe ve restoran duvarı bir mekânın karakterini en ucuza anlatan yüzeydir. Bu seçki yeme-içme afişlerini mekân sahnelerine ve caz posterlerine bağlıyor: Hopper'ın Nighthawks, Chop Suey ve Sunlight in a Cafeteria'sı, Van Gogh'un Terrasse du café le soir'ı, Carl Bloch'un Roma meyhanesi; Cappiello'nun Bitter Campari'si ve Toulouse-Lautrec'in La Chaîne Simpson'ı; Brubeck & Basie, Miles Davis Quintet ve Nina Simone'un konser afişleri; Negroni, Aperol Spritz, Pizza Menù ve Coffee Club gibi menü afişleri.",
      "Masa aralarına 30 × 40 ve 40 × 50 cm seriler, bar arkasına ve giriş duvarına 60 × 90 cm tek parça iyi çalışır. Siyah ve ceviz çerçeve kafe ve bar duvarlarında klasik seçimdir; koruma paneli cam gibi kırılmaz, yoğun mekânlar için daha güvenlidir.",
      "Kafe, restoran ve oteller için toplu sipariş, özel ölçü ve mekâna göre seçki işletmeler sayfasında; kurumsal fatura kesilir, minimum adet yoktur. Baskılar 300 gram mat kuşe kağıda yapılır; ücretsiz duvar tasarlayıcıda mekânın duvarını gerçek ölçüde kurup dene.",
      "Kafe ve restoran duvarında poster, mekânın menüsünü ve müziğini görselleştirir. Kahve dükkânı için kahve afişleri ve Hopper'ın Sunlight in a Cafeteria'sı; bar için Negroni, Aperol Spritz, Bitter Campari ve Toulouse-Lautrec; İtalyan restoranı için Pizza Menù, Cin Cin ve Roma meyhanesi; caz barı için Brubeck & Basie, Miles Davis ve Nina Simone afişleri. Masa aralarına 30 × 40 seriler, bar arkasına ve girişe 60 × 90 tek parça. Aynı çerçeve rengi bütün mekânda tutarlılık sağlar; siyah ve ceviz en çok tercih edilenlerdir. Koruma paneli kırılmaz ve hafiftir, yoğun mekânlarda cam çerçeveden güvenlidir. Mekânın ölçüleriyle işletmeler sayfasından yaz; seçki, özel ölçü ve toplu siparişe özel fiyat için ücretsiz danışmanlık, kurumsal fatura.",
    ],
  },
];

export const COLLECTIONS: Curated[] = COLLECTION_DEFS.map(resolve);
export const COLLECTION_SLUGS = COLLECTIONS.map((c) => c.slug);
export function getCollection(slug: string): Curated | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

/** Room pages, for the footer's "Odalar" column and the categories page. */
export const ROOM_SLUGS = ["salon", "yatak-odasi", "ofis", "mutfak", "kafe-restoran"] as const;
export const ROOMS = ROOM_SLUGS.map((s) => getCollection(s)!);
/** Size pages, shown as tabs of one another. */
export const SIZE_PAGE_SLUGS = ["30x40-poster", "50x70-poster", "60x90-poster"] as const;
export const SIZE_PAGES = SIZE_PAGE_SLUGS.map((s) => getCollection(s)!);
/** Format and period pages (framed, vintage, festival, sizes). */
export const FORMAT_SLUGS = ["cerceveli", "vintage", "festival-afisleri", "30x40-poster", "50x70-poster", "60x90-poster"] as const;
export const FORMATS = FORMAT_SLUGS.map((s) => getCollection(s)!);
