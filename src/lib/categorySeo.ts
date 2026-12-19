import type { Poster, PosterCategory, PosterText } from "@/lib/posters";

// Search copy for the 13 category pages: the <title>, the visible H1, the
// meta description, the hero's one-liner, the intro paragraphs under the
// grid. Written in the Turkish people search with ("film
// afişi", "tablo", "çerçeveli poster"), not the gallery wording. Facts
// (paper, frames, sizes, prices) come from lib/productInfo and
// lib/printPrices so the copy can't drift from the product pages.
//
// Naming rule for titles and H1s, here and in lib/curated.ts: painting and
// room pages say "tablo ve poster"; film, festival, music, sports,
// typography, illustration and culture pages say "afiş ve poster"; the
// Keith Haring, Warhol, Penfield and Bauhaus pages stay with "poster".

export type CategorySeo = {
  /** <title> without the brand suffix. */
  title: string;
  /** Visible H1. The nav and tabs keep the short category name. */
  h1: string;
  /** Meta description, 140–160 characters. */
  description: string;
  /** One or two lines under the H1. */
  heroBody: string;
  /** "X hakkında" paragraphs under the grid. */
  intro: string[];
};

const tl = (n: number) => `${n.toLocaleString("tr-TR")} TL`;

export const CATEGORY_SEO: Record<PosterCategory, CategorySeo> = {
  "film-posters": {
    title: "Film afişleri · Cannes, Parasite, Wes Anderson posterleri",
    h1: "Film afişleri",
    description:
      "Cannes, Venedik ve Tokyo festival afişlerinden Casablanca, Parasite ve Wes Anderson filmlerine 35 film posteri. Baskı ya da çerçeveli tablo olarak sipariş et.",
    heroBody: "Festival afişleri, yeniden gösterim posterleri ve klasik film afişleri; baskı ya da çerçeveli.",
    intro: [
      "Film afişi, bir duvara en çok karakter katan poster türlerinden biri. Bu koleksiyonda Hollywood'un standart afişleri yerine festivaller ve yeniden gösterimler için tasarlanmış sinema posterleri var: Cannes Film Festivali'nin 2017, 2021, 2022 ve 2023 afişleri, Tokyo Film Festivali'nin 26. edisyonu, Jacques Tati'nin Playtime ve Jour de Fête'i, Cassavetes'in Gloria'sı, Antonioni'nin L'Avventura'sı ve Truffaut'nun Jules et Jim'i.",
      "Çağdaş sinemadan Bong Joon-ho'nun Parasite'ı, Justine Triet'nin Anatomie d'une chute'ü, Yorgos Lanthimos'un The Lobster ve The Killing of a Sacred Deer'ı, Wes Anderson'ın The French Dispatch'i ve Damien Chazelle'in Whiplash'i de burada. Casablanca, Raging Bull, The Age of Innocence ve Das Cabinet des Dr. Caligari gibi klasikler koleksiyonu tamamlıyor.",
      "Her film posteri 300 gram mat kuşe kağıda basılır; meşe, ceviz, huş ya da siyah ahşap çerçeveyle çerçeveli tablo olarak da alabilirsin. Salon, çalışma odası ya da koridor için tek bir büyük afiş de, aynı yönetmenin birkaç filminden oluşan bir galeri duvarı da kurabilirsin. Posterin sayfasında boyutları ve fiyatları görürsün; satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Film afişi seçerken önce duvarı düşün: salon için tek bir büyük afiş (50 × 70 ya da 60 × 90) yeterlidir; koridor ve çalışma odası için aynı yönetmenin üç filmini 30 × 40'ta yan yana asmak seri etkisi verir. Cannes afişleri fotoğraf ağırlıklı olduğu için siyah çerçevede sinema lobisi havası taşır; Tati ve Truffaut afişlerinin çizgisel tasarımı meşe ve huş çerçevede daha hafif durur. Parasite ve The French Dispatch gibi çağdaş afişler renkli ve detaylıdır, tek başına asılır. Casablanca ve Caligari siyah-beyaz ağırlıklıdır; koyu duvarda huş, beyaz duvarda siyah çerçeve kontrastı korur. Her afişin sayfasında yıl, yönetmen, boyutlar ve dijital dosya seçeneği listelenir.",
    ],
  },
  "famous-paintings": {
    title: "Ünlü tablo posterleri · Van Gogh, Hopper, Hokusai, Vermeer",
    h1: "Ünlü tablolar",
    description:
      "Van Gogh'un Yıldızlı Gece'sinden Hokusai'nin Büyük Dalga'sına 98 ünlü tablo; poster ya da çerçeveli tablo olarak. Matisse, Hopper, Klimt, Vermeer ve Munch.",
    heroBody: "Sanat tarihinin ünlü tabloları, poster ve çerçeveli tablo olarak duvarın için.",
    intro: [
      "Ünlü bir tabloyu duvarına asmanın en kolay yolu, iyi bir baskısı. Bu koleksiyonda Vincent van Gogh'un on bir eseri var: De sterrennacht (Yıldızlı Gece), Terrasse du café le soir, Irises, Vase with Twelve Sunflowers, Roses ve 1887 tarihli otoportre. Edward Hopper'dan Nighthawks, Early Sunday Morning, Chop Suey ve Ground Swell; Henri Matisse'in Nu bleu II'si, Jazz ve Berggruen sergi afişleri; Katsushika Hokusai'nin Kanagawa-oki nami ura (Büyük Dalga) dahil beş Fuji manzarası.",
      "Johannes Vermeer'in Meisje met de parel'i (İnci Küpeli Kız), Edvard Munch'un Skrik'i (Çığlık), Gustav Klimt'in Johanna Staude portresi, Leonardo da Vinci'nin Dama con l'ermellino'su, Grant Wood'un American Gothic'i, Bruegel'in The Hunters in the Snow'u ve Egon Schiele'nin dört çalışması da burada. İstanbul'u resmeden Gérôme, Preziosi ve Hilaire ile Hollanda altın çağının natürmortları koleksiyonu genişletiyor.",
      "Tablolar 300 gram mat kuşe kağıda basılır; meşe, ceviz, huş ya da siyah ahşap çerçeveyle çerçeveli tablo olarak gelir. Salon ve yatak odası için 50 × 70 ya da 60 × 90 cm tek parça, koridor ve çalışma odası için 30 × 40 cm'lik bir seri iyi çalışır. Her tablonun sayfasında ressam, yıl ve eserin hikâyesi yazar; satın almadan önce ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Ünlü tablo posteri alırken aslının ölçüsüne bakmak işe yarar. Yıldızlı Gece aslında 74 × 92 cm; 60 × 90 baskı neredeyse gerçek boyuttur ve salon duvarı için en doğru seçimdir. İnci Küpeli Kız 39 × 44 cm'lik küçük bir tablodur; 30 × 40'ta aslına yakın durur, yatak odası ve komodin üstü için uygundur. Hopper'ın geniş yatay sahneleri 70 × 50 ya da 90 × 60 cm'de kanepe üstüne tek parça gider. Ressamın dönemine göre çerçeve seç: Hollanda altın çağı ve Vermeer için ceviz, Van Gogh ve Hokusai için meşe, Hopper ve Klimt için siyah. Mat kağıt fırça dokusunu ve tuval taramasını parlak kağıttan iyi gösterir. Her tablonun sayfasında yıl, müze ve eserin hikâyesi yazar.",
    ],
  },
  "abstract-art": {
    title: "Soyut tablolar ve posterler · Bauhaus, Miró, Kandinsky",
    h1: "Soyut tablolar ve posterler",
    description:
      "Bauhaus afişleri, Joan Miró'nun sergi posterleri, Kandinsky ve Max Bill; 29 soyut sanat posteri. Salon ve ofis için çerçeveli soyut tablo olarak sipariş et.",
    heroBody: "Bauhaus, Miró, Kandinsky ve Max Bill; soyut sanat posterleri baskı ya da çerçeveli tablo olarak.",
    intro: [
      "Soyut sanat posteri, mobilyayla yarışmadan duvara renk ve düzen getirir; bu yüzden salon, çalışma odası ve ofis duvarlarında en çok tercih edilen tür. Koleksiyonun büyük bölümü Bauhaus okulunun geometrisinden geliyor: 1919 ve 1923 sergi afişlerinin yorumları, iç içe daireler, nokta ızgaraları, ana renk blokları ve Bauhaus-Archiv Berlin'in posterleri.",
      "Joan Miró'nun Granollers 1971, El Sol 1949, Lyngby 1966, À toute épreuve ve Tokyo 1966 afişleri, Wassily Kandinsky'nin Kleine Welten V'i, Max Bill'in 75. yaş retrospektif afişi, Simon Hantaï'nin Fondation Maeght posteri ve Owen Jones'un 1867 tarihli Çin süsleme levhası koleksiyonu tamamlıyor. Matisse tarzı kâğıt kesme motifler ve bir Herman Miller sandalyesinin portresi de burada.",
      "Soyut posterler aynı renk paletinden ikili ya da üçlü setler hâlinde çok iyi çalışır: üç Bauhaus posteri aynı siyah çerçevede, bir Miró afişi tek başına meşe çerçevede. Baskılar 300 gram mat kuşe kağıda yapılır; her posterin sayfasında boyutlar ve fiyatlar listelenir, ücretsiz duvar tasarlayıcıda ikili ve üçlü yerleşimi gerçek ölçekte deneyebilirsin.",
      "Soyut poster seçerken duvar rengini başlangıç noktası al. Beyaz duvarda ana renkli Bauhaus kompozisyonları en güçlü durur; gri ve koyu duvarda Miró'nun beyaz zeminli afişleri öne çıkar; krem duvarda Max Bill ve Kandinsky'nin yumuşak tonları ısınır. Soyut işler orantıyla çalışır: üçlü seride üç posterin aynı boyutta, aynı çerçevede ve 6–8 cm aralıkla asılması gerekir; ölçü farkı kompozisyonu bozar. Tek büyük soyut poster (60 × 90) modern bir salonun merkezi olur, kanepe üstünde mobilyayla yarışmaz. Ofis ve toplantı odası için yazı içermeyen geometrik kompozisyonlar ekranda da temiz durur. Siyah çerçeve çizgileri keskinleştirir, meşe sıcak renkleri taşır. Her posterin sayfasında boyutlar ve dijital dosya seçeneği var.",
    ],
  },
  music: {
    title: "Müzik ve caz posterleri · Montreux, Miles Davis, Radiohead",
    h1: "Müzik ve caz posterleri",
    description:
      "Montreux Jazz, Miles Davis, Nina Simone, Radiohead ve Arctic Monkeys; 15 konser ve caz festivali afişi. Müzik posteri baskı ya da çerçeveli tablo olarak.",
    heroBody: "Caz festivali ve konser afişleri; Montreux, Lincoln Center, Apollo Theatre ve dahası.",
    intro: [
      "Müzik posteri, bir odaya sahibinin zevkini en hızlı anlatan şeydir. Bu koleksiyon caz afişlerinden başlıyor: Keith Haring'in 1983 Montreux Jazz afişi, Montreux'nün 1976 ve 2022 posterleri, Milton Glaser'ın 1962 tarihli Brubeck & Basie afişi, Günther Kieser'in Miles Davis Quintet 1967 posteri, Nina Simone'un 1961 Apollo Theatre konseri, Chicago Jazz Festival ve Varşova'nın Jazz Jamboree 1972 afişi.",
      "Çağdaş konser afişleri de burada: Radiohead'in Kid A Mnesia serisinden üç poster, Arctic Monkeys'in 2022 turnesi ve İstanbul konseri, Temple University Music Festival 1975. Hepsi kaliteli kağıda basılan, konser salonu ve plak dükkânı estetiğini eve taşıyan tasarımlar.",
      "Müzik afişleri müzik odası, çalışma odası ve koridor için tek başına; salon için ikili ya da üçlü seriler hâlinde iyi çalışır. Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeveyle çerçeveli alabilirsin. Posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda plaklığın üstündeki duvarda dene.",
      "Müzik posteri seçerken türü ve dönemi eşleştir. Caz afişleri (Montreux, Milton Glaser, Lincoln Center) renkli ve grafik ağırlıklıdır; meşe ya da ceviz çerçevede bar ve müzik köşesi için klasik seçim. Radiohead'in Kid A Mnesia serisi ve Arctic Monkeys turne afişleri daha koyu ve illüstratiftir; siyah çerçevede çalışma odası ve genç odası için. Miles Davis ve Nina Simone afişleri tek başına asılır. Üç Montreux afişini farklı yıllardan yan yana asmak festivalin tarihini duvara taşır. Konser afişleri dikey olduğu için 50 × 70 tek parça ya da 30 × 40 üçlü seri en doğal düzendir. Mat kağıt sahne ışığı altında yansıma yapmaz. Her afişin sayfasında yıl, mekân ve dijital dosya seçeneği listelenir.",
    ],
  },
  "cities-travel": {
    title: "Şehir ve seyahat posterleri · Londra, New York, Pan Am",
    h1: "Şehir ve seyahat posterleri",
    description:
      "Londra metrosu afişleri, New York ve Manhattan eskizleri, Amsterdam, TWA ve Pan Am seyahat posterleri; 17 şehir posteri. Baskı ya da çerçeveli tablo olarak.",
    heroBody: "Şehir eskizleri, metro afişleri ve vintage seyahat posterleri; baskı ya da çerçeveli.",
    intro: [
      "Şehir posteri, gittiğin ya da gitmek istediğin yeri duvara taşır. Koleksiyonda Londra ağırlıkta: Horace Taylor'ın 1924 Brightest London afişi, 1920'lerin The Lure of the Underground posteri, Underground (Wait in the Tube), Pan Am'in Jet Clipper ile Londra afişi ve mürekkep-suluboya sokak eskizleri. New York için David Klein'ın TWA afişi, Sketch of Manhattan ve 1921 tarihli One Sutton Place mimari çizimi var.",
      "Amsterdam'ın kanal evleri, Frank Newbould'un Southend-on-Sea demiryolu afişi, Braniff'in New Orleans posteri ve mid-century havuz başı villası koleksiyonu dünya turuna çıkarıyor; Olympus Mons ve Trappist-1e gibi retro uzay seyahati posterleri de burada.",
      "Seyahat afişleri koridor, antre ve çalışma odası için tek başına, salon için ikili ve üçlü şehir serileri hâlinde iyi çalışır. Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeve seçebilirsin. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda seriyi gerçek ölçekte dene.",
      "Şehir posteri seçerken iki yol var: yaşadığın ya da sevdiğin şehrin afişi, ya da aynı dönemin seyahat afişlerinden bir seri. 1920'lerin Londra metrosu afişleri (Brightest London, The Lure of the Underground) tipografi ve renk açısından birbiriyle uyumludur; üçü yan yana koridor için en çok tercih edilen düzendir. Pan Am ve TWA afişleri mid-century mobilyayla iyi gider; meşe çerçeve ve açık duvar önerilir. New York ve Manhattan eskizleri siyah-beyazdır, çalışma odası ve ofis için siyah çerçevede ciddi durur. Amsterdam kanal evleri ve Southend afişi yatak odasının sakin seçenekleridir. Antre için 30 × 40, salon için 50 × 70 doğru ölçüdür. Her afişin sayfasında yıl, tasarımcı ve dijital dosya seçeneği var.",
    ],
  },
  sports: {
    title: "Spor posterleri · Olimpiyat, Dünya Kupası, Tour de France",
    h1: "Spor",
    description:
      "Tokyo 1964, Montréal 1976 ve Londra 2012 Olimpiyat afişleri, España '82 Dünya Kupası, Tour de France ve tenis posterleri. Baskı ya da çerçeveli tablo olarak.",
    heroBody: "Olimpiyat, Dünya Kupası, Tour de France ve tenis afişleri; grafik spor posterleri.",
    intro: [
      "Spor posteri denince akla takım formaları gelir; bu koleksiyon ise spor tarihinin grafik tasarım klasiklerini topluyor. Yusaku Kamekura'nın Tokyo 1964 Olimpiyat afişi, Montréal 1976 Yaz Olimpiyatları, Londra 2012 ve FIFA'nın España '82 Dünya Kupası posteri burada. Bisiklet için Tour de France'ın 2022 ve 2023 afişleri ile 2014 Londra etabı, tenis için deniz kıyısında toprak kort finalini anlatan bir illüstrasyon var.",
      "Bu afişler spor salonuna değil salona, çalışma odasına ve çocuk odasına göre seçildi: sade kompozisyonlar, dönemin tipografisi ve güçlü renkler. Olimpiyat afişleri ikili ya da üçlü seri hâlinde çok iyi durur.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeveyle çerçeveli alabilirsin. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda seriyi duvarında dene.",
      "Spor posteri seçerken afişin tasarımına bak, takıma değil. Tokyo 1964 afişi kırmızı daire ve altın halkalarıyla tek başına modern bir salonu taşır; Montréal 1976 ve Londra 2012 daha grafik, çocuk ve genç odası için uygundur. España '82 Miró'nun imzasını taşır, soyut sanat köşesine de yakışır. Tour de France ve bisiklet afişleri antre ve garaj girişi için; tenis afişleri çalışma odası için. Olimpiyat afişlerini farklı yıllardan üçlü seri hâlinde aynı siyah çerçevede asmak en güçlü düzendir. Spor afişleri genellikle dikeydir; 50 × 70 tek parça ya da 30 × 40 seri. Sarı ve kırmızı ağırlıklı afişler beyaz duvarda, mavi afişler krem duvarda en temiz okunur. Her afişin sayfasında yıl, organizasyon ve dijital dosya seçeneği listelenir.",
    ],
  },
  typography: {
    title: "Tipografi posterleri · Now Is Now, Less Is More, yazılı afiş",
    h1: "Tipografi",
    description:
      "Now Is Now, Less Is More, Stand for Love; fırça yazısı ve Bauhaus tipografisiyle 9 yazılı poster. Mutfak ve ofis için tipografik afiş, baskı ya da çerçeveli.",
    heroBody: "Duvardaki bir cümle: fırça yazısı, el yazısı ve Bauhaus tipografisiyle yazılı posterler.",
    intro: [
      "Tipografi posteri, bir cümleyi duvarın parçası yapar. Koleksiyonda Ram Dass'ın Be Here Now kitabındaki cümleyle kurulmuş Now Is Now, Bauhaus'un temel şekilleriyle kurulmuş Less Is More, fırça yazısıyla Less Talking More Kissing ve Happiness Is Belly Laughing with Friends, el yazısıyla Art Will Live On ve Home Is Where the Heart Is, gökkuşağı harflerle Fun, gri üzerine kırmızı Stand for Love ve Oh Maria Maria var.",
      "Yazılı posterler antre, mutfak, çalışma masası üstü ve çocuk odası için tek başına; bir galeri duvarında görsel posterlerin arasında denge unsuru olarak çalışır. Kısa cümleler uzaktan okunur, bu yüzden 30 × 40 ve 40 × 50 cm en çok tercih edilen boyutlardır.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeve seçebilirsin. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda diğer posterlerle birlikte dene.",
      "Tipografi posteri seçerken cümlenin okunacağı mesafeyi düşün. Now Is Now ve Less Is More gibi iki üç kelimelik posterler üç dört metreden okunur, salon ve antre için uygundur; uzun cümleli afişler masa üstü ve mutfak gibi yakından bakılan yerlere gider. Fırça yazısı posterleri sıcak ve kişiseldir, huş ya da meşe çerçevede yatak odası ve mutfak için; Bauhaus tipografisi geometrik ve serttir, siyah çerçevede ofis ve çalışma odası için. Galeri duvarında görsel posterlerin arasına tek bir yazılı poster koymak gözü dinlendirir ve duvara ritim verir. Siyah-beyaz tipografi her duvar rengiyle çalışır; renkli zeminli olanlar duvar rengiyle eşleştirilmelidir. Boyut 30 × 40 ve 50 × 70. Her posterin sayfasında boyutlar ve dijital dosya seçeneği var.",
    ],
  },
  illustration: {
    title: "İllüstrasyon posterleri · New Yorker kapakları, Art Deco",
    h1: "İllüstrasyon",
    description:
      "The New Yorker kapakları, Winter People ve Summer People kuş bakışı sahneleri, Art Deco moda çizimleri; 17 illüstrasyon posteri. Baskı ya da çerçeveli tablo.",
    heroBody: "Dergi kapakları, kuş bakışı sahneler ve editoryal çizimler; illüstrasyon posterleri.",
    intro: [
      "İllüstrasyon posteri, bir odaya hikâye ve mizah katar. Koleksiyonda The New Yorker'ın beş kapağı (Coffee Break, Temmuz 2019, Ocak 2020, Haziran 2014, Kasım 2015) ve kapak parodisi The Mew Yorker var. Winter People ve Summer People, bir kayak yamacını ve bir sörf dalgasını kuş bakışı anlatan, sıcak vintage paletli iki büyük sahne; White Rabbit ve Your Problems Are Definitely Over mizahlı, düz renkli çizimler.",
      "George Barbier'nin Art Deco moda çizimi A Palm Beach, 1973 tarihli O Enlevo de Miss Europa, E. G. Papworth'ten A Nymph Surprised gravürü, 1874 tarihli The Tricolor Balloon ve Index of American Design'dan Sporting Watch ile Thirty Hour Clock koleksiyonun tarihî tarafı.",
      "İllüstrasyonlar yatak odası, çocuk odası ve mutfak için tek başına, galeri duvarında diğer türlerle karışık olarak iyi çalışır. Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeve seçebilirsin. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda duvarında dene.",
      "İllüstrasyon posteri seçerken çizginin ölçeğine bak. The New Yorker kapakları dergi boyutunda tasarlanmıştır; 30 × 40 ve 40 × 50 cm'de detaylar okunur, 60 × 90'da çizgi kalınlığı büyür ama bozulmaz. Winter People ve Summer People gibi kuş bakışı sahneler çok figürlüdür, yakından bakılan yerlere (koridor, mutfak, çocuk odası) uygundur. Barbier'nin Art Deco moda çizimi ve 19. yüzyıl gravürleri daha sakin ve tek figürlüdür; yatak odası ve giyinme köşesi için ceviz çerçevede klasik durur. Beş New Yorker kapağını aynı huş çerçevede yan yana asmak koridor için en çok tercih edilen düzendir. İllüstrasyonlar krem kağıt zeminiyle çalışır; beyaz paspartu zemin rengini öne çıkarır. Her posterin sayfasında çizer, tarih ve dijital dosya seçeneği listelenir.",
    ],
  },
  "pop-art": {
    title: "Pop art posterleri · Keith Haring, Basquiat, Andy Warhol",
    h1: "Pop art ve sokak sanatı",
    description:
      "Keith Haring'in Crack Is Wack ve Book Country afişleri, Basquiat tarzı işler, Warhol'un Ingrid Bergman portreleri; 16 pop art posteri. Baskı ya da çerçeveli.",
    heroBody: "Keith Haring, Jean-Michel Basquiat, Andy Warhol ve Roy Lichtenstein; pop art ve sokak sanatı posterleri.",
    intro: [
      "Pop art posteri, beyaz bir duvarı en hızlı canlandıran şey. Koleksiyonun merkezinde Keith Haring var: Crack Is Wack'in iki versiyonu, New York Is Book Country 1985, Tony Shafrazi Gallery 1983–84 sergi afişi, Tokyo 1983, Absolut Haring, Crack Down! ve The Paris Review posteri. Basquiat'ın sözlerinden ve Beat Bop plak kapağından kurulmuş iki taçlı düzenleme ile Basquiat tarzı bir sokak sanatı kompozisyonu, Andy Warhol'dan Grace Kelly ve üç Ingrid Bergman portresi (1983), Roy Lichtenstein'dan Reclining Nude koleksiyonu tamamlıyor.",
      "Sokak sanatı posterleri genç odalar, çalışma alanları, kafe ve ofis duvarları için tek başına; galeri duvarında siyah-beyaz çizimlerle renkli afişleri karıştırarak iyi çalışır. Siyah çerçeve Haring ve Basquiat'nın kalın çizgisini güçlendirir.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeve seçebilirsin. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Pop art posteri seçerken renk sayısını sınırla: Haring'in az renkli afişleri (kırmızı, sarı, siyah kontur) beyaz duvarda en güçlü durur; Basquiat tarzı posterler siyah-beyazdır, renkli bir afişin yanında denge unsurudur; Warhol'un Bergman portreleri çok renklidir, tek başına asılır. Genç odası ve çalışma alanı için 50 × 70 tek Haring afişi; kafe ve ofis duvarı için Haring, Basquiat ve Lichtenstein'dan üçlü 30 × 40 seri. Siyah çerçeve pop art'ın konturunu devam ettirir, beyaz mobilyada huş çerçeve de olur. Koyu duvarda pop art renkleri patlar, açık gri duvarda sakinleşir. Mat kağıt düz renk alanlarını serigrafi baskıya en yakın gösterir. Her afişin sayfasında yıl, galeri ve dijital dosya seçeneği var.",
    ],
  },
  "food-drink": {
    title: "Mutfak ve kafe posterleri · kahve, Negroni, Aperol Spritz",
    h1: "Yeme ve içme",
    description:
      "Negroni, Aperol Spritz, kahve, kruvasan ve pizza menüsü; mutfak, bar ve kafe duvarı için 21 yeme-içme posteri. Baskı ya da çerçeveli tablo olarak.",
    heroBody: "Mutfak, bar ve kafe duvarları için kahve, kokteyl ve bistro afişleri.",
    intro: [
      "Mutfak posteri küçük bir duvarda büyük iş görür. Koleksiyonda kokteyl afişleri (Negroni, Feed Me Negroni, Aperol Spritz, Cin Cin, Absolut Creative), kahve posterleri (Coffee Cup, Coffee Club, Coffee Addicts, Coffee O'Clock, Hot & Fresh Coffee, Wake Up and Smell the Coffee, Café pour le petit déjeuner) ve yemek afişleri (Paella, Vintage Tapas, Pizza Menù, Food & Wine, Floresta Donut) var. Bonjour! ve iki Croissant S'il Vous Plaît posteri Paris kafesi havasını getiriyor.",
      "Bu posterler mutfak, kahvaltı köşesi, bar arabasının üstü ve yemek odası için düşünüldü; kafe ve restoranlar için de iyi bir seçenek, işletmeler sayfasından toplu sipariş verebilirsin. Beyaz zeminli çizgi posterler açık mutfakta, renkli afişler koyu dolaplı mutfakta öne çıkar.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeve seçebilirsin. Mutfak için 21 × 30 ve 30 × 40 cm en çok tercih edilen boyutlar. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Mutfak posteri seçerken ilk kural: ocaktan ve lavabodan uzak bir duvar. Kahvaltı köşesi, yemek masasının duvarı ve dolap arası boşluk en iyi yerlerdir. Konuyu mutfağın karakterine göre seç: İtalyan havası için Pizza Menù, Cin Cin ve Bitter Campari; kahve köşesi için Coffee Cup ve Coffee Club; Fransız bistrosu için Croissant s'il vous plaît; bar arabası için Negroni ve Aperol Spritz. Boyut 21 × 30 ve 30 × 40; ikili 30 × 40 yemek masasının üstünde dengeli durur. Koruma panelli çerçeve buhar ve sıçramaya karşı korur; mutfakta çerçevesiz baskı önermeyiz. Beyaz mutfakta siyah çerçeve kontrast verir, ahşap mutfakta meşe uyar. Kafe ve restoran için toplu sipariş ve özel ölçü işletmeler sayfasında. Her posterin sayfasında boyutlar ve dijital dosya seçeneği var.",
    ],
  },
  "vintage-ads": {
    title: "Vintage reklam afişleri · Cappiello, Chéret, Lautrec",
    h1: "Vintage reklamlar",
    description:
      "Bitter Campari 1921, Toulouse-Lautrec'in La Chaîne Simpson'ı, Jules Chéret ve Edward Penfield; 9 vintage reklam posteri. Retro poster baskı ya da çerçeveli.",
    heroBody: "Yüzyıl dönümünün reklam afişleri; Cappiello, Chéret, Toulouse-Lautrec ve Penfield.",
    intro: [
      "Vintage poster denince ilk akla gelenler 1890–1920 arasının litografi reklam afişleridir. Koleksiyonda Leonetto Cappiello'nun 1921 tarihli Bitter Campari'si, Henri de Toulouse-Lautrec'in 1896 La Chaîne Simpson bisiklet afişi, Jules Chéret'nin 1895 Job Cigarette Papers'ı ve Edward Penfield'ın dört afişi (Bicycle Road Maps, Harper's October 1894, Harper's February 1895, Metropolitan for July) var. 1966 tarihli Enjoy Summer More, Read Books ve gece göğünde bir leylekle kanal açılışını duyuran A Channel Is Born koleksiyonu tamamlıyor.",
      "Retro reklam afişleri mutfak, bar, antre ve çalışma odası için tek başına; aynı dönemden iki üç afiş yan yana koridor için iyi çalışır. Ceviz ve siyah çerçeve dönemin havasını korur, meşe çerçeve daha hafif ve çağdaş bir görünüm verir.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; her posterin sayfasında boyutlar ve fiyatlar listelenir. Ücretsiz duvar tasarlayıcıda seriyi gerçek ölçekte dene.",
      "Vintage reklam afişi seçerken litografinin dönemini ve ülkesini eşleştir. Cappiello ve Chéret'nin Fransız afişleri renkli ve figürlüdür, bar ve mutfak duvarının klasiğidir; Toulouse-Lautrec'in La Chaîne Simpson'ı bisiklet temasıyla antre ve spor köşesi için; Penfield'ın Amerikan afişleri daha sade, çalışma odası için. Aynı dönemden üç afiş aynı ceviz çerçevede koridor için en tutarlı düzendir. Krem kağıt rengi afişin parçasıdır; beyaz paspartu bu rengi öne çıkarır, siyah çerçeve dönem havasını korur. Vintage afişler dikey ve uzundur; 50 × 70 tek parça, 30 × 40 seri. Mat kağıt litografinin düz renk alanlarını parlak kağıttan iyi gösterir. Her afişin sayfasında yıl, sanatçı ve dijital dosya seçeneği listelenir.",
    ],
  },
  "botanical-nature": {
    title: "Botanik posterler ve çiçek tabloları · Morris, Audubon",
    h1: "Botanik posterler ve çiçek tabloları",
    description:
      "William Morris desenleri, Audubon'un flamingosu ve botanik litografiler; Van Gogh'un ayçiçekleri gibi çiçek tablolarına bağlantılar. Baskı ya da çerçeveli.",
    heroBody: "William Morris desenleri, Audubon'un kuşları ve botanik litografiler. Ünlü ressamların çiçek tabloları hemen aşağıda, adlarıyla.",
    intro: [
      "Botanik poster, duvara bitki koymadan yeşil getirir. Koleksiyonda William Morris'in 1877 tarihli Apple ve 1866 tarihli Fruit (Pomegranate) desenleri, John James Audubon'un The Birds of America'sından American Flamingo, 1806 tarihli Long-tailed African Roller doğa tarihi gravürü, 19. yüzyıl Cocos Weddelliana palmiye litografisi, Meiji dönemi Japon tasarım kitabı Yatsuo no Tsubaki ve sarı meyveli bir botanik çalışma var.",
      "Çiçek tabloları ünlü tablolar bölümünde: Van Gogh'un Ayçiçekleri, İrisler, Güller ve Pembe Güller'i, Jan Davidsz. de Heem ile Jan van Huysum'un çiçek vazoları ve Ambrosius Bosschaert'in iki çiçekli natürmortu. Hepsi poster ya da çerçeveli tablo olarak basılır.",
      "Doğa posterleri yatak odası, banyo girişi, mutfak ve açık renkli salonlar için tek başına; iki üç botanik levha yan yana koridor için iyi çalışır. Huş ve meşe çerçeve bitki çizimlerini en doğal gösteren seçeneklerdir.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeve seçebilirsin. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Botanik poster seçerken duvar rengini ve ışığı düşün. William Morris'in koyu yeşil ve bordo desenleri krem ve açık duvarda en zengin görünür; Audubon'un flamingosu ve kuş levhaları beyaz duvarda tek başına asılır; 19. yüzyıl botanik litografileri açık zeminlidir, gri ve mavi duvarda sakin durur. Yatak odası ve banyo girişi için 30 × 40 ikili ya da üçlü levha serisi; salon için 50 × 70 tek Morris deseni. Huş ve meşe çerçeve bitki çizimlerini en doğal gösterir, siyah çerçeve Morris desenlerini keskinleştirir. Beyaz paspartu botanik levhanın bilimsel çizim havasını korur. Mat kağıt gün ışığında yansıma yapmaz. Her posterin sayfasında kaynak, yıl ve dijital dosya seçeneği var.",
    ],
  },
  culture: {
    title: "Kültür ve toplum afişleri · Windrush, Women's Day, Tacheles",
    h1: "Kültür ve toplum",
    description:
      "London is the Place for Me, Women's Day 1975, Equality ve Berlin Tacheles'in How Long Is Now? posteri; kültür ve toplum afişleri baskı ya da çerçeveli.",
    heroBody: "Anmalar, hareketler ve dönemin grafik tasarımı; kültür ve toplum afişleri.",
    intro: [
      "Bu koleksiyon, bir duvara mesaj taşıyan afişleri topluyor: Empire Windrush'ın 22 Haziran 1948'de Londra'ya varışını anan London is the Place for Me, 8 Mart 1975 London Women's Lib afişi Women's Day, çok insanı tek biçimde anlatan Equality ve Berlin'deki Tacheles sanat evinin ünlü duvar yazısından How Long Is Now? editoryal fotoğraf posteri.",
      "Kültür afişleri çalışma odası, ofis ve koridor için tek başına; tipografi ve pop art posterleriyle karışık galeri duvarında iyi çalışır. Siyah çerçeve mesajı güçlendirir, meşe çerçeve yumuşatır.",
      "Baskılar 300 gram mat kuşe kağıda yapılır; meşe, ceviz, huş ya da siyah ahşap çerçeve seçebilirsin. Her posterin sayfasında boyutlar ve fiyatlar listelenir; ücretsiz duvar tasarlayıcıda duvarında dene.",
      "Kültür afişi seçerken mesajın okunacağı yeri düşün: London is the Place for Me ve Women's Day gibi metinli afişler çalışma odası, ofis koridoru ve kütüphane için; How Long Is Now? ve Equality daha grafik, salon ve antre için de uygundur. Bu afişler siyah-beyaz ve az renkli olduğu için her duvar rengiyle çalışır; siyah çerçeve mesajı güçlendirir, meşe çerçeve yumuşatır. Tipografi ve pop art posterleriyle karışık bir galeri duvarında kültür afişleri bağlayıcı unsur olur. Tek başına 50 × 70, seride 30 × 40 en uygun ölçülerdir. Mat kağıt metni parlak kağıttan daha okunur gösterir. Her afişin sayfasında yıl, bağlam ve dijital dosya seçeneği listelenir; toplu sipariş ve kurumsal fatura için işletmeler sayfasından yaz.",
    ],
  },
};

// Product <title>: "{title} · {artist/director} · {what it is}". The artist
// comes from the tile caption's first segment when it reads like a name
// (capitalised, no digits, at most three words, not already in the title
// and not a generic "afiş/poster" label). Used for the page title and the
// Product schema's name only; the H1 stays the work's own title.
const PRODUCT_TYPE: Record<PosterCategory, string> = {
  "film-posters": "film afişi posteri",
  music: "müzik afişi posteri",
  sports: "spor afişi posteri",
  "cities-travel": "şehir ve seyahat posteri",
  "abstract-art": "soyut sanat posteri",
  illustration: "illüstrasyon posteri",
  "famous-paintings": "tablo posteri ve çerçeveli baskı",
  "pop-art": "pop art posteri",
  "food-drink": "mutfak ve kafe posteri",
  "vintage-ads": "vintage reklam afişi",
  "botanical-nature": "botanik posteri",
  culture: "kültür afişi posteri",
  typography: "tipografi posteri",
};

const NAME_CATEGORIES = new Set<PosterCategory>([
  "film-posters",
  "famous-paintings",
  "pop-art",
  "music",
  "vintage-ads",
  "botanical-nature",
  "cities-travel",
  "abstract-art",
  "sports",
  "culture",
]);

const GENERIC = /afiş|poster|illüstrasyon|baskı|çizim|eskiz|tasarım/i;
const PARTICLES = new Set(["van", "de", "der", "von", "da", "di", "le", "la", "du"]);

export function posterSeoTitle(poster: Poster, text: PosterText): string {
  const type = PRODUCT_TYPE[poster.category];
  const first = text.tileCaption.split(" · ")[0].trim();
  const words = first.split(/\s+/);
  const inTitle = words.some((w) => w.length > 3 && text.title.toLocaleLowerCase("tr-TR").includes(w.toLocaleLowerCase("tr-TR")));
  // Two or three words, each capitalised or a name particle ("van", "de").
  const nameLike =
    NAME_CATEGORIES.has(poster.category) &&
    words.length >= 2 &&
    words.length <= 3 &&
    words.every((w) => /^[A-ZÀ-ÞĞİÖŞÜÇ]/.test(w) || PARTICLES.has(w)) &&
    !/\d/.test(first) &&
    !GENERIC.test(first) &&
    !inTitle;
  // Google shows about 60 characters: a long work title drops to the short
  // product type, and a very long one drops the artist too.
  const short = poster.category === "famous-paintings" ? "tablo posteri" : "poster";
  // A work with a Turkish name leads with it ("Yıldızlı Gece (De
  // sterrennacht) · …"), dropping the original title when both don't fit.
  const k = text.knownAs;
  const both = k ? `${k} (${text.title})` : "";
  const candidates = k
    ? nameLike
      ? [`${both} · ${first} · ${type}`, `${k} · ${first} · ${type}`, `${both} · ${first} · ${short}`, `${k} · ${first} · ${short}`, `${both} · ${short}`, `${k} · ${short}`]
      : [`${both} · ${type}`, `${both} · ${short}`, `${k} · ${type}`, `${k} · ${short}`]
    : nameLike
      ? [`${text.title} · ${first} · ${type}`, `${text.title} · ${first} · ${short}`, `${text.title} · ${short}`]
      : [`${text.title} · ${type}`, `${text.title} · ${short}`];
  const fit = candidates.find((c) => c.length <= 60);
  // A very short title ("Fun · tipografi posteri") leaves half the line
  // empty: it also says how the poster is sold.
  if (fit) return fit.length <= 33 ? `${fit} · baskı ve çerçeveli tablo` : fit;
  // Even the shortest form is too long: cut the work's title at a word.
  const room = 60 - ` · ${short}`.length - 1;
  const cut = text.title.slice(0, room + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}… · ${short}`;
}

/** Meta description: the work's first sentence plus how it is sold. */
// Meta description: the poster's lead (the part before the first colon
// when the description opens with "X tablosu: ..."; otherwise its first
// 75 characters, cut at a word) plus the size range and the starting
// price. Never split at ". ": ordinals ("26. Tokyo") and abbreviated
// names ("Jan Davidsz. de Heem") would cut the lead short.
export function posterSeoDescription(poster: Poster, text: PosterText): string {
  const colon = text.description.indexOf(":");
  let lead = colon >= 40 && colon <= 100 ? text.description.slice(0, colon) : text.description;
  if (lead.length > 75) lead = lead.slice(0, 75).replace(/\s+\S*$/, "");
  lead = lead.replace(/[\s,;:.]+$/, "");
  // A work with a Turkish name gets a built lead instead of a cut sentence:
  // "Yıldızlı Gece (De sterrennacht), Vincent van Gogh, 1889".
  if (text.knownAs) {
    const name = text.knownAs;
    const credit = text.tileCaption.split(" · ").slice(0, 2).filter((part) => !name.includes(part)).join(", ");
    const withTitle = `${text.knownAs} (${text.title}), ${credit}`;
    lead = withTitle.length <= 72 ? withTitle : `${text.knownAs}, ${credit}`;
  }
  const smallest = poster.sizes[poster.sizes.length - 1];
  const largest = poster.sizes[0];
  const range =
    smallest.code === largest.code
      ? `${largest.label} poster baskı ${tl(smallest.price)}`
      : `${smallest.label.replace(/ cm$/, "")} ile ${largest.label} arasında poster baskı ${tl(smallest.price)}'den`;
  return `${lead}. ${range}; çerçeveli tablo olarak da.`;
}
