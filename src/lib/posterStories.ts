// The long read of a product page ("Poster hakkında"): what the poster is a
// poster OF. The event, place or work behind it, who made it and when. One
// entry per poster. The short description under the title stays in
// posters.ts (tr.description); this file is read by the product page only,
// so its text is not shipped to the browser with the catalogue.
//
// kunye     label and value pairs: subject, maker, year, kind.
// paragraphs the story of the subject, not a description of the sheet: the
//           picture is already on the page and in the alt text. Say what is
//           drawn only where it needs explaining. Facts that can be checked
//           against a museum record or a reference source; an artist is
//           named only when the attribution is certain. No frame advice.
// pairs     slugs of posters that go with this one on a wall.

export type PosterStory = {
  kunye: [label: string, value: string][];
  paragraphs: string[];
  pairs: string[];
};

export const POSTER_STORIES: Record<string, PosterStory> = {
  "street-scene-vrel": {
    kunye: [
      ["Sanatçı", "Jacobus Vrel"],
      ["Yıl", "y. 1654–1662"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Özgün boyut", "41,3 × 34 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Street Scene, Jacobus Vrel'in 1654–1662 dolaylarına tarihlenen yağlıboya resmi. 41,3 × 34 cm ölçüsünde bir ahşap pano üzerine yapılmış ve Los Angeles'taki J. Paul Getty Museum koleksiyonunda.",
      "Vrel hakkında imzalı resimleri dışında neredeyse hiçbir şey bilinmiyor. Nerede doğduğu, hangi şehirde yaşadığı belli değil. Adı döneminden tek bir belgede geçiyor: Avusturya Arşidükü Leopold Wilhelm'in 1659 tarihli koleksiyon envanterinde üç resmi kayıtlı. Tarih taşıyan tek tablosu 1654 yılından ve Viyana'da duruyor. Sokak sahnelerindeki bazı yapılar Hollanda'nın Zwolle şehrine benzetildi; bu öneri de kesinlik kazanmadı.",
      "Resimlerinin en az yarısında imza sonradan Johannes Vermeer ya da Pieter de Hooch olarak değiştirilmiş. Vrel uzun süre Vermeer'in izleyicisi sayıldı. Panoların ağaç halkalarından yapılan tarihlendirme ise 1630'larda çalışmaya başladığını, yani Vermeer'den önce geldiğini gösterdi. 2021'de yayımlanan katalogda 49 resmi yer alıyor. Yalnızca ona ayrılan ilk sergi 2023'te Lahey'deki Mauritshuis'te açıldı, ardından Paris'te Fondation Custodia'ya gitti.",
    ],
    pairs: ["the-little-street-vermeer", "astronomer-by-candlelight"],
  },
  "the-fountain-of-love-fragonard": {
    kunye: [
      ["Sanatçı", "Jean-Honoré Fragonard"],
      ["Yıl", "y. 1785"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
      ["Diğer versiyon", "Wallace Collection, Londra"],
    ],
    paragraphs: [
      "The Fountain of Love, yani Aşk Çeşmesi, Jean-Honoré Fragonard'ın 1785 dolaylarında yaptığı yağlıboya resim. Los Angeles'taki J. Paul Getty Museum'da; müze tabloyu 1999'da aldı.",
      "Fragonard aynı konuyu iki kez resmetti. Daha iyi tanınan ve daha ince işlenmiş olan öbür tablo Londra'da, Wallace Collection'da. Onu 1870'te dördüncü Hertford Markisi satın almış, tablo 1897'de Lady Wallace'ın vasiyetiyle İngiliz devletine geçmişti. Getty'deki resim uzun süre gözden uzak kaldı ve 1990'ların sonunda Amerika Birleşik Devletleri'nde yeniden ortaya çıktı. Röntgen incelemesi ilk yapılanın bu tablo olduğunu, Londra'dakinin sonradan boyandığını düşündürüyor.",
      "Kompozisyon daha Fragonard hayattayken gravürle çoğaltıldı. Nicolas-François Regnault'nun 1785 dolaylarında yayımladığı baskı iki tablodan da ayrıntı taşıyor; bu, gravür hazırlanırken ikisinin de ressamın atölyesinde durduğunu düşündürüyor. Akan su ve sol alt köşedeki bitki yalnızca Getty'deki resimde var.",
      "Tablo, Fragonard'ın 1780'lerde yaptığı aşk alegorileri dizisinden. Dizinin öbür resimleri Aşk Yemini, Aşka Yakarış ve Gülün Kurban Edilişi. Getty Museum 2008'de bu resimleri Consuming Passion: Fragonard's Allegories of Love adlı sergide bir araya getirdi.",
    ],
    pairs: ["la-surprise-watteau", "the-country-dance"],
  },
  "astronomer-by-candlelight": {
    kunye: [
      ["Sanatçı", "Gerrit Dou"],
      ["Yıl", "1650'lerin sonu"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
      ["Özgün boyut", "32 × 21,2 cm"],
    ],
    paragraphs: [
      "Bu, Leidenli ressam Gerrit Dou'nun 1650'lerin sonunda yaptığı Astronomer by Candlelight, yani Mum Işığında Astronom. Ahşap pano üzerine yağlıboya ve yalnızca 32 × 21,2 cm ölçüsünde. Los Angeles'taki J. Paul Getty Museum'da.",
      "Dou 1613'te Leiden'de doğdu. 1628'de, o sırada kentte çalışan genç Rembrandt'ın atölyesine girdi ve üç yıl kadar orada kaldı; Rijksmuseum onu Rembrandt'ın ilk öğrencisi olarak anıyor. Rembrandt Amsterdam'a gidince Dou Leiden'de kaldı ve küçük boyutlu, çok ince işlenmiş resimleriyle tanındı. Bu yolu sürdüren Leidenli ressamlara fijnschilders, yani ince ressamlar denir; Dou grubun kurucusu sayılır.",
      "Sahnelerini çoğu kez kemerli bir taş açıklığın içine yerleştirirdi; bu türe niş resmi denir. 1650'lerin sonunda ilgisi ışık etkilerine kaydı ve tek bir mumla ya da lambayla aydınlanan gece sahneleri yapmaya başladı. Astronom bu dönemin işlerinden. Rijksmuseum, mum ışığı sahnelerindeki teknik ustalığının benzeri olmadığını yazıyor. Dou 1675'te öldü.",
    ],
    pairs: ["portrait-of-a-young-woman-rembrandt", "the-little-street-vermeer"],
  },
  "flower-still-life-bosschaert": {
    kunye: [
      ["Sanatçı", "Yaşlı Ambrosius Bosschaert"],
      ["Eser adı", "Bloemstilleven (Çiçekli Natürmort)"],
      ["Yıl", "1614"],
      ["Teknik", "Bakır üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Bu, Yaşlı Ambrosius Bosschaert'in 1614'te bakır levha üzerine yağlıboyayla yaptığı çiçekli natürmort. Sol alt köşede ressamın AB monogramı ile 1614 tarihi okunuyor. Tablo bugün Los Angeles'taki J. Paul Getty Museum'da.",
      "Bosschaert 1573'te Anvers'te doğdu. Ailesi dini baskı tehdidi yüzünden kuzeye, Middelburg'a göç etti ve ressam meslek hayatının büyük bölümünü bu şehirde geçirdi. 21 yaşlarında Middelburg'un Aziz Luka loncasına girdi, sonra loncanın başkanı oldu. Resmin yanında sanat tüccarlığı da yapıyordu.",
      "16. yüzyılın sonunda Hollanda ve Almanya'da botaniğe ve çiçeğe ilgi büyümüş, çiçek natürmortları çoğalmıştı. Bosschaert, meyve ve çiçek resminde uzmanlaşan ilk önemli Hollandalı ressam sayılır. Küçük boyutlu, simetrik buketlerini çoğunlukla bakır üzerine yaptı; buketlerinde lale ve gül hemen her zaman bulunur.",
      "Kurduğu gelenek ailede sürdü. Üç oğlu, yani Genç Ambrosius, Johannes ve Abraham da çiçek ressamı oldu. Kayınbiraderi Balthasar van der Ast onun atölyesinde çalıştı ve ölümünden sonra atölyeyi öğrencileriyle birlikte devraldı. Bosschaert bu tablonun yılı olan 1614'te Amsterdam'daydı; ardından Bergen op Zoom, Utrecht ve Breda'da yaşadı. 1621'de, bir çiçek resmi siparişi için gittiği Lahey'de öldü.",
    ],
    pairs: ["still-life-with-flowers-bosschaert", "vase-of-flowers-de-heem"],
  },
  "vase-of-flowers-van-huysum": {
    kunye: [
      ["Sanatçı", "Jan van Huysum"],
      ["Yıl", "1722"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Özgün boyut", "80,3 × 61 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Vase of Flowers, Jan van Huysum'un 1722 tarihli yağlıboya çiçek natürmortu. 80,3 × 61 cm ölçüsünde bir ahşap pano üzerine yapılmış. 1982'den beri Los Angeles'taki J. Paul Getty Museum'da; müze aynı yıl ressamın yine 1722 tarihli Fruit Piece tablosunu da aldı.",
      "Van Huysum 1682'de Amsterdam'da doğdu ve 1749'da aynı şehirde öldü. Babası Justus van Huysum da ressamdı. Yöntemini gizli tuttuğu, ailesinden bile ayrı çalıştığı aktarılır. Kesilmiş taze çiçeklere bakarak çalışırdı; bir çiçeğin mevsimi geçtiyse yeniden açmasını beklerdi. 1742 tarihli bir tablosu için sarı bir gülü bir yıldan uzun süre beklediği aktarılır.",
      "Alıcıları arasında Hessen-Kassel Prensi Wilhelm ve Britanya Başbakanı Sir Robert Walpole vardı. Tablolarının, Rembrandt'ın işlerinin dört beş katı fiyata satıldığı söylenir. Çağdaşı ve rakibi çiçek ressamı Rachel Ruysch'tu. Van Huysum'un üslubu, ölümünden sonraki 60 ila 80 yıl boyunca çiçek resminin yönünü belirledi.",
    ],
    pairs: ["fruit-piece-van-huysum", "vase-of-flowers-de-heem"],
  },
  "fruit-piece-van-huysum": {
    kunye: [
      ["Sanatçı", "Jan van Huysum"],
      ["Yıl", "1722"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Özgün boyut", "80 × 61 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Fruit Piece, Jan van Huysum'un 1722 tarihli yağlıboya natürmortu. 80 × 61 cm ölçüsünde bir ahşap pano üzerine yapılmış ve Los Angeles'taki J. Paul Getty Museum koleksiyonunda. Müze bu tabloyu ve aynı yıl yapılmış Vase of Flowers'ı 1982'de birlikte aldı.",
      "Tabloda üzüm, şeftali, erik, kavun, böğürtlen ve kesilmiş bir nar var; aralarına birkaç çiçek karışıyor. Van Huysum yaprakları önce maviyle boyar, sonra üzerine kahverengi ya da yeşil bir kat geçerdi. Bu yöntemi ondan önce ressam Otto Marseus van Schrieck kullanmıştı. Çoğunlukla meşe pano ve bakır levha üzerine çalışırdı.",
      "Ressam 1682'de Amsterdam'da doğdu ve 1749'da orada öldü. Karısı Elisabeth Takens'ten on iki çocuğu oldu; yalnızca üçü anne babasından uzun yaşadı. Kızı Francina Margaretha da çiçek ressamıydı. Öğrencisi Margareta Haverman, Paris'e taşınana kadar onun yanında çalıştı. Getty Museum'daki iki tablo, Anne Woollett'in müze için yazdığı Miraculous Bouquets adlı kitabın konusu.",
    ],
    pairs: ["vase-of-flowers-van-huysum", "still-life-with-assorted-fruit"],
  },
  "battle-scene-lingelbach": {
    kunye: [
      ["Sanatçı", "Johannes Lingelbach'a atfedilir"],
      ["Yıl", "y. 1651–1652"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Özgün boyut", "59,7 × 83,8 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Bu, Johannes Lingelbach'a atfedilen bir süvari çarpışması resmi. Ahşap pano üzerine yağlıboya, 59,7 × 83,8 cm; 1651–1652 dolaylarına tarihleniyor ve Los Angeles'taki J. Paul Getty Museum'da bulunuyor. Müze kaydında belirli bir savaşın adı geçmiyor; başlık yalnızca Battle Scene.",
      "Lingelbach 1622'de Frankfurt'ta doğdu. Hancı olan babası 1636'da ailesiyle Amsterdam'a yerleşti. Ressam 1642'den 1644'e kadar Paris'te yaşadı, sonra Lyon ve Cenova üzerinden Roma'ya geçti. Haziran 1650'de Amsterdam'a döndü. Bu tablo dönüşünün hemen ardından gelen yıllara ait.",
      "Roma'da Bamboccianti denen ressam çevresinin ikinci kuşağındandı. Bu çevre adını Il Bamboccio lakaplı Hollandalı Pieter van Laer'den alır; Van Laer İtalya'da sokak hayatını ve köylüleri resmetmiş, savaş sahneleri de yapmıştı. Lingelbach bu İtalyan etkili tarzı Kuzey Avrupa resmine taşıyanlardan biri oldu.",
      "Amsterdam'da başka ressamlar manzaralarındaki insan ve hayvan figürlerini sık sık ona yaptırdı; bunların arasında Meindert Hobbema ile Jan van der Heyden vardı. Lingelbach 3 Kasım 1674'te öldü ve Amsterdam'da Singel'deki Lutherci kiliseye gömüldü.",
    ],
    pairs: ["the-cannon-shot", "moses-and-aaron-breenbergh"],
  },
  "la-surprise-watteau": {
    kunye: [
      ["Sanatçı", "Jean-Antoine Watteau"],
      ["Yıl", "y. 1718–1719"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
      ["Eş tablo", "L'Accord parfait, LACMA"],
    ],
    paragraphs: [
      "La Surprise, Jean-Antoine Watteau'nun 1718–1719 dolaylarında ahşap pano üzerine yaptığı yağlıboya resim. 2017'den beri Los Angeles'taki J. Paul Getty Museum'da.",
      "Tablonun ilk sahibi Watteau'nun arkadaşı Nicolas Hénin'di. Hénin'de resmin bir de eşi vardı: bugün Los Angeles County Museum of Art'ta duran L'Accord parfait, yani Tam Uyum. Hénin'in mirasçısı iki resmi ayrı ayrı sattı ve ikisinin de gravürünü yayımladı.",
      "La Surprise 1848'den sonra ortadan kayboldu. Bir buçuk yüzyıldan uzun süre yalnızca o gravürden ve Britanya Kraliyet Koleksiyonu'ndaki bir kopyadan bilindi. 2000'lerin sonunda İngiltere'de bir kır evinde, başka bir eseri değerlendirmeye gelen bir uzman tarafından fark edildi; ev sahibi aile resmi 1848'den beri elinde tutuyordu. Tablo 8 Temmuz 2008'de Londra'da Christie's müzayedesinde 12 milyon sterlini aşan bir fiyata satıldı.",
      "Getty Museum resmi 2017'de satın aldı. Watteau'nun ölümünün 300. yılı için hazırlanan ve ressamın Los Angeles koleksiyonlarındaki bir düzine kadar işini bir araya getiren sergiye de bu tablonun adı verildi: La Surprise: Watteau in Los Angeles.",
    ],
    pairs: ["the-fountain-of-love-fragonard", "the-country-dance"],
  },
  "the-deposition": {
    kunye: [
      ["Sanatçı", "Rogier van der Weyden'in takipçisi"],
      ["Yıl", "y. 1490"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
      ["Özgün boyut", "61 × 99,7 cm"],
    ],
    paragraphs: [
      "Bu, 1490 dolaylarında yapılmış bir Felemenk resmi: The Deposition, yani Çarmıhtan İndiriliş. Ressamının adı bilinmiyor; müze onu Rogier van der Weyden'in takipçisi olarak kaydediyor. Ahşap pano üzerine yağlıboya, 61 × 99,7 cm ölçüsünde ve Los Angeles'taki J. Paul Getty Museum'da.",
      "Örnek aldığı eser, Van der Weyden'in bugün Madrid'de Prado'da duran Çarmıhtan İndiriliş'i. Usta o panoyu 1443'ten önce Leuven'deki arbaletçiler loncası için, loncanın şapeline konmak üzere yapmıştı. 220 × 262 cm ölçüsündeki özgün eser, takipçisinin panosundan kat kat büyük.",
      "Büyük pano 1548 dolaylarında, Michiel Coxcie'nin yaptığı bir kopya ve bir org karşılığında Habsburg Felemenk'inin valisi Macaristanlı Maria'ya geçti. Maria ölünce yeğeni II. Felipe'ye kaldı ve İspanya'ya götürüldü. 1574'te El Escorial'in envanterine yazıldı; 1939'dan beri Prado'da.",
      "Van der Weyden'in kompozisyonu iki yüzyıl boyunca defalarca kopyalandı ve uyarlandı. Getty'deki pano, ustanın 1464'teki ölümünden yaklaşık çeyrek yüzyıl sonra yapılmış bu uyarlamalardan biri.",
    ],
    pairs: ["holy-family-gerard-david", "christ-in-glory-batoni"],
  },
  "dido-and-aeneas-verkolye": {
    kunye: [
      ["Sanatçı", "Nicolaas Verkolje (Nicolas Verkolye)"],
      ["Yıl", "18. yüzyıl başı"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Konu", "Vergilius, Aeneis"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Dido and Aeneas, Hollandalı ressam Nicolaas Verkolje'nin 18. yüzyılın başında yaptığı yağlıboya tablo. Los Angeles'taki J. Paul Getty Museum'un koleksiyonunda; müze kayıtlarında ressamın adı Nicolas Verkolye diye yazılır.",
      "Konu Vergilius'un Aeneis'inden. Romalı şair bu destanı MÖ 29 ile 19 arasında Latince yazdı. Destan on iki kitaptır; ilk altısı Aeneas'ın Troya'dan İtalya'ya yolculuğunu anlatır. Birinci kitapta tanrıça Juno'nun çıkarttığı fırtına Aeneas'ın filosunu dağıtır ve gemiler Afrika kıyısına, Kartaca yakınına ulaşır. Aeneas'ın annesi Venüs, Cupid'i Aeneas'ın oğlu Ascanius kılığına sokar ve kraliçe Dido konuğuna bağlanır. Tablonun üst köşesindeki Venüs ile Cupid bu yüzden orada.",
      "Dördüncü kitapta Jüpiter, Merkür'ü göndererek Aeneas'a İtalya'daki yazgısını hatırlatır; Aeneas gizlice yola çıkmaya hazırlanır.",
      "Verkolje 11 Nisan 1673'te Delft'te doğdu. Resmi ve gravürü, kendisi de ressam olan babası Jan Verkolje'den öğrendi. 1700'den sonra Amsterdam'da, Prinsengracht'ta yaşadı. Yüzyılın başından itibaren Kitabı Mukaddes'ten ve mitolojiden alınmış hareketli sahnelere yöneldi; portreler ve mezzotint baskılar da yaptı. 21 Ocak 1746'da Amsterdam'da öldü.",
    ],
    pairs: ["christ-in-glory-batoni", "la-surprise-watteau"],
  },
  "demolition-of-the-chateau-of-meudon": {
    kunye: [
      ["Sanatçı", "Hubert Robert"],
      ["Yıl", "1806"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "113,3 × 146 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Demolition of the Château of Meudon, Hubert Robert'in 1806'da yaptığı yağlıboya resim. Ressam o yıl 73 yaşındaydı; iki yıl sonra Paris'te öldü. Tuval 113,3 × 146 cm ölçüsünde ve 2007'den beri Los Angeles'taki J. Paul Getty Museum'da.",
      "Yıkılan yapı, Meudon'daki iki şatodan eskisi olan Château-Vieux. Arazi 1695'te XIV. Louis'nin oğlu Büyük Dauphin'e geçmiş, o da 1705'ten başlayarak mimar Jules Hardouin-Mansart'a ikinci bir şato, Château-Neuf'ü yaptırmıştı. Yeni şato da 1871'de yandı. Ayakta kalan bölümüne 1878'de bir teleskop yerleştirildi ve yapı 1927'de Paris Gözlemevi'ne bağlandı.",
      "Robert yıkıntı resimleriyle tanınıyordu; lakabı Robert des ruines, yani Harabelerin Robert'iydi. Gençliğinde on bir yıl kadar Roma'da yaşadı. Fransa'da kralın bahçe tasarımcılığı ve resim koleksiyonunun sorumluluğu görevlerini aldı. 1789'da Bastille'in yıkımını resmetti. Devrim sırasında, Ekim 1793'te tutuklandı ve on ay kadar hapiste kaldı; Robespierre'in düşüşünden bir hafta sonra serbest bırakıldı. Ardından Louvre'da kurulan ulusal müzeyi yöneten beş kişilik kurulda yer aldı.",
    ],
    pairs: ["view-of-paris-from-the-pont-neuf", "the-country-dance"],
  },
  "landscape-with-a-calm": {
    kunye: [
      ["Sanatçı", "Nicolas Poussin"],
      ["Yıl", "1650–1651"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "97 × 131 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Un temps calme et serein, yani sakin ve açık bir hava, Fransız ressam Nicolas Poussin'in 1650–1651'de yaptığı yağlıboya manzara. Los Angeles'taki J. Paul Getty Museum'un koleksiyonunda.",
      "Poussin 1594'te doğdu ve Roma'ya yerleşti. Oradaki ilk büyük siparişi olan, Aziz Petrus Bazilikası için yaptığı sunak resmi beğenilmedi. Bir daha Roma'da kamusal bir yapı için çalışmadı; koleksiyoncular için küçük tablolar yaptı. 1640'ta Kral XIII. Louis onu bir bezeme işini yönetmesi için Paris'e getirtti, Poussin kısa süre sonra Roma'ya döndü.",
      "1640'ların sonunda tarih konulu anlatılardan manzaraya yöneldi. O yıllarda manzara ressamı Claude Lorrain ile Roma kırlarında eskiz gezilerine çıkıyordu; tablodaki bulutlu gök ve otlayan keçiler bu gözlemlere dayanır. Bir ayrıntı dikkat çeker: gökte bulut vardır ama sudaki yansımada yoktur. Poussin onları yansımanın dışında bırakmıştır.",
      "Tablonun eşi olan fırtına manzarası Rouen Güzel Sanatlar Müzesi'nde; yaklaşık 1651'e tarihlenir ve 99 × 132 cm'dir. Poussin 1665'te öldü.",
    ],
    pairs: ["moses-and-aaron-breenbergh", "landscape-with-a-nymph-and-satyr"],
  },
  "christ-in-glory-batoni": {
    kunye: [
      ["Sanatçı", "Pompeo Batoni"],
      ["Yıl", "1736–1737"],
      ["Teknik", "Tuval üzerine yağlıboya eskiz"],
      ["Özgün boyut", "64 × 34,9 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Bu, İtalyan ressam Pompeo Batoni'nin 1736–1737'de bir sunak resmine hazırlık olarak yaptığı yağlıboya eskiz. Tam adı Christ in Glory with Saints Celsus, Julian, Marcionilla and Basilissa. 64 × 34,9 cm'lik tuval Los Angeles'taki J. Paul Getty Museum'da.",
      "Eskizin hazırladığı büyük resim, Roma'daki Santi Celso e Giuliano kilisesinin ana sunağı için ısmarlandı; siparişi Kardinal Giuseppe Furietti verdi. Kilise, Sant'Angelo Köprüsü'ne giden Via del Banco di Santo Spirito'nun hemen yanında durur ve 1198'den beri papalık şapelidir. Bugünkü barok yapıyı Papa XII. Clemens döneminde mimar Carlo de Dominicis yaptı; inşaat 1735'te, yani eskizden bir iki yıl önce bitti.",
      "Alttaki dört şehit azizden ikisi, Celsus ve Julian, kiliseye adını verir. Julian ile Basilissa evli bir çiftti; hem Katolik hem Ortodoks kiliselerinde anılırlar.",
      "Batoni 1708'de Lucca'da bir kuyumcunun oğlu olarak doğdu ve işe babasının atölyesinde değerli madenleri süsleyerek başladı. 1727'de resim öğrenmek için Roma'ya gitti. Asıl ününü sonradan, Avrupa turuna çıkan İngiliz gezginlerin portreleriyle yaptı; bu türden iki yüzü aşkın portresi kayıtlı. 1787'de Roma'da öldü.",
    ],
    pairs: ["dido-and-aeneas-verkolye", "the-deposition"],
  },
  "the-country-dance": {
    kunye: [
      ["Sanatçı", "Gabriel de Saint-Aubin"],
      ["Yıl", "y. 1760–1762"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
      ["Özgün boyut", "52,4 × 65,4 cm"],
    ],
    paragraphs: [
      "Bu, Parisli ressam Gabriel de Saint-Aubin'in 1760–1762 dolaylarında yaptığı yağlıboya tablo: The Country Dance, yani Köy Dansı. 52,4 × 65,4 cm ölçüsündeki tuval Los Angeles'taki J. Paul Getty Museum'da ve ressamın günümüze ulaşan en büyük resimlerinden biri.",
      "Sahne, Paris kapılarının dışındaki bir guinguette'te, yani açık hava meyhanesinde geçiyor. Üç çift, keman ve çarklı keman eşliğinde dans ediyor; dansın düzeni dönemin kontrdansına uyuyor. Arkadaki merdiven ve kemer köyün kilisesine çıkıyor. Yerin neresi olduğu saptanamadı. Kır balolarıyla bilinen Saint-Cloud, Auteuil ve Longchamp akla geliyor, ama resim hiçbiriyle kesin olarak eşleşmiyor.",
      "Saint-Aubin 1724'te doğdu, 1780'de öldü. Kraliyet Akademisi'nde tarih ressamı olarak yetişti ve Roma Ödülü'ne birkaç kez aday olup kazanamadı. 1760 dolaylarında Paris'in sokak hayatına yöneldi. Bugün en çok çizimleriyle, özellikle müzayede kataloglarına ve Salon kitapçıklarına işlediği küçük kopyalarla tanınıyor.",
      "Az sayıda yağlıboya yaptı, bunların da azı günümüze ulaştı. Bu tablo için alışılmadık biçimde bir dizi ön çizim hazırladı: dansçılar, çalgıcılar ve yaşlı bir adam için ayrı çalışmalar. Bunlardan bir sayfa New York'taki Metropolitan Museum of Art'ta.",
    ],
    pairs: ["la-surprise-watteau", "view-of-paris-from-the-pont-neuf"],
  },
  "view-of-paris-from-the-pont-neuf": {
    kunye: [
      ["Sanatçı", "Jean-Baptiste Raguenet"],
      ["Yıl", "1763"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "46 × 84,1 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Vue de Paris du Pont Neuf, Jean-Baptiste Raguenet'nin 1763'te yaptığı yağlıboya şehir manzarası. Tuval 46 × 84,1 cm ölçüsünde ve Los Angeles'taki J. Paul Getty Museum'da. Müzede eşi de duruyor: aynı yıl yapılmış, Île de la Cité'yi gösteren ikinci bir Paris manzarası. Getty'ye göre iki tablonun alıcısı büyük olasılıkla Lord Holland'dı.",
      "Raguenet 1715'te Gentilly'de doğdu, 1793'te öldü. Babası Jean-Baptiste Raguenet oyuncu ve ressamdı; oğul Académie de Saint-Luc'te usta ressam olarak yetişti. Dükkânı Île de la Cité'de, rue de la Colombe'daydı. Seine kıyılarını fotoğrafa yakın bir kesinlikle resmettiği için tabloları 18. yüzyıl Paris'inin belgesi olarak da değer taşıyor. Birçoğunu 1882'de Paris'teki Musée Carnavalet satın aldı.",
      "Pont Neuf'ün adı Yeni Köprü demek, oysa bugün Paris'te Seine üzerinde ayakta duran en eski köprü. İlk taşını 1578'de III. Henri koydu, köprüyü 1607'de IV. Henri açtı. Üzerinde ev bulunmayan ilk taş Paris köprüsüydü ve yayalar için kaldırımı vardı. Tablodaki bronz IV. Henri heykeli 1614'te dikilmişti. 1792'de, Raguenet'nin resminden 29 yıl sonra Devrim sırasında yok edildi; bugünkü heykel 1818'de yerine konan yenisi.",
    ],
    pairs: ["demolition-of-the-chateau-of-meudon", "the-country-dance"],
  },
  "irises-van-gogh": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Yıl", "Mayıs 1889"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Yer", "Saint-Paul-de-Mausole, Saint-Rémy-de-Provence"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Irises, Van Gogh'un Mayıs 1889'da Saint-Rémy-de-Provence'taki Saint-Paul-de-Mausole akıl hastanesinin bahçesinde yaptığı yağlıboya. Aslı 1990'dan beri Los Angeles'taki J. Paul Getty Museum'da.",
      "Ressam hastaneye 8 Mayıs 1889'da girdi. Geldiğinin ertesi günü Theo'ya yazdığı mektupta elinde iki resim olduğunu söyledi: bir leylak çalısı ve mor süsenler. Bahçede çalışırken öteki hastaların gelip onu izlediğini de anlattı. Theo tabloyu eylülde Paris'teki sergide görünce onu hava ve hayat dolu güzel bir etüt diye tarif etti.",
      "Mektuptaki mor sözcüğü bir ipucu. Yapılan incelemeler çiçeklerin başlangıçta mor olduğunu gösterdi: Van Gogh moru kırmızı bir lak boyayla maviyi karıştırarak elde etmişti. Kırmızı zamanla soldu, geriye mavi kaldı.",
      "Tablonun ilk sahibi, Paris'te boya yapıp resim satan Julien Tanguy'ydi. 1892'de eleştirmen Octave Mirbeau 300 franka satın aldı. 1925'te Jacques Doucet'ye, 1947'de 80 bin dolara New Yorklu Joan Payson'a geçti. Kasım 1987'deki açık artırmada 53,9 milyon dolara satıldı; bu, o güne kadar bir tabloya ödenen en yüksek fiyattı.",
    ],
    pairs: ["the-starry-night", "vase-with-pink-roses"],
  },
  "holy-family-gerard-david": {
    kunye: [
      ["Sanatçı", "Gerard David"],
      ["Yıl", "y. 1520"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
      ["Özgün boyut", "40,9 × 33 cm"],
    ],
    paragraphs: [
      "Bu, Gerard David'in 1520 dolaylarında yaptığı The Holy Family, yani Kutsal Aile. Ahşap pano üzerine yağlıboya, 40,9 × 33 cm ölçüsünde ve Los Angeles'taki J. Paul Getty Museum'da.",
      "Müze tabloyu Avrupa sanat piyasasından satın aldı ve Aralık 2023'te duyurdu. 2026'da onu merkezine alan The Holy Family at Home adlı bir sergi açtı. Yusuf'un elindeki kaşık ve kapaklı kâse bir ev işini gösteriyor: kâsede çocuk için sıcak tutulan sütlü bir lapa var. Penceredeki manzarada, gölette yüzen küçük bir kuğu seçiliyor. Müzeye göre pano çok iyi korunmuş; Meryem'in saçındaki altın ışıltılar gibi ince ayrıntılar hâlâ okunuyor.",
      "David 1455–1460 dolaylarında, bugünkü Hollanda'da bulunan Oudewater'da doğdu. 1484'te Brugge'deki ressamlar loncasına girdi. Hans Memling 1494'te ölünce kentin önde gelen ressamı oldu ve 1501'de loncanın başkanlığına seçildi. 1515'te Anvers loncasına usta olarak kaydedilen Brugge'li Gerard'ın da o olduğu düşünülüyor.",
      "Ressam 13 Ağustos 1523'te Brugge'de öldü. Bu pano ömrünün son yıllarına ait.",
    ],
    pairs: ["the-deposition", "the-harvesters-bruegel"],
  },
  "moses-and-aaron-breenbergh": {
    kunye: [
      ["Sanatçı", "Bartholomeus Breenbergh"],
      ["Yıl", "1631"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Özgün boyut", "58,1 × 83,2 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Bu, Hollandalı ressam Bartholomeus Breenbergh'in 1631'de ahşap pano üzerine yaptığı yağlıboya resim. Los Angeles'taki J. Paul Getty Museum'da Moses and Aaron Changing the Rivers of Egypt to Blood adıyla kayıtlı; Türkçesi, Musa ve Harun Mısır'ın nehirlerini kana çeviriyor. Ölçüsü 58,1 × 83,2 cm.",
      "Konu Tevrat'ın Mısır'dan Çıkış kitabının yedinci bölümünden geliyor. Firavun İsraillilerin Mısır'dan ayrılmasına izin vermez; bunun üzerine Harun asasını uzatır ve ülkenin suları kana döner. Mısır'ın başına gelen belaların ilki budur.",
      "Breenbergh 1598'de doğdu. 1619'da Amsterdam'da ressam olarak kaydedildi ve aynı yıl Roma'ya gitti. Orada Flaman manzara ressamı Paul Bril'den, 1623'ten sonra da Cornelis van Poelenburgh'un İtalya manzaralarından etkilendi; ikisinin işlerini ayırmak bazen zordur. 1620 dolaylarında, Roma'daki Hollandalı ve Flaman ressamların derneği Bentvueghels'in kurucuları arasındaydı. Dernekte lakabı het fret, yani dağ gelinciğiydi.",
      "1630'da Amsterdam'a döndü; bu tablo dönüşünden bir yıl sonra yapıldı ve içindeki antik kalıntılar Roma'da incelediği yapılara dayanıyor. Amsterdam'da İtalyan yapılarını gösteren resim ve gravürleriyle, ayrıca İtalya manzarasına yerleştirdiği Kutsal Kitap ve mitoloji sahneleriyle tanındı. 1657'de öldü.",
    ],
    pairs: ["landscape-with-a-nymph-and-satyr", "battle-scene-lingelbach"],
  },
  "wooded-landscape-hobbema": {
    kunye: [
      ["Sanatçı", "Meindert Hobbema"],
      ["Yıl", "1667"],
      ["Teknik", "Pano üzerine yağlıboya"],
      ["Özgün boyut", "61 × 84,8 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "A Wooded Landscape, Hollandalı manzara ressamı Meindert Hobbema'nın 1667'de pano üzerine yaptığı yağlıboya resim. Los Angeles'taki J. Paul Getty Museum'un koleksiyonunda.",
      "Hobbema 1638'de Amsterdam'da doğdu. 1653'ten itibaren bir süre yetimhanede kaldı, ardından manzara ressamı Jacob van Ruisdael'in yanına girdi; Ruisdael'in belgelenmiş tek öğrencisi odur.",
      "Bu tabloyu yaptığının ertesi yılı hayatı değişti. 2 Kasım 1668'de Eeltje Vinck ile evlendi ve Amsterdam'da şarap ölçüm memurluğuna atandı. Görevi ölünceye kadar sürdürdü; resim üretimi bu tarihten sonra belirgin biçimde azaldı. Geç döneminden en bilinen işi, 1689 tarihli Middelharnis Yolu'dur ve Londra'daki National Gallery'de durur.",
      "Hobbema 7 Aralık 1709'da Amsterdam'da yoksulluk içinde öldü ve Westerkerk mezarlığının yoksullara ayrılan bölümüne gömüldü. Resimleri ölümünden sonra değer kazandı. 18. yüzyılda onu Hollandalılardan çok İngilizler aradı; John Constable ve Norwich okulu ressamları ona hayrandı. 1820'lerde tabloları 1.000 sterlinin üzerinde fiyatlara satılıyordu.",
    ],
    pairs: ["landscape-with-a-nymph-and-satyr", "the-little-street-vermeer"],
  },
  "still-life-with-assorted-fruit": {
    kunye: [
      ["Sanatçı", "Pieter Claesz."],
      ["Yıl", "y. 1622"],
      ["Teknik", "Pano üzerine yağlıboya"],
      ["Özgün boyut", "26 × 34,3 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Still Life with Assorted Fruit, Hollandalı natürmort ressamı Pieter Claesz'in 1622 dolaylarında pano üzerine yaptığı yağlıboya resim. Küçük bir tablo: 26 × 34,3 cm. Los Angeles'taki J. Paul Getty Museum'un koleksiyonunda.",
      "Getty tabloyu 5 Şubat 2026'da Sotheby's müzayedesinden satın aldı ve alımı o baharda, Jan Davidsz. de Heem'in bir çiçek natürmortuyla birlikte duyurdu. İkisi, bu ressamların müzeye giren ilk tabloları. Resim 20. yüzyılın ortasına kadar İngiltere'de özel bir koleksiyondaydı; sonra New York'ta, Lester L. Weindling'in Hollanda ve Flaman resimleri koleksiyonuna geçti.",
      "Hollandacada ağırlıkla meyveye ayrılmış bu tür resimlere fruitagje denir. Müze tabloyu Claesz'in erken döneminin kilit işlerinden biri sayıyor. Masanın kenarındaki bıçak ve saydam şarap kadehi ressamın sonraki resimlerinde de yinelenir. O dönemde türlü yiyeceği bir arada gösteren natürmortlar bolluğu ve refahı çağrıştırırdı.",
      "Claesz 1597 dolaylarında Anvers yakınındaki Berchem'de doğdu ve 1620'de Haarlem'e yerleşti; hayatının sonuna kadar orada çalıştı. Willem Claesz. Heda ile birlikte, kahvaltı sofrası anlamına gelen ontbijt türünün iki önde gelen adından biridir. Manzara ressamı Nicolaes Berchem onun oğluydu. 1 Ocak 1660'ta Haarlem'de öldü.",
    ],
    pairs: ["fruit-piece-van-huysum", "still-life-with-flowers-bosschaert"],
  },
  "musical-group-on-a-balcony": {
    kunye: [
      ["Sanatçı", "Gerrit van Honthorst"],
      ["Yıl", "1622"],
      ["Teknik", "Ahşap pano üzerine yağlıboya"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
      ["Özgün boyut", "309,9 × 216,4 cm"],
    ],
    paragraphs: [
      "Bu, Utrechtli ressam Gerrit van Honthorst'un 1622'de bir tavan için yaptığı Musical Group on a Balcony, yani Balkonda Müzisyenler. Ahşap pano üzerine yağlıboya, 309,9 × 216,4 cm ölçüsünde ve Los Angeles'taki J. Paul Getty Museum'da.",
      "Honthorst Utrecht'te doğdu ve Abraham Bloemaert'in yanında yetişti. Gençliğinde Roma'ya gitti; orada Vincenzo Giustiniani'nin sarayında kaldı ve Kardinal Scipione Borghese'nin desteğini aldı. Caravaggio'nun izinden giden Utrechtli ressamlardan biriydi. Yapay ışıkla aydınlanan gece sahneleri yüzünden İtalya'da Gherardo delle Notti, yani Gecelerin Gerrit'i diye anılır. 1620'de Utrecht'e döndü.",
      "Pano bugünkü haliyle bir parça. Müzeye göre özgün tavan büyük olasılıkla biraz daha geniş ve iki kat uzundu; korkuluk çepeçevre dolaşıyor, başka figürler de yer alıyordu. En üstteki adamın başı sonradan eklenmiş. Resmin hangi yapı için yapıldığı bilinmiyor; ressamın kendi evindeki bir oda için hazırlamış olabileceği öne sürülüyor.",
      "Honthorst 1623'te Utrecht ressamlar loncasının başkanı oldu. 1628'de I. Charles'ın çağrısıyla İngiltere'ye gitti, sonraki yıllarda Lahey'de ikinci bir atölye açıp saray portreleri yaptı. 1656'da Utrecht'te öldü.",
    ],
    pairs: ["astronomer-by-candlelight", "portrait-of-a-young-woman-rembrandt"],
  },
  "landscape-with-a-nymph-and-satyr": {
    kunye: [
      ["Sanatçı", "Nicolaes Berchem"],
      ["Yıl", "y. 1647"],
      ["Teknik", "Pano üzerine yağlıboya"],
      ["Özgün boyut", "69,9 × 58,7 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Heuvellandschap met nimf en sater, Hollandalı ressam Nicolaes Berchem'in 1647 dolaylarında pano üzerine yaptığı yağlıboya resim. Los Angeles'taki J. Paul Getty Museum'da; müze tarihi soru işaretiyle veriyor.",
      "Berchem 1 Ekim 1620'de Haarlem'de doğdu. Babası natürmort ressamı Pieter Claesz'di ve ilk hocası da oydu: 1634'te Haarlem ressamlar loncasının kayıtlarında oğlunun öğretmeni olarak geçer. Berchem sonradan manzarayı seçti. Müzenin notuna göre sık sık hayali İtalyan kırlarında geçen pastoral sahneler yaptı; bu tablodaki bitki örtüsü ve engebeli arazi de Kuzey İtalya'yı düşündürür.",
      "İtalya'ya gerçekten gidip gitmediği kesin bilinmiyor. Hollanda Sanat Tarihi Enstitüsü'nün kaydına göre 1642–1645 arasında, kuzeni dediği ressam Jan Baptist Weenix'le gitti; 18. yüzyılda ressamların hayatını yazan Houbraken ise böyle bir yolculuktan söz etmez.",
      "1650 dolaylarında Jacob van Ruisdael ile Westfalya'ya gitti. 1683'te Amsterdam'da öldü. Kendisine yaklaşık 850 tablo, 500 çizim ve 80 gravür atfedilir; öğrencileri arasında Pieter de Hooch ve Karel Dujardin vardır.",
    ],
    pairs: ["still-life-with-assorted-fruit", "moses-and-aaron-breenbergh"],
  },
  "bleachery-at-scheveningen": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "Blanchisserie à Scheveningen"],
      ["Yıl", "Temmuz 1882"],
      ["Teknik", "Beyaz guajla vurgulanmış suluboya, 31,8 × 54 cm"],
      ["Koleksiyon", "J. Paul Getty Museum, Los Angeles"],
    ],
    paragraphs: [
      "Blanchisserie à Scheveningen, Van Gogh'un Temmuz 1882'de Lahey yakınlarında yaptığı bir suluboya. Beyaz guajla vurgulanmış, 31,8 × 54 cm ölçüsünde bir kâğıt; Los Angeles'taki J. Paul Getty Museum'da. Blanchisserie, çamaşırların çimene serilip ağartıldığı alan demek. Scheveningen de Lahey'in yanı başındaki kıyı köyü.",
      "Resmin tarihi ressamın kendi mektubundan biliniyor. 26 Temmuz 1882'de kardeşi Theo'ya, Scheveningen'de bir ağartma alanını neredeyse hiç ön hazırlık yapmadan resmettiğini yazdı. Kullandığı kâğıt, Torchon adı verilen kaba dokulu bir suluboya kâğıdıydı. Arka yüzdeki figür çizimi müze kaydında Femme de Scheveningen adıyla geçiyor.",
      "Van Gogh 1882 başında Lahey'e yerleşmişti. Evlilik yoluyla akrabası olan ressam Anton Mauve ona suluboyayı ve yağlıboyayı tanıttı, atölye kurması için borç verdi. Amcası Cornelis şehir manzaralarından 20 mürekkepli çizim ısmarladı; Van Gogh bunları mayıs sonunda bitirdi. Aynı yaz yağlıboyaya başladı ve yine Scheveningen kıyısında, açık havada çalıştı.",
    ],
    pairs: ["irises-van-gogh", "farmhouse-in-provence"],
  },
  "yeni-cami-and-port-of-istanbul": {
    kunye: [
      ["Sanatçı", "Jean-Baptiste Hilaire (Hilair)"],
      ["Yıl", "18. yüzyıl sonu"],
      ["Teknik", "Kâğıt üzerine suluboya"],
      ["Özgün boyut", "40,5 × 57,5 cm"],
      ["Koleksiyon", "Pera Müzesi, İstanbul"],
    ],
    paragraphs: [
      "Bu, Fransız ressam Jean-Baptiste Hilaire'in 18. yüzyılın sonunda yaptığı Yeni Cami ve İstanbul Limanı adlı suluboya. Özgünü 40,5 × 57,5 cm ölçüsünde bir kâğıt; İstanbul'da Pera Müzesi'nde, Suna ve İnan Kıraç Vakfı Oryantalist Resim Koleksiyonu'nda.",
      "Resim belirli bir olayı kaydediyor. Ressamın alt kenara yazdığı nota göre, Fransa elçisi Choiseul-Gouffier'nin topladığı antik eserler Fransa'ya gönderilmek üzere teknelere yükleniyor. Sol alt köşedeki işlenmiş taşlar ve onları kayığa taşıyan adamlar bunu gösteriyor.",
      "Hilaire ile Choiseul-Gouffier Osmanlı topraklarına ilk kez 1776'da, Ege'nin haritasını çıkarmak için geldi. Kont, Voyage pittoresque de la Grèce adlı gezi kitabında Hilaire'in resimlerini kullandı. 1784'te İstanbul'a elçi atanınca iş birliği sürdü.",
      "Karşı kıyıdaki Yeni Cami'nin yapımına 1597'de Safiye Sultan'ın emriyle başlandı. III. Mehmed 1603'te ölünce inşaat yarım kaldı. Turhan Sultan 1660'ta işi yeniden başlattı ve cami 1665'te açıldı. Külliyenin çarşısı bugün Mısır Çarşısı adıyla biliniyor. Posterin altındaki yazıda 1790 yılı geçiyor; müze kaydı ise yalnızca 18. yüzyıl sonu diyor.",
    ],
    pairs: ["view-of-the-golden-horn-preziosi", "sehzade-mosque-laleli"],
  },
  "yatsuo-no-tsubaki": {
    kunye: [
      ["Kaynak", "Yatsuo no tsubaki (八丘椿)"],
      ["Derleyen", "Taguchi Tomoki"],
      ["Tür", "Japon desen kitabı (zuanshū)"],
      ["Teknik", "Ahşap baskı"],
    ],
    paragraphs: [
      "Bu poster, Japon desen kitabı Yatsuo no tsubaki'deki motiflere dayanıyor. Kitabı Taguchi Tomoki derledi; ahşap baskıyla basılmış bir zuanshū, yani desen derlemesi. Londra'daki Victoria and Albert Museum kendi nüshasını Historical Designs, yani Tarihi Desenler adıyla kaydediyor.",
      "Japonya Ulusal Meclis Kütüphanesi'nin tanımına göre kitap, Hōryū-ji, Tōdai-ji ve başka tapınaklardaki eski desen motiflerini bir araya getiriyor; motiflerin çoğu bitki ve hayvan biçimlerinden türetilmiş.",
      "Kitabın tarihi kesin bilinmiyor. Önsözü 1811'de ölen Murata Harumi'ye ait ve basım künyesi yok. V&A ilk yayını 18. yüzyıla, British Museum kendi nüshasını 1860–1869 arasına tarihliyor. Derleyen Taguchi Tomoki hakkında da adından başka bilgi bulunmuyor. Kitabın nüshaları V&A'da, British Museum'da ve Tokyo'daki Ulusal Meclis Kütüphanesi'nde.",
    ],
    pairs: ["examples-of-chinese-ornament", "great-wave-off-kanagawa"],
  },
  "women-with-a-dog-bonnard": {
    kunye: [
      ["Sanatçı", "Pierre Bonnard"],
      ["Yıl", "1891"],
      ["Teknik", "Tuval üzerine yağlıboya ve mürekkep"],
      ["Özgün boyut", "41 × 32,5 cm"],
      ["Koleksiyon", "Clark Art Institute, ABD"],
    ],
    paragraphs: [
      "Women with a Dog, Fransız ressam Pierre Bonnard'ın 1891'de tuval üzerine yağlıboya ve mürekkeple yaptığı küçük bir resim: 41 × 32,5 cm. ABD'deki Clark Art Institute'un koleksiyonunda; müze onu 1979'da edindi.",
      "Resimdekiler Bonnard'ın ailesinden. Müzenin kataloğuna göre soldaki kadın kız kardeşi Andrée, sağdaki kuzeni Berthe Schaedlin; bahçede ailenin köpeğiyle oynuyorlar. Andrée bir yıl önce, 1890'da besteci Claude Terrasse ile evlenmişti. Bonnard o yıllarda modellerini çoğunlukla ailesinden seçerdi.",
      "Bonnard bu resmi yirmi dört yaşında yaptı. Babasını memnun etmek için hukuk okumuş, 1888'de avukatlığa başlamıştı; bir yandan Académie Julian'da resim dersleri alıyordu. Orada tanıştığı Paul Sérusier ve Maurice Denis ile birlikte Nabiler adlı genç ressamlar grubunda yer aldı. Japon sanatına düşkünlüğü yüzünden grupta ona, çok Japon Nabi anlamına gelen bir lakap takıldı. Andrée'nin kareli bluzu da Japon baskılarından esinlenir; 1890'da Siegfried Bing 700 Japon baskısından oluşan bir sergi düzenlemişti.",
      "1891 Bonnard'ın adının duyulduğu yıl oldu. France-Champagne için yaptığı afiş onu sanat çevresinin dışında da tanıttı; aralık ayında Bağımsız Sanatçılar Derneği'nin sergisine katıldı.",
    ],
    pairs: ["two-girls-on-a-lawn", "decadent-young-woman"],
  },
  "vintage-tapas": {
    kunye: [
      ["Konu", "Tapas"],
      ["Köken", "İspanya"],
      ["Posterdeki yazı", "Tapas, Made in Spain"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu posterin konusu tapas: İspanya'da içkinin yanında yenen, sıcak ya da soğuk küçük tabaklar. Eski yemek afişlerinin düzeniyle hazırlanmış çağdaş bir illüstrasyon; masada patates, karides, kalamar halkaları ve zeytin var.",
      "Tapa İspanyolcada kapak demek; sözcük tapar, yani örtmek fiilinden geliyor. Adın nasıl doğduğuna dair birkaç anlatı var ve hiçbiri kesinleşmiş sayılmıyor. Birine göre Kral X. Alfonso hastalığı sırasında şarabını küçük lokmalarla içip iyileşti ve meyhanelere şarabın yanında yiyecek verme zorunluluğu getirdi. Bir başkasına göre XIII. Alfonso Cádiz'de şarap istediğinde, rüzgârın savurduğu kum girmesin diye kadehin üstü bir dilim jambonla kapatıldı. Bir üçüncüsü, şeri kadehlerinin meyve sineklerine karşı bir dilim etle örtüldüğünü anlatıyor.",
      "Tapas tek tek atıştırmalık olarak da yenir, birkaçı birleştirilip öğün de yapılır. En bilinenleri arasında zeytin, peynir, kızarmış kalamar ve acı soslu patates, yani patatas bravas var. Valladolid 2005'ten beri her kasımda ulusal tapas yarışmasına ev sahipliği yapıyor; 2017'den beri profesyonel aşçılar için bir dünya yarışması da düzenleniyor.",
    ],
    pairs: ["vintage-paella", "madrid-1982"],
  },
  "view-from-the-artists-window": {
    kunye: [
      ["Sanatçı", "Martinus Rørbye"],
      ["Yıl", "y. 1825"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "38 × 29,8 cm"],
      ["Koleksiyon", "Statens Museum for Kunst, Kopenhag"],
    ],
    paragraphs: [
      "Udsigt fra kunstnerens vindue, Danimarkalı ressam Martinus Rørbye'nin 1825 dolaylarında yaptığı yağlıboya resim. Kopenhag'daki Statens Museum for Kunst'un, yani Danimarka Ulusal Galerisi'nin koleksiyonunda; posterin altında da müzenin adı yazıyor.",
      "Pencere, Rørbye'nin anne babasının Kopenhag'daki evinde, Amaliegade 45'te. Babası evi 1817 dolaylarında almıştı. Camın ardında Holmen'deki donanma tersanesi görünüyor: savaş gemileri, biri kızakta yapım hâlinde, yanında direk dikme binasının vinci.",
      "Rørbye resmi yirmi iki yaşlarında, baba evinden ayrılmak üzereyken yaptı. Pervazdaki eşyalar bu yüzden birer simge olarak okunur. Saksılardaki bitkiler, cam tüpteki çelikten başlayarak insan hayatının evrelerini gösterir. Pencerenin üstündeki kafesli kuş ressamın kapalı kalmışlığını, limandaki gemiler uzağa gitme isteğini anlatır. Eskiz defterinin sayfaları boştur. Oval aynada ressamın çalıştığı oda yansır.",
      "Rørbye 1803'te Norveç'in Drammen kentinde Danimarkalı bir ailede doğdu, 1820'de Kraliyet Güzel Sanatlar Akademisi'ne girdi ve C. W. Eckersberg'in öğrencisi oldu. Sonraki yıllarda Danimarka Altın Çağı ressamlarının en çok gezenlerinden biri oldu: Norveç, Paris, Roma, Atina ve 1835'te İstanbul. 1848'de Kopenhag'da öldü.",
    ],
    pairs: ["in-a-roman-osteria", "street-in-roros-in-winter"],
  },
  "venice-cross-1903": {
    kunye: [
      ["Sanatçı", "Henri-Edmond Cross"],
      ["Eser adı", "Venice (Venedik)"],
      ["Yıl", "y. 1903"],
      ["Teknik", "Siyah tebeşir üzerine suluboya"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
    ],
    paragraphs: [
      "Venice, Henri-Edmond Cross'un 1903 dolaylarında Venedik'te yaptığı suluboya. Siyah tebeşirle çizilmiş bir eskizin üzerine boyanmış, 17,2 × 24,6 cm ölçüsünde küçük bir kâğıt. Özgünü Washington'daki National Gallery of Art'ta, Ailsa Mellon Bruce Koleksiyonu'nda.",
      "Cross 1903'te İtalya'ya gitti ve Venedik'te bir dizi küçük suluboya yaptı. Aynı yolculuktan üç yaprak New York'taki Metropolitan Museum of Art'ta duruyor: Giudecca kıyısı, Redentore Bayramı gecesi ve Venedik yakınlarında tekneler. Metropolitan Museum'a göre ressam suluboyada akıcılığı ve güveni bu Venedik ziyaretinde kazandı.",
      "Ressamın asıl adı Henri-Edmond Delacroix'ydı; 1856'da Fransa'nın kuzeyindeki Douai'de doğdu. Eugène Delacroix'yla karıştırılmamak için soyadını İngilizceye çevirdi. 1884'te Paris'te Bağımsız Sanatçılar Derneği'nin kurucuları arasında yer aldı. 1891'de romatizması yüzünden Akdeniz kıyısına yerleşti ve aynı yıl Neo-Empresyonist teknikle çalışmaya başladı. İlk kişisel sergisi 1905'te Paris'te Galerie Druet'de açıldı. 1908'de İtalya'ya bir kez daha gitti. 1910'da Saint-Clair'de öldü.",
    ],
    pairs: ["valley-with-fir-cross", "entrance-of-the-river-signac"],
  },
  "vase-with-twelve-sunflowers": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "Sunflowers (Ayçiçekleri)"],
      ["Yıl", "Ocak 1889"],
      ["Teknik", "Tuval üzerine yağlıboya, 92,4 × 71,1 cm"],
      ["Koleksiyon", "Philadelphia Museum of Art"],
    ],
    paragraphs: [
      "Bu, Van Gogh'un Arles'da yaptığı büyük ayçiçeği tablolarından biri: On İki Ayçiçekli Vazo adıyla bilinen kompozisyonun Ocak 1889 tarihli tekrarı. Aslı ABD'de, Philadelphia Museum of Art'ta; tuval üzerine yağlıboya, 92,4 × 71,1 cm.",
      "Van Gogh Ağustos 1888'de bir hafta içinde dört ayçiçeği resmi yaptı. Amacı, yanına gelmesini beklediği ressam Paul Gauguin'in Sarı Ev'deki odasını süslemekti. Bunlardan turkuaz zeminli olanı bugün Münih'teki Neue Pinakothek'te, sarı zeminli olanı Londra'daki National Gallery'de.",
      "Gauguin aralık ayında Arles'dan ayrıldı. Van Gogh Ocak 1889'da bu iki kompozisyonu yeniden boyadı; Philadelphia'daki resim Münih'teki turkuaz zeminli tablonun tekrarı. Büyük olasılıkla kopyaları Gauguin'e yollamayı düşünüyordu ama yollamadı. Sonra sarı ve turkuaz ayçiçeklerini bir üçlünün yan kanatları olarak tasarladı; ortada Augustine Roulin'in portresi La Berceuse duracaktı.",
      "Tabloyu 1896'da Johanna van Gogh-Bonger'den Antoine de La Rochefoucauld aldı. 1928'de Carroll S. Tyson 45 bin dolara satın aldı; eşi Helen Tyson'ın 1963'teki ölümünün ardından vasiyetle müzeye geçti. Müzeye girdikten sonra ilk kez 2024'te, Londra'daki National Gallery'de açılan Van Gogh sergisi için ödünç verildi.",
    ],
    pairs: ["irises-van-gogh", "vase-with-pink-roses"],
  },
  "vase-with-pink-roses": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "Roses (Güller)"],
      ["Yıl", "Mayıs 1890"],
      ["Teknik", "Tuval üzerine yağlıboya, 71 × 90 cm"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
    ],
    paragraphs: [
      "Roses, Van Gogh'un Mayıs 1890'da, Saint-Rémy'deki akıl hastanesinden ayrılmadan hemen önce yaptığı yağlıboya. Aslı Washington'daki National Gallery of Art'ta. 71 × 90 cm ölçüsüyle ressamın en büyük natürmortlarından biri.",
      "Hastanedeki son üç haftasında Van Gogh durmadan çalıştı. Theo'ya büyük çiçek demetleri, mor süsenler ve büyük gül buketleri yaptığını yazdı. O günlerden dört natürmort kaldı: iki gül, iki süsen. Öteki gül tablosu New York'taki Metropolitan Museum of Art'ta.",
      "Güller başlangıçta pembeydi. Kullandığı kırmızı lak boyalar ışığa çok duyarlıydı ve zamanla soldu; çiçekler bugün beyaza yakın görünüyor.",
      "Van Gogh 16 Mayıs'ta Saint-Rémy'den ayrıldı. Boya çok kalın sürüldüğü için iki gül tablosu da kurumamıştı; geride kaldılar ve haziran sonunda Auvers'e ulaştılar. Ressamın ölümünden sonra Johanna van Gogh-Bonger tabloyu 9 Haziran 1891'de Parisli Paul Gallimard'a 400 franka sattı. W. Averell Harriman Ocak 1930'da satın aldı; eşi Pamela Harriman 1991'de onun anısına müzeye bağışladı.",
    ],
    pairs: ["roses-van-gogh", "irises-van-gogh"],
  },
  "vase-of-flowers-de-heem": {
    kunye: [
      ["Sanatçı", "Jan Davidsz. de Heem"],
      ["Yıl", "y. 1670"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "74,2 × 52,6 cm"],
      ["Koleksiyon", "Mauritshuis, Lahey"],
    ],
    paragraphs: [
      "Vaas met bloemen, yani Çiçek Vazosu, Jan Davidsz. de Heem'in 1670 dolaylarında yaptığı yağlıboya natürmort. Tuval 74,2 × 52,6 cm ölçüsünde ve Lahey'deki Mauritshuis'te sergileniyor. Taş çıkıntının sağ ucunda ressamın imzası okunuyor.",
      "Mauritshuis, De Heem'i döneminin en etkili çiçek ressamı olarak tanıtıyor. Ressam 1606'da Utrecht'te doğdu. 1630'ların ortasında Anvers'e yerleşip oradaki ressamlar loncasına girdi; müzeye göre güneyin daha gösterişli üslubunu bu şehirde benimsedi. 1667'de Utrecht'e döndü ve tablo bu yıllara tarihleniyor. 1671'de Fransız ordusu yaklaşırken şehirden ayrıldı, 1684'te Anvers'te öldü.",
      "17. yüzyılın başındaki çiçek natürmortlarında buketler derli toplu durur. De Heem'in buketinde çiçekler vazonun kenarından dışarı taşıyor. Cam vazonun yüzeyinde ressamın atölye penceresi, bulutlu bir gökyüzü ve pencere pervazındaki birkaç eşya yansıyor.",
      "Tablo 1993'te Mauritshuis Dostları Vakfı tarafından, Baron Hans Heinrich Thyssen-Bornemisza'nın büyük katkısı ve Rembrandt Derneği'nin desteğiyle satın alındı. O tarihten beri vakfın uzun süreli emaneti olarak müzede.",
    ],
    pairs: ["flower-still-life-bosschaert", "vase-of-flowers-van-huysum"],
  },
  "valley-with-fir-cross": {
    kunye: [
      ["Sanatçı", "Henri-Edmond Cross"],
      ["Eser adı", "Valley with Fir (Shade on the Mountain)"],
      ["Yıl", "1909"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "Valley with Fir, yani Köknarlı Vadi, Henri-Edmond Cross'un 1909'da yaptığı yağlıboya resim. Müze kaydındaki alt başlığı Shade on the Mountain, yani Dağdaki Gölge. Tuval 73,7 × 90,2 cm ölçüsünde; sol altta imza ve tarih var. Özgünü New York'taki Metropolitan Museum of Art'ta, Robert Lehman Koleksiyonu'nda.",
      "Tablo Cross'un son yıllarından. Ressam 1909'da Paris'te bir hastanede kanser tedavisi gördü ve 16 Mayıs 1910'da, 54. yaş gününden dört gün önce Saint-Clair'de öldü. 1891'den beri Fransa'nın Akdeniz kıyısında yaşıyordu; buraya romatizması yüzünden taşınmıştı.",
      "Cross'un ilk Neo-Empresyonist tuvallerinde renk küçük noktalara bölünür. 1895 dolaylarında bu noktaların yerini geniş, köşeli fırça vuruşları aldı; bu resim o ikinci dönemin işi. Metropolitan Museum'a göre vuruşların çeşitliliği yüzeyi bir desen gibi öne çıkarıyor. Bu dönem işleri Fovizm'in habercisi sayılıyor. Henri Matisse ve André Derain, Cross'un Saint-Clair'deki bahçesinde toplanan ressamlar arasındaydı.",
    ],
    pairs: ["beach-at-cabasson", "venice-cross-1903"],
  },
  "two-women-embracing-schiele": {
    kunye: [
      ["Sanatçı", "Egon Schiele"],
      ["Yıl", "1915"],
      ["Teknik", "Kâğıt üzerine kurşun kalem, suluboya ve guaj"],
      ["Özgün boyut", "48,5 × 32,7 cm"],
      ["Koleksiyon", "Szépművészeti Múzeum, Budapeşte"],
    ],
    paragraphs: [
      "Bu, Egon Schiele'nin 1915'te kâğıt üzerine kurşun kalem, suluboya ve guajla yaptığı çizim. Ölçüsü 48,5 × 32,7 cm. Özgün yaprak Budapeşte'deki Güzel Sanatlar Müzesi'nin, yani Szépművészeti Múzeum'un grafik koleksiyonunda; Macarca adı Ölelkező lányok.",
      "Çizimin müzeye nasıl girdiği belgeli. Ekim 1915'te Viyana'daki Galerie Arnot, Budapeşte'ye satın alma önerisiyle bir düzine kadar çizim gönderdi; aralarında Klimt, Schiele ve Kokoschka'nın işleri vardı. Müze içlerinden yalnızca bunu aldı ve 80 kron ödedi. Koleksiyona giren ilk Schiele yaprağı oldu. Schiele'nin işleri Budapeşte'de daha önce, 1912 ve 1913'te Művészház'daki karma sergilerde görülmüştü.",
      "1915, Schiele'nin Edith Harms'la evlendiği yıl. Haziran ayındaki düğünden üç gün sonra askere çağrıldı. Müzenin metnine göre bu yıldan sonra işlerinde birbirine sarılmış çiftler çoğaldı. Kadın çiftleri çizimlerinde ilk kez 1911 dolaylarında görülür ve çoğu kez dostluk adını taşır; konunun yüzyıl dönümü Viyana'sında, Klimt'in çizimlerinde de öncülleri vardı.",
      "Figürlere yukarıdan bakılması Schiele'nin fotoğrafa ilgisine bağlanıyor. Schiele 1890'da Tulln'da doğdu ve 31 Ekim 1918'de Viyana'da, 28 yaşında öldü.",
    ],
    pairs: ["seated-couple-schiele", "lovemaking-schiele"],
  },
  "two-girls-on-a-lawn": {
    kunye: [
      ["Sanatçı", "John Singer Sargent"],
      ["Yıl", "y. 1889"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "53,7 × 64,1 cm"],
      ["Koleksiyon", "Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "Two Girls on a Lawn, yani Çimende İki Kız, John Singer Sargent'ın 1889 dolaylarında yaptığı yağlıboya resim. Tuval 53,7 × 64,1 cm ölçüsünde ve New York'taki Metropolitan Museum of Art'ta.",
      "Müzeye göre Sargent resmi büyük olasılıkla Fladbury Rectory'de yaptı. Burası ressamın İngiltere'nin Worcestershire bölgesinde kiraladığı eski bir evdi. Soldaki figür kız kardeşi Violet. Üzerindeki siyah giysi yas elbisesi: babaları Dr. FitzWilliam Sargent kısa süre önce ölmüştü. Beyazlı kadın bir aile dostu ve hakkında pek az şey biliniyor.",
      "Metropolitan Museum'un notuna göre Sargent burada iki kadını tanınır biçimde resmetmekle pek ilgilenmedi. Onu ilgilendiren, geniş fırçayla boyanmış çimin önünde siyah ile beyazın kurduğu iki boyutlu desendi.",
      "Tabloyu müzeye 1950'de resimdeki Violet bağışladı. Evlendikten sonra Mrs. Francis Ormond adını taşıyordu; aynı yıl Sargent'ın başka resimlerini ve çizimlerini de müzeye verdi. Bunların arasında 1888 ya da 1889 tarihli Two Girls with Parasols ile Sargent'ın 1883 dolaylarında Violet'i çizdiği bir karakalem portre de var.",
    ],
    pairs: ["carnation-lily-lily-rose", "in-the-garden-homer"],
  },
  "the-tricolor-balloon": {
    kunye: [
      ["Konu", "Le Tricolore balonu"],
      ["Balon pilotu", "Jules Duruof"],
      ["Tarih", "6 Haziran 1874, Paris"],
      ["Teknik", "Renkli litografi"],
      ["Koleksiyon", "Library of Congress, Tissandier Koleksiyonu"],
    ],
    paragraphs: [
      "Bu, Fransız balon pilotu Jules Duruof'un Le Tricolore, yani Üç Renkli adlı balonunu gösteren 1874 tarihli bir Fransız baskısı. Üzerindeki yazılara göre balon 800 metreküp hacminde ve 11,53 metre çapında; çizim 1/40 ölçekli. Sağdaki imza Duruof'a ait ve Paris, 6 Haziran 1874 tarihini taşıyor. Baskı Paris'te, Fontaine au Roi sokağındaki E. Hamelin matbaasında yapıldı.",
      "Duruof 1841'de Paris'te doğdu. 1870'te Paris Prusya ordusunca kuşatıldığında, posta idaresi şehirden balonla mektup çıkarma işini Nadar ile ona verdi. 23 Eylül 1870 sabahı Montmartre'ın eteğindeki Saint-Pierre meydanından Le Neptune balonuyla tek başına havalandı; yaklaşık 125 kilo mektup ve resmi yazıyla Alman hatlarının üzerinden geçip Évreux yakınlarına indi. Bu uçuş hava postasının başlangıcı sayılır.",
      "Le Tricolore'un adı aynı yıl bir kazayla duyuldu. 1874 yazında Duruof ve eşi Caroline, Calais'den sert rüzgârda havalandı; balon denize sürüklendi ve çift kayıp sanıldı. Kuzey Denizi'ne inen sepetten onları İngiliz balıkçılar kurtardı.",
      "Baskının bir örneği bugün Washington'daki Library of Congress'te, balon tarihçisi Gaston Tissandier'nin adını taşıyan koleksiyonda duruyor. Duruof 1868'de Calais'den Tissandier ile birlikte de uçmuştu.",
    ],
    pairs: ["european-architecture-1894", "la-chaine-simpson"],
  },
  "trappist-1e-travel": {
    kunye: [
      ["Yayımlayan", "NASA / JPL-Caltech"],
      ["Tasarım", "Joby Harris, The Studio (JPL)"],
      ["Yıl", "2017"],
      ["Dizi", "Exoplanet Travel Bureau"],
      ["Konu", "TRAPPIST-1e ötegezegeni"],
    ],
    paragraphs: [
      "Bu, NASA'nın Exoplanet Travel Bureau, yani Ötegezegen Seyahat Bürosu dizisinden bir afiş. 22 Şubat 2017'de, TRAPPIST-1 yıldızının çevresinde Dünya boyutunda yedi gezegen bulunduğunun duyurulmasıyla birlikte yayımlandı. Başlığı Planet Hop from TRAPPIST-1e: TRAPPIST-1e'den gezegenden gezegene. Alt satır burayı Dünya'ya 12 parsek mesafe içindeki en iyi yaşanabilir bölge tatili ilan ediyor.",
      "Afişi Jet Propulsion Laboratory'nin The Studio adlı ekibinden Joby Harris tasarladı. Harris, gezegenin yüzeyinde durmanın nasıl olabileceğini MIT'den Sara Seager'la konuştu, 1940'lardan 1960'lara uzanan seyahat afişlerini inceledi, düzeni kurşun kalemle çizip rengi dijital olarak ekledi. Pencereden görünen parlak cisimler aynı sistemin öteki gezegenleri; afişin altındaki açıklama da bunların ay olmadığını belirtiyor.",
      "TRAPPIST-1e, Kova takımyıldızında, Dünya'dan yaklaşık 40 ışık yılı uzakta. Yıldızına en yakın dördüncü gezegen ve çevresindeki turunu 6,1 günde tamamlıyor. Yarıçapı Dünya'nınkinin 0,92'si, kütlesi 0,69'u kadar. Sıvı suyun bulunabileceği yaşanabilir bölgede dolanıyor. Sistemin ilk üç gezegenini Mayıs 2016'da La Silla Gözlemevi'ndeki TRAPPIST teleskobuyla Michaël Gillon'un ekibi buldu; yedi gezegene Spitzer Uzay Teleskobu'nun gözlemleriyle ulaşıldı. James Webb Uzay Teleskobu'nun 2025'teki gözlemleri gezegenin atmosferi olup olmadığını kesinleştiremedi.",
    ],
    pairs: ["olympus-mons-mars", "new-york-fly-twa"],
  },
  "tour-de-france-2022": {
    kunye: [
      ["Etkinlik", "Tour de France 2022 (109. yarış)"],
      ["Tarih", "1–24 Temmuz 2022"],
      ["Başlangıç", "Kopenhag"],
      ["Bitiş", "Paris, Champs-Élysées"],
      ["Kazanan", "Jonas Vingegaard"],
    ],
    paragraphs: [
      "Bu, 2022 Tour de France için tasarlanmış bir afiş. Altında yarışın logosu ve tarihi yazıyor: 1er-24 juillet 2022, yani 1–24 Temmuz 2022.",
      "2022, yarışın 109. yılıydı ve Tour ilk kez Danimarka'dan başladı. Kopenhag başlangıcı önce 2021 için duyurulmuş, pandemi nedeniyle bir yıl ertelenmişti. İlk üç etap Danimarka'da koşuldu; Kopenhag'daki 13 kilometrelik zamana karşı yarışı Yves Lampaert kazandı. O yılın resmi afişi de Danimarka'yla bağlantılıydı: Danimarkalı tasarımcılara açılan yarışmayı grafik tasarımcı Peter Ludvigsen kazandı ve afiş Ekim 2021'de Paris'teki rota sunumunda tanıtıldı.",
      "Genel klasmanı Danimarkalı Jonas Vingegaard kazandı; 1996'daki Bjarne Riis'ten sonra Tour'u alan ilk Danimarkalı oldu. Farkı 11. etapta, 1986'dan beri ilk kez kullanılan Col du Granon tırmanışında açtı. Önceki iki yılın şampiyonu Tadej Pogačar ikinci, Geraint Thomas üçüncü oldu. Vingegaard dağların kralı mayosunu da aldı; takım arkadaşı Wout van Aert 480 puanla yeşil mayoyu kazandı. 14 Temmuz'daki Alpe d'Huez etabı Tom Pidcock'un, Champs-Élysées'deki son etap Jasper Philipsen'in oldu.",
    ],
    pairs: ["tour-de-france-2023", "tour-de-france-london-2014"],
  },
  "tour-de-france-london-2014": {
    kunye: [
      ["Etkinlik", "Tour de France 2014, 3. etap"],
      ["Tarih", "7 Temmuz 2014"],
      ["Güzergâh", "Cambridge'den Londra'ya, 155 km"],
      ["Kurum", "Transport for London"],
      ["İllüstrasyon", "Adrian Johnson"],
    ],
    paragraphs: [
      "Bu, Londra'nın ulaşım idaresi Transport for London'ın 2014 Tour de France için hazırladığı bir uyarı afişi. 7 Temmuz 2014 Pazartesi günü yarış şehirden geçerken yolların kapanacağını Londralılara haber veriyordu. Başlıktaki Attention kelimesi İngilizcede de Fransızcada da dikkat demek; afiş iki dilde birden okunuyor.",
      "Kampanyayı M&C Saatchi ajansı hazırladı; 9 Haziran 2014'te başladı ve açık hava, basın, dijital mecralar ile radyoda yürüdü. İllüstrasyonlar Adrian Johnson'ın. Resimde peloton yukarıdan görülüyor; en önde sarı mayolu bir bisikletçi tek başına gidiyor.",
      "2014 Tour'u yarışın 101. yılıydı ve 5 Temmuz'da Leeds'te başladı. İlk iki etap Yorkshire'da koşuldu: Leeds'ten Harrogate'e, York'tan Sheffield'a. Britanya, Tour etaplarını 1974, 1994 ve 2007'den sonra dördüncü kez ağırlıyordu.",
      "Üçüncü etap Cambridge'deki Parker's Piece'ten başladı ve 155 kilometre sonra Londra'da bitti. Rota Epping Ormanı'ndan ve Queen Elizabeth Olimpiyat Parkı'ndan geçti; bitiş çizgisi Buckingham Sarayı yakınındaki The Mall'daydı. Jan Bárta ile Jean-Marc Bideau etabın 147 kilometresini önde geçirdi, sprinti Marcel Kittel kazandı. Ertesi gün yarış Fransa'ya geçti; Paris'te genel klasmanı Vincenzo Nibali aldı.",
    ],
    pairs: ["tour-de-france-2022", "brightest-london"],
  },
  "tokyo-1964-kamekura": {
    kunye: [
      ["Sanatçı", "Yusaku Kamekura"],
      ["Etkinlik", "1964 Yaz Olimpiyatları (XVIII. Olimpiyat Oyunları)"],
      ["Şehir", "Tokyo"],
      ["Yıl", "1961"],
      ["Tür", "Resmi olimpiyat afişi"],
    ],
    paragraphs: [
      "Bu, 1964 Tokyo Olimpiyatları'nın ilk resmi afişi. Grafik tasarımcı Yusaku Kamekura'nın işi; Şubat 1961'de yayımlandı ve dört afişlik serinin ilki oldu. Üzerindeki işaret aynı zamanda oyunların amblemi.",
      "Organizasyon komitesi amblemi, incelediği birçok öneri arasından seçti. Kamekura'nın tasarımı yarışmanın teslim saatinden yalnızca birkaç saat önce bitirdiği anlatılır. Kırmızı daire çoğunlukla Japon bayrağı olarak okundu; Kamekura ise asıl niyetinin güneşi anlatmak olduğunu söyledi. Serinin sonraki afişlerinde fotoğraf kullandı; bu, olimpiyat afişlerinde bir ilkti. Koşucuların çıkış anını gösteren afiş için fotoğrafçı Osamu Hayasaki 80 poz çekti.",
      "Kamekura 6 Nisan 1915'te Niigata'da doğdu. 1935 ile 1937 arasında Tokyo'da, Bauhaus ilkelerini Japonya'ya taşımak için kurulan Yeni Mimarlık ve Endüstri Sanatları Enstitüsü'nde okudu. 1951'de Japonya Reklam Sanatçıları Kulübü'nün kurucuları arasındaydı; Nippon Design Center'ın kuruluşuna da öncülük etti. Meslekteki ağırlığı yüzünden ona Patron denirdi. 11 Mayıs 1997'de öldü.",
      "Oyunlar 10 ile 24 Ekim 1964 arasında yapıldı ve Asya'daki ilk olimpiyat oldu. Judo ve voleybol programa bu oyunlarda girdi. Olimpiyat ateşini, 6 Ağustos 1945'te Hiroşima'da doğan Yoshinori Sakai yaktı. Tokyo ile Osaka arasındaki ilk hızlı tren hattı da oyunlardan dokuz gün önce, 1 Ekim 1964'te açıldı.",
    ],
    pairs: ["montreal-1976", "madrid-1982"],
  },
  "to-new-orleans-braniff": {
    kunye: [
      ["Havayolu", "Braniff International Airways"],
      ["Şehir", "New Orleans"],
      ["Konu", "Jackson Meydanı ve Andrew Jackson heykeli"],
      ["Tarih", "1960'lar"],
      ["Tür", "Havayolu seyahat afişi"],
    ],
    paragraphs: [
      "Bu, Braniff International Airways'in New Orleans uçuşları için bastırdığı seyahat afişi. Açık panjurların arasından görünen yer, tarihi French Quarter semtindeki Jackson Meydanı. Şaha kalkmış atın üzerindeki figür Andrew Jackson; arkadaki sivri kule St. Louis Katedrali'ne ait.",
      "Meydan 1721'de Place d'Armes adıyla askeri tören alanı olarak düzenlendi. 1851'de, 1815'teki New Orleans Muharebesi'ni kazanan komutan Andrew Jackson'ın adını aldı. Heykeltıraş Clark Mills'in atlı heykeli 9 Şubat 1856'da açıldı; ABD'deki dört eş heykelden biri. Meydanı çevreleyen demir parmaklıklar Barones Micaela de Pontalba'nın 1851 tarihli düzenlemesinden kalma. Jackson Meydanı 1960'ta Ulusal Tarihi Anıt ilan edildi.",
      "Braniff, Paul ve Tom Braniff kardeşlerin 20 Haziran 1928'de Oklahoma'da, Tulsa ile Oklahoma City arasında başlattığı tarifeli seferlerle doğdu. New Orleans, 16 Ağustos 1952'de Mid-Continent Airlines'ın satın alınmasıyla şirketin ağına katıldı. Afişte yıl ve tasarımcı adı yok. Gökyüzündeki uçak ok kanatlı bir jet; Braniff jet uçaklarına 1950'lerin sonunda geçtiği için afiş 1960'lara tarihleniyor. Şirket 12 Mayıs 1982'de uçuşlarını durdurdu.",
    ],
    pairs: ["new-york-fly-twa", "pan-am-london"],
  },
  "thunderstorm-beneath-the-summit": {
    kunye: [
      ["Sanatçı", "Katsushika Hokusai"],
      ["Seri", "Fuji Dağı'nın Otuz Altı Görünümü"],
      ["Yıl", "y. 1830–1832"],
      ["Teknik", "Renkli ağaç baskı"],
      ["Özgün boyut", "25,7 × 38 cm"],
    ],
    paragraphs: [
      "Sanka hakuu, Katsushika Hokusai'nin 1830–1832 dolaylarında yayımlanan renkli ağaç baskısı. Fuji Dağı'nın Otuz Altı Görünümü serisinden. Adı Zirvenin Altında Sağanak anlamına geliyor; Kurofuji, yani Kara Fuji diye de anılıyor.",
      "Baskı, aynı serideki Gaifū kaisei'ye, yani Kızıl Fuji'ye çok yakın bir kompozisyon taşıyor. Kızıl Fuji dağı önden gösterir. Buradaki üç doruklu zirve ise dağın arka yüzüne, batıdan bakıldığını düşündürüyor.",
      "Seri, Hokusai yetmişli yaşlarındayken yayıncı Nishimura Yohachi tarafından çıkarıldı. Otuz altı görünüme sonradan on baskı daha eklendi ve toplam kırk altıyı buldu. Hokusai, Avrupa'dan Japonya'ya yeni gelmiş bir boya olan Prusya mavisini seride bolca kullandı. Bu baskıda gökyüzünün üst kenarındaki ince şerit o boyayla basılmış.",
      "Tahta kalıplar yayından kısa süre sonra hafifçe zarar gördü: zirvenin altındaki kahverengi bir nokta ile imzanın bir bölümü sonraki baskılarda yok. Yayıncı geç baskılarda renkleri de değiştirdi. Gökyüzü morumsu griye döndü, üst kenara sarı bir şerit eklendi ve dağın eteğindeki çam ağaçları için yeni bir kalıp oyuldu.",
    ],
    pairs: ["fine-wind-clear-morning", "great-wave-off-kanagawa"],
  },
  "thirty-hour-clock": {
    kunye: [
      ["Sanatçı", "Vincent P. Rosel"],
      ["Yıl", "y. 1936"],
      ["Teknik", "Suluboya, renkli kalem ve kurşunkalem"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
      ["Saatin ölçüsü", "Yükseklik 24 inç, genişlik 14 inç"],
    ],
    paragraphs: [
      "Bu, Vincent P. Rosel'in 1936 dolaylarında Index of American Design için yaptığı çizim. 19. yüzyıl Amerika'sından otuz saatlik bir raf saatini belgeliyor. Sağ alttaki el yazısında Rosel'in adının altında G. Saltar adı da okunuyor; National Gallery of Art kaydı Gordon Saltar'ı çizimle ilişkili ikinci sanatçı olarak anıyor.",
      "Otuz saatlik saat, bir kurmayla yaklaşık otuz saat çalışan, yani her gün kurulması gereken saat demek. Sol alttaki küçük şema saatin ölçüsünü veriyor: 24 inç yükseklik ve 14 inç genişlik, yani yaklaşık 61 × 36 cm. Kadranın altındaki cam bölmede bir kasaba meydanı resmi var; müze kaydı bunu, sarkacın yerini tutan manzara resmi olarak tarif ediyor.",
      "Index of American Design, 1935 ile 1942 arasında Federal Art Project kapsamında yürütüldü. Yaklaşık 400 sanatçı, sömürge döneminden 1900'e kadar Amerika'da üretilmiş mobilya, oyuncak, kumaş ve ev eşyalarını araştırmacıların doğruladığı örneklerden suluboyayla çizdi. 18.257 çizimlik arşiv bugün Washington'daki National Gallery of Art'ta korunuyor.",
    ],
    pairs: ["sporting-watch", "city-and-suburban-architecture"],
  },
  "new-yorker-november-2015": {
    kunye: [
      ["Yayın", "The New Yorker"],
      ["Sayı", "2 Kasım 2015 (yemek özel sayısı)"],
      ["Kapak adı", "Comfort Food"],
      ["Sanatçı", "Ivan Brunetti"],
    ],
    paragraphs: [
      "Bu, The New Yorker dergisinin 2 Kasım 2015 sayısının kapağı. Adı Comfort Food; Chicago'lu çizer Ivan Brunetti'nin işi. Sayı, derginin yemek özel sayısıydı: içinde Calvin Trillin'in Kuzey Carolina barbeküsü, Dana Goodyear'ın deniz yosunu ve Nicola Twilley'nin ambalajın tada etkisi üzerine yazıları vardı.",
      "Comfort food, insanın yorgunken ya da canı sıkkınken yediği, tanıdık ve doyurucu yemek demek. Kapaktaki mutfak tencere, tava, mikser, bıçak ve baharatla dolu; ortadaki adam ise masada tek başına, hazır bir kap yemeğin başında oturuyor ve yanında acı sos şişeleri duruyor. Kapağın esprisi bu karşıtlıkta.",
      "Brunetti 3 Ekim 1967'de İtalya'nın Mondavio kasabasında doğdu, sekiz yaşında Chicago'ya taşındı. Columbia College Chicago'da ders veriyor. Otobiyografik çizgi roman dizisi Schizo ile tanındı; Cartooning: Philosophy and Practice adlı kitabı 2012'de Eisner Ödülü aldı. The New Yorker için ilk kapağı 8 Ocak 2007 sayısında yayımlandı.",
    ],
    pairs: ["new-yorker-coffee-break", "food-and-wine"],
  },
  "new-yorker-june-2014": {
    kunye: [
      ["Yayın", "The New Yorker"],
      ["Sayı", "9 ve 16 Haziran 2014 (çift sayı)"],
      ["Kapak adı", "Love Stories"],
      ["Sanatçı", "Joost Swarte"],
    ],
    paragraphs: [
      "Bu, The New Yorker dergisinin 9 ve 16 Haziran 2014 tarihli çift sayısının kapağı. Adı Love Stories, yani Aşk Hikâyeleri; Hollandalı çizer Joost Swarte çizdi. Sayı, derginin 2014 yaz kurmaca özel sayısıydı ve teması aşk hikâyeleriydi.",
      "Kapakta bir çift, gökdelen gibi yükselen iki kitap yığınının tepesinde, aradaki boşluğun üzerinden birbirine uzanıp sarılıyor. Swarte kitap yığınlarını neden seçtiğini şöyle açıkladı: aşk kırılgan bir şey, o yüzden bir kitap yığınının üstünde duruyorlar ve bunun ne kadar süreceğini kimse bilmiyor.",
      "Swarte 1947'de Hollanda'da, Heemstede'de doğdu; çizgi romancı, illüstratör ve grafik tasarımcı. Tenten'in çizeri Hergé'nin üslubunu tanımlayan ligne claire, yani açık çizgi terimini o ortaya attı. Bu, dergi için çizdiği ilk kapak da olmadı: 2007'de iki kapağı, 2010'da bir kapağı daha yayımlanmıştı.",
    ],
    pairs: ["new-yorker-july-2019", "enjoy-summer-more-read-books"],
  },
  "new-yorker-january-2020": {
    kunye: [
      ["Yayın", "The New Yorker"],
      ["Sayı", "27 Ocak 2020"],
      ["Kapak adı", "Mindful Commuting"],
      ["Sanatçı", "Luci Gutiérrez"],
    ],
    paragraphs: [
      "Bu, The New Yorker dergisinin 27 Ocak 2020 sayısının kapağı. Adı Mindful Commuting; Barselona'da yaşayan illüstratör Luci Gutiérrez çizdi, sanat yönetmeni Françoise Mouly'ydi. İmza sağ alt köşede.",
      "Mindful commuting, işe gidip gelirken bilinçli farkındalık anlamına geliyor. Kapak New York metrosunda bir vagonu gösteriyor: oturan iki yolcunun arasında takım elbiseli bir adam tutunma borusuna dizlerinden asılmış, kollarını göğsünde kavuşturmuş, baş aşağı duruyor. Yanındakiler dönüp bakmıyor bile. Penceredeki kırmızı daire içindeki 2 rakamı trenin hattını gösteriyor: Bronx'taki Wakefield ile Brooklyn'deki Flatbush arasında, Manhattan üzerinden çalışan 2 numaralı hat.",
      "Gutiérrez dergiyle düzenli çalışıyor ve Shouts & Murmurs mizah sayfasını her hafta o resimliyor. Dergideki kapaklarından biri Nisan 2013'te yayımlandı; 27 Mart 2017 tarihli Shelf Life kapağında ise Manhattan'ı semt semt bir kitaplığın raflarına yerleştirdi.",
    ],
    pairs: ["wait-in-the-tube", "new-yorker-july-2019"],
  },
  "the-french-dispatch": {
    kunye: [
      ["Film", "The French Dispatch"],
      ["Yönetmen", "Wes Anderson"],
      ["Yıl", "2021"],
      ["Çekim yeri", "Angoulême, Fransa"],
      ["Tür", "Film afişi, illüstrasyon"],
    ],
    paragraphs: [
      "Bu, Wes Anderson'ın 2021 yapımı The French Dispatch filmi için çizilmiş bir afiş. Filmin kalabalık kadrosu, canlandırdıkları karakterlerin kılığında sinema koltuklarında oturuyor. Başlığın altındaki küçük yazı filmin tam adını tamamlıyor: of the Liberty, Kansas Evening Sun.",
      "Film, hayali Fransız kasabası Ennui-sur-Blasé'de çıkan The French Dispatch dergisinin son sayısını anlatır. 1975'te derginin editörü Arthur Howitzer Jr. ölür; vasiyeti gereği dergi son bir sayının ardından kapanacaktır. Film o sayının yazılarını canlandırır: bisikletle bir kasaba turu, üç uzun hikâye ve bir anma yazısı.",
      "Film, The New Yorker dergisine ve yazarlarına adanmıştır. Bill Murray'nin oynadığı Howitzer'ın modeli Harold Ross'tur; Jeffrey Wright'ın oynadığı Roebuck Wright'ta James Baldwin ile A. J. Liebling'den izler var. Öğrenci olaylarını anlatan bölüm, Mavis Gallant'ın Mayıs 68 yazılarına dayanır. Kadroda Benicio del Toro, Tilda Swinton, Léa Seydoux, Frances McDormand, Timothée Chalamet ve Owen Wilson da yer alıyor.",
      "Çekimler Kasım 2018 ile Mart 2019 arasında Fransa'nın güneybatısındaki Angoulême'de yapıldı. Filmin Mayıs 2020'de Cannes'da gösterilmesi planlanıyordu; festival iptal edildi, gösterim iki kez ertelendi ve film 12 Temmuz 2021'de Cannes'da seyirci önüne çıktı. Filmdeki dergi kapaklarını ve filmin resmi afişini Katalan illüstratör Javi Aznarez çizdi.",
    ],
    pairs: ["new-yorker-november-2015", "playtime-tati"],
  },
  "the-cannon-shot": {
    kunye: [
      ["Sanatçı", "Genç Willem van de Velde"],
      ["Eser adı", "Het kanonschot (Top Atışı)"],
      ["Yıl", "y. 1680"],
      ["Teknik", "Tuval üzerine yağlıboya, 78,5 × 67 cm"],
      ["Koleksiyon", "Rijksmuseum, Amsterdam (Amsterdam şehrinden emanet)"],
    ],
    paragraphs: [
      "Het kanonschot, yani Top Atışı, Hollandalı deniz ressamı Genç Willem van de Velde'nin 1680 dolaylarında yaptığı yağlıboya. Amsterdam'daki Rijksmuseum'da sergileniyor; tuval 78,5 × 67 cm. Müze kaydı konuyu askeri selam atışı olarak sınıflandırıyor.",
      "Van de Velde 1633'te Leiden'de doğdu. Babası Yaşlı Willem van de Velde eski bir denizciydi ve Hollanda donanmasının resmi ressamı olmuştu. Oğul mesleği Amsterdam'daki aile atölyesinde, sonra Weesp'te ressam Simon de Vlieger'in yanında öğrendi.",
      "1672, Hollanda tarihinde Felaket Yılı diye anılır: komşu ülkeler Cumhuriyet'e savaş açtı ve Amsterdam'da deniz resmi pazarı kurudu. Baba oğul İngiltere'ye göç etti; 1674'ten itibaren Kral II. Charles için çalıştılar. Müzenin verdiği tarihe göre bu tablo İngiltere yıllarına ait. Tablodaki imza W. v. Velde J. biçiminde; ressam imzasına J harfini 1680 dolaylarından itibaren ekledi. Ressam 1707'de Londra'da öldü.",
      "Tablo Amsterdam şehrinin malı. Bankacı Adriaan van der Hoop 1854'te resim koleksiyonunu şehre bıraktı; şehir de koleksiyonu 1885'te Rijksmuseum'a emanet etti.",
    ],
    pairs: ["the-little-street-vermeer", "ground-swell"],
  },
  "street-in-roros-in-winter": {
    kunye: [
      ["Sanatçı", "Harald Sohlberg"],
      ["Eser adı", "Gate i Røros"],
      ["Yıl", "1903"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Nasjonalmuseet, Oslo"],
    ],
    paragraphs: [
      "Gate i Røros, Norveçli ressam Harald Sohlberg'in 1903'te yaptığı yağlıboya tablo. İngilizcede Street in Røros in Winter, yani Kışın Røros'ta Sokak adıyla bilinir. 60,5 × 90,5 cm ölçüsündeki tuval Oslo'daki Nasjonalmuseet'te; müzeye 1909'da Olaf Schou'nun bağışıyla girdi.",
      "Sohlberg 1869'da o zamanki adıyla Kristiania'da, bugünkü Oslo'da doğdu. 1901'de Lilli Hennum'la evlendi; çift 1902'de Røros'a taşındı ve 1905'e kadar orada yaşadı. Ressam bu yıllarda kasabanın sokaklarını ve kilisesini defalarca resmetti. Kiliseyi mezarlığıyla birlikte gösteren Natt, yani Gece de bu dönemden. Sohlberg 1935'te öldü.",
      "Røros, Norveç'te bir maden kasabası. 1644'te dağlarda bakır cevheri bulundu ve bakır işletmesi 1977'de iflas edene kadar çalıştı. Kasaba bütünüyle ahşaptan kuruldu; bugün 80 kadar tarihi ahşap ev ayakta. Røros 1980'de UNESCO Dünya Mirası Listesi'ne alındı.",
      "Tablonun solunda yükselen kule Røros Kilisesi'nin. Taş kiliseyi bakır işletmesi yaptırdı; 1784'te tamamlandı ve aynı yılın 15 Ağustos'unda kutsandı. Yaklaşık 1.600 kişi alır ve kasabada Bergstadens Ziir, yani maden kasabasının süsü diye anılır.",
    ],
    pairs: ["the-scream", "hunters-in-the-snow"],
  },
  "still-life-with-flowers-bosschaert": {
    kunye: [
      ["Sanatçı", "Yaşlı Ambrosius Bosschaert"],
      ["Yıl", "1619"],
      ["Teknik", "Bakır üzerine yağlıboya"],
      ["Özgün boyut", "31 × 22,5 cm"],
      ["Koleksiyon", "Rijksmuseum, Amsterdam"],
    ],
    paragraphs: [
      "Bu, Yaşlı Ambrosius Bosschaert'in bakır üzerine yağlıboya çiçek natürmortu: Stilleven met bloemen in een Wan-li vaas, yani Wan-li vazoda çiçekli natürmort. Amsterdam'daki Rijksmuseum'da duruyor. Müze kaydına göre sol altta ressamın monogramı ve 1619 tarihi var; ölçüsü 31 × 22,5 cm.",
      "Resme adını veren vazo Çin'den gelme mavi beyaz bir porselen. Wan-li, Ming hanedanının 1573 ile 1619 arasındaki döneminin adı; bu dönemin porselenleri 1600'den kısa süre sonra Portekiz gemileriyle Avrupa'ya ulaşmaya başladı. Taş çıkıntının üzerinde bir karanfil ile bir siklamen duruyor; aynı karanfil, aynı yerde, ressamın 1618–1619 dolaylarındaki başka resimlerinde de görülür.",
      "Tablo ince bir bakır levhaya, kurşun beyazı astarın üzerine birkaç kat ince, saydam boyayla yapılmış. Monogram BA diye de okunabildiği için resim bir dönem Bosschaert'in kayınbiraderi Balthasar van der Ast'a atfedilmişti. Tabloyu müzeye 4 Mayıs 1890'da Lahey'den Dr. Abraham Bredius bağışladı.",
      "Bosschaert 1573'te Anvers'te doğdu, ailesiyle Middelburg'a göç etti ve 1593'ten 1613'e kadar orada çalıştı. Sonra Amsterdam, Bergen op Zoom ve Utrecht'te yaşadı; bu resmin yılı olan 1619'da Breda'ya taşındı. 1621'de Lahey'de öldü.",
    ],
    pairs: ["flower-still-life-bosschaert", "vase-of-flowers-van-huysum"],
  },
  "the-starry-night": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "De sterrennacht (The Starry Night)"],
      ["Yıl", "Haziran 1889"],
      ["Teknik", "Tuval üzerine yağlıboya, 73,7 × 92,1 cm"],
      ["Koleksiyon", "The Museum of Modern Art (MoMA), New York"],
    ],
    paragraphs: [
      "Yıldızlı Gece, Van Gogh'un Haziran 1889'da Saint-Rémy-de-Provence'taki Saint-Paul-de-Mausole akıl hastanesinde yaptığı yağlıboya. 73,7 × 92,1 cm ölçüsündeki tuval 1941'den beri New York'taki Museum of Modern Art'ta.",
      "Resim, ressamın doğuya bakan yatak odası penceresinden gün doğmadan önce gördüğü manzaraya dayanıyor. Theo'ya yazdığı bir mektupta, güneş doğmadan çok önce pencereden kırlara baktığını ve gökte yalnızca çok iri görünen sabah yıldızının bulunduğunu anlatmıştı. Venüs 1889 baharında Provence'ta şafak vakti görülüyordu; tablodaki en parlak yıldızın o olduğu düşünülüyor. Köy ise pencereden görünmüyordu: Van Gogh onu, tepeden çizdiği bir eskize dayanarak ekledi.",
      "Tabloyu gündüz, hastanenin zemin katındaki atölyesinde boyadı. Sonuçtan memnun kalmadı. Theo'ya yolladığı ilk partiye bu resmi koymadı, 28 Eylül 1889'da başka tablolarla birlikte gönderdi. Kasım sonunda ressam Émile Bernard'a yazdığı mektupta ondan başarısız bir iş diye söz etti.",
      "Tablo Theo'nun ölümünden sonra eşi Johanna'ya kaldı ve birkaç kez el değiştirdi. 1906'dan 1938'e kadar Georgette P. van Stolk'taydı, sonra tacir Paul Rosenberg aldı. MoMA 1941'de, Lillie P. Bliss vasiyetinden gelen eserleri karşılığında vererek tabloya sahip oldu.",
    ],
    pairs: ["cafe-terrace-at-night", "irises-van-gogh"],
  },
  "stag-at-sharkeys": {
    kunye: [
      ["Sanatçı", "George Bellows"],
      ["Yıl", "1909"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Cleveland Museum of Art"],
      ["Özgün boyut", "92 × 122,6 cm"],
    ],
    paragraphs: [
      "Stag at Sharkey's, George Bellows'un Ağustos 1909'da New York'ta yaptığı yağlıboya tablo. 92 × 122,6 cm ölçüsündeki tuval 1922'den beri Cleveland Museum of Art'ın koleksiyonunda.",
      "Sharkey's, Bellows'un atölyesinin yakınındaki bir meyhaneydi ve arka odasında bir boks ringi vardı. Kulübü eski boksör ve eski denizci Tom Sharkey kurmuştu. O yıllarda New York'ta halka açık boks maçı yasaktı; karşılaşmalar ancak özel kulüplerde, üyeler arasında yapılabiliyordu. Dışarıdan gelen bir boksöre geçici üyelik verilir, böyle dövüşçülere stag denirdi. Tablonun adı buradan geliyor.",
      "Bellows 1882'de Ohio'nun Columbus kentinde doğdu ve Ohio State University'de okudu. Mezun olmadan New York'a gidip Robert Henri'nin öğrencisi oldu. Şehrin gündelik hayatını ve yoksul mahallelerini resmeden Ashcan School'la anılır. Boks konulu bir dizi resim yaptı; Both Members of This Club da 1909 tarihli.",
      "Ressam aynı sahneyi 1917'de taşbaskı olarak yeniden işledi. Boks hakkında bir şey bilmediğini, yalnızca birbirini öldürmeye çalışan iki adamı resmettiğini söylemişti. 1925'te, 42 yaşında öldü.",
    ],
    pairs: ["love-of-winter-bellows", "nighthawks"],
  },
  "sporting-watch": {
    kunye: [
      ["Sanatçı", "Harry G. Aberdeen"],
      ["Yıl", "y. 1936"],
      ["Teknik", "Suluboya, guaj ve kurşunkalem"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
      ["Konu", "Appleton, Tracy & Co. spor saati"],
    ],
    paragraphs: [
      "Bu, Harry G. Aberdeen'in 1936 dolaylarında Index of American Design için yaptığı suluboya çizim. 19. yüzyıldan kalma altın bir cep saatini belgeliyor. Kadrandaki yazı saatin ne olduğunu söylüyor: Improved Sporting Watch, Appleton Tracy & Co., Waltham, Mass. Çizim bugün Washington'daki National Gallery of Art'ta; kâğıdı 35,3 × 24,6 cm.",
      "Saat, at yarışlarında süre tutmak için yapılmış bir zamanlayıcı. Massachusetts'in Waltham kasabasındaki Appleton, Tracy & Co. bunu 1858'in sonunda üretmeye ve duyurmaya başladı. Patenti Chronodrometer adıyla 8 Şubat 1859'da alındı. Patent çıkmadan önceki ilk parti saatlerin kadranına Improved Sporting Watch yazıldı, sonrakilere Chronodrometer; çizimdeki saat bu ilk partiden. Büyük ibre durdurulup yeniden başlatılabiliyordu. Firma Haziran 1857'de kurulmuş, Ocak 1859'da American Watch Company'ye dönüşmüştü.",
      "Index of American Design, Federal Art Project'in yürüttüğü bir belgeleme programıydı. 1935 ile 1942 arasında yaklaşık 400 sanatçı, sömürge döneminden 1900'e kadar Amerika'da yapılmış el işi ve gündelik eşyaları suluboyayla tek tek çizdi. Ortaya çıkan 18.257 çizim National Gallery of Art'ta. Aberdeen aynı dizi için başka cep saatleri de çizdi.",
    ],
    pairs: ["thirty-hour-clock", "city-and-suburban-architecture"],
  },
  "olympus-mons-mars": {
    kunye: [
      ["Yayımlayan", "SpaceX"],
      ["Yıl", "2015"],
      ["Konu", "Olympus Mons, Mars"],
      ["Dizi", "Mars seyahat afişleri"],
      ["Tür", "Kurgusal seyahat afişi"],
    ],
    paragraphs: [
      "Bu, uzay şirketi SpaceX'in Mayıs 2015'te yayımladığı üç kurgusal Mars seyahat afişinden biri. Öteki ikisi Valles Marineris kanyonlarını ve Mars'ın uyduları Phobos ile Deimos'u tanıtıyor. Afişin altında adı geçen Mars Colonization and Tourism Association, yani Mars Kolonileşme ve Turizm Derneği, dizinin uydurma kurumu. Tasarımcının adı açıklanmadı.",
      "Afişin tanıttığı yer gerçek. Olympus Mons, Mars'ın Tharsis bölgesinde bir kalkan yanardağ. Yüksekliği 21,3 km dolayında; bu, Everest'in deniz seviyesinden yüksekliğinin yaklaşık 2,5 katı. Tabanı 600 km kadar genişlikte ve İtalya büyüklüğünde bir alanı kaplıyor. Zirvesindeki iç içe altı krater 60 × 80 km'lik bir çukur oluşturuyor; eteklerini yer yer 8 km'ye varan bir sarp yamaç çevreliyor.",
      "Gökbilimciler burayı 19. yüzyılın sonundan beri teleskopta parlak bir leke olarak biliyor ve Nix Olympica, yani Olimpos Karı diye anıyordu. Yanardağ olduğunu 1971'de Mariner 9 uzay aracı gösterdi; bugünkü adı da o zaman benimsendi. Afişteki slogan onu güneş sisteminin en yüksek zirvesi diye tanıtıyor. Ölçümlere göre bu unvanı Vesta asteroidindeki Rheasilvia'nın tepesiyle yaklaşık olarak paylaşıyor.",
    ],
    pairs: ["trappist-1e-travel", "pan-am-london"],
  },
  "southend-on-sea": {
    kunye: [
      ["Sanatçı", "Frank Newbould"],
      ["Yıl", "1925"],
      ["Yayımlayan", "Underground Electric Railways Company, Londra"],
      ["Koleksiyon", "London Transport Museum"],
      ["Özgün boyut", "101,6 × 63,5 cm"],
    ],
    paragraphs: [
      "Bu, Frank Newbould'un 1925'te Londra metrosunu işleten Underground grubu için yaptığı Southend-on-Sea afişi. Özgün baskıda şehrin adının altında bir satır daha vardı: District ya da Central London hatlarıyla ucuz gidiş dönüş bileti. Afiş Londralıları günübirlik deniz gezisine çağırıyordu.",
      "Southend, Essex'te bir sahil kasabası. District hattı 1910'dan başlayarak yaz aylarında Ealing Broadway'den Southend'e aktarmasız gezi trenleri işletti; bu seferler 1 Ekim 1939'da kaldırıldı. Resim kasabanın denize bakan yamaç bahçesini ve müzik köşkünü gösteriyor. Ufuktaki yapı Southend İskelesi: 2,14 km uzunluğuyla dünyanın en uzun gezinti iskelesi. Demir iskele Ağustos 1889'da açıldı, 1890'da üzerinde elektrikli tren çalışmaya başladı.",
      "Newbould 24 Eylül 1887'de Bradford'da doğdu, Bradford College of Art ve Camberwell School of Art'ta okudu. İki savaş arasında Londra'da seyahat afişleri üzerine çalıştı; müşterileri arasında LNER, Great Western Railway ile Orient ve Cunard denizyolu şirketleri vardı. 1942'de Savaş Bakanlığı'nda Abram Games'in yardımcısı oldu ve orada Your Britain, Fight for it Now dizisinin de aralarında bulunduğu on bir afiş yaptı. 24 Aralık 1951'de Londra'da öldü.",
    ],
    pairs: ["brightest-london", "lure-of-the-underground"],
  },
  "la-chaine-simpson": {
    kunye: [
      ["Sanatçı", "Henri de Toulouse-Lautrec"],
      ["Yıl", "1896"],
      ["Teknik", "Üç renkli litografi"],
      ["Basımevi", "Imprimerie Chaix, Paris"],
      ["Özgün boyut", "yaklaşık 83 × 120 cm"],
    ],
    paragraphs: [
      "Bu, Henri de Toulouse-Lautrec'in 1896'da İngiliz Simpson bisiklet zinciri için yaptığı reklam afişi. Siparişi markanın Fransa temsilcisi Louis Bouglé verdi. Alttaki satır temsilciyi L. B. Spoke adıyla ve Paris'teki Boulevard Haussmann 25 adresiyle tanıtıyor.",
      "Lautrec'in ilk taslağı kabul edilmedi. Galli şampiyon Jimmy Michael'ı antrenörü Choppy Warburton'la gösteren o taslakta zincir yanlış çizilmişti. Bouglé taslağı geri çevirdi; Lautrec onu bisiklet meraklıları için 200 adet bastı. İkinci denemede zinciri doğru çizdi. Öndeki yarışçı Fransız Constant Huret, önündeki tandem ona tempo veriyor. Pistin ortasında duran iki kişi Bouglé ile şirketin sahibi William Spiers Simpson.",
      "Simpson zincirini 1895'te icat etti. Baklaları üçgen biçimindeydi ve Simpson bu düzenin kaldıraç etkisiyle bisikletçinin gücünü artırdığını öne sürüyordu; iddia kabul görmedi. Ürünü tanıtmak için dönemin tanınmış yarışçılarını tuttu ve 1896'da Londra'daki Catford pistinde, binlerce seyircinin izlediği zincir yarışlarını düzenledi. Şirket 1898'de tasfiye edildi.",
      "Huret 1870'te doğdu, Fırıncı lakabıyla tanındı ve Bol d'Or yarışını dört kez kazandı. Lautrec bisiklet yarışlarını pazar öğleden sonraları Paris'teki Vélodrome Buffalo ve Vélodrome de la Seine'de izlerdi.",
    ],
    pairs: ["bicycle-road-maps", "job-cigarette-papers"],
  },
  "hantai-fondation-maeght": {
    kunye: [
      ["Sanatçı", "Simon Hantaï"],
      ["Sergi", "Hantaï, Fondation Maeght"],
      ["Yer", "Saint-Paul-de-Vence, Fransa"],
      ["Tarih", "21 Aralık 1968 ile 16 Mart 1969 arası"],
      ["Özgün teknik", "Taşbaskı, 70 × 48 cm"],
    ],
    paragraphs: [
      "Bu, Simon Hantaï'nin 21 Aralık 1968'de Fransa'nın güneyindeki Fondation Maeght'te açılan ve 16 Mart 1969'a kadar süren sergisinin afişi. Afişteki alt başlığa göre sergi 1958–1968 arasındaki resimlerini topluyordu; kataloğun önsözünü François Mathey yazdı. Özgün afiş 70 × 48 cm ölçüsünde bir taşbaskıydı.",
      "Hantaï 7 Aralık 1922'de Macaristan'da, Biatorbágy'de doğdu. Budapeşte'de güzel sanatlar okudu, İtalya'yı yürüyerek dolaştı ve 1948'de Fransa'ya yerleşti. Bir süre Sürrealistlerle birlikte çalıştı; 1955'te André Breton'un grubundan koptu. 1966'da Fransız vatandaşı oldu.",
      "1960'ta pliage, yani katlama dediği yönteme geçti: tuvali katlıyor, boyuyor, sonra açıyordu. Açılınca boyanın değmediği yerler boş kalıyor, renk bu boşlukların arasında parça parça beliriyordu. Afişteki kırmızı biçimin içindeki beyaz yarıklar bu yöntemi hatırlatıyor. Hantaï 1967–1968'de, Fontainebleau Ormanı'ndaki Meun'de yaşarken, Meuns adını verdiği dizi üzerinde çalışıyordu.",
      "Fondation Maeght'i Aimé ve Marguerite Maeght kurdu; binayı Josep Lluís Sert tasarladı ve vakfı 28 Temmuz 1964'te André Malraux açtı. Hantaï'nin 1976'da Paris'te Centre Pompidou'da bir retrospektifi açıldı; sanatçı 1982'de Venedik Bienali'nde Fransa'yı temsil etti, ardından sergi dünyasından çekildi. 12 Eylül 2008'de Paris'te öldü.",
    ],
    pairs: ["miro-galerie-maeght-colour", "matisse-berggruen-1953"],
  },
  "van-gogh-self-portrait-1887": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "Zelfportret (Otoportre)"],
      ["Yıl", "1887"],
      ["Teknik", "Karton üzerine yağlıboya, 42 × 34 cm"],
      ["Koleksiyon", "Rijksmuseum, Amsterdam"],
    ],
    paragraphs: [
      "Bu poster, Vincent van Gogh'un 1887'de Paris'te yaptığı bir otoportreyi müze afişi düzeninde sunuyor. Resmin aslı Amsterdam'daki Rijksmuseum'da. Karton üzerine yağlıboyayla yapıldı ve yalnızca 42 × 34 cm.",
      "Van Gogh 1886'da Paris'e taşındı. Parası azdı ve model bulmakta zorlanıyordu; en ucuz model kendisiydi. Şehirde geçirdiği iki yılda 25'ten fazla otoportre yaptı; bazılarını başka resimlerin arkasına boyayarak tuval parasından da kurtuldu. Bunlar aynı zamanda alıştırmaydı: Paris'te gördüğü yeni resmin parlak renklerini ve kısa fırça vuruşlarını kendi yüzünde deniyordu. Rijksmuseum'a göre bu tabloda kendini şık giyimli bir Parisli olarak gösterdi.",
      "Tablo müzeye Haziran 1936'da, Barones F. W. M. Bonger-van der Borch van Verwolde'nin bağışıyla girdi.",
      "Posterin kenarındaki İngilizce yazılar ressamın kısa künyesini veriyor: 30 Mart 1853'te doğdu, 29 Temmuz 1890'da öldü. Alt köşedeki satır mezarının yerini söylüyor: Fransa'da, Auvers-sur-Oise mezarlığı. Altındaki rakamlar mezarlığın koordinatları.",
    ],
    pairs: ["portrait-of-joseph-roulin", "the-starry-night"],
  },
  "sehzade-mosque-laleli": {
    kunye: [
      ["Sanatçı", "Ludwig Hans Fischer"],
      ["Teknik", "Suluboya"],
      ["Konu", "Şehzade Camii, İstanbul"],
      ["Caminin mimarı", "Mimar Sinan"],
      ["Caminin yapımı", "1543–1548"],
    ],
    paragraphs: [
      "Bu, Avusturyalı ressam Ludwig Hans Fischer'ın İstanbul'daki Şehzade Camii'ni gösteren suluboyası. Posterin altındaki İngilizce yazı resmi şöyle tanıtıyor: Laleli'deki Şehzade Camii, İstanbul, 1915. Cami Fatih ilçesinde, şehrin üçüncü tepesinde durur.",
      "Camiyi Kanuni Sultan Süleyman, 1543'te Macaristan seferinden dönerken ölen oğlu Şehzade Mehmed'in anısına yaptırdı. Mimarı Sinan'dı. Yapım 1543'te başladı ve 1548'de bitti; şehzadenin türbesi daha önce, 1544'te tamamlandı. Sinan'ın bu camiyi çıraklık işi saydığı aktarılır. Ana kubbenin iç çapı yaklaşık 19 metre, iki minarenin her biri yaklaşık 55 metre.",
      "Caminin avlusunda birkaç türbe bulunur. En eskisi ve en büyüğü olan Şehzade Mehmed türbesinde kızı Hümaşah Sultan ve kardeşi Şehzade Cihangir de yatıyor. Sadrazam Rüstem Paşa'nın türbesi de bu avluda; onu da Sinan yaptı.",
      "Fischer 1848'de Salzburg'da doğdu, Viyana Güzel Sanatlar Akademisi'nde okudu ve 1915'te Viyana'da öldü. 1870'lerde İtalya, İspanya, Mısır, Filistin ve Hindistan'ı dolaştı; 1879'da çıktığı yolculukta Türkiye'ye de geldi. Gezilerinde yerinde suluboya ve eskiz çalışırdı. 1888'de suluboya tekniği üzerine bir kitap yayımladı ve Viyana'da bir suluboyacılar kulübü kurdu.",
    ],
    pairs: ["rustem-pasha-mosque-gerome", "yeni-cami-and-port-of-istanbul"],
  },
  "seated-couple-schiele": {
    kunye: [
      ["Sanatçı", "Egon Schiele"],
      ["Eser adı", "Sitzendes Paar (Oturan Çift)"],
      ["Yıl", "1915"],
      ["Teknik", "Kâğıt üzerine kurşun kalem ve suluboya"],
      ["Koleksiyon", "Albertina, Viyana"],
    ],
    paragraphs: [
      "Bu, Egon Schiele'nin 1915 tarihli Sitzendes Paar, yani Oturan Çift adlı çizimi. Kurşun kalem ve suluboyayla yapılmış, kartona yapıştırılmış bir yaprak; 51,8 × 41 cm. Viyana'daki Albertina'da duruyor.",
      "Eser, Egon ve Edith Schiele adıyla da anılır. Arkadaki kadın Edith'in yüzünü taşıyor ve öndeki erkeğe sarılıyor. Erkek figürü ressamın kendisi; kendi başına duramayan bir kukla gibi çizilmiş. Schiele 1915'te bir insan figürünü gerçek boyda bir kuklayla yan yana getiren başka işler de yaptı.",
      "Schiele, Edith Harms'ı 1914'te fark etti: Harms ailesi, Viyana'nın Hietzing semtindeki atölyesinin karşısında, Hietzinger Hauptstrasse 101'de oturuyordu. Şubat 1915'te bir mektubunda avantajlı bir evlilik yapacağını, bunun da modeli ve sevgilisi Wally Neuzil'le olmayacağını yazdı. Wally ondan ayrıldı ve bir daha görüşmediler. Schiele ile Edith 17 Haziran 1915'te evlendi. Üç gün sonra Schiele askere çağrıldı; ilk görev yeri Prag'dı ve Edith yakındaki bir otelde kaldı.",
      "Edith 28 Ekim 1918'de İspanyol gribinden öldü; altı aylık hamileydi. Schiele üç gün sonra, 31 Ekim'de 28 yaşında öldü.",
    ],
    pairs: ["schieles-wife-with-nephew", "two-women-embracing-schiele"],
  },
  "schieles-wife-with-nephew": {
    kunye: [
      ["Sanatçı", "Egon Schiele"],
      ["Yıl", "1915"],
      ["Teknik", "Kâğıt üzerine kömür ve opak suluboya"],
      ["Koleksiyon", "Museum of Fine Arts, Boston"],
      ["Özgün boyut", "48,3 × 31,8 cm"],
    ],
    paragraphs: [
      "Bu, Egon Schiele'nin 1915'te eşi Edith'i küçük yeğeniyle birlikte gösterdiği çizim. Kâğıt üzerine kömür ve opak suluboyayla yapılmış, 48,3 × 31,8 cm ölçüsünde. Boston'daki Museum of Fine Arts'ın koleksiyonunda.",
      "1915, Schiele'nin evlendiği yıl. Edith Harms ailesiyle birlikte ressamın Viyana'nın Hietzing semtindeki atölyesinin karşısında oturuyordu. Harms ailesinin itirazlarına rağmen 17 Haziran 1915'te evlendiler. Schiele birkaç gün sonra askere çağrıldı ve önce Prag'a gönderildi; Edith de onunla gidip şehirde bir otelde kaldı. Savaş yıllarında ressam eşini defalarca çizdi. Edith'in çizgili elbisesi, aynı yıl yapılan ve bugün Viyana'daki Leopold Museum'da duran oturan portresinde de görülür.",
      "Museum of Fine Arts'ın kaydına göre çizimi ressamdan ilk alan büyük olasılıkla Viyanalı Otto Benesch'ti. Kâğıt 1964'te Londra'da Marlborough Fine Art'taydı; müze onu 1965'te New York'ta William H. Schab'dan satın aldı.",
      "Evlilik üç yıl sürdü. İspanyol gribi 1918 sonbaharında Viyana'ya ulaştı; altı aylık hamile olan Edith 28 Ekim'de öldü. Schiele üç gün sonra, 31 Ekim 1918'de, 28 yaşında hayatını kaybetti.",
    ],
    pairs: ["seated-couple-schiele", "two-women-embracing-schiele"],
  },
  "rustem-pasha-mosque-gerome": {
    kunye: [
      ["Sanatçı", "Jean-Léon Gérôme"],
      ["Yıl", "1870'ler"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "67,6 × 88,5 cm"],
      ["Konu", "Rüstem Paşa Camii, İstanbul"],
    ],
    paragraphs: [
      "Bu, Fransız ressam Jean-Léon Gérôme'un İstanbul'daki Rüstem Paşa Camii'nin içini gösteren yağlıboya tablosu. Tarih taşımıyor, sağ altta imzalı ve 1870'lere tarihleniyor. Tuval 67,6 × 88,5 cm ölçüsünde. 2008'de New York'ta Sotheby's'in oryantalist resim müzayedesine çıktığında tahmini değeri 1,8 ile 2,2 milyon dolar arasındaydı.",
      "Resimdeki bölüm caminin kıble duvarı: ortada mihrap, sağda minber. Mihrabın üstündeki yazı, Âl-i İmrân suresinin Zekeriya ile Meryem'den söz eden ayeti. Gérôme çini desenlerini dikkatle kaydetti; aynı köşeyi gösteren, 1860'ların sonuna ait bir yağlıboya eskizi de Vesoul'de duruyor. Yine de her ayrıntı yerindeki gibi çizilmemiş: müzayede kataloğuna göre resimdeki renkli camlı pencere caminin bu noktasında yok. Ressam 1878'de konunun ikinci bir versiyonunu yaptı ve orada çini desenlerini de değiştirdi.",
      "Cami, Kanuni Sultan Süleyman'ın sadrazamı ve kızı Mihrimah Sultan'ın eşi Rüstem Paşa adına Mimar Sinan tarafından yapıldı. İnşaat, paşanın öldüğü 1561'de sürüyordu ve birkaç yıl içinde tamamlandı. Yapı Tahtakale'de, Hasırcılar Çarşısı'nda, tonozlu dükkânların üzerindeki yüksek bir terasta duruyor. İçinde 80 kadar desende yaklaşık 2.300 İznik çinisi var.",
    ],
    pairs: ["sehzade-mosque-laleli", "yeni-cami-and-port-of-istanbul"],
  },
  "round-yellow-fruit": {
    kunye: [
      ["Konu", "Langsat meyvesi (Lansium domesticum)"],
      ["Yıl", "y. 1824"],
      ["Yer", "Bencoolen (Bengkulu), Sumatra"],
      ["Teknik", "Suluboya"],
      ["Koleksiyon", "British Library, Raffles Ailesi Koleksiyonu"],
    ],
    paragraphs: [
      "Bu suluboya, Güneydoğu Asya'da langsat ya da duku adıyla bilinen meyveyi gösteriyor; bilimsel adı Lansium domesticum. 1824 dolaylarında Sumatra'nın Bencoolen (bugünkü Bengkulu) limanında, Sir Stamford Raffles için çalışan Çinli ressamlar tarafından yapıldı. Ressamların adları kayıtlara geçmedi. Çizim bugün Londra'da, British Library'de.",
      "Raffles, 1819'da Singapur'u bir İngiliz ticaret limanı olarak kuran sömürge yöneticisiydi ve o yıllarda Bencoolen'de görevliydi. Bölgenin bitki ve hayvanlarını yerel ressamlara çizdiriyordu. 1824'te İngiltere'ye dönmek üzere bindiği Fame gemisi yandı ve koleksiyonu yok oldu. Raffles Bencoolen'e geri döndü ve yeniden yola çıkana kadar çizimleri baştan yaptırdı. British Library'deki 40 bitki çizimlik albüm bu ikinci çalışmanın ürünü; cildinin etiketinde çizimlerin Fame yandıktan sonra yapıldığı yazıyor. Albümde karanfil, durian, muskat ve mango da var.",
      "Langsat, Meliaceae ailesinden orta boy bir ağaç; Tayland ve Malezya'dan Sumatra, Cava, Borneo ve Filipinler'e uzanan bölgenin yerlisi. Çiçekleri ve meyveleri, resimdeki gibi, kalın dallardan ve gövdeden sarkan salkımlar halinde çıkar. İnce sarı kabuğun altındaki yarı saydam dilimler tatlı ve suludur; tadı çoğu zaman üzümle greyfurt arası diye tarif edilir.",
    ],
    pairs: ["lychees-ding-fuzhi", "fruit-ding-fuzhi"],
  },
  "roses-van-gogh": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "Roses (Güller)"],
      ["Yıl", "Mayıs 1890"],
      ["Özgün eser", "Tuval üzerine yağlıboya, 93 × 74 cm"],
      ["Koleksiyon", "The Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "Bu poster, Van Gogh'un 1890 tarihli Roses tablosunun renkleri değiştirilmiş bir uyarlaması. Özgün resim New York'taki Metropolitan Museum of Art'ta: tuval üzerine yağlıboya, 93 × 74 cm. Asıl tabloda zemin de vazo da yeşildir; Van Gogh resmi, sarı-yeşil bir fon önünde yeşil vazoda pembe güller diye tarif etmişti.",
      "Tablo Mayıs 1890'da, ressamın Saint-Rémy'deki akıl hastanesinden ayrılmasının arifesinde yapıldı. O günlerde dört büyük natürmort boyadı: iki süsen, iki gül. Dördü bir dizi olarak düşünülmüştü. Dikey güller ile süsenlerden biri Metropolitan'da; yatay güller Washington'daki National Gallery of Art'ta, dikey süsenler Amsterdam'daki Van Gogh Museum'da.",
      "Asıl tablodaki güller bugün beyaz görünüyor, ama pembe boyanmışlardı. Van Gogh'un kullandığı kırmızı lak boyalar ışığa çok duyarlıydı; zamanla soldu. Masanın kenarında ve bazı taç yapraklarında hâlâ pembe izler seçiliyor. Metropolitan 2015'te Van Gogh: Irises and Roses sergisinde dört tabloyu bir araya getirdi.",
      "Resim müzeye Walter H. ve Leonore Annenberg koleksiyonundan geldi: 1993'te bağış, 2002'de vasiyet yoluyla.",
    ],
    pairs: ["vase-with-pink-roses", "vase-with-twelve-sunflowers"],
  },
  "reclining-nude-lichtenstein": {
    kunye: [
      ["Sanatçı", "Roy Lichtenstein"],
      ["Eser adı", "Reclining Nude"],
      ["Yıl", "1980"],
      ["Teknik", "Kabartmalı renkli ağaç baskı, 50 adet"],
      ["Koleksiyon", "MoMA; National Gallery of Art"],
    ],
    paragraphs: [
      "Reclining Nude, yani Uzanan Çıplak, Roy Lichtenstein'ın 1980'de yaptığı kabartmalı renkli ağaç baskı. Yedi baskıdan oluşan Expressionist Woodcut Series'in parçası; diziyi Los Angeles'taki Gemini G.E.L. atölyesi 50'şer adet basıp yayımladı.",
      "Dizinin çıkış noktası bir koleksiyon ziyareti. Lichtenstein 1978'de Los Angeles'ta Robert Gore Rifkind'in Alman Dışavurumcu grafik koleksiyonunu gördü; Heckel, Kirchner, Pechstein ve Schmidt-Rottluff'un ağaç baskıları onu bu tekniği denemeye yöneltti. Tanındığı Ben-Day noktalarını bu dizide bıraktı, yerine ağaç oymanın izini taklit eden sık çapraz çizgiler koydu.",
      "Dizideki öbür baskılar Dr. Waldmann, Head, Nude in the Woods, The Couple, The Student ve Morton A. Mort adını taşıyor. Reclining Nude'un kâğıdı yaklaşık 88 × 102 cm. Örnekleri New York'taki MoMA'da ve Washington'daki National Gallery of Art'ta bulunuyor.",
      "Los Angeles County Museum of Art'ta dizinin Dorothy Lichtenstein'ın bağışladığı bir takımı var. Rifkind'in adını taşıyan Alman Dışavurumculuğu araştırma merkezi de 1983'ten beri aynı müzede.",
    ],
    pairs: ["matisse-nu-se-reposant", "cabinet-of-dr-caligari"],
  },
  "the-railway-manet": {
    kunye: [
      ["Sanatçı", "Édouard Manet"],
      ["Eser adı", "Le Chemin de fer (Demiryolu)"],
      ["Yıl", "1873"],
      ["Teknik", "Tuval üzerine yağlıboya, 93,3 × 111,5 cm"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
    ],
    paragraphs: [
      "Le Chemin de fer, yani Demiryolu, Édouard Manet'nin 1873'te Paris'te yaptığı yağlıboya. Gare Saint-Lazare adıyla da sergilenmiştir. Aslı Washington'daki National Gallery of Art'ta; posterin altındaki satır da ressamı, eserin adını ve müzeyi veriyor. Tuval 93,3 × 111,5 cm.",
      "Oturan kadın, Manet'nin gözde modeli Victorine Meurent. Kırda Öğle Yemeği'ndeki ve Olympia'daki kadın da odur; bu, Manet'nin onu resmettiği son tablo. Küçük kız için ressamın komşusu Alphonse Hirsch'in kızı poz verdi.",
      "Sahne Paris'te, Saint-Lazare garının yanındaki demir parmaklığın önünde geçiyor. Sağ üstte Pont de l'Europe görünüyor. Buharın ardındaki binada Manet'nin atölyesi vardı; ressam oraya kısa süre önce taşınmıştı ve müzeye göre bu, orada yaptığı ilk resimdi.",
      "Tablo 1874 Salonu'nda sergilendi. Ziyaretçiler ve eleştirmenler konuyu anlaşılmaz, işçiliği yarım buldu. İlk sahibi bariton Jean-Baptiste Faure'du. 1881 dolaylarında tacir Durand-Ruel'e, 1898'de New Yorklu Havemeyer çiftine geçti. Oğulları Horace Havemeyer onu 1956'da, annesi Louisine'in anısına müzeye bıraktı.",
    ],
    pairs: ["boating-manet", "view-of-paris-from-the-pont-neuf"],
  },
  "raging-bull": {
    kunye: [
      ["Film", "Raging Bull (Kızgın Boğa)"],
      ["Yönetmen", "Martin Scorsese"],
      ["Yıl", "1980"],
      ["Oyuncular", "Robert De Niro, Cathy Moriarty, Joe Pesci"],
      ["Afişteki eser", "George Bellows, Dempsey and Firpo (taşbaskı, 1923–1924)"],
    ],
    paragraphs: [
      "Bu, Martin Scorsese'nin 1980 yapımı Raging Bull, Türkçe adıyla Kızgın Boğa filmi için sonradan tasarlanmış bir afiş. Görsel olarak George Bellows'un Dempsey and Firpo adlı taşbaskısını kullanıyor. Filmin 1980'deki sinema afişi başka bir işti ve Kunio Hagio'ya aitti.",
      "Film, boksör Jake LaMotta'nın 1970'te yayımlanan anı kitabından uyarlandı. Kitabı Scorsese'ye Robert De Niro götürdü; yönetmen başta isteksizdi. Senaryoyu Mardik Martin ile Paul Schrader yazdı, Michael Chapman filmi siyah beyaz çekti. De Niro, LaMotta'nın sonraki yıllarını oynamak için yaklaşık 27 kilo aldı; çekimlere bu yüzden dört aya yakın ara verildi. Joe Pesci kardeşi Joey'yi, Cathy Moriarty eşi Vickie'yi oynadı.",
      "Film sekiz dalda Oscar'a aday gösterildi. De Niro En İyi Erkek Oyuncu, Thelma Schoonmaker En İyi Kurgu ödülünü aldı; En İyi Film ödülü Ordinary People'a gitti. 1990'da ABD'nin Ulusal Film Arşivi'ne (National Film Registry) seçildi.",
      "Bellows'un konusu başka bir maç: Jack Dempsey ile Luis Ángel Firpo'nun 14 Eylül 1923'teki karşılaşması. Resim, Firpo'nun Dempsey'yi iplerin arasından ringin dışına düşürdüğü ânı gösteriyor; maçı yine de Dempsey kazandı. Bellows aynı sahnenin yağlıboyasını 1924'te yaptı. O tablo New York'ta, Whitney Museum of American Art'ta.",
    ],
    pairs: ["stag-at-sharkeys", "the-age-of-innocence"],
  },
  "radiohead-kid-a-mnesia-portraits": {
    kunye: [
      ["Grup", "Radiohead"],
      ["Albüm", "Kid A Mnesia"],
      ["Yayın tarihi", "5 Kasım 2021"],
      ["Plak şirketi", "XL Recordings"],
      ["Tür", "Albüm afişi"],
    ],
    paragraphs: [
      "Bu, Radiohead'in 5 Kasım 2021'de çıkan Kid A Mnesia derlemesi için tasarlanmış bir afiş. Ortadaki beş portre grubun beş üyesi; adları afişin en altında sayılıyor: Colin Greenwood, Jonny Greenwood, Ed O'Brien, Philip Selway ve Thom Yorke. Aradaki sütunlar albümün içeriği: her bölümün şarkıları ve toplam süresi.",
      "Kid A Mnesia, grubun Kid A (2000) ve Amnesiac (2001) albümlerini bir araya getiriyor. İkisi de aynı kayıt döneminden çıktı: 4 Ocak 1999'dan 18 Nisan 2000'e kadar Paris, Kopenhag ve Oxford'daki stüdyolarda, Nigel Godrich ile birlikte kaydedildiler. Derlemede iki albüm yeniden elden geçirilmeden, ilk halleriyle yer alıyor.",
      "Üçüncü bölüm Kid Amnesiae, o kayıtlardan kalan ve daha önce yayımlanmamış parçalardan oluşuyor. Bunlardan If You Say the Word 7 Eylül 2021'de, Follow Me Around 1 Kasım 2021'de tekli olarak çıktı. Afişteki dördüncü başlık Kid Amnesiette, özel baskıyla gelen ve beş B yüzü şarkısı içeren kaset.",
      "Derleme İngiltere albüm listesinde 4., ABD'de Billboard 200'de 12. sıraya kadar çıktı.",
    ],
    pairs: ["radiohead-kid-a-mnesia-bunker", "radiohead-kid-a-mnesia-volcano"],
  },
  "radiohead-kid-a-mnesia-bunker": {
    kunye: [
      ["Grup", "Radiohead"],
      ["Albüm", "Kid A Mnesia"],
      ["Yayın tarihi", "5 Kasım 2021"],
      ["Şarkı", "Idioteque"],
      ["Tür", "Albüm afişi"],
    ],
    paragraphs: [
      "Bu, Radiohead'in Kid A Mnesia derlemesi için tasarlanmış bir afiş; altında yayın tarihi 5 Kasım 2021 ve plak şirketi XL Recordings yazıyor. Büyük harfli manşetlerin hepsi, Kid A albümünün sekizinci parçası Idioteque'in sözlerinden alınmış.",
      "Idioteque, 1970'lerde bilgisayarla yapılmış iki bestenin örnekleri üzerine kurulu. Şarkı boyunca dönen dört akorluk dizi, Paul Lansky'nin Princeton'da bir IBM ana bilgisayarında hazırladığı Mild und Leise'den geliyor. İkinci ve kısa örnek, Arthur Kreiger'in Short Piece adlı parçasından. İkisi de 1976 tarihli First Recordings: Electronic Music Winners plağında yer alıyordu; Jonny Greenwood plağı Kid A kayıtları sırasında bulmuştu. Lansky ve Kreiger şarkının yazarları arasında anılıyor.",
      "Kid A 2000'de, Amnesiac 2001'de çıktı; ikisi de 1999 ve 2000'de yapılan aynı kayıtlardan doğdu. Kid A Mnesia bu iki albümü, o dönemden kalan yayımlanmamış parçalarla birlikte topluyor. Derleme İngiltere'de bağımsız albümler listesinde 1., genel listede 4. sıraya yükseldi.",
      "Yayına bir de dijital sergi eşlik etti. Kid A Mnesia Exhibition, Kasım 2021'de bilgisayar ve oyun konsolu için, ücret ödemeden indirilen bir deneyim olarak çıktı. İlk plan gezilebilir bir yerleştirmeydi; lojistik sorunlar ve pandemi yüzünden iptal edildi.",
    ],
    pairs: ["radiohead-kid-a-mnesia-volcano", "radiohead-kid-a-mnesia-portraits"],
  },
  "radiohead-kid-a-mnesia-volcano": {
    kunye: [
      ["Grup", "Radiohead"],
      ["Albüm", "Kid A Mnesia"],
      ["Yayın tarihi", "5 Kasım 2021"],
      ["Plak şirketi", "XL Recordings"],
      ["Tür", "Albüm afişi"],
    ],
    paragraphs: [
      "Bu, Radiohead'in 5 Kasım 2021'de XL Recordings etiketiyle çıkan Kid A Mnesia derlemesi için tasarlanmış bir afiş. Alt yarıdaki resim, patlayan bir yanardağı ve köprüden uzaklaşan insanları gösteren eski bir gravür.",
      "Grup adının altındaki üç satır, 17. yüzyıldan bir kitabın adına çok yakın: William Perkins'in cadılık üzerine vaazlarından derlenen ve ölümünden sonra, 1608'de Cambridge'de basılan A Discourse of the Damned Art of Witchcraft. Kitabın uzun adı afişteki cümleyle neredeyse aynı; afişte ilk kelime Discourse yerine Discovery diye yazılmış.",
      "Kid A Mnesia, Kid A (2000) ile Amnesiac'ı (2001) ve aynı kayıtlardan kalan yayımlanmamış parçaları topluyor. İki albüm 1999 ve 2000'de Paris, Kopenhag ve Oxford'da, Nigel Godrich ile birlikte kaydedildi. Derlemenin tanıtımı Nisan 2021'de bir sosyal medya kampanyasıyla başladı; ilk tekli If You Say the Word 7 Eylül'de yayımlandı.",
      "Radiohead'in bu dönemdeki görselleri Stanley Donwood ile Thom Yorke'un ortak işi; Yorke bu çalışmalarda Tchocky adını kullanıyor. İkili, iki albümün yapım sürecini anlatan iki sanat kitabı da hazırladı.",
    ],
    pairs: ["radiohead-kid-a-mnesia-bunker", "radiohead-kid-a-mnesia-portraits"],
  },
  "portrait-of-auguste-rodin": {
    kunye: [
      ["Sanatçı", "Jean-François Raffaëlli"],
      ["Yıl", "y. 1889"],
      ["Teknik", "Karton üzerine guvaş, siyah kreyon, karakalem ve mürekkep"],
      ["Özgün boyut", "58,2 × 39,5 cm"],
      ["Koleksiyon", "Art Institute of Chicago"],
    ],
    paragraphs: [
      "Bu, Fransız ressam Jean-François Raffaëlli'nin 1889 dolaylarında yaptığı Portrait of the Sculptor Auguste Rodin in his Studio, yani heykeltıraş Auguste Rodin'in atölyesinde portresi. Açık kahverengi karton üzerine siyah kreyon, karakalem, mürekkep ve guvaşla çalışılmış 58,2 × 39,5 cm'lik bir resim. Art Institute of Chicago'nun koleksiyonunda.",
      "Rodin 1840'ta Paris'te doğdu. Güzel Sanatlar Okulu'na üç kez başvurdu ve üçünde de reddedildi. 1880'de, kurulması planlanan bir dekoratif sanatlar müzesinin girişi için Cehennem Kapısı siparişini aldı; müze hiç yapılmadı ve Rodin kapı üzerinde hayatının sonuna kadar çalıştı. Düşünen Adam bu kapının üst bölümü için tasarlandı. Portrenin yapıldığı 1889'da Calais Burjuvaları ilk kez sergilendi.",
      "Resimdeki modelaj sehpası Rodin'in çalışma yöntemini gösterir. Figürleri önce kilden, hızlı eskizler olarak biçimlendirirdi; yardımcıları bunları farklı ölçeklerde yeniden işleyip alçıya, bronza ya da mermere aktarırdı. Rodin 1917'de Meudon'daki evinde öldü.",
      "Raffaëlli 1850'de Paris'te doğdu. Edgar Degas'nın davetiyle 1880 ve 1881 İzlenimci sergilerine katıldı; 1880'de tek başına 37 iş gösterdi. 1876'dan itibaren asıl konusu Paris banliyölerinin işçileri, köylüleri ve eskicileriydi. 1924'te Paris'te öldü.",
    ],
    pairs: ["portrait-of-joseph-roulin", "van-gogh-self-portrait-1887"],
  },
  "portrait-of-joseph-roulin": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "The Postman (Joseph-Étienne Roulin)"],
      ["Yıl", "1889 (müze kaydı)"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Barnes Foundation, Philadelphia"],
    ],
    paragraphs: [
      "Bu, Van Gogh'un Arles'daki dostu Joseph Roulin'i gösteren altı yağlıboya portreden biri. Aslı Philadelphia'daki Barnes Foundation'da; kurum onu The Postman (Joseph-Étienne Roulin) adıyla kaydediyor. Albert Barnes tabloyu 1912'de, Van Gogh toplamaya başladığı yıl satın aldı.",
      "Roulin 1841'de Lambesc'te doğdu. Arles tren istasyonunda çalışıyordu; görevi trenle taşınan postayı yükleyip boşaltmaktı. Van Gogh'la 1888 yazında tanıştılar. Café de la Gare'da buluşup siyaset konuşurlardı. Ressam yaklaşık altı ay içinde onun altı resmini ve üç çizimini yaptı; eşi Augustine'i ve çocuklarını da resmetti.",
      "Aralık 1888'de Van Gogh kulağını kestiğinde ona Roulin sahip çıktı. Sarı Ev'in toparlanmasını sağladı, ressamın ailesine mektupla haber verdi; Van Gogh 7 Ocak 1889'da hastaneden çıktığında bütün günü onunla geçirdi. 17 Ocak'ta Marsilya'ya tayin edildiği öğrenildi; üç gün sonra Arles'dan ayrıldı.",
      "Tablonun tarihi kaynağa göre değişiyor. Barnes Foundation 1889 der. Van Gogh Museum'un araştırması portreyi 1888 sonbaharına yerleştirir; arka plandaki çiçekler ve imza, yeşil zemin kuruduktan sonra eklenmiştir.",
    ],
    pairs: ["van-gogh-self-portrait-1887", "cafe-terrace-at-night"],
  },
  "portrait-of-johanna-staude": {
    kunye: [
      ["Sanatçı", "Gustav Klimt"],
      ["Yıl", "1917–1918"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Belvedere, Viyana"],
      ["Özgün boyut", "70 × 50 cm"],
    ],
    paragraphs: [
      "Bu, Gustav Klimt'in 1917–1918'de yaptığı Johanna Staude portresi. Tuval üzerine yağlıboya, 70 × 50 cm ölçüsünde ve Viyana'daki Belvedere'de. Ressamın son işlerinden biri ve bitmemiş: ağız tamamlanmadan kalmış.",
      "Johanna Staude 1883'te Viyana'da Johanna Widlicka adıyla doğdu. Erkek kardeşlerinden ikisi ressam, biri opera şarkıcısıydı. 1914'te Franz Staude ile evlendi, 1918'de boşandı. Kendini önce dil öğretmeni, sonra ressam olarak tanıttı, ama bilinen bir resmi yok. Yazar Peter Altenberg'in ev işlerini yürüttü. 1960'ların başında verdiği bir röportajda hem Klimt'e hem Egon Schiele'ye modellik yaptığını anlattı.",
      "Portredeki giysinin kumaşı gerçek bir tasarım: Martha Alber'in Wiener Werkstätte için çizdiği Blätter, yani Yapraklar deseni. Aynı kumaştan bir bluz bugün Belvedere'nin koleksiyonunda.",
      "Anlatılana göre Staude, Klimt'e resmi neden bitirmediğini sormuş; ressam da bitirirse atölyeye bir daha gelmeyeceğini söylemiş. Belvedere tabloyu 1963'te, o sırada 80 yaşında olan Staude'den aldı. Staude 1967'de öldü.",
    ],
    pairs: ["gustav-klimt-basel-1926", "seated-couple-schiele"],
  },
  "portrait-of-a-young-woman-rembrandt": {
    kunye: [
      ["Sanatçı", "Rembrandt van Rijn"],
      ["Eser adı", "Portrait of a Young Woman (Genç Kadın Portresi)"],
      ["Yıl", "1633"],
      ["Teknik", "Oval ahşap pano üzerine yağlıboya, 65,3 × 48,8 cm"],
      ["Koleksiyon", "Museum of Fine Arts, Houston"],
    ],
    paragraphs: [
      "Bu, Rembrandt'ın 1633 tarihli Portrait of a Young Woman, yani Genç Kadın Portresi adlı tablosu. Oval bir ahşap pano üzerine yağlıboyayla yapıldı ve 65,3 × 48,8 cm ölçüsünde. Bugün ABD'de, Houston'daki Museum of Fine Arts'ta; müze tabloyu 2004'te satın aldı.",
      "Modelin adı bilinmiyor. Tablo bir dönem Oopjen Coppit'in portresi sanıldı; bugün bu adla anılmıyor. Metropolitan Museum of Art küratörü Walter Liedtke, New York'taki aynı yıla ait Yelpazeli Genç Kadın Portresi'nde modelin yüz hatlarının bu tablodakine çok benzediğini yazdı. Müze, kendi koleksiyonundaki 1633 tarihli kadın portresiyle bu tablo arasında kıyafet ve saç biçiminin de çok yakın olduğunu belirtiyor.",
      "Rembrandt 1631'in sonunda Leiden'den Amsterdam'a taşındı ve sanat taciri Hendrick van Uylenburgh'un yanına yerleşti. Sipariş üzerine portre yapmaya ilk kez burada başladı ve büyük başarı kazandı; Dr. Nicolaes Tulp'un Anatomi Dersi 1632 tarihli. Yoğun siparişlerde Uylenburgh'un atölyesindeki yardımcılar da zaman zaman ona destek oluyordu. Bu portre o yılların işi. Ressam bir yıl sonra, 1634'te, Uylenburgh'un kuzeni Saskia ile evlendi.",
    ],
    pairs: ["girl-with-a-pearl-earring", "astronomer-by-candlelight"],
  },
  "portrait-of-a-young-woman-botticelli": {
    kunye: [
      ["Sanatçı", "Sandro Botticelli"],
      ["Eser adı", "İdealize Edilmiş Kadın Portresi"],
      ["Yıl", "y. 1480–1485"],
      ["Teknik", "Kavak pano üzerine karışık teknik, 81,3 × 54 cm"],
      ["Koleksiyon", "Städel Museum, Frankfurt"],
    ],
    paragraphs: [
      "Bu, Sandro Botticelli'nin 1480–1485 dolaylarında yaptığı kadın portresi. Kavak pano üzerine karışık teknikle boyandı, 81,3 × 54 cm ölçüsünde. 1849'dan beri Frankfurt'taki Städel Museum'da; müze onu İdealize Edilmiş Kadın Portresi adıyla ve Nympha olarak Simonetta Vespucci alt başlığıyla sergiliyor.",
      "Simonetta Vespucci 1453 dolaylarında Cenova Cumhuriyeti'nde doğdu, 1469'da Marco Vespucci ile evlenip Floransa'ya geldi. 1475'teki mızrak turnuvasında Giuliano de' Medici, Botticelli'nin onu Pallas Athena olarak resmettiği bir sancak taşıdı ve onu güzellik kraliçesi ilan etti. Simonetta ertesi yıl, Nisan 1476'da, 22 yaşında öldü.",
      "Tablo onun ölümünden yıllar sonra yapıldı. Müzeye göre bu, bire bir benzerlik arayan bir portre sayılmaz: bir su perisi kılığında gösterilen ideal bir güzelliktir. Modelin Simonetta olduğunu ilk öne süren sanat tarihçisi Aby Warburg'du. Ernst Gombrich ise bu tür özdeşleştirmeleri romantik bir efsane saydı. Bazı uzmanlar tabloyu Jacopo da Sellaio'ya verir.",
      "Kadının boynundaki madalyon gerçek bir nesnenin kopyası: Lorenzo de' Medici'nin koleksiyonundaki, Apollon ile Marsyas'ı gösteren ve Nero'nun Mührü diye bilinen antik akik taşın ters çevrilmiş hali.",
    ],
    pairs: ["lady-with-an-ermine", "girl-with-a-pearl-earring"],
  },
  "point-breeze-bonaparte": {
    kunye: [
      ["Sanatçı", "Charles B. Lawrence'a atfedilir"],
      ["Yıl", "y. 1817–1820"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "68,6 × 92,7 cm"],
      ["Koleksiyon", "Art Institute of Chicago"],
    ],
    paragraphs: [
      "Bu, Napolyon'un ağabeyi Joseph Bonaparte'ın New Jersey'deki malikânesini gösteren bir yağlıboya manzara. Tam adı Point Breeze, the Estate of Joseph Napoleon Bonaparte at Bordentown, New Jersey. Bordentown yakınlarında doğan ve Philadelphia'da çalışan ressam Charles B. Lawrence'a atfediliyor, 1817–1820 arasına tarihleniyor. Tuval 68,6 × 92,7 cm ve Art Institute of Chicago koleksiyonunda.",
      "Joseph Bonaparte, Waterloo yenilgisinden sonra Avrupa'dan ayrıldı ve 1816'da Bordentown'daki araziyi Amerikalı diplomat Stephen Sayre'den satın aldı. Mülkü zamanla 1.800 akrı, yani yaklaşık 730 hektarı aştı. 1819'da biten ilk köşk o sırada Amerika Birleşik Devletleri'ndeki en büyük konuttu. 4 Ocak 1820'de yandı; komşular ve hizmetliler eşyaların ve kitapların çoğunu kurtardı. Yerine daha büyüğü yapıldı.",
      "Evde Flaman ve İtalyan ustalardan 150'den fazla tablo ile 8.000 ciltlik bir kütüphane vardı. Bonaparte, resim koleksiyonunu görmeye gelen konukları burada ağırlardı. 1839'da Avrupa'ya döndü ve bir daha gelmedi; 1844'te Floransa'da öldü. Torunu Joseph Lucien Bonaparte malikâneyi ve içindekilerin çoğunu 1847'de açık artırmayla sattı.",
      "1850'ye gelindiğinde yeni sahibi ana evi yıktırmıştı. Arazi 1977'de ABD Ulusal Tarihi Yerler Sicili'ne alındı. Kalan bölümünü 2020'lerin başında Bordentown belediyesi, bir arazi koruma vakfı ve New Jersey eyaleti birlikte satın aldı; bugün büyük kısmı yürüyüş yollarıyla halka açık.",
    ],
    pairs: ["landscape-with-a-calm", "wooded-landscape-hobbema"],
  },
  "playtime-tati": {
    kunye: [
      ["Film", "Playtime"],
      ["Yönetmen", "Jacques Tati"],
      ["Yıl", "1967"],
      ["Format", "70 mm"],
      ["Tür", "Çağdaş illüstrasyon, alternatif film afişi"],
    ],
    paragraphs: [
      "Bu, Jacques Tati'nin 1967 tarihli Playtime filmi için çizilmiş çağdaş bir afiş. Sağdaki pipolu, şemsiyeli adam Tati'nin kendi oynadığı Monsieur Hulot; durduğu yer filmdeki modern ofis binalarından biri.",
      "Playtime, bir grup Amerikalı turisti ve Hulot'yu modern bir Paris'te tek bir gün boyunca izler. Altı bölümden oluşur: havalimanı, ofisler, ticaret fuarı, apartmanlar, Royal Garden restoranı ve arabaların döndüğü kavşak. Tati filmi 70 mm çekti; arka plandaki oyuncuların da seçilebilmesini istiyordu ve dikkati yakın planla yönlendirmek yerine sesi kullandı. Genç Amerikalı turist Barbara'yı Barbara Dennek oynadı, kadronun çoğu profesyonel oyuncu olmayanlardan kuruldu.",
      "Film için dev bir set kuruldu. Yaklaşık yüz işçinin çalıştığı setin kendi elektrik santrali vardı; bazı bina cepheleri dev fotoğraflardı. Çekimler bütçe krizleri ve fırtına hasarı yüzünden yaklaşık üç yıla yayıldı. 17 milyon frank olduğu söylenen bütçe aşıldı, Tati büyük borçlara girdi.",
      "Playtime Fransa'da 16 Aralık 1967'de gösterime girdi ve gişede tutmadı; borçlar sonunda Tati'yi iflasa götürdü. Sonraki yıllarda yeniden değerlendirildi: Sight and Sound dergisinin 2022'deki eleştirmenler anketinde 23. sırada yer aldı.",
    ],
    pairs: ["jour-de-fete", "jules-and-jim"],
  },
  "pink-flamingo-audubon": {
    kunye: [
      ["Sanatçı", "John James Audubon"],
      ["Eser adı", "American Flamingo, levha 431"],
      ["Yıl", "1838"],
      ["Gravür", "Robert Havell"],
      ["Kitap", "The Birds of America (1827–1838)"],
    ],
    paragraphs: [
      "Bu, John James Audubon'un The Birds of America kitabının 431 numaralı levhası: American Flamingo, yani Amerikan flamingosu (Phoenicopterus ruber). Levhayı 1838'de Londra'da Robert Havell kazıdı, bastı ve renklendirdi; sağ alt köşedeki yazı da bunu söylüyor. Kitabın son fasikülünde yer aldı.",
      "The Birds of America 1827 ile 1838 arasında, beşer levhalık takımlar halinde yayımlandı ve elle boyanmış 435 levhadan oluşuyor. Audubon kuşları gerçek boyutlarında göstermek istediği için kitap yaklaşık 100 × 72 cm'lik yapraklara basıldı. Flamingo bu kâğıda bile sığmadı; Audubon bu yüzden kuşu boynunu yere eğmiş halde çizdi.",
      "Audubon flamingoyu ilk kez 7 Mayıs 1832'de, Florida'nın güneydoğu kıyısındaki Indian Key'den yelken açarken bir sürü halinde gördü. Ancak ne kendisi bir kuş vurabildi ne de arkadaşlarından istediği örnekler geldi. Sonunda Küba'dan gönderilen derilerle, 1838 yazında Londra'da suluboyasını yaptı. O suluboya bugün New-York Historical Society'de. Arka plandaki küçük flamingoları gravür aşamasında Havell'in eklediği düşünülüyor.",
      "Kitabın bilinen 120 tam takımı var. Bunlardan biri 6 Aralık 2010'da Londra'da Sotheby's'te 7.321.250 sterline satıldı; o tarihte basılı bir kitap için müzayede rekoruydu.",
    ],
    pairs: ["long-tailed-african-roller", "abigail-currier"],
  },
  "the-harvesters-bruegel": {
    kunye: [
      ["Sanatçı", "Yaşlı Pieter Bruegel"],
      ["Yıl", "1565"],
      ["Teknik", "Meşe pano üzerine yağlıboya"],
      ["Özgün boyut", "119 × 162 cm"],
      ["Koleksiyon", "Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "The Harvesters, Yaşlı Pieter Bruegel'in 1565'te meşe pano üzerine yaptığı yağlıboya tablo. New York'taki Metropolitan Museum of Art'ta; müze onu 1919'da Rogers Fonu ile satın aldı.",
      "Tablo tek başına tasarlanmadı. Anversli tüccar ve bankacı Niclaes Jongelinck, Bruegel'e yılın zamanlarını gösteren altı panoluk bir dizi ısmarladı. Hasatçılar bu dizide yaz sonunu karşılar. Altı panodan beşi bugüne ulaştı: Kasvetli Gün, Sürünün Dönüşü ve Karda Avcılar Viyana'daki Kunsthistorisches Museum'da, Saman Hasadı Prag'daki Lobkowicz Sarayı'nda, Hasatçılar New York'ta. Altıncı pano kayıp.",
      "1594'te Anvers Belediye Meclisi panoyu 1.400 florine satın aldı ve Felemenk valisi Arşidük Ernst'e armağan etti. Tablo böylece Habsburgların eline geçti ve 1809'a kadar Viyana'daki imparatorluk koleksiyonunda kaldı. O yıl Kont Antoine-François Andréossy'ye geçti; 1816'da Paris'te satışa çıkarıldı.",
      "Metropolitan Museum bu tabloyu Batı sanatı tarihinde bir dönüm noktası ve ilk modern manzara olarak tanımlar. Müzeye göre 1919'da ödenen fiyatın düşük olmasının bir nedeni, Birinci Dünya Savaşı sırasında sanat piyasasının neredeyse çökmüş olmasıydı.",
    ],
    pairs: ["hunters-in-the-snow", "wooded-landscape-hobbema"],
  },
  "a-nymph-surprised": {
    kunye: [
      ["Eser adı", "A Nymph Surprised"],
      ["Heykeltıraş", "Edgar George Papworth Jr."],
      ["Gravür", "Edwin Roffe"],
      ["Teknik", "Noktalama (stipple) gravür"],
      ["Yayın", "The Art Journal, Londra"],
    ],
    paragraphs: [
      "Bu, İngiliz heykeltıraş Edgar George Papworth Jr.'ın A Nymph Surprised adlı heykelinin gravürü; başlık, beklenmedik bir anda yakalanmış bir peri anlamına geliyor. Levhayı Edwin Roffe kazıdı. Alttaki yazılar da bunu söylüyor: heykel E. G. Papworth Jun.'a, gravür E. Roffe'a ait ve baskı Londra'da yayımlandı.",
      "Gravür, Londra'da çıkan The Art Journal dergisi için yapıldı. Dergi dönemin heykellerini okurlarına bu tür tam sayfa gravürlerle tanıtıyordu ve Roffe bu dizide pek çok heykel kazıdı. Teknik noktalama gravür: tonlar, levhaya açılan küçük noktaların sıklığıyla elde edilir.",
      "Papworth 25 Haziran 1832'de Londra'da, Marylebone'da doğdu. Babası Edgar George Papworth Sr. de heykeltıraştı; annesi, heykeltıraş Edward Hodges Baily'nin kızıydı. 1852 ile 1882 arasında Royal Academy'de elliden fazla portre büstü sergiledi. Sonraki yıllarda işleri gözden düştü; 1901'de hazırlanan bir İngiliz heykeltıraşlar listesinde adı geçmedi.",
    ],
    pairs: ["landscape-with-a-nymph-and-satyr", "portrait-of-auguste-rodin"],
  },
  "nina-simone-apollo-theatre": {
    kunye: [
      ["Konu", "Nina Simone"],
      ["Yer", "Apollo Theatre, Harlem, New York"],
      ["Posterdeki tarih", "19 Haziran 1961"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, Nina Simone'a ve Harlem'deki Apollo Theatre'a adanmış bir portre afişi. Üzerinde 19 Haziran 1961 tarihi ve tiyatronun adresi yazıyor, ama dönemin özgün konser afişi olduğunu gösteren bir kayıt yok; yakın tarihli bir saygı tasarımı. Sağ üstteki I Got My Life yazısı, Simone'un 1968'de kaydettiği Ain't Got No, I Got Life'ı hatırlatıyor.",
      "Nina Simone 21 Şubat 1933'te Kuzey Karolina'nın Tryon kasabasında Eunice Kathleen Waymon adıyla doğdu. Klasik piyanist olmak istiyordu; Curtis Enstitüsü'ne kabul edilmedi. Sahne adını 1954'te aldı: Nina bir sevgilisinin taktığı lakaptı, Simone ise oyuncu Simone Signoret'den geliyordu. İlk albümü Little Girl Blue Şubat 1959'da çıktı; I Loves You, Porgy yorumu Billboard listesinde 18. sıraya yükseldi.",
      "1961, Simone'un New York sahnelerinde adını yerleştirdiği yıllardan. Biyografisine göre o yılın şubat ayında Apollo'da bir hafta boyunca programın baş ismiydi ve bu, oradaki ikinci programıydı. Aynı yıl Forbidden Fruit albümü çıktı, aralık ayında Andrew Stroud ile evlendi. 21 Nisan 2003'te Fransa'da, Carry-le-Rouet'deki evinde öldü.",
      "Apollo, 125. Sokak'ta, Yedinci ve Sekizinci caddeler arasında duruyor. 1914'te siyah seyircinin alınmadığı bir burlesk tiyatrosu olarak açıldı. 26 Ocak 1934'te Apollo adıyla ve Harlem'in siyah seyircisine dönük bir programla yeniden açıldı. 1983'te New York'un tescilli yapıları arasına girdi.",
    ],
    pairs: ["miles-davis-master-of-jazz", "new-york-fly-twa"],
  },
  "nighthawks": {
    kunye: [
      ["Sanatçı", "Edward Hopper"],
      ["Yıl", "1942"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "84,1 × 152,4 cm"],
      ["Koleksiyon", "Art Institute of Chicago"],
    ],
    paragraphs: [
      "Bu, Edward Hopper'ın 1942'de yaptığı yağlıboya tablo. Tuval 84,1 × 152,4 cm ve Art Institute of Chicago'da. Hopper çiftinin tuttuğu deftere göre 21 Ocak 1942'de tamamlandı.",
      "Hopper resmin, New York'ta Greenwich Avenue üzerinde iki sokağın kesiştiği yerdeki bir lokantadan çıktığını söyledi; sahneyi sadeleştirdiğini ve lokantayı büyüttüğünü de ekledi. Greenwich Village'daki o lokanta sonradan yıkıldı. Tezgâhtaki iki erkek için ressam aynaya bakarak kendisi poz verdi, kadın için eşi Jo.",
      "Adın izi de Jo'nun yazdıklarında. Ocak 1942 tarihli bir mektubunda Night Hawks'ın resim için iyi bir ad olacağını söylüyor; notlarına bakılırsa ad, tezgâhtaki adamın gagayı andıran burnuna gönderme olabilir. Jo aynı notlarda lokantanın üstündeki koyu tabelayı da kaydetmiş: tanesi 5 sentlik Phillies puroları.",
      "Tablo bitişinden dört ay kadar sonra, 13 Mayıs 1942'de 3.000 dolara Art Institute of Chicago'ya satıldı. Müzenin müdürü Daniel Catton Rich onu New York'ta Rehn galerisinde görmüş ve alımı kendisi ayarlamıştı. Hopper resmi özellikle yalnız bulmadığını, ama belki farkında olmadan büyük bir şehrin yalnızlığını resmettiğini söyledi.",
    ],
    pairs: ["early-sunday-morning", "chop-suey-hopper"],
  },
  "new-york-fly-twa": {
    kunye: [
      ["Sanatçı", "David Klein"],
      ["Havayolu", "Trans World Airlines (TWA)"],
      ["Şehir", "New York"],
      ["Tarih", "y. 1960"],
      ["Teknik", "Litografi"],
    ],
    paragraphs: [
      "Bu, illüstratör David Klein'ın Trans World Airlines için yaptığı New York afişi. Üzerinde yıl yok; 1960 dolaylarına tarihleniyor. Bir kopyası ABD Kongre Kütüphanesi'nde New York, Fly TWA başlığıyla kayıtlı.",
      "Afiş şehrin anıtlarını tek bir kümede topluyor. Kütüphane kaydına göre bunlar Özgürlük Heykeli'nin başı, St. Patrick Katedrali, Empire State Binası, Kolomb Anıtı'nın sütunu, Federal Hall'un önündeki George Washington heykeli ve Brooklyn Köprüsü.",
      "Klein 1918'de Teksas'ın El Paso kentinde doğdu ve Los Angeles'taki Art Center School'da okudu. Savaştan sonra New York'a yerleşti, Broadway gösterilerinin afişlerini çizdi. 1955 ile 1965 arasında TWA için onlarca seyahat afişi yaptı. Times Square'i gösteren 1956 tarihli ilk New York afişi 1957'de Museum of Modern Art koleksiyonuna alındı; Roma afişi 1961'de Amerikan Seyahat Acenteleri Derneği'nin afiş yarışmasını kazandı.",
      "TWA, 1950'lerde ve 1960'larda ABD'nin büyük yolcu havayollarından biriydi; afişleri dünyanın her yerinde havalimanlarına, tren garlarına, seyahat acentelerine ve otellere asılırdı. Klein sonraki yıllarda Amtrak ve Cunard için de çalıştı. 9 Aralık 2005'te New York'ta öldü.",
    ],
    pairs: ["to-new-orleans-braniff", "pan-am-london"],
  },
  "montreux-jazz-festival-2022": {
    kunye: [
      ["Etkinlik", "56. Montreux Jazz Festival"],
      ["Tarih", "1–16 Temmuz 2022"],
      ["Sanatçı", "Camille Walala"],
      ["Teknik", "Dijital kolaj"],
      ["Şehir", "Montreux, İsviçre"],
    ],
    paragraphs: [
      "Bu, 1–16 Temmuz 2022'de düzenlenen 56. Montreux Jazz Festival'in resmi afişi. Fransız sanatçı Camille Walala'nın işi; festival afişi 30 Kasım 2021'de duyurdu.",
      "Walala Londra'da yaşıyor. Bina cephelerine, sokaklara ve iç mekânlara yaptığı büyük ölçekli geometrik işlerle tanınıyor; adını 2015'te Londra'nın Shoreditch semtinde yaptığı Dream Come True Building ile duyurdu. Montreux afişini dijital kolaj olarak hazırladı. Festivalin anlatımına göre siyah beyaz şeritler yer yer piyano tuşlarını çağrıştırıyor. Walala, desen defterlerinden yola çıktığını ve karşıt öğeleri bir müzisyenin parçayı dengelemesi gibi dengelediğini söylüyor.",
      "Montreux Jazz Festival 1967'de Claude Nobs, Géo Voumard ve René Langel tarafından kuruldu. İlk yıl üç gün sürdü ve Montreux Kumarhanesi'nde yapıldı. 1970'lerde blues, soul ve rock'a açıldı; bugün yaklaşık iki hafta sürüyor ve 200 binden fazla kişiyi Cenevre Gölü kıyısına çekiyor.",
      "Afiş geleneği de festival kadar eski: 1967'den beri her yılın afişini İsviçreli ya da uluslararası bir sanatçı yapıyor. Aralarında Jean Tinguely, Keith Haring, Niki de Saint Phalle ve Andy Warhol var. Walala'dan bir önceki, 55. edisyonun afişini Marylou Faure çizmişti.",
    ],
    pairs: ["montreux-jazz-1983", "montreux-jazz-festival-10th"],
  },
  "miro-tokyo-1966": {
    kunye: [
      ["Esin kaynağı", "Joan Miró"],
      ["Anılan sergi", "Joan Miró sergisi, Japonya 1966"],
      ["Yer", "Ulusal Modern Sanat Müzesi, Tokyo"],
      ["Sergi tarihi", "26 Ağustos ile 9 Ekim 1966 arası"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Joan Miró'nun 1966'da Tokyo'daki Ulusal Modern Sanat Müzesi'nde açılan sergisine adanmış çağdaş bir tasarım; serginin 1966'da basılan özgün afişi başka bir iş. Sağdaki Japonca yazı müzenin adı. Üzerindeki 29 Ağustos ve 6 Ekim tarihleri kayıtlarla tam uyuşmuyor: Fundació Joan Miró'nun sergi kataloğu kaydına göre Tokyo ayağı 26 Ağustos'tan 9 Ekim 1966'ya kadar sürdü.",
      "Sergi ardından Kyoto'daki Ulusal Modern Sanat Müzesi'ne gitti ve orada 20 Ekim ile 30 Kasım arasında açık kaldı. Miró bu sergi vesilesiyle ilk kez Japonya'ya gitti; 73 yaşındaydı. Tokyo Metropolitan Sanat Müzesi'nde 1 Mart ile 6 Temmuz 2025 arasında açılan Miró sergisini düzenleyenler, onu 1966'daki Tokyo ve Kyoto sergilerinden sonra Japonya'daki ilk büyük toplu Miró sergisi olarak tanıttı.",
    ],
    pairs: ["joan-miro-1966", "tokyo-1964-kamekura"],
  },
  "miro-paris-1958": {
    kunye: [
      ["Esin kaynağı", "Joan Miró"],
      ["Anılan eser", "À toute épreuve (Paul Éluard'ın şiirleri)"],
      ["Yıl", "1958"],
      ["Baskı atölyesi", "Atelier Lacourière et Frélaut, Paris"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Joan Miró'nun 1958'de yayımlanan resimli kitabı À toute épreuve'e gönderme yapan, sergi afişi biçiminde çağdaş bir tasarım. Üzerindeki bütün yazılar kitabı işaret ediyor: À toute épreuve kitabın adı, Atelier Lacourière et Frélaut kitaptaki baskıları basan Paris atölyesi, Amoureuses, yani Âşık Kadınlar, içindeki şiirlerden biri, 1958 de yayın yılı.",
      "Şiirler Paul Éluard'ın. Metni 1929'da yazdı, 1930'da yayımladı; Amoureuses ilk kez Aralık 1929'da La Révolution surréaliste dergisinde çıkmıştı. Miró'nun resimlediği baskıyı Cenevreli yayıncı Gérald Cramer çıkardı. İş 1948'den 1958'e kadar sürdü ve şairin ölümünden sonra tamamlandı.",
      "Sonuç seksen kadar ağaç baskıdan oluşan bir kitap oldu. Miró kalıpları alışılmış yoldan oymadı: Museum of Modern Art'ın kaydına göre bulduğu tahta parçalarını kontrplak levhaların üzerine dizerek kompozisyonlarını kurdu. Bir bölüm baskıya yırtılıp yapıştırılmış renkli kâğıtlar ekledi. Metni Paris'te Fequet et Baudier bastı. Kitap çok az sayıda basıldı; kaynaklar 106 ile 130 arasında değişen rakamlar veriyor.",
    ],
    pairs: ["miro-galerie-maeght-colour", "miro-tokyo-1966"],
  },
  "miles-davis-master-of-jazz": {
    kunye: [
      ["Konu", "Miles Davis"],
      ["Tasarımcı", "Maurice Woods"],
      ["Eser adı", "Miles Davis: Master of Jazz"],
      ["Tür", "Tasarım afişi"],
    ],
    paragraphs: [
      "Bu, tasarımcı Maurice Woods'un Miles Davis: Master of Jazz adlı afişi. Bir konser ya da albüm duyurusu için yapılmadı; Woods'un kendi yayımladığı Envisioning Blackness in American Graphic Design kitabındaki afiş dizisinin parçası.",
      "Woods bu çalışmayı Washington Üniversitesi'nde yüksek lisans yaparken yazdı. Sorduğu soru şuydu: siyah kimliği ortak biçimde taşıyan, herkesin paylaşabileceği bir görsel dil kurulabilir mi? Dizideki afişler bu soruya verilmiş denemeler. Afiş, Amerikan grafik tasarım derneği AIGA'nın, alanda az temsil edilen tasarımcıların işlerini ve hikâyelerini toplayan Design Journeys arşivinde 2008'de yayımlandı.",
      "Başlığın altındaki ince satır afişin tezini söylüyor: Davis caz tarihinin en önemli isimlerinden biri ve müziği, siyah hayatın deneyimlerini ve mücadelesini yansıtan bir anlatım biçimi.",
      "Miles Davis 26 Mayıs 1926'da Illinois'in Alton kentinde doğdu. 1944'te Juilliard'a yazıldı, ertesi yıl bıraktı. 1949 ve 1950'de kaydedilen Birth of the Cool, 1959'da çıkan Kind of Blue ve 1970 tarihli Bitches Brew, cazın üç ayrı dönemine damga vuran albümleri. 28 Eylül 1991'de Kaliforniya'nın Santa Monica kentinde öldü; 2006'da Rock and Roll Hall of Fame'e alındı.",
    ],
    pairs: ["miles-davis-quintet-1967", "nina-simone-apollo-theatre"],
  },
  "miles-davis-quintet-1967": {
    kunye: [
      ["Etkinlik", "SWF Jazz Session, Miles Davis Quintet"],
      ["Tarih", "7 Kasım 1967"],
      ["Yer", "Stadthalle, Karlsruhe"],
      ["Kadro", "Davis, Shorter, Hancock, Carter, Williams"],
    ],
    paragraphs: [
      "Bu, Miles Davis Quintet'in 7 Kasım 1967 Salı akşamı Karlsruhe'deki Stadthalle'de verdiği konserin afişi. Konser, Batı Almanya'nın güneybatısındaki yayın kurumu Südwestfunk'un (SWF) televizyon için çektiği halka açık bir caz gecesiydi. Afişte düzenleyici olarak R. Schulte-Bahrenberg, sunucu olarak Joachim-Ernst Berendt yazıyor.",
      "Sahnedeki kadro, caz tarihinde Davis'in ikinci büyük beşlisi diye anılıyor: trompette Miles Davis, tenor saksofonda Wayne Shorter, piyanoda Herbie Hancock, basta Ron Carter, davulda Tony Williams. Hancock, Carter ve Williams 1963'te, Shorter 1964'ün sonunda gruba katıldı. E.S.P., Miles Smiles, Sorcerer ve Nefertiti bu kadronun albümleri.",
      "Karlsruhe, George Wein'in düzenlediği Newport Jazz Festival in Europe turnesinin duraklarından biriydi; beşli bir gece önce Paris'te çalmıştı. Afişteki Jazz, gehört und gesehen, yani duyulan ve görülen caz, SWF'nin 1955'te başlattığı televizyon dizisinin adı. Diziyi tasarlayan Berendt, 1950'den 1987'ye kadar kurumun caz bölümünü yönetti.",
      "Konserin görüntüleri bugün de izlenebiliyor. SWF'nin çekimi, 2011'de Columbia/Legacy etiketiyle yayımlanan Live in Europe 1967: The Bootleg Series Vol. 1 kutusundaki DVD'de yer alıyor. Agitation, Footprints, I Fall in Love Too Easily ve Gingerbread Boy o gece çalınan parçalardan.",
    ],
    pairs: ["miles-davis-master-of-jazz", "jazz-jamboree-1972"],
  },
  "metropolitan-for-july": {
    kunye: [
      ["Sanatçı", "Edward Penfield"],
      ["Eser adı", "Metropolitan for July"],
      ["Yıl", "1905 veya sonrası"],
      ["Özgün boyut", "53 × 36 cm"],
      ["Koleksiyon", "Library of Congress"],
    ],
    paragraphs: [
      "Bu, New York'ta çıkan aylık Metropolitan dergisinin bir temmuz sayısını duyuran afiş. Çizim Edward Penfield'in; Library of Congress baskıyı 1900 ile 1910 arasına tarihliyor. Resimde iki atlı bir arabanın koltuğunda oturan ve omzunun üzerinden geriye bakan bir kadın var.",
      "Alttaki satırlar sayının içindekileri duyuruyor: Meksika üzerine bir yazı, safkan atlar ve Belmont Park, H. G. Wells'in Man of the Future başlıklı yazısı; toplam 7 öykü, 150 resim ve 7 makale. Belmont Park, New York'un hemen doğusundaki at yarışı pisti. August Belmont Jr. ile William Collins Whitney'nin öncülüğünde yapıldı ve 4 Mayıs 1905'te açıldı. Buna göre sayı 1905'ten önce çıkmış olamaz.",
      "Metropolitan 1895'ten 1925'e kadar yayımlandı. 1902'de Harper & Brothers'ın başkanı George Harvey tarafından satın alındı; Harvey derginin asıl konusunun New York'un şehir hayatı olması gerektiğini söyledi ve editörlüğe John Kendrick Bangs'i getirdi. Dergi sonraki yıllarda John Reed'i Meksika Devrimi'ni izlemeye gönderdi, 1914'te de eski başkan Theodore Roosevelt'i editörleri arasına kattı.",
      "Penfield 1866'da Brooklyn'de doğdu. 1891 ile 1901 arasında Harper's yayınlarının sanat yönetmenliğini yaptı ve derginin aylık afişleriyle tanındı; Amerikan afişinin babası sayılır. 1925'te öldü.",
    ],
    pairs: ["man-and-woman-sending-letter", "bicycle-road-maps"],
  },
  "matisse-jazz-1947": {
    kunye: [
      ["Sanatçı", "Henri Matisse"],
      ["Etkinlik", "Jazz sergisi, Pierre Berès"],
      ["Şehir", "Paris"],
      ["Tarih", "3–20 Aralık 1947"],
      ["Yayıncı", "Tériade"],
    ],
    paragraphs: [
      "Bu, Henri Matisse'in Jazz adlı kitabı için Paris'te açılan serginin afişi. Üzerindeki yazıya göre sergi, yayıncı Tériade'ın kitabı için Pierre Berès'in Avenue de Friedland 14 numaradaki galerisinde yapıldı. Sergi 3 Aralık'tan 20 Aralık 1947'ye kadar sürdü; en altta Paris'teki Mourlot atölyesinin adı okunuyor.",
      "Jazz'ın yirmi renkli levhası, Matisse'in guajla boyanmış kâğıtlardan kesip yapıştırdığı kompozisyonlardan basıldı. Ressam bu kâğıt kesmelere 1943'te başladı; 1941'de geçirdiği ameliyatın ardından yatağa bağlı kalmış ve boyalı kâğıtla çalışmaya yönelmişti. Levhaların arasına 1946 ve 1947'de kendi el yazısıyla yazdığı notlar girdi.",
      "Kitabın basımı 30 Eylül 1947'de tamamlandı: 250 nüsha ve satış dışı 20 nüsha. Levhaları Edmond Vairel pochoir tekniğiyle, yani guajı şablonlardan geçirerek bastı; metin sayfaları ve kapak Draeger Frères'in işi. Adı başta Cirque, yani Sirk olacaktı. Jazz adını Tériade önerdi; Matisse bu adı resim ile müzikteki doğaçlama arasında kurduğu bağ yüzünden benimsedi.",
      "Motiflerin çoğu sirkten gelir: Le Clown, Monsieur Loyal, kılıç yutan ve bıçak atan adamlar. Icare ve Le Cœur de bu kitabın levhaları. Ressamın Tahiti yolculuğundan izler de var; üç levha Lagon adını taşıyor.",
    ],
    pairs: ["matisse-the-heart", "matisse-berggruen-1953"],
  },
  "matisse-berggruen-1953": {
    kunye: [
      ["Sanatçı", "Henri Matisse"],
      ["Sergi", "Papiers découpés, Berggruen & Cie"],
      ["Şehir", "Paris"],
      ["Sergi tarihi", "27 Şubat ile 28 Mart 1953 arası"],
      ["Posterdeki eser", "Nu bleu II (Mavi Nü II), 1952"],
    ],
    paragraphs: [
      "Bu poster, Henri Matisse'in 1953'te Paris'teki Berggruen & Cie galerisinde açılan Papiers découpés, yani Kâğıt Kesmeler sergisine gönderme yapıyor. Alttaki adres ve tarih serginin kendi afişinden alınmış: Rue de l'Université 70, 27 Şubat ile 28 Mart 1953 arası. Ortadaki figür Matisse'in 1952 tarihli Nu bleu II, yani Mavi Nü II adlı işi; burada siyah basılmış.",
      "Galerinin sahibi Heinz Berggruen o yıllarda genç bir sanat tüccarıydı. Matisse'in guajla boyadığı kâğıtları makasla kesip yapıştırarak yaptığı işler ilk kez bu sergide tek başına gösterildi. Serginin özgün afişi Paris'te Mourlot atölyesinde renkli litografi olarak basıldı; üzerinde Matisse'in 1952 imzalı başka bir kesme kompozisyonu vardı.",
      "Nu bleu II, Matisse'in 1952'de yaptığı dört mavi nüden biri. Dördünde de aynı poz var: bacaklar birbirine dolanmış, bir kol ensenin arkasında. Ressam o yıl 82 yaşındaydı; geçirdiği ameliyattan sonra hareketi kısıtlanmıştı ve resmi makasla yapıyordu. Özgün iş guajla boyanıp kesilmiş ve yapıştırılmış kâğıtlardan oluşuyor, 103,8 × 86 cm ölçüsünde. 1984'ten beri Paris'te Centre Pompidou koleksiyonunda.",
    ],
    pairs: ["blue-nude-ii", "matisse-the-heart"],
  },
  "matisse-the-heart": {
    kunye: [
      ["Sanatçı", "Henri Matisse"],
      ["Motif", "Le Cœur (Kalp), Jazz'ın VII. levhası"],
      ["Kitap", "Jazz, Tériade, 1947"],
      ["Posterdeki yazı", "Berggruen & Cie, Paris, 1953"],
      ["Tür", "Sergi afişi düzeninde poster"],
    ],
    paragraphs: [
      "Bu poster, Henri Matisse'in Jazz kitabındaki Le Cœur, yani Kalp adlı levhadan gelen kalp biçimini bir galeri afişinin düzenine yerleştiriyor. Altındaki yazı gerçek bir sergiyi anıyor: Paris'teki Berggruen & Cie galerisinin 27 Şubat ile 28 Mart 1953 arasında açtığı Matisse sergisi.",
      "O serginin adı Papiers découpés, yani Kâğıt Kesmeler'di. Mourlot atölyesinin bastığı özgün afişte Matisse'in 1952 imzalı, yaprak biçimli bir kâğıt kesmesi vardı. Elindeki poster, o afişin yazısını Jazz'daki kalple birleştiren yeni bir tasarım.",
      "Le Cœur, Jazz'ın yirmi levhasından yedincisi. Matisse kitabın kâğıt kesmelerine 1943'te başladı; Tériade kitabı 1947'de 250 nüsha olarak yayımladı. Levhalar, guajın şablonlardan geçirildiği pochoir tekniğiyle basıldı. Kitabın adı başta Cirque, yani Sirk olacaktı. Motiflerin çoğu sirkten gelir; aşk, ölüm ve kader de kitabın konuları arasında.",
      "Heinz Berggruen ilk galerisini 1947'de Paris'te açtı ve birkaç yıl sonra Rue de l'Université 70 numaraya taşıdı; otuz yıla yakın orada çalıştı. Matisse'in kâğıt kesmelerini ilk sergileyen galericinin o olduğu belirtilir.",
    ],
    pairs: ["matisse-berggruen-1953", "matisse-jazz-1947"],
  },
  "man-riding-bicycle-penfield": {
    kunye: [
      ["Sanatçı", "Edward Penfield"],
      ["Eser adı", "Harper's October"],
      ["Yıl", "1894"],
      ["Özgün boyut", "45 × 34 cm"],
      ["Koleksiyon", "Library of Congress"],
    ],
    paragraphs: [
      "Bu, Edward Penfield'in Harper's dergisinin Ekim 1894 sayısı için yaptığı afiş. Özgün baskıda derginin adı ve ay da yer alır; buradaki görsel yalnızca resmi gösteriyor. Pipolu bisikletçinin ceket cebinden çıkan turuncu kapaklı şey, derginin bir sayısı.",
      "Afiş, bisikletin en gözde olduğu yıllarda yapıldı. Havalı lastiğin 1888'de icadından sonra bisiklet moda bir spora dönüştü; 1890'lar bisiklet patlaması yılları olarak anılır. Penfield bir yıl sonra aynı yayınevi için, bisikletçilere yol haritaları duyuran Bicycle Road Maps afişini de çizdi.",
      "Harper's 1893'ten itibaren her sayısı için ayrı bir afiş bastırdı; hepsini derginin sanat yönetmeni Penfield çizdi ve seri yedi yılı aşkın sürdü. Penfield 1866'da Brooklyn'de doğdu, New York'taki Art Students League'de okudu ve 1891 ile 1901 arasında Harper's yayınlarının sanat yönetmenliğini yaptı. Amerikan afişinin babası sayılır. 1925'te öldü. Baskının örnekleri Library of Congress, Boston Public Library ve Huntington Library koleksiyonlarında bulunuyor.",
    ],
    pairs: ["bicycle-road-maps", "man-and-woman-sending-letter"],
  },
  "man-and-woman-sending-letter": {
    kunye: [
      ["Sanatçı", "Edward Penfield"],
      ["Eser adı", "Harper's February"],
      ["Yıl", "1895"],
      ["Teknik", "Renkli litografi"],
      ["Özgün boyut", "46 × 32 cm"],
    ],
    paragraphs: [
      "Bu, Edward Penfield'in Harper's dergisinin Şubat 1895 sayısı için yaptığı afiş. Özgün baskının üstünde derginin adı ve ay yazar; buradaki görsel yalnızca resmi gösteriyor. Adam posta kutusuna To My Valentine yazılı bir zarf atıyor, arkasındaki kadının elinde derginin bir sayısı var: şubat afişi Sevgililer Günü'ne göre kurulmuş.",
      "Harper's 1893'ten itibaren her sayısı için ayrı bir afiş bastırdı ve hepsini derginin sanat yönetmeni Penfield çizdi; seri yedi yılı aşkın sürdü. Dergi, bu afişte olduğu gibi serinin başka afişlerinde de resimdeki kişilerin elinde ya da cebinde görünür. Baskının örnekleri Library of Congress, Detroit Institute of Arts ve Huntington Library koleksiyonlarında bulunuyor.",
      "Penfield 2 Haziran 1866'da Brooklyn'de doğdu ve New York'taki Art Students League'de okudu. 1891 ile 1901 arasında Harper's yayınlarının sanat yönetmenliğini yaptı. Amerikan afişinin babası sayılır; ona göre anlaşılması için üzerinde durulması gereken bir tasarım afiş sayılmazdı. Sonraki yıllarında ressam ve yazarların toplandığı New Rochelle'de yaşadı, 8 Şubat 1925'te öldü.",
    ],
    pairs: ["man-riding-bicycle-penfield", "metropolitan-for-july"],
  },
  "madame-de-pompadour-matisse": {
    kunye: [
      ["Sanatçı", "Henri Matisse"],
      ["Yıl", "1951"],
      ["Etkinlik", "École des Arts Décoratifs balosu"],
      ["Yer", "Pavillon de Marsan, Paris"],
      ["Baskı", "Mourlot, taşbaskı"],
    ],
    paragraphs: [
      "Bu, Henri Matisse'in 1951'de Paris'teki bir balo için yaptığı afiş. Daveti üzerindeki el yazısı veriyor: Madame de Pompadour, 20 Kasım 1951 Salı günü saat 22'de Pavillon de Marsan'da konuklarını kabul ediyor. Sol altta H. Matisse 51 imzası var.",
      "Balo, Paris'teki dekoratif sanatlar okulu École des Arts Décoratifs'in yıllık balosuydu. Pavillon de Marsan, Louvre Sarayı'nın bir kanadı; Musée des Arts Décoratifs 1905'te burada açıldı. Afişi Paris'teki Mourlot atölyesi taşbaskı olarak bastı. Matisse'in 1940'ların sonunda ve 1950'lerde yaptığı öteki afişler de aynı atölyeden çıktı.",
      "Davetin sahibi olarak adı geçen Madame de Pompadour, 1721'de Paris'te doğan Jeanne Antoinette Poisson. XV. Louis'nin gözdesiydi ve 1764'teki ölümüne kadar sarayda etkili oldu. Sanatın ve mimarlığın büyük bir hamisiydi: ressam François Boucher'yi destekledi, Sèvres porselen fabrikasının kurulmasına yardım etti.",
      "Afiş, Matisse'in son yıllarındaki kâğıt kesmelerin diliyle hazırlandı. Ressam 1941'de geçirdiği ameliyatın ardından yatağa bağlı kalmış ve boyalı kâğıtları kesip yapıştırarak çalışmaya yönelmişti.",
    ],
    pairs: ["matisse-jazz-1947", "matisse-berggruen-1953"],
  },
  "lychees-ding-fuzhi": {
    kunye: [
      ["Sanatçı", "Ding Fuzhi"],
      ["Yıl", "1941"],
      ["Teknik", "Şaplı kâğıt üzerine mürekkep ve renk; yelpaze yüzü"],
      ["Özgün boyut", "19,7 × 55,9 cm"],
      ["Koleksiyon", "Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "Bu, Çinli sanatçı Ding Fuzhi'nin 1941'de bir katlanır yelpazenin yüzüne yaptığı liçi resmi. Şaplı kâğıt üzerine mürekkep ve renkle çalışılmış, sonradan albüm yaprağı olarak düzenlenmiş; ölçüsü 19,7 × 55,9 cm. New York'taki Metropolitan Museum of Art koleksiyonunda; müzeye 1986'da Robert Hatfield Ellsworth'ün bağışıyla girdi.",
      "Müzenin notuna göre Ding bu resmi, güneyde yolculuk eden bir dostundan liçi gelmesine sevinerek yaptı. Soldaki şiir Shou Xi'nin; bir Tang dönemi hikâyesini anıyor: İmparator Xuanzong, gözdesi Yang Guifei taze liçi yiyebilsin diye saray ulaklarını Kanton'dan başkent Chang'an'a koştururdu.",
      "Ding Fuzhi 1879'da Hangzhou'da doğdu. Köklü bir ailenin kitap koleksiyonculuğu geleneğinden geliyordu ve asıl olarak mühür oymacılığıyla tanındı. 1904'te Hangzhou'da Xiling Mühür Sanatı Derneği'ni kuran dört kişiden biriydi. Resmi ara sıra yapardı. Yazılarında, Shang hanedanı döneminin kehanet kemiklerindeki yazıdan uyarladığı karakterleri kullandı; bu, Çincenin bilinen en eski yazı biçimi. Ölüm yılı kaynaklarda 1946 ya da 1949 olarak geçiyor.",
    ],
    pairs: ["fruit-ding-fuzhi", "dish-of-iced-summer-fruit"],
  },
  "lovemaking-schiele": {
    kunye: [
      ["Sanatçı", "Egon Schiele"],
      ["Eser adı", "Liebesakt (Lovemaking)"],
      ["Yıl", "1915"],
      ["Teknik", "Kâğıt üzerine kurşunkalem ve guaj"],
      ["Koleksiyon", "Leopold Museum, Viyana"],
    ],
    paragraphs: [
      "Bu, Egon Schiele'nin 1915 tarihli Liebesakt adlı çizimi; İngilizcede Lovemaking adıyla da anılır. Kâğıt üzerine kurşunkalem ve guajla yapılmış, 49,6 × 31,7 cm ölçüsünde. Viyana'daki Leopold Museum'un koleksiyonunda; kâğıdın üzerinde ressamın imzası ve 1915 tarihi var.",
      "Müze kaydı figürlerin kim olduğunu söylemiyor, onları yalnızca sevgili bir çift olarak tanımlıyor. 1915, Schiele'nin hayatının değiştiği yıl: haziranda Edith Harms'la evlendi ve birkaç gün sonra askere alındı. Askerlik ona az zaman bıraktı; bu dönemde ürettiklerinin çoğu çizim oldu.",
      "Çizim, ressamın 1918'deki ölümünden sonra terekesinde kaldı. 1919'da Arthur Stemmer'e geçti ve Stemmer'in önce Viyana'da, sonra Londra'da bulunan koleksiyonunda 1954'e kadar durdu. 1956'da Viyanalı koleksiyoncu Rudolf Leopold aldı. Leopold'un topladığı eserler 1994'te Leopold Museum özel vakfına devredildi ve çizim müzenin oldu.",
      "Schiele 1890'da Tulln'da doğdu, 1918'de Viyana'da 28 yaşında öldü. Öldüğü yıl, 49. Viyana Secession sergisinin ana salonunda elli işi birden gösterilmişti.",
    ],
    pairs: ["seated-couple-schiele", "schieles-wife-with-nephew"],
  },
  "love-of-winter-bellows": {
    kunye: [
      ["Sanatçı", "George Bellows"],
      ["Yıl", "1914"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Art Institute of Chicago"],
      ["Özgün boyut", "81,6 × 101,6 cm"],
    ],
    paragraphs: [
      "Love of Winter, yani Kış Sevgisi, George Bellows'un 1914'te yaptığı yağlıboya tablo. 81,6 × 101,6 cm ölçüsündeki tuval Art Institute of Chicago'da.",
      "Bellows Ocak 1914'te bir arkadaşına yazdığı mektupta o kış hiç kar yağmadığından yakınıyor, yılda en az bir kez kar resmi yapması gerektiğini söylüyordu. 13 Şubat'ta New York'u büyük bir kar fırtınası vurdu ve ressam bu tabloyu yaptı. Paten kayanlar ve onları izleyenler farklı yaşlardan ve toplumsal sınıflardan insanlar. Müze bunu, 20. yüzyıl başında New York'un halka açık parklarını dolduran karışık kalabalığın yansıması olarak okuyor.",
      "Tablo yapıldığı yıl el değiştirdi. Friends of American Art adlı destekçi grubu resmi ressamdan satın aldı ve 1914'te Art Institute of Chicago'ya verdi. Aynı yılın 10 Aralık'ında müzede açılan Bellows sergisinde gösterildi.",
      "Kar, Bellows'un sık döndüğü bir konuydu: 1907 ile 1915 arasında New York'ta bir dizi kış manzarası yaptı. 1882'de Ohio'da doğan ressam New York'ta Robert Henri'nin öğrencisi olmuştu. Tablo 2012–2013'te Washington, New York ve Londra'yı dolaşan Bellows sergisinde de yer aldı.",
    ],
    pairs: ["stag-at-sharkeys", "hunters-in-the-snow"],
  },
  "long-tailed-african-roller": {
    kunye: [
      ["Eser adı", "Le Rollier à long brins d'Afrique, mâle"],
      ["Ressam", "Jacques Barraband"],
      ["Gravür", "Pérée"],
      ["Kitap", "Levaillant, Oiseaux de paradis et des rolliers"],
      ["Yıl", "1806"],
    ],
    paragraphs: [
      "Bu, Fransız doğa bilimci François Levaillant'ın Histoire naturelle des oiseaux de paradis et des rolliers kitabının 25 numaralı levhası. Alt yazısı Le Rollier à long brins d'Afrique, mâle: uzun telli Afrika gökkuzgunu, erkek. Resmi Jacques Barraband yaptı, levhayı Pérée kazıdı, baskı Paris'te Rousset matbaasında yapıldı; üç ad da alt kenarda yazılı. Levha 1806 tarihli.",
      "Kitap cennet kuşlarını ve gökkuzgunları, ardından tukanları ve barbetleri anlatan iki ciltlik bir eser; Paris'te Denné le jeune ve Perlet yayımladı. Barraband kuşları doldurulmuş örneklerden çalışıyordu ve resimleri 1800'lerin başında yapılanların en doğruları sayılıyordu. Levhalar à la poupée denen yöntemle basıldı: bakır levhanın her bölümü kendi rengiyle ayrı ayrı mürekkeplenir ve kâğıda tek seferde basılır.",
      "Levaillant 1753'te Surinam'da, Paramaribo'da doğdu. 1780'de Ümit Burnu'na gitti, 1784'e kadar Güney Afrika'da üç yolculuk yaptı ve 2.000'den fazla kuş, böcek, memeli ve bitki örneğiyle döndü. Linnaeus'un iki sözcüklü Latince adlandırmasına karşıydı; kuşlara betimleyici Fransızca adlar verdi. Bu levhadaki ad da öyle: brins, kuyruğun iki yanından uzanan ince tüyleri anlatıyor.",
      "Barraband 1767 dolaylarında Aubusson'da doğdu ve Napoléon için de kuş ve çiçek suluboyaları yaptı. 1807'de Lyon'da profesör oldu, 1809'da orada öldü.",
    ],
    pairs: ["pink-flamingo-audubon", "cocos-weddelliana"],
  },
  "the-lobster": {
    kunye: [
      ["Film", "The Lobster"],
      ["Yönetmen", "Yorgos Lanthimos"],
      ["Yıl", "2015"],
      ["Oyuncular", "Colin Farrell, Rachel Weisz"],
      ["Ödül", "Cannes 2015, Jüri Ödülü"],
    ],
    paragraphs: [
      "Bu, Yorgos Lanthimos'un 2015 yapımı The Lobster filmi için tasarlanmış bir afiş. Rachel Weisz ile Colin Farrell'ın yalnızca başları ve elleri görünüyor; her biri, gövdesi boş bırakılmış birine sarılıyor. Fikir, Vasilis Marmatakis'in tasarladığı resmi afişlerden geliyor: orada da oyuncu görünmeyen bir silueti kucaklar.",
      "Eşinden yeni ayrılan David bir otele yerleşir. Buradaki bekârlar 45 gün içinde bir eş bulmak zorundadır; bulamayan bir hayvana dönüştürülür. Kaçanlar ormanda, bu kez aşkın yasak olduğu bir topluluk halinde yaşar. David'i Colin Farrell oynadı; kadroda Rachel Weisz, Léa Seydoux, Ben Whishaw, John C. Reilly ve Olivia Colman da var.",
      "The Lobster, Lanthimos'un İngilizce çektiği ilk uzun metraj. Senaryoyu Efthimis Filippou ile birlikte yazdı. Çekimler 24 Mart ile 9 Mayıs 2014 arasında İrlanda'da yapıldı: şehir sahneleri Dublin'de, otel sahneleri Kerry'de, Sneem yakınlarındaki Parknasilla otelinde çekildi. Film İrlanda, Birleşik Krallık, Yunanistan, Fransa ve Hollanda ortak yapımı.",
      "İlk gösterim 15 Mayıs 2015'te Cannes'da yapıldı ve film Jüri Ödülü'nü aldı. Lanthimos ile Filippou, 89. Akademi Ödülleri'nde En İyi Özgün Senaryo dalında aday gösterildi. Marmatakis, resmi afişin çekimler başlamadan hazırlandığını ve filme kaynak bulmak için kullanıldığını anlatır.",
    ],
    pairs: ["killing-of-a-sacred-deer", "killing-of-a-sacred-deer-alt"],
  },
  "the-little-street-vermeer": {
    kunye: [
      ["Sanatçı", "Johannes Vermeer"],
      ["Yıl", "y. 1658"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "54,3 × 44 cm"],
      ["Koleksiyon", "Rijksmuseum, Amsterdam"],
    ],
    paragraphs: [
      "Het straatje, yani Küçük Sokak, Johannes Vermeer'in 1658 dolaylarında yaptığı yağlıboya resim. Tuval 54,3 × 44 cm ölçüsünde; sol alttaki pencerenin altında I V MEER imzası var. Amsterdam'daki Rijksmuseum'da.",
      "Vermeer'in Delft'i gösteren yalnızca üç resmi biliniyor: bu tablo, Delft Manzarası ve bugün kayıp olan bir ev görünümü. Resimdeki evin yeri uzun süre tartışıldı. 2015'te Frans Grijzenhout, şehrin 1667 tarihli rıhtım vergisi defterinden yola çıkarak adresin Vlamingstraat 40 ve 42 olduğu sonucuna vardı. Buna göre sağdaki ev Vermeer'in dul halası Ariaentgen Claes van der Minne'nindi. Kadın çocuklarını işkembe satarak geçindiriyordu ve evin yanındaki geçit Penspoort, yani İşkembe Kapısı diye biliniyordu.",
      "Tablo 1921'e kadar Amsterdamlı Six ailesinin elindeydi. O yılın nisan ayındaki müzayedede satılmayınca sanayici Henri Deterding resmi 625.000 guldene aldı ve Rijksmuseum'a bağışladı.",
      "Müzenin 2025'te açıkladığı araştırmaya göre Vermeer evin kapısını önce kapalı boyadı, sonra açtı. Bugün eşikte oturan kadın, başta soldaki geçidin girişine yerleştirdiği bir figürün ayna görüntüsü.",
    ],
    pairs: ["girl-with-a-pearl-earring", "street-scene-vrel"],
  },
  "cocos-weddelliana": {
    kunye: [
      ["Bitki", "Cocos weddelliana (bugün Syagrus weddelliana)"],
      ["Çizim", "Pieter De Pannemaeker"],
      ["Yayın", "L'Illustration horticole"],
      ["Yayıncı", "Jean Linden"],
      ["Teknik", "Renkli litografi"],
    ],
    paragraphs: [
      "Bu, Belçika'da yayımlanan bahçecilik dergisi L'Illustration horticole'den bir bitki levhası. Alt yazısındaki ad Cocos weddelliana H. Wendland: Brezilya'ya özgü küçük bir palmiye. Sol alttaki Latince nota göre resmi P. De Pannemaeker, Linden'in bahçesindeki canlı bitkiye bakarak yaptı; sağ altta yayıncı olarak J. Linden'in adı yazıyor.",
      "L'Illustration horticole 1854'te Gent'te, fidanlık sahibi Ambroise Verschaffelt tarafından kuruldu ve 1896'ya kadar aylık olarak çıktı. Avrupa'ya yeni getirilen bitkileri tam sayfa renkli litografilerle tanıtıyor, yanında bitkinin geçmişini ve bakımını anlatıyordu. Pieter De Pannemaeker Gentli bir suluboya ressamıydı ve dönemin botanik yayınlarına 3.000'e yakın resim verdi. Jean Linden (1817–1898) Lüksemburg doğumlu Belçikalı botanikçi ve bahçeciydi; 1835'te çıktığı Brezilya gezisinden sonra orkidelere yöneldi ve Brüksel, Gent ile Paris'te şubeleri olan bir fidanlık kurdu.",
      "Palmiyenin bugünkü bilimsel adı Syagrus weddelliana. İlk tanımlandığında hindistancevizi ile aynı cinse konduğu için Cocos adını taşıyordu; sonra Syagrus'a, ardından Lytocaryum'a aktarıldı ve 2015'te yeniden Syagrus'a alındı. Brezilya'nın Rio de Janeiro eyaletindeki yağmur ormanlarının yerlisi; 50 ile 800 metre arasındaki yüksekliklerde, nemli gölgede yetişir. Boyu çoğunlukla 1,8 metreyi geçmez ve küçük meyveleri hindistancevizine benzer.",
    ],
    pairs: ["long-tailed-african-roller", "round-yellow-fruit"],
  },
  "less-is-more": {
    kunye: [
      ["Posterdeki yazı", "LESS IS MORE"],
      ["Sözün ilk basılı kaynağı", "Robert Browning, Andrea del Sarto (1855)"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu poster tek bir cümleden oluşuyor: Less is more, yani az çoktur. Modern mimarlığın düsturu olarak bilinen sözün yanına üç temel şekil eklenmiş: sarı üçgen, mavi daire, kırmızı kare.",
      "Söz basılı olarak ilk kez İngiliz şair Robert Browning'in 1855 tarihli Andrea del Sarto şiirinde geçer; şiirde konuşan, kusursuz ressam diye anılan Rönesans ustasıdır. Yirminci yüzyılda cümleyi Alman mimar Ludwig Mies van der Rohe benimsedi ve yalın yapı anlayışının özeti olarak kullandı. Bu yüzden söz çoğu zaman, yanlış olarak, onun buluşu sayılır.",
      "Şekiller Bauhaus okuluna gönderme. Wassily Kandinsky 1923'te Weimar'daki Bauhaus'ta bir anket hazırladı ve katılanlardan sarı, kırmızı ve maviyi üçgen, kare ve daireyle eşleştirmelerini istedi. Kandinsky'nin kendi eşleştirmesi posterdekiyle aynıydı: üçgene sarı, kareye kırmızı, daireye mavi.",
    ],
    pairs: ["bauhaus-ausstellung-weimar-1923", "bauhaus-three-circles"],
  },
  "the-lantern-bearers": {
    kunye: [
      ["Sanatçı", "Maxfield Parrish"],
      ["Yıl", "1908"],
      ["Teknik", "Panoya yapıştırılmış tuval üzerine yağlıboya"],
      ["Özgün boyut", "101,6 × 81,3 cm"],
      ["Koleksiyon", "Crystal Bridges Museum of American Art"],
    ],
    paragraphs: [
      "The Lantern Bearers, Amerikalı ressam ve illüstratör Maxfield Parrish'in 1908'de yaptığı yağlıboya tablo. Parrish onu Collier's dergisinde basılmak üzere resmetti; resim derginin 10 Aralık 1910 tarihli sayısının kapağında çıktı.",
      "Parrish 1904'ten 1913'e kadar Collier's için çalıştı ve dergiyle, yalnızca onlar için çizeceği altı yıllık bir sözleşme yaptı. Resimdeki figürler palyaço kostümlü fener taşıyıcıları. Altı fener açıkça seçilir; arkadaki dört kürenin ne olduğu belirsizdir, müzenin notuna göre biri ay olabilir.",
      "Parrish renklerini kat kat sürerek elde ederdi: mavi beyaz bir alt boyamanın üzerine saf pigment ile verniği ince katmanlar hâlinde, sırayla uygulardı. Gökyüzlerindeki mavi sonradan onun adıyla anıldı: Parrish mavisi.",
      "Parrish 1870'te Philadelphia'da doğdu, 1898'de New Hampshire'daki Plainfield'e yerleşti ve 1966'da orada öldü. Tablo uzun yıllar özel koleksiyonlarda ve galerilerde el değiştirdi. 25 Mayıs 2006'da New York'ta Christie's müzayedesine çıktı ve aynı yıl Arkansas eyaletinin Bentonville kentindeki Crystal Bridges Museum of American Art tarafından satın alındı; bugün orada sergileniyor.",
    ],
    pairs: ["carnation-lily-lily-rose", "stag-at-sharkeys"],
  },
  "langlois-bridge-at-arles": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Yıl", "1888"],
      ["Teknik", "Tuval üzerine yağlıboya, 49,5 × 64,5 cm"],
      ["Koleksiyon", "Wallraf-Richartz-Museum, Köln"],
      ["Yer", "Arles-Bouc kanalı, Arles"],
    ],
    paragraphs: [
      "Langlois Köprüsü, Van Gogh'un 1888 baharında Arles'da tekrar tekrar resmettiği açılır köprü. Bu, Köln'deki Wallraf-Richartz-Museum'da bulunan versiyon: tuval üzerine yağlıboya, 49,5 × 64,5 cm.",
      "Köprü 19. yüzyılın ilk yarısında, Arles ile Bouc arasındaki kanalın üzerine kuruldu. Resmi adı Pont de Réginel'di; herkes onu köprü bekçisi Langlois'nın adıyla anıyordu.",
      "Van Gogh köprüyle 1888'in mart ortasında çalışmaya başladı. Dört yağlıboya, bir suluboya ve dört çizim yaptı; bunlardan biri ressam Émile Bernard'a yazdığı mektubun içindeki eskiz. Köprü ona Japon ustası Hiroshige'nin Büyük Köprüde Ani Sağanak adlı baskısını hatırlatıyordu. Oranları tutturmak için Lahey'de yaptırdığı perspektif aracını burada da kullandı.",
      "Asıl köprü 1930'da betonarme bir köprüyle değiştirildi; o da 1944'te geri çekilen Alman birliklerince havaya uçuruldu. Kanalda sağlam kalan tek köprü Fos-sur-Mer'deki köprüydü. Bugün Pont Van-Gogh adını taşıyan köprü, 1959'da sökülüp kanalın başka bir noktasında yeniden kurulan o köprü.",
    ],
    pairs: ["farmhouse-in-provence", "cafe-terrace-at-night"],
  },
  "lady-with-an-ermine": {
    kunye: [
      ["Sanatçı", "Leonardo da Vinci"],
      ["Yıl", "y. 1489–1491"],
      ["Teknik", "Ceviz pano üzerine yağlıboya"],
      ["Özgün boyut", "54,8 × 40,3 cm"],
      ["Koleksiyon", "Czartoryski Müzesi, Krakov"],
    ],
    paragraphs: [
      "Dama con l'ermellino, yani Kakımlı Kadın, Leonardo da Vinci'nin 1489–1491 dolaylarında ceviz pano üzerine yaptığı yağlıboya portre. Bugün Polonya'da, Krakov'daki Czartoryski Müzesi'nde.",
      "Portredeki genç kadın Cecilia Gallerani. Resim yapıldığında on altı yaşlarındaydı ve Milano hükümdarı Ludovico Sforza'nın metresiydi. Kucağındaki kakım için iki açıklama var. Hayvan saflığın ve ölçülülüğün simgesiydi; Ludovico da 1488'de Kakım Nişanı'na kabul edilmişti. Yunancada bu tür hayvanlara galê dendiği için Gallerani soyadına bir gönderme de olabilir.",
      "Tabloyu 1798'de Prens Adam Jerzy Czartoryski İtalya'da aldı ve 1800'de ailesinin Puławy'deki koleksiyonuna kattı. Arka plan ilk hâlinde mavimsi griydi; 1992'deki bir incelemeye göre siyah boya sonradan, büyük olasılıkla 18. yüzyılın ortasında sürüldü.",
      "1939'da Naziler tabloya el koydu. İşgal altındaki Polonya'nın genel valisi Hans Frank onu Wawel Şatosu'ndaki makamına astırdı. Savaşın sonunda Frank'ın Bavyera'daki evinde bulundu ve 1946'da Polonya'ya döndü. 29 Aralık 2016'da Czartoryski Vakfı, koleksiyondaki öteki eserlerle birlikte tabloyu 100 milyon avroya Polonya devletine sattı. Tablo, müzenin yenilenmesinin ardından 19 Aralık 2019'da Krakov'daki yerine döndü.",
    ],
    pairs: ["portrait-of-a-young-woman-botticelli", "girl-with-a-pearl-earring"],
  },
  "kleine-welten-v": {
    kunye: [
      ["Sanatçı", "Wassily Kandinsky"],
      ["Eser adı", "Kleine Welten V (Küçük Dünyalar V)"],
      ["Yıl", "1922"],
      ["Teknik", "Dört taştan renkli taşbaskı"],
      ["Yayıncı", "Propyläen-Verlag, Berlin"],
    ],
    paragraphs: [
      "Kleine Welten V, yani Küçük Dünyalar V, Wassily Kandinsky'nin 1922'de yaptığı renkli bir taşbaskı ve on iki baskılık Kleine Welten albümünün beşinci yaprağı. Sarı, kırmızı, mavi ve siyah için dört ayrı taştan basıldı. Siyah katman ağaç baskı gibi görünür: Museum of Modern Art baskıyı ağaç baskıdan taşa aktarılmış litografi olarak tanımlar, bu yüzden bazı müze kayıtlarında ağaç baskı diye de geçer.",
      "Albüm, Kandinsky'nin Bauhaus'ta ders vermeye başlamasından kısa süre sonra, 1922'de Berlin'de Propyläen-Verlag tarafından yayımlandı. Baskılar Weimar'da yapıldı: bir bölümü okulun kendi baskı atölyesinde, bir bölümü Reineck & Klein matbaasında. Toplam 230 takım basıldı; 30'u Japon kâğıdına lüks baskı, 200'ü el yapımı kâğıda olağan baskıydı.",
      "Albümdeki on iki yaprak üç baskı tekniğini bir araya getirir: litografi, ağaç baskı ve kuru kazıma. Baskının örnekleri New York'ta Museum of Modern Art, Paris'te Centre Pompidou ve Washington'da National Gallery of Art koleksiyonlarında bulunuyor. Sol alt köşede sanatçının K harfli monogramı görülür.",
      "Kandinsky 1866'da Moskova'da doğdu. 1922'den 1933'e kadar Bauhaus'ta ders verdi; okul kapanınca Almanya'dan ayrılıp Paris'e yerleşti ve 1944'te Neuilly-sur-Seine'de öldü.",
    ],
    pairs: ["bauhaus-1919-dots", "bauhaus-ausstellung-weimar-1923"],
  },
  "the-kiss-hayez": {
    kunye: [
      ["Sanatçı", "Francesco Hayez"],
      ["Eser adı", "Il bacio (Öpücük)"],
      ["Yıl", "1859"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Pinacoteca di Brera, Milano"],
    ],
    paragraphs: [
      "Il bacio, yani Öpücük, Francesco Hayez'in 1859'da yaptığı yağlıboya tablo. Milano'daki Pinacoteca di Brera'da asılı. Resmi Kont Alfonso Maria Visconti di Saliceto ısmarladı.",
      "Tablo 1859'daki Brera Sergisi'nde gösterildi. Sergi, II. Vittorio Emanuele ile III. Napolyon'un Milano'ya girmesinden birkaç ay sonra açılmıştı ve Avusturya'ya karşı verilen İkinci Bağımsızlık Savaşı'nın sonucunu kutluyordu. İzleyiciler sahneyi bir vatan sevgisi alegorisi olarak okudu: giysilerdeki kırmızı, yeşil, mavi ve beyaz, İtalya ile müttefiki Fransa'nın bayraklarına gönderme sayıldı. Konu, Romantik zevke uygun biçimde Orta Çağ'a yerleştirilmişti.",
      "Hayez aynı sahneyi sonradan yeniden boyadı. 1861'de Mylius ailesi için yaptığı versiyonda kadının elbisesi beyaz; bu tuval 1867'de Paris Dünya Sergisi'ne gönderildi ve 2008'de Sotheby's'te 780.450 sterline satıldı. Kâğıt üzerine oval bir suluboya versiyon da Milano'daki Pinacoteca Ambrosiana'da.",
      "İlk tablo yirmi beş yıldan uzun süre Visconti'lerin evinde kaldı ve 1886'da Brera'ya geçti. Perugina 1920'lerde Baci çikolatalarının mavi kutusunu bu resimden uyarladı; Luchino Visconti de 1954 tarihli Senso filminin bir sahnesini ona göre kurdu.",
    ],
    pairs: ["la-surprise-watteau", "the-fountain-of-love-fragonard"],
  },
  "killing-of-a-chinese-bookie": {
    kunye: [
      ["Film", "The Killing of a Chinese Bookie"],
      ["Yönetmen", "John Cassavetes"],
      ["Yıl", "1976"],
      ["Oyuncular", "Ben Gazzara, Timothy Carey, Seymour Cassel"],
      ["Afiş", "Hat stili, 1976"],
    ],
    paragraphs: [
      "Bu, John Cassavetes'in 1976 tarihli The Killing of a Chinese Bookie filminin hat stili olarak bilinen afişi. Filmi dağıtan Faces Distribution için basılan birkaç farklı afişten biri ve satıcı kayıtlarında en az rastlananlardan sayılıyor. Soldaki Çince karakterler filmin adını karşılıyor: yeraltı patronunu öldürmek. Kırmızı mühürde yönetmenin adı yazıyor.",
      "Ben Gazzara, Sunset Strip'teki Crazy Horse West adlı striptiz kulübünün sahibi Cosmo Vittelli'yi oynuyor. Gangsterlere borçlanan Cosmo'ya, borcuna karşılık Çinli bir bahisçiyi öldürmesi dayatılır.",
      "Fikir, Cassavetes ile Martin Scorsese'nin bir gecede birlikte kurduğu bir hikâyeden çıktı; Cassavetes sonra tek başına geliştirdi. Film 15 Şubat 1976'da 135 dakikalık haliyle gösterime girdi ve yedi gün sonra dağıtımdan çekildi. Cassavetes 1978'de 108 dakikalık yeni bir kurguyla yeniden gösterime soktu.",
      "İlk eleştiriler ikiye bölündü: Time'dan Jay Cocks övdü, The New York Times'tan Vincent Canby beğenmedi. Film sonraki yıllarda kendi izleyicisini buldu. Yapımcılığını Al Ruban üstlendi, müziğini Bo Harwood yaptı.",
    ],
    pairs: ["gloria", "raging-bull"],
  },
  "keith-haring-83-tokyo": {
    kunye: [
      ["Sanatçı", "Keith Haring"],
      ["Etkinlik", "Keith Haring sergisi, Galerie Watari"],
      ["Şehir", "Tokyo"],
      ["Yıl", "1983"],
      ["Tür", "Sergi afişi"],
    ],
    paragraphs: [
      "Bu, Keith Haring'in 1983'te Tokyo'daki Galerie Watari'de açtığı serginin afişi. Sanatçının Japonya'daki ilk sergisiydi ve ülkeye ilk gidişiydi. Alttaki Japonca satır Keith Haring sergisi anlamına geliyor; yanına yedi emekleyen bebek dizilmiş.",
      "Resimde bir uçan daire, yunusa binmiş figürün elindeki çubuğa ışın gönderiyor. Uçan daire, yunus ve emekleyen bebek, Haring'in o yıllarda New York metrosundaki tebeşir çizimlerinde de yinelediği işaretlerdi.",
      "Haring Tokyo'ya, birlikte çalıştığı genç grafiti yazarı Angel Ortiz ile gitti; Ortiz LA2 imzasını kullanıyordu. İkisi, galerinin yanındaki On Sundays'in içine ve dış cephesine birlikte resim yaptı. Afişin bir kopyası New York'taki Cooper Hewitt tasarım müzesinin koleksiyonunda; kayıtlara göre 67,9 × 51,6 cm boyutunda bir ofset baskı.",
      "Galerie Watari'yi 1972'den itibaren Shizuko Watari yönetiyordu. Kurum 1990'da, İsviçreli mimar Mario Botta'nın tasarladığı binada Watari Çağdaş Sanat Müzesi olarak yeniden açıldı; kısaca Watari-um diye bilinir.",
    ],
    pairs: ["keith-haring-tony-shafrazi", "montreux-jazz-1983"],
  },
  "kajikazawa-in-kai-province": {
    kunye: [
      ["Sanatçı", "Katsushika Hokusai"],
      ["Seri", "Fuji Dağı'nın Otuz Altı Görünümü"],
      ["Yıl", "y. 1830–1832"],
      ["Teknik", "Renkli ağaç baskı"],
      ["Yer", "Kajikazawa, Yamanashi"],
    ],
    paragraphs: [
      "Kōshū Kajikazawa, Katsushika Hokusai'nin 1830–1832 dolaylarında yayımlanan ağaç baskısı. Fuji Dağı'nın Otuz Altı Görünümü serisinden. Adı Kai Eyaleti'nde Kajikazawa demek.",
      "Kajikazawa, Fuji Nehri'nin yukarı kesiminde, bugünkü Yamanashi ilinde bir yer. Baskıda bir balıkçı kayanın ucundan nehrin çalkantılı suyuna olta iplerini salıyor. Gerilen iplerin oluşturduğu üçgen, arkada yükselen Fuji'nin biçimini tekrarlıyor.",
      "Baskının ilk hali aizuri tekniğiyle, yani yalnızca mavi tonlarıyla basıldı. Kullanılan boya, Avrupa'dan Japonya'ya o yıllarda girmiş olan Prusya mavisiydi; serinin en erken baskıları büyük ölçüde maviydi. Sonraki baskılarda renk eklendi: balıkçıya ve oğluna kırmızı ceket giydirildi, kayalara yeşilden sarıya geçen bir ton verildi, bazı baskılarda gökyüzüne pembe bir şerit kondu. Bu poster o renkli hallerden birini gösteriyor.",
      "Seri, Hokusai yetmişli yaşlarındayken yayıncı Nishimura Yohachi tarafından çıkarıldı ve otuz altı baskıya sonradan on tane daha eklendi. Kajikazawa, özellikle ilk mavi haliyle, serinin en iyi işlerinden biri sayılıyor.",
    ],
    pairs: ["great-wave-off-kanagawa", "goten-yama-hill"],
  },
  "miro-galerie-maeght-colour": {
    kunye: [
      ["Sanatçı", "Joan Miró"],
      ["Sergi", "Joan Miró, Galerie Maeght, Paris"],
      ["Yıl", "1948"],
      ["Özgün teknik", "Renkli taşbaskı, Mourlot, Paris"],
      ["Tür", "Sergi afişi"],
    ],
    paragraphs: [
      "Bu, Joan Miró'nun 1948'de Paris'teki Galerie Maeght'te açılan sergisi için kendi yaptığı afişin yeniden çizilmiş bir versiyonu. Özgün afiş renkli taşbaskıydı; Galerie Maeght yayımladı, Paris'te Mourlot atölyesi bastı. Kompozisyonu yaklaşık 57 × 42 cm ölçüsünde. Yazılar da figürler de Miró'nun elinden çıktığı için afiş sanatçının baskı kataloglarında yer alır: Mourlot'nun litografi kataloğunda 67 numarada kayıtlı.",
      "Galerie Maeght, Aimé Maeght'in Paris'teki galerisiydi ve Aralık 1946'da bir Henri Matisse sergisiyle açılmıştı. Galeri 1947'de Uluslararası Sürrealizm Sergisi'nin afişini de Miró'ya yaptırdı; onu da Mourlot bastı.",
      "Miró bu yıllarda baskıya ağırlık vermişti. 1948–1949'da Barselona'da yaşıyor, Paris'e sık sık gidip Mourlot ve Lacourière atölyelerinde çalışıyordu. Maeght ailesiyle bağı sonraki yıllarda da sürdü: 1964'te Saint-Paul-de-Vence'ta açılan Fondation Maeght'in mimarı Josep Lluís Sert'i Miró önerdi, bahçedeki heykel ve seramikleri de o yaptı.",
    ],
    pairs: ["joan-miro-granollers", "hantai-fondation-maeght"],
  },
  "jazz-jamboree-1972": {
    kunye: [
      ["Etkinlik", "Jazz Jamboree 72, 15. Uluslararası Caz Festivali"],
      ["Tarih", "19–22 Ekim 1972"],
      ["Şehir", "Varşova"],
      ["Sanatçı", "Hubert Hilscher"],
      ["Özgün boyut", "98 × 67 cm"],
    ],
    paragraphs: [
      "Bu, 19–22 Ekim 1972'de Varşova'da düzenlenen Jazz Jamboree 72'nin, yani 15. Uluslararası Caz Festivali'nin afişi. Tasarım Polonyalı grafik sanatçısı Hubert Hilscher'in.",
      "Jazz Jamboree, Avrupa'nın en eski ve en büyük caz festivallerinden biri. 1958'de Jazz 58 adıyla, Varşova'daki Hybrydy caz kulübünün girişimiyle başladı; ilk üç edisyon Stodoła öğrenci kulübünde yapıldı. Festivale bugünkü adını Leopold Tyrmand verdi. 1965'ten itibaren konserler Kültür ve Bilim Sarayı'ndaki Sala Kongresowa'da veriliyor; 1972 edisyonu da bu döneme denk geliyor.",
      "Hilscher 25 Ekim 1924'te Varşova'da doğdu. Varşova Güzel Sanatlar Akademisi'ni 1955'te, Tadeusz Kulisiewicz'in atölyesinden bitirdi. 1961 ile 1970 arasında yayınevi WAG'ın kültür afişleri bölümünde, 1962'den 1983'e kadar da Projekt dergisinde sanat yönetmenliği yaptı; dergi için 140 sayı hazırladı. Sirk afişleri ve Varşova Sonbaharı festivali için yaptığı işlerle bilinir. 19 Eylül 1999'da Varşova'da öldü.",
      "Afişin özgün boyutu 98 × 67 cm, yani Polonya afişlerinin alışılmış B1 ölçüsü. Tasarım 2022'de, ellinci yılında, 500 adetlik resmi bir yeniden baskıyla tekrar yayımlandı.",
    ],
    pairs: ["miles-davis-quintet-1967", "montreux-jazz-festival-10th"],
  },
  "interior-with-etruscan-vase": {
    kunye: [
      ["Sanatçı", "Henri Matisse"],
      ["Eser adı", "Intérieur au vase étrusque"],
      ["Yıl", "1940"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Cleveland Museum of Art"],
    ],
    paragraphs: [
      "Intérieur au vase étrusque, yani Etrüsk Vazolu İç Mekân, Henri Matisse'in 1940'ta yaptığı yağlıboya tablo. 73,7 × 108 cm ölçüsündeki tuval Cleveland Museum of Art'ta.",
      "Matisse resmi Nice'te, Hôtel Régina'daki atölye evinde yaptı. İkinci Dünya Savaşı başlayalı altı ay kadar olmuştu. Ressam bir arkadaşına yazdığı mektupta, atölyesinin dışında yaşanan felakete dayanmak için gereken dengeyi resim yapmakta bulduğunu anlatıyordu. Masadaki saksı bitkileri filodendron, sağdaki büyük vazo antik bir parça.",
      "Tablonun savaş yıllarındaki yolu belgeli. 1940'ta sanat taciri Paul Rosenberg'e geçti ve Bordeaux'daydı. Nazilerin sanat eserlerine el koyan birimi ERR tabloyu alıp Paris'e gönderdi. 1941'de Hermann Göring'in eline geçti; o da takasla Gustav Rochlitz'e verdi. Müttefik kuvvetler resmi buldu ve 1946'da Münih'teki toplama merkezinden Rosenberg'e iade edildi.",
      "Tablo 1947 dolaylarında Chicagolu Leigh Block'un koleksiyonundaydı. 1952'de Hanna Fund'ın bağışıyla Cleveland Museum of Art'a girdi.",
    ],
    pairs: ["blue-nude-ii", "matisse-nu-se-reposant"],
  },
  "ingrid-bergman-with-hat-warhol": {
    kunye: [
      ["Sanatçı", "Andy Warhol"],
      ["Eser adı", "Ingrid Bergman (With Hat)"],
      ["Yıl", "1983"],
      ["Teknik", "Serigrafi"],
      ["Kaynak görüntü", "Casablanca (1942) film karesi"],
    ],
    paragraphs: [
      "Bu afişteki resim, Andy Warhol'un 1983 tarihli Ingrid Bergman (With Hat) serigrafisi. Üç baskılık Ingrid Bergman dizisinden; kaynağı Casablanca'dan bir film karesi ve Bergman burada filmdeki rolü Ilsa Lund olarak görünüyor. Afiş, baskıyı Kunsthalle Düsseldorf adını ve 1985 tarihini taşıyan bir sergi afişi düzeninde sunuyor.",
      "Diziyi İsveç'in Malmö kentindeki Galerie Börjeson ısmarladı. Galerici Per-Olov Börjeson'un anlattığına göre fikir 1982 sonbaharında, Warhol'la bir görüşmede söz film yıldızlarına gelince doğdu. İsveçli oyuncu aynı yılın 29 Ağustos'unda, 67. yaş gününde Londra'da ölmüştü. Baskıları New York'ta Rupert Jasen Smith yaptı.",
      "Casablanca 1942 yapımı; yönetmeni Michael Curtiz, Bergman'ın karşısındaki oyuncu Humphrey Bogart. Film, İkinci Dünya Savaşı sırasında Fas'ta bir gece kulübü işleten Amerikalının, eski sevgilisi Ilsa ile yeniden karşılaşmasını anlatır.",
      "Dizinin öbür iki baskısı Herself ve The Nun adını taşıyor. İlki 1940'lardan bir stüdyo tanıtım fotoğrafına, ikincisi 1945 tarihli The Bells of St. Mary's filmindeki rahibe rolüne dayanıyor.",
    ],
    pairs: ["casablanca", "ingrid-bergman-the-nun-warhol"],
  },
  "ingrid-bergman-herself-warhol": {
    kunye: [
      ["Sanatçı", "Andy Warhol"],
      ["Eser adı", "Ingrid Bergman (Herself)"],
      ["Yıl", "1983"],
      ["Teknik", "Serigrafi"],
      ["Kaynak görüntü", "1940'lardan stüdyo tanıtım fotoğrafı"],
    ],
    paragraphs: [
      "Bu afişteki resim, Andy Warhol'un 1983 tarihli Ingrid Bergman (Herself) serigrafisi. Üç baskılık Ingrid Bergman dizisinin öbür iki parçası oyuncuyu bir film rolünde gösterir. Herself, yani Kendisi, 1940'lardan kalma bir stüdyo tanıtım fotoğrafına dayanıyor. Afiş, baskıyı Kunsthalle Düsseldorf adını ve 1985 tarihini taşıyan bir sergi afişi düzeninde sunuyor.",
      "Ingrid Bergman 29 Ağustos 1915'te Stockholm'de doğdu. Mayıs 1939'da Los Angeles'a gitti; ilk Amerikan filmi aynı yıl gösterime giren Intermezzo oldu. 1950'den sonra birkaç yıl İtalya'da, evlendiği yönetmen Roberto Rossellini'nin filmlerinde oynadı. Üç Oscar aldı: Gaslight (1944), Anastasia (1956) ve Murder on the Orient Express (1974). 29 Ağustos 1982'de, 67. yaş gününde Londra'da öldü.",
      "Warhol'un dizisi bu ölümden bir yıl sonra çıktı. Siparişi İsveç'in Malmö kentindeki Galerie Börjeson verdi; galerici Per-Olov Börjeson, fikrin 1982 sonbaharında Warhol'la film yıldızları üzerine konuşurken doğduğunu yazar. Baskıları New York'ta Rupert Jasen Smith yaptı.",
    ],
    pairs: ["ingrid-bergman-with-hat-warhol", "ingrid-bergman-the-nun-warhol"],
  },
  "ingrid-bergman-the-nun-warhol": {
    kunye: [
      ["Sanatçı", "Andy Warhol"],
      ["Eser adı", "Ingrid Bergman (The Nun)"],
      ["Yıl", "1983"],
      ["Teknik", "Serigrafi"],
      ["Kaynak görüntü", "The Bells of St. Mary's (1945) film karesi"],
    ],
    paragraphs: [
      "Bu afişteki resim, Andy Warhol'un 1983 tarihli Ingrid Bergman (The Nun) serigrafisi. Üç baskılık Ingrid Bergman dizisinden; kaynağı The Bells of St. Mary's filminden bir kare ve Bergman burada filmdeki rolü Rahibe Mary Benedict olarak görünüyor. Afiş, baskıyı Kunsthalle Düsseldorf adını ve 1985 tarihini taşıyan bir sergi afişi düzeninde sunuyor.",
      "The Bells of St. Mary's Aralık 1945'te gösterime girdi; yönetmeni ve yapımcısı Leo McCarey'ydi. Bing Crosby'nin oynadığı Peder O'Malley ile Bergman'ın rahibesi, kapanma tehlikesindeki bir Katolik okulunu ayakta tutmaya çalışır. Crosby aynı rahibi bir yıl önce Going My Way'de oynamıştı. Film 1945'in ABD'de en çok hasılat yapan yapımı oldu ve sekiz Oscar adaylığı aldı; Bergman'ın En İyi Kadın Oyuncu adaylığı bunlardan biriydi.",
      "Warhol diziyi İsveç'in Malmö kentindeki Galerie Börjeson'un siparişiyle yaptı; baskıları New York'ta Rupert Jasen Smith gerçekleştirdi. Dizi, Bergman'ın 29 Ağustos 1982'de Londra'da ölümünden bir yıl sonra yayımlandı. Öbür iki baskı Casablanca'dan bir kareye ve bir stüdyo fotoğrafına dayanıyor.",
    ],
    pairs: ["ingrid-bergman-with-hat-warhol", "ingrid-bergman-herself-warhol"],
  },
  "in-the-garden-homer": {
    kunye: [
      ["Sanatçı", "Winslow Homer"],
      ["Eser adı", "In the Garden (Rustic Courtship)"],
      ["Yıl", "1874"],
      ["Teknik", "Grafit üzerine suluboya ve guaj, 22,2 × 32,4 cm"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
    ],
    paragraphs: [
      "In the Garden, Amerikalı ressam Winslow Homer'ın 1874'te yaptığı bir suluboya. Rustic Courtship, yani Köy Usulü Kur adıyla da bilinir; 1973'te New York'ta ve 1986'da Washington'da açılan Homer sergilerinde bu adla gösterildi. Grafit çizim üzerine suluboya ve guajla yapıldı, 22,2 × 32,4 cm ölçüsünde. Sağ alt köşede HOMER '74 imzası okunuyor.",
      "Homer suluboyayla ciddi olarak bir yıl önce, 1873 yazında Massachusetts'teki Gloucester'da çalışmaya başlamıştı. 1874 yazında New York eyaletindeki Walden'a, Lawson Valentine'ın yanına gitti ve orada çiftlik hayatından sahneler, genç kadınlar ve erkekler resmetti. Bu suluboya o yılın işi.",
      "Resim 1899'a kadar New Yorklu koleksiyoner Thomas B. Clarke'taydı. Clarke koleksiyonu Şubat 1899'da açık artırmayla satılınca Clevelandlı Frank Rockefeller aldı; 1917'de kızı Alice'e kaldı. 1971'den sonra Paul Mellon ve eşinin koleksiyonuna girdi. 2014'te Bayan Mellon'ın vasiyetiyle Washington'daki National Gallery of Art'a geçti.",
    ],
    pairs: ["american-gothic", "two-girls-on-a-lawn"],
  },
  "in-a-roman-osteria": {
    kunye: [
      ["Sanatçı", "Carl Bloch"],
      ["Eser adı", "Fra et romersk osteria"],
      ["Yıl", "1866"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Koleksiyon", "Statens Museum for Kunst, Kopenhag"],
    ],
    paragraphs: [
      "Bu, Danimarkalı ressam Carl Bloch'un 1866'da yaptığı yağlıboya tablo. Tuval 148,5 × 177,5 cm ölçüsünde ve Kopenhag'da, Danimarka Ulusal Galerisi olan Statens Museum for Kunst'ta duruyor.",
      "Tabloyu Bloch'un arkadaşı, tüccar Moritz G. Melchior sipariş etti. Melchior, Wilhelm Marstrand'ın 1847 tarihli İtalyan meyhanesi sahnesine benzer bir resim istiyordu; Marstrand, Bloch'un Kopenhag'daki akademide hocasıydı. Bloch siparişi veren arkadaşını da resme koydu. Arka plandaki masada üç kişi oturuyor: biri Melchior, sırtı izleyiciye dönük olan da ressamın kendisi.",
      "Bloch 1834'te Kopenhag'da doğdu. Ailesi deniz subayı olmasını istiyordu, o resmi seçti. 1859'dan 1866'ya kadar İtalya'da yaşadı; bu tablo o yılların sonuncusunda yapıldı. 1865'te Hillerød'deki Frederiksborg Şatosu'nun şapeli için İsa'nın hayatından 23 sahne siparişi aldı ve bu dizi üzerinde 1879'a kadar çalıştı. 1868'de Roma'da evlendi. 1890'da öldü.",
      "Melchior tabloyu 1884'te Danimarka Ulusal Galerisi'ne vasiyet etti. Resim müzeye, kızı Louise'in 1935'teki ölümünden sonra teslim edildi. Ressam Elisabeth Jerichau Baumann da aynı sahnenin bir versiyonunu yaptı.",
    ],
    pairs: ["view-from-the-artists-window", "the-kiss-hayez"],
  },
  "hunters-in-the-snow": {
    kunye: [
      ["Sanatçı", "Yaşlı Pieter Bruegel"],
      ["Yıl", "1565"],
      ["Teknik", "Meşe pano üzerine yağlıboya"],
      ["Özgün boyut", "116,5 × 162 cm"],
      ["Koleksiyon", "Kunsthistorisches Museum, Viyana"],
    ],
    paragraphs: [
      "The Hunters in the Snow, Yaşlı Pieter Bruegel'in 1565'te meşe pano üzerine yaptığı yağlıboya tablo. Viyana'daki Kunsthistorisches Museum'da asılı. Alt kenarın ortasında ressamın imzası ve tarih okunur: BRVEGEL. M.D.LXV.",
      "Tablo, Anversli bankacı Niclaes Jongelinck'in ısmarladığı, yılın zamanlarını gösteren altı panoluk dizinin kış resmi; aralık ve ocak aylarını karşılar. Dizinin beş panosu günümüze ulaştı ve üçü Viyana'da. Anvers şehri 1594'te panoları Arşidük Ernst'e armağan etti; tablo sonra İmparator II. Rudolf'un ve Arşidük Leopold Wilhelm'in koleksiyonlarına geçti.",
      "Avcılar neredeyse eli boş dönüyor: mızrakta tek bir tilki asılı. Soldaki hanın önünde domuz ütmek için ateş yakılmış; askısından düşmek üzere olan tabelada Altın Geyik yazıyor. Uzaktaki sivri dağlar Bruegel'in yaşadığı Felemenk'te yoktur. 1565, sonradan Küçük Buzul Çağı denen sert kışlar döneminin başlarına denk gelir.",
      "Müze tabloyu Avrupa resminin ilk kış manzarası olarak tanımlıyor. Resim sinemada da karşımıza çıkar: Andrey Tarkovski'nin 1972 tarihli Solaris'inde ve Lars von Trier'in 2011 tarihli Melancholia'sında görünür. Şair William Carlos Williams da onun üzerine bir şiir yazdı.",
    ],
    pairs: ["the-harvesters-bruegel", "love-of-winter-bellows"],
  },
  "matisse-nu-se-reposant": {
    kunye: [
      ["Sanatçı", "Henri Matisse"],
      ["Posterdeki yazı", "Vingt dessins, FIAC Grand Palais 1985"],
      ["Galeri", "Berggruen & Cie, Paris"],
      ["Tür", "Sergi afişi düzeninde poster"],
    ],
    paragraphs: [
      "Bu poster, Henri Matisse'in desenli yastıklara yaslanmış bir kadını gösteren çizgi desenini Berggruen & Cie galerisinin afişlerinin düzeninde sunuyor. Üzerindeki yazı 1985'i anıyor: Paris'te Grand Palais'deki FIAC sanat fuarı ve galerinin Matisse, vingt dessins, yani Yirmi Desen adlı sergisi.",
      "Berggruen 1985'te bu adla bir sergi açtı ve aynı adı taşıyan bir katalog yayımladı. Serginin belgelenmiş afişinde başka bir desen vardı: çiçekli bluzlu genç bir kadın. Elindeki poster, o afişin yazısını farklı bir Matisse desenine taşıyan bir tasarım.",
      "Desen, Matisse'in 1930'ların ortasından sonra yaptığı kalem ve çini mürekkebi çizimlerinin türünden. Ressam 1935 ile 1947 arasında, çoğu kez modeli Lydia Delectorskaya'dan yola çıkarak, desenli kumaşlarla dolu iç mekânlarda dinlenen kadınları dizi dizi çizdi. 1941'de başladığı ve 1943'te Thèmes et variations adıyla yayımladığı dizide 17 grup halinde 162 çizim var.",
      "Heinz Berggruen ilk galerisini 1947'de Paris'te açtı, birkaç yıl sonra Rue de l'Université 70 numaraya taşıdı ve otuz yıla yakın orada çalıştı.",
    ],
    pairs: ["matisse-berggruen-1953", "matisse-the-heart"],
  },
  "view-of-the-golden-horn-preziosi": {
    kunye: [
      ["Sanatçı", "Amadeo Preziosi"],
      ["Yıl", "1850"],
      ["Teknik", "Kâğıt üzerine suluboya ve kurşun kalem"],
      ["Özgün boyut", "16,5 × 25,5 cm"],
      ["Konu", "Haliç, İstanbul"],
    ],
    paragraphs: [
      "Bu, Maltalı ressam Amadeo Preziosi'nin 1850'de İstanbul'da yaptığı bir Haliç suluboyası. Kâğıt üzerine suluboya ve kurşun kalemle çalışılmış, üst kenarı kemerli küçük bir yaprak: 16,5 × 25,5 cm. Sağ alt köşesinde ressamın imzası ve 1850 tarihi var.",
      "Preziosi 2 Aralık 1816'da Malta'da, İtalyan kökenli soylu bir ailede doğdu. Babası hukuk okumasını istiyordu; o Paris'te École des Beaux-Arts'da resim eğitimi aldı. 1840 ile 1842 arasında İstanbul'a geldi ve buraya yerleşti. Önce Pera'da, sonra Ayastefanos'ta, bugünkü Yeşilköy'de yaşadı. Şehre gelen yolcular atölyesine uğrar, İstanbul hatırası olarak suluboyalarını alırdı; Nisan 1869'da alıcılar arasında Galler Prensi Edward da vardı.",
      "Bu manzaranın yapıldığı yıl Haliç'te iki köprü bulunuyordu. İlki 1836'da Azapkapı ile Unkapanı arasında açılan Hayratiye Köprüsü'ydü. İkincisi 1845'te Haliç'in ağzına, bugünkü Galata Köprüsü'nün yerine kurulan ahşap köprüydü; Cisr-i Cedid, yani Yeni Köprü adıyla anılıyordu ve 18 yıl kullanıldı.",
      "Preziosi 1858'de İstanbul resimlerini Paris'te Lemercier atölyesinde renkli taşbaskı olarak bastırdı; albümün adı Stamboul, Recollections of Eastern Life idi. 27 Eylül 1882'de Yeşilköy'de bir av kazasında öldü ve oradaki Katolik mezarlığına gömüldü. Bu suluboya 2000'de Paris'te bir müzayedede satıldı, 2013'te Londra'da yeniden müzayedeye çıktı.",
    ],
    pairs: ["yeni-cami-and-port-of-istanbul", "sehzade-mosque-laleli"],
  },
  "gustav-klimt-basel-1926": {
    kunye: [
      ["Sanatçı", "Gustav Klimt"],
      ["Eser adı", "Baby (Cradle)"],
      ["Yıl", "1917–1918"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
      ["Tür", "Sergi afişi düzeninde poster"],
    ],
    paragraphs: [
      "Bu poster, Gustav Klimt'in 1917–1918 tarihli Baby (Cradle), yani Bebek (Beşik) adlı tablosunu eski bir sergi afişinin düzeninde gösteriyor. Tablonun aslı tuval üzerine yağlıboya, 110,9 × 110,4 cm ölçüsünde ve Washington'daki National Gallery of Art'ta.",
      "Resimde bir bebek, üst üste yığılmış desenli kumaşların tepesinden bakıyor; yalnızca yüzü ve sağ eli görünüyor. Müzenin kaydına göre tablo ilk kez Eylül 1917'de Stockholm'de, Liljevalchs Konsthall'daki Avusturya sanatı sergisinde gösterildi. Klimt Şubat 1918'de öldü.",
      "Tablo 1919'da Viyana'daki Galerie Nebehay aracılığıyla Otto ve Eugenia Primavesi'ye satıldı. Sonra Josef Urban'la Amerika Birleşik Devletleri'ne geçti ve New York'ta Otto ve Franziska Kallir'in koleksiyonuna girdi. 1978'de Kallir çiftinin bağışı ve bir fonun katkısıyla National Gallery of Art'ın oldu.",
      "Alttaki yazı Kunsthalle Basel'i ve 1926 yazını anıyor. Kunsthalle Basel 1872'de kurulan bir sergi kurumu. Ancak o tarihte orada bir Klimt sergisi açıldığına dair bir kayda rastlanmıyor; yazıda geçen Kröller koleksiyonu da Van Gogh'larıyla bilinen Hollandalı bir koleksiyon. Bu yüzden posteri, dönemin sergi afişlerinin diliyle hazırlanmış yeni bir tasarım saymak doğru olur.",
    ],
    pairs: ["portrait-of-johanna-staude", "schieles-wife-with-nephew"],
  },
  "grey-gardens": {
    kunye: [
      ["Film", "Grey Gardens"],
      ["Yönetmen", "Albert ve David Maysles, Ellen Hovde, Muffie Meyer"],
      ["Yıl", "1975"],
      ["Tür", "Belgesel"],
      ["Yer", "East Hampton, New York"],
    ],
    paragraphs: [
      "Bu, 1975 yapımı Grey Gardens belgeselinin restore edilmiş kopyası için hazırlanmış bir afiş. Fotoğraftaki kadın, filmin iki kahramanından biri olan Edith Bouvier Beale, bilinen adıyla Little Edie. Arkasındaki ev de filme adını veren Grey Gardens.",
      "Film bir anne ile kızını izler: Edith Ewing Bouvier Beale (Big Edie, 1895–1977) ve Little Edie (1917–2002). İkisi Jacqueline Kennedy Onassis'in halası ve kuzeniydi. Ev, East Hampton'da 1897'de tasarlanmış, ailenin 1923'te satın aldığı bir köşktü. 1971–1972'de evin bakımsız hali basına yansıdı ve tahliye gündeme geldi. 1972 yazında onarımın parasını Onassis ile kız kardeşi Lee Radziwill ödedi; ev böylece belediye kurallarına uygun hale getirildi.",
      "Maysles kardeşler Beale'lerle 1972'de, Radziwill'in East Hampton'daki çocukluğu üzerine düşündüğü bir belgesel sırasında tanıştı. O proje rafa kalktı; kardeşler 1974'te geri dönüp bu filmi çekti. Doğrudan sinema yöntemiyle çalıştılar: iki kadın hikâyesini kendi anlatıyor. İlk gösterim 27 Eylül 1975'te New York Film Festivali'ndeydi.",
      "Film 2010'da ABD'nin Ulusal Film Arşivi'ne alındı. Afişte anılan 2K restorasyonu Criterion Collection, Academy Film Archive ile birlikte özgün 16 mm negatiften yaptı. Bu kopya 6 Mart 2015'te Janus Films tarafından yeniden sinemalara çıkarıldı.",
    ],
    pairs: ["diego-maradona-2019", "killing-of-a-chinese-bookie"],
  },
  "great-wave-off-kanagawa": {
    kunye: [
      ["Sanatçı", "Katsushika Hokusai"],
      ["Seri", "Fuji Dağı'nın Otuz Altı Görünümü"],
      ["Yıl", "1831"],
      ["Teknik", "Renkli ağaç baskı"],
      ["Özgün boyut", "yaklaşık 25 × 37 cm"],
    ],
    paragraphs: [
      "Kanagawa-oki nami ura, Katsushika Hokusai'nin 1831'de Edo'da yayımlanan renkli ağaç baskısı ve Fuji Dağı'nın Otuz Altı Görünümü serisinin ilk baskısı. Adı, Kanagawa açıklarında dalganın altında anlamına gelir. Hokusai 1760 doğumluydu; baskıyı yaptığında yetmiş yaşlarındaydı.",
      "Sahne Edo Körfezi'nde, bugünkü Yokohama açıklarında geçer. Dalganın altındaki üç tekne, oshiokuri-bune denen hızlı kayıklardır; İzu ve Bōsō yarımadalarından Edo'daki pazarlara canlı balık taşırlardı. Her birinde sekiz kürekçi var.",
      "Baskının mavisi o yıllarda Japonya için yeniydi. Avrupa'dan getirilen Prusya mavisi 1829'dan itibaren yaygınlaştı ve yayıncı Nishimuraya Yohachi yeni seriyi 1831 başında bu pigmentle duyurdu. Kalıplardan toplam 8.000 kadar baskı alındığı tahmin ediliyor; bugüne yüz kadarı ulaştı. Örnekleri Metropolitan Museum of Art, British Museum, Tokyo Ulusal Müzesi ve Boston Güzel Sanatlar Müzesi'nde.",
      "Claude Debussy baskının bir örneğini çalışma odasında tuttu ve La Mer'in 1905'te basılan notasının kapağına bu dalgayı koydurdu. Mart 2023'te bir örneği New York'ta Christie's müzayedesinde 2,76 milyon dolara satıldı. 2024'te tedavüle giren yeni 1.000 yenlik Japon banknotunda da bu dalga var.",
    ],
    pairs: ["fine-wind-clear-morning", "kajikazawa-in-kai-province"],
  },
  "grace-kelly-warhol": {
    kunye: [
      ["Sanatçı", "Andy Warhol"],
      ["Eser adı", "Grace Kelly"],
      ["Yıl", "1984"],
      ["Teknik", "Serigrafi, 225 adet"],
      ["Özgün boyut", "101,6 × 81,3 cm"],
    ],
    paragraphs: [
      "Bu afiş, Andy Warhol'un 1984 tarihli Grace Kelly serigrafisini dört kez yan yana getiriyor. Tasarım, Kunsthalle Düsseldorf adını ve 1985 tarihini taşıyan bir sergi afişi düzeninde hazırlanmış.",
      "Warhol portreyi, Kelly'nin 1951'de küçük bir rolle sinemaya adım attığı Fourteen Hours filminden bir kareden çıkardı. Baskı, Philadelphia'daki Institute of Contemporary Art'a gelir sağlamak için yapıldı ve kurum tarafından 225 adet olarak yayımlandı; Warhol'un ilk kişisel müze sergisini 1965'te bu kurum açmıştı. Philadelphia aynı zamanda Kelly'nin doğduğu şehir. Baskıları New York'ta Rupert Jasen Smith yaptı.",
      "Grace Kelly 12 Kasım 1929'da doğdu. Alfred Hitchcock'la üç film çekti: Dial M for Murder ve Rear Window (ikisi de 1954), ardından To Catch a Thief (1955). The Country Girl ile En İyi Kadın Oyuncu Oscar'ını aldı. Nisan 1956'da Monako Prensi III. Rainier ile evlendi ve 26 yaşında oyunculuğu bıraktı. 14 Eylül 1982'de, Monako'da geçirdiği trafik kazasının ardından 52 yaşında öldü. Warhol'un baskısı bundan iki yıl sonra çıktı.",
    ],
    pairs: ["ingrid-bergman-with-hat-warhol", "ingrid-bergman-herself-warhol"],
  },
  "goten-yama-hill": {
    kunye: [
      ["Sanatçı", "Katsushika Hokusai"],
      ["Seri", "Fuji Dağı'nın Otuz Altı Görünümü"],
      ["Yıl", "y. 1830–1832"],
      ["Teknik", "Renkli ağaç baskı"],
      ["Konu", "Goten-yama tepesi, Shinagawa, Edo"],
    ],
    paragraphs: [
      "Bu, Katsushika Hokusai'nin Fuji Dağı'nın Otuz Altı Görünümü serisinden bir renkli ağaç baskı. Japonca adı Tōkaidō Shinagawa Goten'yama no Fuji, yani Tōkaidō yolundaki Shinagawa'da, Goten-yama'dan Fuji. 1830 ile 1832 arasında Edo'da, bugünkü Tokyo'da yayımlandı.",
      "Seri başta 36 baskı olarak planlandı. İlgi görünce yayıncı Nishimuraya Yohachi on baskı daha çıkardı ve toplam 46'ya ulaştı; Goten-yama sonradan eklenen bu on baskıdan biri. Hokusai seriyi yaparken yetmişli yaşlarındaydı.",
      "Goten-yama, Shinagawa'da bir tepeydi. Shinagawa ise Edo'yu Kyoto'ya bağlayan Tōkaidō yolunda, başlangıç noktası Nihonbashi'den sonraki ilk konaktı. Tepe adını 17. yüzyılın ilk yarısında burada yapılan köşkten, Japoncasıyla gotenden alır; köşk 1702'de yandı ve yeniden yapılmadı. 1660'lardan itibaren tepeye kiraz ağaçları dikildi ve burası Edo'nun bilinen çiçek seyri yerlerinden biri oldu. Baskıdaki kalabalık da bunun için gelmiş.",
      "Tepe bugün Hokusai'nin çizdiği hâliyle durmuyor. Tokugawa döneminin sonlarında, 1853'te Amerikan gemilerinin gelişinin ardından Shinagawa kıyısına top bataryaları kuruldu ve dolgu toprağı için Goten-yama'nın bir bölümü kazıldı.",
    ],
    pairs: ["fine-wind-clear-morning", "kajikazawa-in-kai-province"],
  },
  "job-cigarette-papers": {
    kunye: [
      ["Sanatçı", "Jules Chéret"],
      ["Eser adı", "Fumar el papel Job"],
      ["Yıl", "1895"],
      ["Teknik", "Renkli litografi"],
      ["Basımevi", "Imprimerie Chaix, Paris"],
    ],
    paragraphs: [
      "Bu, Jules Chéret'nin Job sigara kâğıtları için 1895'te yaptığı afişin İspanyolca baskısı. Üstteki ve alttaki yazı tek bir cümle: Fumar el papel Job ó dejar de fumar, yani ya Job kâğıdıyla iç ya da sigarayı bırak. Fransızca baskısının adı Papier à cigarettes Job. Sağ alttaki imzanın yanında yıl da okunuyor: 95.",
      "Job markasının geçmişi 1838'e gider. Fransız zanaatkâr Jean Bardou o yıl ince pirinç kâğıdından sarma kâğıdı defterleri yapmayı düşündü. Markası, aralarında bir baklava dilimi bulunan JB harfleriydi; müşteriler baklavayı O harfi sanıp JOB diye okudu ve ad böyle yerleşti. 1853'te markayı oğlu Pierre 16.000 franka satın aldı ve üretimi Perpignan'da büyüttü. 1889'da şirkette 290 kadın ve 40 erkek çalışıyordu. Marka 1890'ların sonunda Alphonse Mucha'ya da afiş yaptırdı.",
      "Chéret 31 Mayıs 1836'da Paris'te doğdu, on üç yaşında bir litografın yanında çırak oldu ve 1859 ile 1866 arasında Londra'da çalıştı. Kurduğu baskı atölyesini 1881'de Imprimerie Chaix'ye devretti; bu afiş de orada basıldı. Modern afişin babası sayılır, 1890'da Légion d'honneur aldı. Afişlerindeki kadınlara Chérette denirdi; o yıllarda bir kadının herkesin içinde sigara içmesi hoş karşılanmazdı. 1932'de Nice'te öldü.",
    ],
    pairs: ["la-chaine-simpson", "bitter-campari"],
  },
  "william-morris-fruit": {
    kunye: [
      ["Tasarımcı", "William Morris"],
      ["Desen adı", "Fruit (Pomegranate)"],
      ["Yıl", "y. 1862–1866"],
      ["Teknik", "Ahşap kalıpla duvar kâğıdı baskısı"],
      ["Baskı", "Jeffrey & Co., Londra"],
    ],
    paragraphs: [
      "Bu, William Morris'in Fruit adlı duvar kâğıdı deseni; Pomegranate, yani Nar adıyla da bilinir. Morris'in ilk duvar kâğıtlarından biri. Tarihi kaynağa göre değişiyor: William Morris Gallery tasarımı 1862'ye, Victoria and Albert Museum 1865–1866'ya tarihliyor; kâğıt 1866 dolaylarında piyasaya çıktı.",
      "Desende meyve yüklü dallar çapraz olarak tekrar ediyor: nar, limon ve portakal. V&A'daki özgün çizimde zeytin dalları da vardı, bitmiş kâğıtta çıkarıldı. Morris önce Red Lion Square'deki atölyesinde, kazınmış çinko levhalar ve yağlı boyayla kendi baskısını denedi ve sonuç alamadı. Bunun üzerine armut ağacından geleneksel kalıplar oydurdu ve baskıyı, elle basılan duvar kâğıtlarında uzman olan Islington'daki Jeffrey & Co. firmasına verdi. Kâğıtlar distemper denen tutkallı boyayla basıldı.",
      "V&A'nın notuna göre Fruit, baskı defterindeki sıra numarasıyla Daisy ile Trellis arasında yer alıyor ve Morris'in piyasaya çıkan ikinci kâğıdı olabilir. Jeffrey & Co., Morris 1881'de Merton Abbey'de kendi atölyelerini kurduktan sonra da firmanın duvar kâğıtlarını basmayı sürdürdü. Morris (1834–1896) kariyeri boyunca 50'den fazla duvar kâğıdı tasarladı; neredeyse hepsi elle oyulmuş ahşap kalıplarla basıldı.",
    ],
    pairs: ["william-morris-apple", "examples-of-chinese-ornament"],
  },
  "fruit-ding-fuzhi": {
    kunye: [
      ["Sanatçı", "Ding Fuzhi"],
      ["Yıl", "1945"],
      ["Teknik", "Kâğıt üzerine mürekkep ve renk; albüm yaprağı"],
      ["Özgün boyut", "30,8 × 63,8 cm"],
      ["Koleksiyon", "Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "Bu, Ding Fuzhi'nin 1945 tarihli meyve resmi: kâğıt üzerine mürekkep ve renkle yapılmış bir albüm yaprağı, 30,8 × 63,8 cm. New York'taki Metropolitan Museum of Art'ta duruyor; müzeye 1986'da Robert Hatfield Ellsworth'ün bağışıyla girdi.",
      "Müzenin notuna göre Ding her meyveyi kendine özgü dış çizgisiyle verdi. Yandaki yazı da resmin parçası: karakterler Shang hanedanı döneminin kehanet kemiklerindeki yazıdan uyarlanmış. Öküz kürek kemiklerine ve kaplumbağa kabuklarına kazınan bu yazı MÖ 2. binyılın sonlarına tarihleniyor ve Çincenin bilinen en eski yazı biçimi. Yazıyı ilk kez 1899'da Wang Yirong tanıdı; yani Ding'in gençliğinde henüz yeni bir keşifti.",
      "Ding Fuzhi 1879'da Hangzhou'da doğdu. Mühür oymacısıydı ve 1904'te Hangzhou'da kurulan Xiling Mühür Sanatı Derneği'nin dört kurucusundan biriydi. Resmi ara sıra yapardı; yine de bu tür albüm yaprakları çağdaşlarınca beğenildi. Ölüm yılı kaynaklarda 1946 ya da 1949 olarak geçiyor.",
    ],
    pairs: ["lychees-ding-fuzhi", "dish-of-iced-summer-fruit"],
  },
  "fleabag-pink": {
    kunye: [
      ["Dizi", "Fleabag"],
      ["Yaratıcı", "Phoebe Waller-Bridge"],
      ["Yıl", "2016–2019"],
      ["Kanal", "BBC Three, BBC One"],
      ["Tür", "Dizi afişi"],
    ],
    paragraphs: [
      "Bu, Phoebe Waller-Bridge'in yazıp başrolünü oynadığı Fleabag dizisi için tasarlanmış bir afişin pembe zeminli hali. Üstte ikinci sezonun kadrosu rol adlarıyla sıralanıyor: Rahip rolünde Andrew Scott, Claire rolünde Sian Clifford, Vaftiz Annesi rolünde Olivia Colman, Baba rolünde Bill Paterson, Martin rolünde Brett Gelman.",
      "Fleabag önce tek kişilik bir oyundu. Waller-Bridge onu Soho Theatre'daki ön gösterimin ardından 2013'te Edinburgh Fringe'de sahneledi ve Fringe First ödülünü aldı. Oyun aynı yıl Soho Theatre'a döndü. Dizi uyarlamasını Two Brothers Pictures yaptı; ilk sezon 21 Temmuz 2016'da BBC Three'de başladı.",
      "Hikâye Londra'da yaşayan, adı hiç söylenmeyen genç bir kadını izler; öteki ana karakterlerin çoğunun da adı yoktur. Kahraman sık sık kameraya dönüp seyirciyle konuşur, olanları açıklar ya da yorumlar. Dizi altışar bölümlük iki sezondan oluşur. İlk bölümü Tim Kirkby, kalan on bir bölümü Harry Bradbeer yönetti.",
      "Waller-Bridge ilk sezonla 2017'de BAFTA'da komedi dalında En İyi Kadın Oyuncu ödülünü aldı. İkinci sezon 2019'da BBC One'da yayımlandı.",
    ],
    pairs: ["fleabag-blue", "mad-men"],
  },
  "fleabag-blue": {
    kunye: [
      ["Dizi", "Fleabag"],
      ["Yaratıcı", "Phoebe Waller-Bridge"],
      ["Yıl", "2016–2019"],
      ["Yönetmen", "Harry Bradbeer"],
      ["Ödül", "2019'da 6 Emmy"],
    ],
    paragraphs: [
      "Bu, Fleabag dizisi için tasarlanmış bir afişin mavi zeminli hali. Siluetin üzerindeki yazı dizinin yazarını ve başrol oyuncusunu söylüyor: Phoebe Waller-Bridge is Fleabag. Üstteki kadro listesi, Andrew Scott'ın Rahip rolüyle katıldığı ikinci sezona ait.",
      "İkinci sezon 4 Mart ile 8 Nisan 2019 arasında yayımlandı; altı bölümün hepsini Harry Bradbeer yönetti. Scott'ın yanında Fiona Shaw ve Kristin Scott Thomas konuk oyuncu olarak yer aldı. Sian Clifford kahramanın kız kardeşi Claire'i oynadı; Olivia Colman, Bill Paterson ve Brett Gelman da kadrodaydı.",
      "Dizi 2019 Emmy Ödülleri'nde altı ödül aldı: En İyi Komedi Dizisi, Waller-Bridge'e En İyi Kadın Oyuncu ve En İyi Senaryo, Bradbeer'a En İyi Yönetmen, ayrıca oyuncu seçimi ve kurgu ödülleri. Fleabag, Emmy'de En İyi Komedi Dizisi seçilen ilk Britanya yapımı oldu. Ardından En İyi Dizi ve En İyi Kadın Oyuncu dallarında iki Altın Küre geldi. Clifford 2020'de BAFTA kazandı.",
      "Dizi, Waller-Bridge'in 2013'te Edinburgh Fringe'de sahnelediği tek kişilik oyundan doğdu. İki sezon ve toplam 12 bölüm sürdü; ilk sezon 2016'da BBC Three'de yayımlanmıştı.",
    ],
    pairs: ["fleabag-pink", "mad-men"],
  },
  "fine-wind-clear-morning": {
    kunye: [
      ["Sanatçı", "Katsushika Hokusai"],
      ["Eser adı", "Gaifū kaisei (Kırmızı Fuji)"],
      ["Seri", "Fuji Dağı'nın Otuz Altı Görünümü"],
      ["Yıl", "y. 1830–1832"],
      ["Özgün boyut", "24,4 × 35,6 cm"],
    ],
    paragraphs: [
      "Gaifū kaisei, Katsushika Hokusai'nin 1830–1832 arasında yayımlanan Fuji Dağı'nın Otuz Altı Görünümü serisinden bir renkli ağaç baskı. Adı kelimesi kelimesine güney rüzgârı, açık gök demek. Japonya'da daha çok Aka Fuji, yani Kırmızı Fuji adıyla bilinir.",
      "Baskı gerçek bir doğa olayını gösteriyor: sonbahar başında, rüzgâr güneyden esip gök açıkken doğan güneş Fuji'yi kırmızıya boyar. Serideki birçok baskıda Hokusai dağa nereden baktığını adıyla yazar; burada yer belirtilmemiş.",
      "İlk baskılar bugün bilinen hâlinden farklıydı. En erken örneklerde gök düzensiz bir mavi, dağ ise soluktur; bu nadir baskılara Pembe Fuji denir. Sonraki baskılarda benigara adlı kırmızı pigment güçlendirildi, gök düz ve koyu basıldı, orman sınırını çizen yeşil kalıp yeniden oyuldu. Kırmızı Fuji adı bu geç baskılardan gelir.",
      "Seriyi Edo'lu yayıncı Nishimuraya Yohachi çıkardı. Baskının örnekleri British Museum, Metropolitan Museum of Art ve Boston Güzel Sanatlar Müzesi'nde bulunuyor. Mart 2019'da New York'taki bir müzayedede bir örneği 507.000 dolara satıldı. Akira Kurosawa'nın 1990 tarihli Düşler filmindeki Kırmızı Fuji bölümü bu baskıdan esinlenir.",
    ],
    pairs: ["thunderstorm-beneath-the-summit", "great-wave-off-kanagawa"],
  },
  "farmhouse-in-provence": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Diğer adı", "Entrance Gate to a Farm with Haystacks"],
      ["Yıl", "1888"],
      ["Teknik", "Tuval üzerine yağlıboya, 46,1 × 60,9 cm"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
    ],
    paragraphs: [
      "Farmhouse in Provence, Van Gogh'un 1888'de Arles çevresinde yaptığı bir yağlıboya. Saman yığınlı bir çiftliğin giriş kapısını gösterdiği için Entrance Gate to a Farm with Haystacks adıyla da geçer. Aslı Washington'daki National Gallery of Art'ta; tuval 46,1 × 60,9 cm.",
      "Van Gogh Arles'a Şubat 1888'de, her yer karla kaplıyken geldi. Aradığı şey güneyin güçlü ışığıydı: ayrıntıyı silen, biçimleri sadeleştiren, çevresini hayran olduğu Japon ağaç baskılarındaki düz yüzeylere benzeten bir ışık. Arles'a güneyin Japonya'sı diyordu. Bu resimde tamamlayıcı renk çiftleriyle çalıştı: turuncuya karşı mavi, kırmızıya karşı yeşil.",
      "Arles'da geçirdiği yaklaşık 15 ay, yani 444 gün, çok verimli oldu: 200'den fazla resim ve 100 kadar çizim yaptı, 200'den fazla mektup yazdı.",
      "Ressamın ölümünden birkaç ay sonra, 20 Kasım 1890'da, yengesi Johanna van Gogh-Bonger tabloyu Paris'teki Julien Tanguy aracılığıyla Danimarkalı tacir Willy Gretor'a sattı. Gretor onu ressam Maria Slavona'ya hediye etti. Ailsa Mellon Bruce 15 Ağustos 1955'te satın aldı ve 1970'te vasiyetle müzeye bıraktı.",
    ],
    pairs: ["langlois-bridge-at-arles", "cafe-terrace-at-night"],
  },
  "european-architecture-1894": {
    kunye: [
      ["Levha adı", "Eisenbau II (Demir Yapılar II)"],
      ["Yıl", "1894"],
      ["Dil", "Almanca"],
      ["Teknik", "Gravür"],
      ["Tür", "Ansiklopedi levhası"],
    ],
    paragraphs: [
      "Bu, 1894 tarihli Almanca bir ansiklopedi levhası. Başlığı Eisenbau II, yani Demir Yapılar II. Sayfa, 19. yüzyılda demirle kurulan yapılardan on örneği numaralı şekiller halinde gösteriyor; her şeklin altında yapının adı yazıyor.",
      "Ortadaki Eyfel Kulesi, levha basıldığında beş yaşındaydı. Ocak 1887 ile Mart 1889 arasında, 1889 Paris Dünya Sergisi için dövme demirden kuruldu; 300 metrelik yüksekliğiyle 1930'a kadar dünyanın en yüksek yapısıydı. Sol alttaki kubbeli yapı aynı serginin ana binası. Kulenin sağındaki cephe, 1878 sergisi için Champ de Mars'a kurulan saraya ait.",
      "Sol üstteki salon Frankfurt Ana Garı. Gar 18 Ağustos 1888'de açıldı, demir hallerini Johann Wilhelm Schwedler tasarladı; 1915'te Leipzig garı açılana kadar Avrupa'nın en büyük istasyonuydu. Sağ alttaki desenli cephe, Paris yakınlarındaki Noisiel'de Menier çikolata fabrikasının 1872'de Jules Saulnier tarafından yapılan binası. Duvarları yalnızca dolgu işlevi gören ilk gerçek iskelet yapı olarak anılır. Öteki şekiller Paris'teki École des Beaux-Arts'ın cam örtülü avlusunu ve Berlin Stadtbahn'ının demir sütunlarını gösteriyor.",
    ],
    pairs: ["city-and-suburban-architecture", "one-sutton-place-1921"],
  },
  "entrance-of-the-river-signac": {
    kunye: [
      ["Sanatçı", "Paul Signac"],
      ["Eser adı", "Morlaix, Entrance of the River"],
      ["Yıl", "1927"],
      ["Teknik", "Siyah kreyon ve suluboya"],
      ["Koleksiyon", "Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "Bu, Fransız ressam Paul Signac'ın 1927'de siyah kreyon ve suluboyayla yaptığı bir kıyı manzarası. Tam adı Morlaix, Entrance of the River, yani Morlaix, nehrin girişi. 27,7 × 43 cm'lik kâğıt New York'taki Metropolitan Museum of Art'ta, Robert Lehman Koleksiyonu'nda.",
      "Morlaix, Fransa'nın Bretanya bölgesinde, bir körfezin dibindeki kent. Resimdeki fenerli adacık ile arkasındaki alçak kale, körfezin girişindeki Louët Adası ve Château du Taureau ile örtüşüyor. Louët'teki fener 1857'de yapıldı. Kalenin geçmişi daha eski: 1522'de bir İngiliz filosu Morlaix'yi basıp yakınca körfezi koruyacak bir kale kurulmasına karar verildi. Kral I. François 1542'de izin verdi, parasını kentliler ödedi. Kale 1689'dan sonra Vauban'ın raporu üzerine yeniden inşa edildi; iş 1745'te bitti.",
      "Signac 1863'te Paris'te doğdu ve Georges Seurat ile birlikte Yeni İzlenimciliğin öncülerinden oldu. Denizciydi; limanlar, kıyılar ve nehirler ana konusuydu. 1924'ten 1930'a kadar yazlarını Bretanya'da, Lézardrieux'de geçirdi. 1929'da koleksiyoncu Gaston Lévy'nin desteğiyle Fransa'nın yüz limanını suluboyayla resmetmek üzere yola çıktı. 1908'den 1935'teki ölümüne kadar Bağımsız Sanatçılar Derneği'nin başkanıydı.",
    ],
    pairs: ["venice-cross-1903", "beach-at-cabasson"],
  },
  "enlevo-de-miss-europa": {
    kunye: [
      ["Sanatçı", "Nikias Skapinakis"],
      ["Eser adı", "Enlevo de Miss Europa"],
      ["Yıl", "1973"],
      ["Teknik", "Tuval üzerine yağlıboya, 150 × 117 cm"],
      ["Koleksiyon", "Portekiz Devlet Koleksiyonu; Serralves, Porto"],
    ],
    paragraphs: [
      "Bu, Portekizli ressam Nikias Skapinakis'in 1973'te yaptığı yağlıboya tablo: Enlevo de Miss Europa. Enlevo Portekizcede esrime, kendinden geçme demek. Tuval 150 × 117 cm. Portekiz'in Devlet Çağdaş Sanat Koleksiyonu'na ait ve 1990'dan beri emanet olarak Porto'daki Serralves Çağdaş Sanat Müzesi'nde duruyor.",
      "Konu Yunan mitolojisinden. Zeus, Fenikeli prenses Europa'ya yaklaşmak için beyaz bir boğaya dönüşür ve prenses sırtına binince onu kaçırır. Koleksiyon kataloğundaki yoruma göre Skapinakis'in Europa'sı boğanın beyaz postunun yumuşaklığına kendini bırakmıştır; bu da klasik anlatının tersine karşılıklı bir rızayı düşündürür. Serralves'in notu, tablonun mitolojik resim ve çıplak kadın figürü gibi sanat tarihinin ağırbaşlı konularını afiş diliyle ve pop art etkisiyle gündelik hale getirdiğini söylüyor.",
      "Tablo, Skapinakis'in 1970 ile 1979 arasında sürdürdüğü Metamorfozlar dizisinden. Dizi Zeus'un büründüğü hayvanları konu alır: boğa, kuğu, güvercin, guguk kuşu, at ve kartal. Aynı diziden Sedução de Miss Europa 1970, Leda e o cisne 1973 tarihli.",
      "Skapinakis 1931'de Lizbon'da, Yunan kökenli bir ailede doğdu. 1960'larda pop art'ın imge dünyasını kendine göre yorumladı ve Salazar rejimine karşı duran aydınların toplu portrelerini yaptı. 2020'de Lizbon'da öldü.",
    ],
    pairs: ["reclining-nude-lichtenstein", "blue-nude-ii"],
  },
  "enjoy-summer-more-read-books": {
    kunye: [
      ["Sanatçı", "Bill Sokol"],
      ["Yıl", "1966"],
      ["Hazırlayan", "The New York Times"],
      ["Posterdeki dize", "Shakespeare, 18. Sone"],
      ["Tür", "Okuma afişi"],
    ],
    paragraphs: [
      "Bu, The New York Times'ın 1966'da hazırladığı bir okuma afişi; alt köşesinde gazetenin adı yazıyor. Çizim illüstratör Bill Sokol'un. Sokol'un aynı yıla ait başka kitap afişleri de var: Take books along this summer ve Books add something extra.",
      "Resimdeki kitap okuyan adam William Shakespeare. Yanındaki dize onun 18. Sonesi'nin ilk satırı: Shall I compare thee to a summer's day, yani seni bir yaz gününe benzetsem mi. Shakespeare'in 154 sonesinin en bilinenlerinden biri olan bu şiirde konuşan kişi, sevdiğinin yaz gibi geçip gitmeyeceğini, şiir okundukça dizelerde yaşayacağını söyler. Afişin sloganı bu dizeye yaslanıyor: yazın tadını daha çok çıkar, kitap oku.",
      "The New York Times 1960'larda kitapçılar için, satış noktasında kullanılacak tanıtım afişleri hazırlıyordu. Sokol 21 Kasım 1923'te Varşova'da doğdu; çocuk kitapları resimledi, kendi yazıp çizdiği kitaplar da yayımladı.",
    ],
    pairs: ["new-york-book-country", "paris-review"],
  },
  "early-sunday-morning": {
    kunye: [
      ["Sanatçı", "Edward Hopper"],
      ["Yıl", "1930"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "89,4 × 153 cm"],
      ["Koleksiyon", "Whitney Museum of American Art, New York"],
    ],
    paragraphs: [
      "Bu, Edward Hopper'ın 1930'da yaptığı yağlıboya tablo. New York'ta, Seventh Avenue üzerindeki iki katlı bir sıra binayı gösteriyor: altta dükkânlar, üstte daireler. Tuval 89,4 × 153 cm ve New York'taki Whitney Museum of American Art'ta.",
      "Hopper tabloya önce Seventh Avenue Shops, yani Yedinci Cadde Dükkânları adını vermişti; resmin bu caddenin neredeyse birebir çevirisi olduğunu söylerdi. Pazar kelimesini ise sahiplenmedi: sahnenin mutlaka bir pazar günü olması gerekmediğini, o ekin başkası tarafından takıldığını anlattı.",
      "Whitney küratörü Carter Foster, eski fotoğraflardan tabloya kaynaklık eden binayı buldu. Karşılaştırma, Hopper'ın yapıyı değiştirdiğini gösteriyor: üst kata bir bölme ile bir pencere, alt kata bir dükkân ağzı eklemiş. Sağ üst köşedeki koyu dikdörtgen, yapımı süren daha yüksek bir bina. Foster'a göre benzer bir yapı Nighthawks'ın arka planında da duruyor.",
      "Whitney Museum tabloyu yapıldıktan birkaç ay sonra, Gertrude Vanderbilt Whitney'in sağladığı parayla 2.000 dolara satın aldı. Resim müzenin kurucu koleksiyonuna girdi.",
    ],
    pairs: ["nighthawks", "blackwells-island"],
  },
  "one-sutton-place-1921": {
    kunye: [
      ["Mimar", "Mott B. Schmidt"],
      ["Yıl", "1921"],
      ["Teknik", "Kurşun kalem, mürekkep ve suluboya"],
      ["Koleksiyon", "Cooper Hewitt, Smithsonian Design Museum"],
      ["Özgün boyut", "40,1 × 70,9 cm"],
    ],
    paragraphs: [
      "Bu, mimar Mott B. Schmidt'in 1921'de Anne Harriman Vanderbilt için hazırladığı sunum çizimi. Kâğıdın altındaki yazı işi tarif ediyor: House for Mrs. W. K. Vanderbilt, No. 1 Sutton Place, New York. Yan yana duran iki cephe iki ayrı ev gibi görünse de aynı köşe evine ait; soldaki Sutton Place'e, sağdaki 57. Sokak'a bakıyor.",
      "Anne Harriman Vanderbilt'in eşi William K. Vanderbilt 22 Temmuz 1920'de öldü. Vanderbilt, Ocak 1921'de Manhattan'da 57. Sokak ile Sutton Place'in kuzeydoğu köşesindeki dört katlı evi satın aldı. Bitişikteki 3 numarada J. P. Morgan'ın kızı Anne Morgan oturuyordu; aynı sokağa tiyatro ajanı Elisabeth Marbury de yerleşti. Schmidt üçünün evini de çizdi.",
      "Schmidt evi Georgian üslubunda yeniledi; ana kapıyı Christopher Wren'in Londra'daki bir kapısından uyarladı. Girişin hangi sokağa açılacağı için iki seçenek sundu, Vanderbilt 57. Sokak'ı seçti. Yenileme 75.000 dolara mal oldu; iç mekânları Elsie de Wolfe düzenledi.",
      "Mott B. Schmidt 1889'da New York eyaletindeki Middletown'da doğdu ve 1906'da Pratt Institute'u bitirdi. Amerikan Georgian üslubundaki konutlarıyla tanındı; Gracie Mansion'a 1966'da eklenen Susan B. Wagner Kanadı da onun işi. 1977'de öldü. Çizim 1957'den beri Cooper Hewitt koleksiyonunda.",
    ],
    pairs: ["city-and-suburban-architecture", "european-architecture-1894"],
  },
  "dish-of-iced-summer-fruit": {
    kunye: [
      ["Sanatçı", "Ding Fuzhi"],
      ["Yıl", "1945"],
      ["Teknik", "Kâğıt üzerine mürekkep ve renk; albüm yaprağı"],
      ["Özgün boyut", "30,8 × 63,8 cm"],
      ["Koleksiyon", "Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "Bu, Ding Fuzhi'nin 1945 tarihli bir albüm yaprağı. Müze kaydındaki adı Dish of Iced Summer Fruit, yani buzlu yaz meyveleri tabağı. Kâğıt üzerine mürekkep ve renkle yapılmış, 30,8 × 63,8 cm; New York'taki Metropolitan Museum of Art koleksiyonunda. Aynı yıl yapılmış, aynı ölçüdeki Fruit adlı yaprakla birlikte müzeye 1986'da Robert Hatfield Ellsworth'ün bağışıyla girdi.",
      "Ding Fuzhi 1879'da Hangzhou'da doğdu ve asıl olarak resim dışındaki işleriyle bilinir. Köklü ailesinin kitap koleksiyonculuğu geleneğini sürdürdü. Mühür oymacılığında, kısa ve sert kesiklerle çalışan Zhe ekolünü izledi ve bu sanat üzerine kitaplar yayımladı; 1904'te Hangzhou'da Xiling Mühür Sanatı Derneği'ni kuran dört kişiden biriydi. Metropolitan Museum'un notuna göre resmi ara sıra yapardı, yine de bu tür albüm yaprakları çağdaşlarınca beğenildi. Ölüm yılı kaynaklarda 1946 ya da 1949 olarak geçiyor.",
    ],
    pairs: ["fruit-ding-fuzhi", "lychees-ding-fuzhi"],
  },
  "diego-maradona-2019": {
    kunye: [
      ["Film", "Diego Maradona"],
      ["Yönetmen", "Asif Kapadia"],
      ["Yıl", "2019"],
      ["Tür", "Belgesel"],
      ["İlk gösterim", "Cannes, 19 Mayıs 2019"],
    ],
    paragraphs: [
      "Bu, Asif Kapadia'nın 2019 tarihli Diego Maradona belgeselinin afişi. Film, Arjantinli futbolcunun 1984'te Barcelona'dan Napoli'ye geçişini ve orada geçirdiği yılları anlatıyor: iki Serie A şampiyonluğu, 1988–89 UEFA Kupası ve şehrin ona gösterdiği ilgi.",
      "Belgesel neredeyse tümüyle arşiv görüntülerinden kurulu. Malzemenin çekirdeği, Maradona'nın eski menajeri Jorge Cyterszpiler'in 1980'lerin başında tuttuğu iki Arjantinli kameramanın çektiği yüzlerce saatlik kayıt; büyük bölümü daha önce hiç gösterilmemişti. Görüntülerin bir kısmı Buenos Aires'te, Maradona'nın eski eşi Claudia'nın evindeki bir sandıktan çıktı. Kapadia ve arşivcilerden oluşan ekibi malzemeyi üç yıl boyunca çevirip sınıflandırdı.",
      "Kapadia aynı yöntemle daha önce Senna ve Amy belgesellerini yapmıştı; afişin en üstündeki satır bu iki filmi hatırlatıyor. Altındaki dört kelime filmin Maradona'ya bakışını özetliyor: Rebel, Hero, Hustler, God; yani asi, kahraman, düzenbaz, tanrı.",
      "Film ilk kez 19 Mayıs 2019'da Cannes Film Festivali'nde yarışma dışı gösterildi. Omzundaki sakatlık yüzünden Meksika'da kalan Maradona gösterime gelemedi. Birleşik Krallık'ta 14 Haziran 2019'da vizyona giren 130 dakikalık belgesel, BAFTA'da en iyi belgesel dalında aday oldu.",
    ],
    pairs: ["madrid-1982", "grey-gardens"],
  },
  "un-croissant-sil-vous-plait-orange": {
    kunye: [
      ["Konu", "Kruvasan"],
      ["Posterdeki yazı", "Un croissant s'il vous plaît"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster Fransızca bir sipariş cümlesinden oluşuyor: Un croissant s'il vous plaît, yani bir kruvasan lütfen. Köşede de siparişin kendisi duruyor.",
      "Kruvasan Fransa'da 19. yüzyılın ortasında yerleşti. Adı 1853'te lüks ekmekler arasında geçiyor, 1869'da kahvaltının olağan parçası sayılıyor; Charles Dickens da 1872'de ondan söz ediyor. Kökeni Viyana: hilal biçimli kipferli Paris'e 1830'ların sonunda, Richelieu Sokağı'nda bir Viyana fırını açan August Zang getirdi.",
      "Fransız fırınlarında yaygın bir alışkanlık var: tereyağlı kruvasan (croissant au beurre) düz, margarinle yapılan sıradan kruvasan (croissant ordinaire) kıvrık uçlu şekillendirilir. Yasal bir zorunluluğu yok; fırıncıların kendi arasındaki bir işaret. Endüstri de işin içinde: dondurulmuş hazır hamur 1970'lerin sonunda çıktı ve 2008'de Fransız fırın ve pastanelerinde satılan kruvasanların yüzde 30–40'ı bu hamurdan pişiriliyordu.",
    ],
    pairs: ["croissant-sil-vous-plait-blue", "cafe-pour-le-petit-dejeuner"],
  },
  "croissant-sil-vous-plait-blue": {
    kunye: [
      ["Konu", "Kruvasan"],
      ["Posterdeki yazı", "Croissant s'il vous plaît"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu posterin konusu kruvasan. Üzerindeki Fransızca cümle bir fırın siparişi: Croissant s'il vous plaît, yani kruvasan lütfen.",
      "Kruvasanın atası, Avusturya'nın hilal biçimli çöreği kipferl; izi en az 13. yüzyıla kadar sürülüyor. Paris'e 1838 ya da 1839'da geldi: Avusturyalı topçu subayı August Zang, Richelieu Sokağı 92 numarada Boulangerie Viennoise adıyla bir Viyana fırını açtı. Fırının kipferli tutuldu, Parisli fırıncılar onu taklit etti ve çörek Fransızcada hilal anlamına gelen croissant adını aldı. Zang 1848'de Avusturya'ya döndü.",
      "Bugünkü kruvasan daha geç bir iş. Tereyağının mayalı hamurun arasına katlanarak açıldığı tarif ancak 20. yüzyılın başında, 1905–1906 dolayında yazıya geçti. Kruvasanın 1683 Viyana kuşatmasında Osmanlı bayrağındaki hilale bakılarak yapıldığı anlatısı çok yinelenir, ama dönemin kaynaklarında karşılığı yok; hikâye 20. yüzyılda yayıldı.",
    ],
    pairs: ["un-croissant-sil-vous-plait-orange", "bonjour-paris"],
  },
  "crack-down-haring": {
    kunye: [
      ["Sanatçı", "Keith Haring"],
      ["Yıl", "1986"],
      ["Etkinlik", "Crack-Down yardım konseri"],
      ["Yer", "Madison Square Garden, New York"],
      ["Düzenleyen", "Bill Graham"],
    ],
    paragraphs: [
      "Bu, Keith Haring'in 1986'da New York'taki Crack-Down yardım konseri için tasarladığı afiş. Resimde dev bir ayak, iki figürün havaya kaldırdığı crack piposunun üzerine iniyor. Başlık bir kelime oyunu: crack down, İngilizcede bir şeyin üzerine sertçe gitmek demek.",
      "Konseri rock organizatörü Bill Graham, David Maldonado ile birlikte düzenledi. Graham Ağustos 1986'da Bronx'taki eski mahallesini ziyaret etmiş, crack kokainin semtte yol açtığı yıkımı görünce bir yardım gecesi yapmaya karar vermişti. Konser 31 Ekim 1986'da Madison Square Garden'da yapıldı; sahneye çıkanlar arasında Crosby, Stills & Nash, The Allman Brothers Band, Run-D.M.C., Santana ve Rubén Blades vardı. Ertesi gece Felt Forum'da tümüyle Latin müziğine ayrılmış ikinci bir konser verildi.",
      "Haring gecenin program kitapçığını da çizdi. Aynı yılın haziranında, crack bağımlısı olan atölye asistanı Benny Soto için Harlem'de bir el topu kortuna Crack Is Wack resmini yapmış, 3 Ekim'de aynı yeri yeniden boyamıştı. Afişin sağ kenarında K. Haring 86 imzası okunuyor.",
    ],
    pairs: ["crack-is-wack", "crack-is-wack-white"],
  },
  "coffee-oclock": {
    kunye: [
      ["Konu", "Kahve"],
      ["Posterdeki yazı", "Coffee? Several times a day"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster bir soru soruyor: Coffee? Alttaki el yazısı cevabı veriyor: günde birkaç kez, sabah 07.00'den akşam 20.00'ye kadar. Çağdaş bir illüstrasyon; konusu kahve içme alışkanlığının kendisi.",
      "Bu alışkanlığın yazılı tarihi sanıldığından kısa. Kahve bitkisinin yabanisi Etiyopya'dan geliyor, ama içecek olarak izine 15. yüzyıldan önce rastlanmıyor. O yüzyılın sonunda Yemen'deki sufi toplulukları gece ibadetlerinde uyanık kalmak için kahve içiyordu. İstanbul'un ilk kahvehanesi 1554'te, kıta Avrupası'nın ilki 1645'te Venedik'te, İngiltere'nin ilki 1650'de Oxford'da açıldı. İngilizce coffee sözcüğü de Osmanlı Türkçesindeki kahveden, o da Arapça qahwa'dan geliyor.",
    ],
    pairs: ["new-yorker-coffee-break", "coffee-addicts"],
  },
  "cafe-pour-le-petit-dejeuner": {
    kunye: [
      ["Konu", "Moka pot (Moka Express)"],
      ["Tasarım", "Alfonso Bialetti, 1933"],
      ["Posterdeki yazı", "Café pour le petit déjeuner"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Posterdeki Fransızca cümle kahvaltı için kahve demek. Ortadaki çizim ise bir İtalyan icadı: ocakta kahve pişiren köşeli gövdeli moka pot.",
      "Alfonso Bialetti 1919'da Piemonte'deki Crusinallo'da alüminyum işleyen bir atölye kurmuştu. Moka Express adını verdiği kahve demliğini 1933'te satmaya başladı. Ad, Yemen'deki Mokha şehrinden geliyor. İlk tasarımın gövdesi alüminyum, sapı bakalit.",
      "Düzenek üç parçalı. Alttaki hazneye su, ortadaki huni biçimli süzgece çekilmiş kahve konur. Su ısınınca oluşan buhar basıncı suyu kahvenin içinden yukarı iter ve kahve üst haznede toplanır. Basınç 1–2 bar dolayında kalır; espresso makinelerinde bu değer 9 bar.",
      "Moka'yı yaygınlaştıran, işi 1940'larda babasından devralan Renato Bialetti oldu. Büyük bir reklam kampanyası başlattı; şirketin simgesi olan bıyıklı adam figürü, l'omino con i baffi, 1952'de ısmarlandı. Moka Express bugün New York'taki Museum of Modern Art, Londra'daki Design Museum ve Science Museum gibi müzelerin koleksiyonlarında.",
    ],
    pairs: ["coffee-addicts", "un-croissant-sil-vous-plait-orange"],
  },
  "city-and-suburban-architecture": {
    kunye: [
      ["Mimar", "Samuel Sloan"],
      ["Kitap", "City and Suburban Architecture"],
      ["Yıl", "1859"],
      ["Levha", "Tasarım VI, Levha 38: ön cephe"],
      ["Litografi", "L. N. Rosenthal, Philadelphia"],
    ],
    paragraphs: [
      "Bu, Philadelphialı mimar Samuel Sloan'ın 1859'da yayımlanan City and Suburban Architecture, yani Şehir ve Banliyö Mimarisi kitabından bir levha. Kenarlarındaki yazılar yerini söylüyor: Tasarım VI, Levha 38, ön cephe; ölçek bir inçe sekiz fit. Kitap altıncı tasarımı tuğla bir mağaza cephesi olarak adlandırıyor.",
      "Sloan bu tasarımı, pres tuğlanın beyaz mermer süslemelerle birlikte nasıl durduğunu göstermek için koydu. Metninde uzun, düz tuğla cephelerin tekdüzeliğinden yakınır, cepheyi pilastrlarla böler ve genel karakterini İtalyan diye tanımlar. Kornişlerin mermer yerine kalıp tuğladan yapılmasının maliyeti düşüreceğini de not eder. Bu yapı tipinde iç düzenler birbirine çok benzediği için kat planı vermez; cepheyi izleyen 39, 40 ve 41 numaralı levhalar katların ayrıntılarını gösterir.",
      "Kitap Philadelphia'da J. B. Lippincott & Co. tarafından basıldı; alt başlığına göre kamu yapıları, özel konutlar ve ticaret binaları için tasarımlar içeriyor. Başlık sayfası 136 gravürden söz eder. Levhaları, adı sağ alt köşede okunan L. N. Rosenthal bastı.",
      "Samuel Sloan 7 Mart 1815'te Pennsylvania'da doğdu ve 1849'da Philadelphia'da büro açtı. 19. yüzyıl ortasında ABD'de çok satan mimarlık kitaplarının yazarıydı; bunlardan The Model Architect 1852–1853'te çıktı. Mississippi'nin Natchez kentindeki Longwood konağı da onun tasarımı; yapımına 1859'da başlandı ve bitirilemedi. Sloan 19 Temmuz 1884'te öldü.",
    ],
    pairs: ["one-sutton-place-1921", "european-architecture-1894"],
  },
  "cin-cin": {
    kunye: [
      ["Posterdeki yazı", "Cin cin"],
      ["Dil", "İtalyanca"],
      ["Anlamı", "Şerefe"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Cin cin, İtalyanların kadeh kaldırırken söylediği söz; Türkçedeki şerefenin karşılığı. Poster bu sözü bir sofrayla birlikte veriyor: mumlar, kadehler, bir şişe.",
      "Sözün kökeni İtalya'nın çok uzağında. Treccani sözlüğüne göre cin cin, pidgin İngilizcesindeki chinchin'in İtalyanca yazımı. O da Çince bir nezaket sözünün, buyurun, lütfen anlamındaki ch'ing ch'ing'in Kanton ağzındaki söylenişinden geliyor. Sözü Avrupa'ya denizciler taşıdı.",
      "Yaygınlaşmasında bir sahne eserinin de payı var: Sidney Jones'un ilk kez 1896'da Londra'da sahnelenen opereti The Geisha. İtalya'da söz, iki kadehin birbirine değerken çıkardığı sese benzetildi ve sağlığına anlamında bir kadeh sözüne dönüştü. Sözlükte ad olarak da geçiyor: fare un cin cin, birinin şerefine kadeh kaldırmak demek.",
    ],
    pairs: ["real-friends-bring-wine", "aperol-spritz"],
  },
  "chop-suey-hopper": {
    kunye: [
      ["Sanatçı", "Edward Hopper"],
      ["Yıl", "1929"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "81,3 × 96,5 cm"],
      ["Koleksiyon", "Özel koleksiyon"],
    ],
    paragraphs: [
      "Bu, Edward Hopper'ın 1929'da yaptığı yağlıboya tablo. Chop suey, Amerika'daki Çin lokantalarının bilinen yemeği; pencerenin dışındaki tabelada bu yazının bir bölümü görünüyor. Tuval 81,3 × 96,5 cm ve özel bir koleksiyonda.",
      "Sanat tarihçisi Gail Levin'e göre sahne, Hopper çiftinin sık gittiği bir yeri hatırlatıyor: New York'ta Columbus Circle'da, ikinci katta, ucuz bir Çin lokantası. Tablodaki üç kadın figürü için de büyük olasılıkla ressamın eşi Jo Hopper modellik etti. Hopper ile ressam Josephine Nivison 1924'te evlenmişti.",
      "Hopper lokanta sahnelerine başka tablolarda da döndü: iki yıl önce Automat'ı yapmıştı, 1942'de Nighthawks, 1958'de Sunlight in a Cafeteria gelecekti.",
      "Tablo uzun yıllar koleksiyoncu Barney A. Ebsworth'ündü. Ebsworth onu Seattle Art Museum'a vaat etmişti; ölümünün ardından resim terekesine geçti ve satışa çıkarıldı. Kasım 2018'de New York'ta bir müzayedede yaklaşık 92 milyon dolara satıldı. Bu, o güne kadar bir Hopper tablosuna ödenen en yüksek tutardı.",
    ],
    pairs: ["nighthawks", "sunlight-in-a-cafeteria"],
  },
  "examples-of-chinese-ornament": {
    kunye: [
      ["Sanatçı", "Owen Jones"],
      ["Kitap", "Examples of Chinese Ornament"],
      ["Yıl", "1867"],
      ["Teknik", "Kromolitografi (renkli taşbaskı)"],
      ["Yayıncı", "S. & T. Gilbert, Londra"],
    ],
    paragraphs: [
      "Bu, Londralı mimar ve tasarımcı Owen Jones'un 1867'de yayımlanan Examples of Chinese Ornament, yani Çin Süslemesinden Örnekler kitabının renkli başlık sayfası. Kitabın tam adı, örneklerin South Kensington Museum'daki ve başka koleksiyonlardaki nesnelerden seçildiğini söyler. Yüz renkli levhadan oluşur ve kromolitografiyle basılmıştır.",
      "Levhalar boyalı vazolardan, mineli buhurdanlardan ve lake kutulardan alınmış desenleri gösterir. Jones ulusal koleksiyonun yanında Fonthill'li koleksiyoncu Alfred Morrison'ın koleksiyonundan da yararlandı; önsözün tarihi 15 Temmuz 1867. Bu nesnelerin çoğu İngiltere'ye İkinci Afyon Savaşı ve Taiping İsyanı yıllarında, yağmalanan saraylardan gelmişti.",
      "Kitap Jones için bir düzeltmeydi. 1856'da yayımladığı The Grammar of Ornament'te Çin süslemesini hayal gücünden yoksun bulmuştu. Yeni gelen nesneleri görünce fikrini değiştirdi ve önsözde Çin'de çok önemli bir sanat okulunun var olduğunu yazdı.",
      "Jones 1809'da Londra'da doğdu. Elhamra Sarayı üzerine kitabı, kromolitografinin kullanıldığı ilk önemli yayın sayılır. 1851'deki Büyük Sergi'de Crystal Palace'ın iç dekorasyonundan sorumluydu ve demir aksamı kırmızı, sarı ve maviye boyattı. South Kensington Museum'un, bugünkü Victoria and Albert Museum'un öğretim koleksiyonlarına danışmanlık yaptı. 1874'te öldü.",
    ],
    pairs: ["william-morris-fruit", "european-architecture-1894"],
  },
  "casablanca": {
    kunye: [
      ["Film", "Casablanca (Kazablanka)"],
      ["Yönetmen", "Michael Curtiz"],
      ["Film yılı", "1942"],
      ["Afiş", "Pierre Pigeot, 1947, Fransa"],
      ["Oyuncular", "Humphrey Bogart, Ingrid Bergman, Paul Henreid"],
    ],
    paragraphs: [
      "Bu, Casablanca filminin Fransa'daki ilk gösterimi için 1947'de hazırlanan afiş. Çizim Pierre Pigeot'nun; imzası resmin sol alt köşesinde okunuyor. Sahne Rick'in barı: önde Humphrey Bogart, satranç tahtasının karşısında fesli Sydney Greenstreet, sağda Ingrid Bergman'ın profili.",
      "Film ilk kez 26 Kasım 1942'de New York'ta gösterildi; tarih, Müttefiklerin Kuzey Afrika çıkarmasına denk getirilmişti. ABD'deki genel gösterim 23 Ocak 1943'te, Churchill ile Roosevelt'in Kazablanka Konferansı günlerinde başladı. Fransa'ya ise 1947'de geldi. Afişte filmi sunan şirket olarak C.F.R. ve Paris'teki Rue Bassano adresi yazıyor; yazılar Fransızca.",
      "Casablanca, Murray Burnett ile Joan Alison'ın sahnelenmemiş oyunu Everybody Comes to Rick's'ten uyarlandı. Senaryoyu Julius ve Philip Epstein ile Howard Koch yazdı, müziği Max Steiner yaptı. Çekimler 25 Mayıs ile 3 Ağustos 1942 arasında, tek bir havaalanı sahnesi dışında Burbank'taki Warner Bros. stüdyolarında tamamlandı. Film sekiz dalda Oscar'a aday oldu; En İyi Film, En İyi Yönetmen ve En İyi Uyarlama Senaryo ödüllerini aldı.",
      "Pigeot'nun afişinin özgün baskıları çok az. Bir müzayede kaydına göre 120 × 80 cm'lik boy yalnızca taşrada kullanıldı ve bugün bilinen örnek sayısı beşten az.",
    ],
    pairs: ["cabinet-of-dr-caligari", "jour-de-fete"],
  },
  "carol-2015": {
    kunye: [
      ["Film", "Carol"],
      ["Yönetmen", "Todd Haynes"],
      ["Yıl", "2015"],
      ["Oyuncular", "Cate Blanchett, Rooney Mara"],
      ["Kaynak", "Patricia Highsmith, The Price of Salt (1952)"],
    ],
    paragraphs: [
      "Bu, Todd Haynes'in 2015 yapımı Carol filmi için tasarlanmış bir afiş. Üstte Rooney Mara'nın oynadığı Therese, altta Cate Blanchett'in oynadığı Carol var; ikisi mağaza kalabalığının arasından bakıyor. Araya yazılan cümle filmin afiş sloganı: Some people change your life forever, yani bazı insanlar hayatını sonsuza dek değiştirir.",
      "Hikâye 1952 Noel'inde New York'ta geçer. Fotoğrafçı olmak isteyen Therese Belivet, Frankenberg's mağazasının oyuncak reyonunda çalışırken zor bir boşanmanın ortasındaki Carol Aird ile tanışır. Sarah Paulson Abby'yi, Kyle Chandler Harge Aird'ü oynadı.",
      "Film, Patricia Highsmith'in 1952'de Claire Morgan takma adıyla yayımladığı The Price of Salt romanından uyarlandı; yazar kitabı 1990'da kendi adıyla ve Carol başlığıyla yeniden yayımladı. Senarist Phyllis Nagy ilk taslağı 1997'de yazmıştı; proje on yıldan uzun süre bekledi. Çekimler 2014 baharında Ohio'nun Cincinnati kentinde 34 günde tamamlandı. Görüntü yönetmeni Edward Lachman filmi Super 16 mm ile çekti, müziği Carter Burwell besteledi.",
      "Carol ilk kez 17 Mayıs 2015'te Cannes'da gösterildi. Rooney Mara En İyi Kadın Oyuncu ödülünü Emmanuelle Bercot ile paylaştı, film Queer Palm'ı aldı. Ardından altı Oscar, beş Altın Küre ve dokuz BAFTA adaylığı geldi. British Film Institute'ün 2016'daki anketinde tüm zamanların en iyi LGBT filmi seçildi.",
    ],
    pairs: ["the-age-of-innocence", "the-lobster"],
  },
  "carnation-lily-lily-rose": {
    kunye: [
      ["Sanatçı", "John Singer Sargent"],
      ["Yıl", "1885–1886"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "174 × 153,7 cm"],
      ["Koleksiyon", "Tate Britain, Londra"],
    ],
    paragraphs: [
      "Carnation, Lily, Lily, Rose, John Singer Sargent'ın 1885 ve 1886'da iki yaz boyunca üzerinde çalıştığı yağlıboya resim. Tuval 174 × 153,7 cm ölçüsünde ve Londra'da Tate Britain'da. Adı, Joseph Mazzinghi'nin Ye Shepherds Tell Me adlı şarkısının nakaratından geliyor.",
      "Sargent 1885 yazını ressam Francis Davis Millet'nin yanında, Cotswolds'taki Broadway köyünde geçirdi. Resmin fikri o yılın eylül ayında doğdu: Thames'te Pangbourne yakınında bir tekne gezisinde ağaçların ve zambakların arasına asılmış fenerler görmüştü.",
      "Modeller illüstratör Fred Barnard'ın kızları: on bir yaşındaki Dolly ve yedi yaşındaki Polly. Sargent önce Millet'nin beş yaşındaki kızı Katherine'i resmetmeye başlamış, sonra sarı saçları yüzünden Barnard kardeşleri seçmişti. Açık havada, her akşam yalnızca alacakaranlık ışığının uygun olduğu kısa sürede çalıştı. Eylülden kasıma kadar sürdürdü; sonbaharda solan çiçeklerin yerine yapma çiçekler kondu. Ertesi yaz devam etti, tuvalin sol yanından 60 santim kadar kesti ve resmi Ekim 1886'nın sonunda bitirdi.",
      "Tablo 1887'de Londra'da Kraliyet Akademisi'nin yaz sergisinde gösterildi ve aynı yıl Chantrey Vasiyeti fonuyla ulusal koleksiyon için satın alındı. Bir kamu müzesine giren ilk Sargent resmi oldu.",
    ],
    pairs: ["two-girls-on-a-lawn", "the-lantern-bearers"],
  },
  "cannes-2023": {
    kunye: [
      ["Etkinlik", "76. Cannes Film Festivali"],
      ["Tarih", "16–27 Mayıs 2023"],
      ["Afişteki kişi", "Catherine Deneuve"],
      ["Fotoğraf", "Jack Garofalo, 1 Haziran 1968"],
      ["Tasarım", "Hartland Villa"],
    ],
    paragraphs: [
      "Bu, 16–27 Mayıs 2023'te yapılan 76. Cannes Film Festivali'nin resmi afişi. Fotoğraftaki kadın Catherine Deneuve. Kare 1 Haziran 1968'de, Saint-Tropez yakınlarındaki Pampelonne plajında, Alain Cavalier'nin La Chamade filminin çekimleri sırasında çekildi.",
      "Fotoğrafçı, Paris Match dergisinden Jack Garofalo (1924–2005). La Chamade, Françoise Sagan'ın 1965 tarihli romanından uyarlandı. Deneuve filmde Lucile'i oynuyor: varlıklı ve kendinden yaşça büyük bir iş adamıyla yaşayan, sonra kendi yaşında parasız bir gence âşık olan Parisli bir kadın. Karşısında Michel Piccoli var.",
      "Afişi Hartland Villa stüdyosundan Lionel Avignon ve Stefan de Vivies tasarladı; aynı stüdyo 2021 ve 2022 afişlerini de yapmıştı. Festival, seçimini Deneuve'ün sinemadaki cesur ve kural tanımayan duruşuyla açıkladı.",
      "76. festivalin jüri başkanı Ruben Östlund'du. Açılış filmi Maïwenn'in Jeanne du Barry'siydi. Altın Palmiye'yi Justine Triet'nin Anatomie d'une chute filmi kazandı. Onur Palmiyesi Michael Douglas ile Harrison Ford'a verildi.",
    ],
    pairs: ["cannes-2017", "anatomy-of-a-fall"],
  },
  "cannes-2022": {
    kunye: [
      ["Etkinlik", "75. Cannes Film Festivali"],
      ["Tarih", "17–28 Mayıs 2022"],
      ["Afişteki film", "The Truman Show (Peter Weir, 1998)"],
      ["Afişteki kişi", "Jim Carrey"],
      ["Tasarım", "Hartland Villa"],
    ],
    paragraphs: [
      "Bu, 17–28 Mayıs 2022'de yapılan 75. Cannes Film Festivali'nin resmi afişi. Görüntü Peter Weir'in 1998 tarihli The Truman Show filminin son bölümünden: merdiveni çıkan adam, Jim Carrey'nin oynadığı Truman Burbank.",
      "Andrew Niccol'ün yazdığı filmde Truman, yaşadığı kasabanın dev bir stüdyo, hayatının da canlı yayımlanan bir televizyon programı olduğunu bilmez; zamanla şüphelenmeye başlar. Sonunda dekorun kenarına varır: gökyüzü sandığı şey boyalı bir duvardır ve duvardaki merdiven bir çıkış kapısına gider. Afiş bu anı kullanıyor, duvara da festivalin yaşını, 75'i yazıyor. The Truman Show üç dalda Oscar'a aday olmuştu.",
      "Festival seçimini açıklarken filmi Platon'un mağara benzetmesinin bir yorumu olarak andı ve Truman'ın tırmanışını, konukları salona çıkaran kırmızı halılı basamaklara benzetti. Film karesinin hakları Paramount Pictures'a, grafik tasarım Hartland Villa'ya ait.",
      "75. festivalin jüri başkanı Vincent Lindon'du. Açılışı Michel Hazanavicius'un Coupez! (Final Cut) filmi yaptı. Altın Palmiye Ruben Östlund'un Triangle of Sadness filmine gitti; 75. Yıl Ödülü'nü Dardenne kardeşlerin Tori et Lokita'sı aldı. Onur Palmiyesi Forest Whitaker ile Tom Cruise'a verildi.",
    ],
    pairs: ["cannes-2021", "cannes-2023"],
  },
  "cannes-2021": {
    kunye: [
      ["Etkinlik", "74. Cannes Film Festivali"],
      ["Tarih", "6–17 Temmuz 2021"],
      ["Afişteki kişi", "Spike Lee"],
      ["Fotoğraf", "Bob Peterson ve Nike"],
      ["Tasarım", "Hartland Villa"],
    ],
    paragraphs: [
      "Bu, 6–17 Temmuz 2021'de yapılan 74. Cannes Film Festivali'nin resmi afişi. Alt kenardan yukarı bakan yüz, o yılın jüri başkanı Spike Lee. Bir jüri başkanı ilk kez festival afişinde yer aldı.",
      "Görüntü, Lee'nin 1986 tarihli ilk uzun filmi She's Gotta Have It'te oynadığı Mars Blackmon karakterinden geliyor. Lee o filmi 175 bin dolara çekmiş; yazmış, yönetmiş, kurgulamış ve 1986'da Cannes'da Gençlik Ödülü'nü almıştı. Afişte şapkasına festivalin palmiye amblemi kondu. Fotoğraf künyesi Bob Peterson ile Nike'a, grafik tasarım Hartland Villa stüdyosuna ait.",
      "Lee'nin başkanlığı önce 2020 için planlanmıştı; pandemi o yılki festivali engelleyince davet 2021'e taşındı. Festival de başta duyurulan 11–22 Mayıs tarihinden temmuza alındı. Lee, Cannes jürisine başkanlık eden ilk siyah sinemacı oldu.",
      "Açılış filmi Leos Carax'ın Annette'iydi. Altın Palmiye'yi Julia Ducournau'nun Titane filmi kazandı; Ducournau bu ödülü alan ikinci kadın yönetmen ve başkasıyla paylaşmadan alan ilk kadın oldu. Onur Palmiyesi Jodie Foster ile Marco Bellocchio'ya verildi.",
    ],
    pairs: ["cannes-2022", "cannes-2017"],
  },
  "cannes-2017": {
    kunye: [
      ["Etkinlik", "70. Cannes Film Festivali"],
      ["Tarih", "17–28 Mayıs 2017"],
      ["Afişteki kişi", "Claudia Cardinale"],
      ["Fotoğraf", "Roma, 1959"],
      ["Tasarım", "Bronx ajansı, Philippe Savoir"],
    ],
    paragraphs: [
      "Bu, 17–28 Mayıs 2017'de yapılan 70. Cannes Film Festivali'nin resmi afişi. Fotoğraftaki kadın İtalyan oyuncu Claudia Cardinale; kare 1959'da Roma'da bir çatıda çekildi.",
      "Afişi Paris'teki Bronx ajansı tasarladı, görsel kimlik Philippe Savoir'ın. Fotoğraf Archivio Cameraphoto Epoche arşivinden geliyor. Cardinale seçimden onur duyduğunu söyledi, Roma çatılarındaki o dansın 1959'da olduğunu hatırlattı ve festivalin yıldönümünü kutladı.",
      "70. festivalde ana yarışma jürisine Pedro Almodóvar başkanlık etti. Açılış filmi Arnaud Desplechin'in Les Fantômes d'Ismaël'iydi, törenleri Monica Bellucci sundu. Altın Palmiye'yi Ruben Östlund'un The Square filmi kazandı. Yıldönümü için açılan özel bölümde David Lynch'in Twin Peaks: The Return'ü ile Abbas Kiarostami'nin 24 Frames'i gösterildi; Nicole Kidman'a 70. Yıl Ödülü verildi.",
    ],
    pairs: ["cannes-2023", "lavventura"],
  },
  "cabinet-of-dr-caligari": {
    kunye: [
      ["Film", "Das Cabinet des Dr. Caligari"],
      ["Yönetmen", "Robert Wiene"],
      ["Film yılı", "1920"],
      ["Afiş tasarımı", "Karl Oskar Blase, 1964"],
      ["Dağıtımcı", "Atlas Film"],
    ],
    paragraphs: [
      "Bu, Robert Wiene'nin 1920 tarihli sessiz filmi Das Cabinet des Dr. Caligari'nin 1964'teki Alman yeniden gösterim afişi. Tasarım Karl Oskar Blase'nin. Afiş, eski filmleri yeniden salonlara getiren Atlas Film için yapıldı; üzerindeki satırlar gösterimi Erwin Leiser'in hazırladığı bir Atlas retro programı olarak tanıtıyor ve Peter Schirmann'ın yeni müziğini duyuruyor.",
      "Blase (1925–2016) ressam, heykelci, grafik sanatçısı ve küratördü; Kassel'deki sanat yüksekokulunda profesörlük yaptı. 1960'lar boyunca, meslektaşı Hans Hillmann gibi Atlas Film için afişler hazırladı. Alttaki üç yüz filmin oyuncuları: solda Dr. Caligari rolündeki Werner Krauss, ortada Jane'i oynayan Lil Dagover, sağda uyurgezer Cesare'yi canlandıran Conrad Veidt.",
      "Senaryosunu Hans Janowitz ile Carl Mayer'in yazdığı film, bir hipnozcunun uyurgezer bir adamı cinayet işlemekte kullanmasını anlatır. Hermann Warm, Walter Reimann ve Walter Röhrig'in dekorlarıyla Alman dışavurumcu sinemasının belirleyici filmi sayılır; çoğu zaman ilk korku filmlerinden biri olarak anılır. İlk gösterimi 26 Şubat 1920'de Berlin'deki Marmorhaus sinemasında yapıldı.",
      "Filmin özgün adında Cabinet sözcüğü İngilizce yazımıyla geçer; 1964 afişi Almanca yazımı, Kabinett'i kullanıyor. Sağ üstteki sözcükler tanıtım diliyle filmi niteliyor: gizemli, fantastik, devrimci, tekinsiz, şeytani, benzersiz. Altında Almanya'nın en ünlü filmi yazıyor.",
    ],
    pairs: ["tragedy-of-macbeth", "bauhaus-archiv-vom-bauhaus"],
  },
  "brightest-london": {
    kunye: [
      ["Sanatçı", "Horace Taylor"],
      ["Eser adı", "Brightest London and home by Underground"],
      ["Yıl", "1924"],
      ["Yayımlayan", "Underground grubu, Londra"],
      ["Koleksiyon", "London Transport Museum"],
    ],
    paragraphs: [
      "Bu, Horace Taylor'ın 1924'te Londra metrosu için yaptığı afiş. Tam adı Brightest London and home by Underground: en parlak Londra, sonra metroyla eve. Sahne bir akşam eğlencesi; masalarda şampanya, başlarda kâğıt külahlar var, ortada kareli kostümlü iki dansçı gösteri yapıyor. Müze kaydı burayı Londra'nın iş merkezi City'de verilen bir davet olarak tanımlıyor.",
      "Taylor aynı yıl, aynı üslupla bir afiş daha yaptı: Brightest London is best reached by Underground. Onda şık giyimli yolcular yürüyen merdivenlerle istasyona iniyor. Underground grubu o yıllarda afişlerinde işe gidiş gelişin yanında tiyatroları, alışverişi ve gece eğlencesini de öne çıkarıyordu. Yürüyen merdivenli afiş, 2013'te London Transport Museum'daki Poster Art 150 sergisinde ziyaretçi oylarıyla en sevilen metro afişi seçildi.",
      "Horace Taylor 1881'de Londra'nın Islington semtinde doğdu. Camden School of Art'ta, Royal Academy Schools'ta ve Münih'te okudu; mesleğe Manchester Guardian gazetesinde karikatürist olarak başladı. 1922'den sonra afiş tasarımına yöneldi; metro dışında Royal Mail Steam Packet Company ve Orient Line için de çalıştı. 7 Şubat 1934'te Londra'da öldü.",
    ],
    pairs: ["lure-of-the-underground", "southend-on-sea"],
  },
  "bonjour-paris": {
    kunye: [
      ["Konu", "Café de Flore"],
      ["Adres", "172 boulevard Saint-Germain, Paris"],
      ["Açılış", "1880'ler"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster Paris'te bir kahvaltı masasını gösteriyor: kruvasanlar, kahve fincanları ve üzerinde Café de Flore yazan bir masa. Çağdaş bir illüstrasyon; konusu şehrin en tanınmış kafelerinden biri.",
      "Café de Flore, Saint-Germain-des-Prés'de, Saint-Germain Bulvarı ile Saint-Benoît Sokağı'nın köşesinde. 1880'lerde açıldı; kafenin kendi anlatımına göre büyük olasılıkla 1887'de. Adını, bulvarın karşı yakasında duran küçük bir Flora heykelinden aldı. Flora, Roma mitolojisinde çiçeklerin ve baharın tanrıçası.",
      "Kafe, yazarların çalışma masası olarak ün yaptı. Guillaume Apollinaire 1913 dolaylarında müdavimi oldu ve 1917 baharında André Breton ile Philippe Soupault'yu burada tanıştırdı. 1939'da işletmeyi Paul Boubal satın aldı. İşgal yıllarında Simone de Beauvoir ve Jean-Paul Sartre günlerini Flore'da yazarak geçirdi. James Baldwin de 1953'te yayımlanan ilk romanı Go Tell It on the Mountain'ın büyük bölümünü burada yazdı.",
      "Edebiyatla bağ sürüyor: Frédéric Beigbeder ile Carole Chrétiennot'nun 1994'te kurduğu Prix de Flore her yıl bu kafede veriliyor.",
    ],
    pairs: ["croissant-sil-vous-plait-blue", "cafe-terrace-at-night"],
  },
  "boating-manet": {
    kunye: [
      ["Sanatçı", "Édouard Manet"],
      ["Eser adı", "En bateau (Kayıkta)"],
      ["Yıl", "1874"],
      ["Teknik", "Tuval üzerine yağlıboya, 97,2 × 130,2 cm"],
      ["Koleksiyon", "The Metropolitan Museum of Art, New York"],
    ],
    paragraphs: [
      "En bateau, yani Kayıkta, Édouard Manet'nin 1874 yazında yaptığı yağlıboya. Aslı New York'taki Metropolitan Museum of Art'ta; tuval 97,2 × 130,2 cm.",
      "Manet o yazı Gennevilliers'de geçirdi. Seine'in karşı kıyısındaki Argenteuil'de Claude Monet oturuyordu; Manet sık sık oraya geçiyor, Monet ve Renoir'la vakit geçiriyordu. Tablo Argenteuil'de yapıldı. Aynı yılın baharında Monet ve arkadaşları, sonradan Birinci Empresyonist Sergi diye anılacak sergiyi açmıştı. Manet onlarla sergilemeyi kabul etmedi, ama bu resimde genç meslektaşlarının açık renklerini ve hafif fırçasını benimsedi.",
      "Dümendeki adam için ressamın kayınbiraderi Rodolphe Leenhoff'un poz verdiği düşünülüyor. Kadının kim olduğu kesin bilinmiyor; bazı sanat tarihçileri Camille Monet olduğunu öne sürer. Kayığın ve yelkenin kenardan kesilmesi, geniş renk yüzeyleri ve çapraz çizgiler Japon baskılarından geliyor.",
      "Tablo 1879 Salonu'nda sergilendi. Ressam Mary Cassatt onu resimde son söz diye niteledi ve New Yorklu koleksiyoner dostları Louisine ve H. O. Havemeyer'e satın almalarını önerdi. Çift tabloyu 1895'te aldı; 1929'da Louisine Havemeyer'in vasiyetiyle müzeye geçti.",
    ],
    pairs: ["the-railway-manet", "the-boating-party"],
  },
  "the-boating-party": {
    kunye: [
      ["Sanatçı", "Mary Cassatt"],
      ["Yıl", "1893–1894"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "90 × 117,3 cm"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
    ],
    paragraphs: [
      "The Boating Party, Amerikalı ressam Mary Cassatt'ın 1893–1894 kışında Fransız Rivierası'ndaki Antibes'de yaptığı yağlıboya tablo. Bugün Washington'daki National Gallery of Art'ta.",
      "Cassatt 1894'ün ocak ve şubat aylarında annesiyle birlikte Antibes'de, La Cigaronne adlı villada kalıyordu. 90 × 117,3 cm'lik tuval onun en büyük resimlerinden biri; sanat tarihçisi Frederick A. Sweet onu ressamın giriştiği en iddialı tablolar arasında sayar. Bir yıl önce, 1893'te Chicago'daki Dünya Kolomb Sergisi'nin Kadınlar Binası için Modern Woman adlı büyük boy resmini bitirmişti.",
      "Teknedeki kadının ve çocuğun kim olduğu bilinmiyor. Resimde Japon ağaç baskılarının etkisi görülür. Sweet, Édouard Manet'nin 1874 tarihli En bateau tablosunun da esin kaynağı olabileceğini öne sürdü.",
      "Cassatt tabloyu uzun süre elinde tuttu. 1914'te, ailesine söz verdiği için satmayacağını söyledi; sonradan yine de satışa çıkardı. Tablo 1918'de New York'ta Durand-Ruel galerisindeydi. Koleksiyoncu Chester Dale onu 1 Ekim 1929'da satın aldı; 1963'te Chester Dale Koleksiyonu ile birlikte National Gallery of Art'a geçti. 1966'da bir ABD posta pulunda kullanıldı.",
    ],
    pairs: ["boating-manet", "carnation-lily-lily-rose"],
  },
  "blue-nude-ii": {
    kunye: [
      ["Sanatçı", "Henri Matisse"],
      ["Eser adı", "Nu bleu II"],
      ["Yıl", "1952"],
      ["Teknik", "Guajla boyanmış, kesilip yapıştırılmış kâğıt"],
      ["Koleksiyon", "Centre Pompidou, Paris"],
    ],
    paragraphs: [
      "Nu bleu II, yani Mavi Nü II, Henri Matisse'in 1952'de yaptığı kâğıt kesme. Guajla boyanmış kâğıtlar kesilip tuvale gerilmiş kâğıdın üzerine yapıştırılmış; 103,8 × 86 cm ölçüsünde. 1984'te satın alınarak Paris'teki Centre Pompidou'nun koleksiyonuna girdi.",
      "Matisse 1952'de dört oturan Mavi Nü yaptı. İlk başladığı IV numaraydı; onu bitirmeden bir kenara koydu, öteki üçünü hızla tamamladı ve diziyi yine onunla kapattı. Bugün Nu bleu I Basel yakınlarındaki Fondation Beyeler'de, II ve III Centre Pompidou'da. IV ise Musée d'Orsay'e ait ve Nice'teki Musée Matisse'te duruyor.",
      "Dizi Nice'te, ressamın Hôtel Régina'daki geniş atölyesinde ortaya çıktı. Anlatılana göre figürler makasın tek bir hamlesiyle, on on beş dakikada kesildi.",
      "Oturan nü, Matisse'in yıllarca döndüğü bir pozdu: 1910 tarihli Oturan Nü, Olga'da ve Deniz Kabuklu Venüs'ün 1932 versiyonunda da aynı duruş var. Mavi Nü'lerde biçimlerin arasında bırakılan boşluklar eklem yerlerini belirliyor ve gövdeye hacim veriyor. Centre Pompidou bu işleri doğrudan renkle yontulmuş heykeller olarak tanımlıyor.",
    ],
    pairs: ["matisse-berggruen-1953", "madame-de-pompadour-matisse"],
  },
  "blackwells-island": {
    kunye: [
      ["Sanatçı", "Edward Hopper"],
      ["Yıl", "1928"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "87,6 × 151,1 cm"],
      ["Koleksiyon", "Crystal Bridges Museum of American Art, Bentonville"],
    ],
    paragraphs: [
      "Bu, Edward Hopper'ın 1928'de yaptığı yağlıboya tablo. New York'ta, Manhattan ile Queens arasında, East River'ın ortasındaki adayı gösteriyor: eski adıyla Blackwell's Island, bugünkü adıyla Roosevelt Island. Tuval 87,6 × 151,1 cm ile Hopper'ın en büyük yağlıboyalarından biri ve Arkansas'ın Bentonville şehrindeki Crystal Bridges Museum of American Art'ta.",
      "Ada adını 18. ve 19. yüzyılda sahibi olan Blackwell ailesinden aldı. New York şehri 19 Temmuz 1828'de adayı 32.000 dolara satın aldı ve üzerine bir dizi kurum kurdu: 1830'da açılan cezaevi, 1839'da bir akıl hastanesi, 1856'da çiçek hastanesi. Belediye meclisi 1921'de adı Welfare Island olarak değiştirdi; Hopper yedi yıl sonra tablosuna yine eski adı verdi. Bugünkü ad 20 Ağustos 1973'ten, Franklin D. Roosevelt'in anısına.",
      "Whitney Museum of American Art'ta bu tablo için yapılmış dört hazırlık eskizi bulunuyor. Resmi 1929'da Bostonlu William G. Russell Allen aldı; 1950'de New Haven'dan Christopher Tunnard ile eşine geçti. 23 Mayıs 2013'te New York'ta müzayedeye çıktı ve aynı yıl Crystal Bridges tarafından satın alındı. Müze onu 18 Ocak ile 21 Nisan 2014 arasında eskizleriyle birlikte sergiledi.",
    ],
    pairs: ["early-sunday-morning", "ground-swell"],
  },
  "bitter-campari": {
    kunye: [
      ["Sanatçı", "Leonetto Cappiello"],
      ["Eser adı", "Lo Spiritello"],
      ["Yıl", "1921"],
      ["Marka", "Campari"],
      ["Tür", "Reklam afişi"],
    ],
    paragraphs: [
      "Bu, Leonetto Cappiello'nun 1921'de Campari için yaptığı afiş. Lo Spiritello, yani Küçük Cin adıyla bilinir. Portakal kabuğunun içinden çıkan kırmızı giysili figür elinde bir Campari şişesi tutuyor.",
      "Campari, bitki ve meyvelerin alkol ve suda demlenmesiyle yapılan koyu kırmızı, acı bir aperitif. 1860'ta Novara'da Gaspare Campari tarafından bulundu. Şirket ilk üretim tesisini 1904'te Milano yakınlarındaki Sesto San Giovanni'de açtı; Gaspare'nin oğlu Davide Campari'nin yönetiminde içki önce Nice'e, sonra denizaşırı ülkelere satılmaya başladı. Negroni ve Americano kokteyllerinin temel malzemesidir; çoğu zaman soda ya da narenciye suyuyla, bir dilim portakalla servis edilir. Marka sonraki yıllarda da sanatçılarla çalıştı: Campari Soda şişesini 1932'de Fortunato Depero tasarladı.",
      "Cappiello 9 Nisan 1875'te Livorno'da doğdu, karikatürleriyle tanındı ve 1898'de Paris'e yerleşti. Afişlerinde tek bir figürü düz, koyu bir zeminin önüne koydu; modern reklamın babası diye anılması bu yaklaşımdan gelir. 1900'den Birinci Dünya Savaşı'na kadar basımcı Vercasson için çalıştı, savaşta İtalyan ordusunda tercümanlık yaptı. Campari afişi, Paris'teki Devambez yayıneviyle sözleşme imzaladığı 1921 yılının işlerinden. 1942'de Cannes'da öldü.",
    ],
    pairs: ["negroni", "job-cigarette-papers"],
  },
  "bicycle-road-maps": {
    kunye: [
      ["Sanatçı", "Edward Penfield"],
      ["Eser adı", "Bicycle Road Maps in Harper's Round Table"],
      ["Yıl", "1895"],
      ["Yayıncı", "Harper & Brothers, New York"],
      ["Özgün boyut", "47 × 34 cm"],
    ],
    paragraphs: [
      "Bu, Harper's Round Table dergisinde yayımlanan bisiklet yol haritalarını duyuran 1895 tarihli afiş. Çizim Edward Penfield'in, yayıncı Harper & Brothers. Özgün baskıda başlığın devamı da okunur: haritalar Harper's Round Table'da, fiyatı beş sent, bütün gazete bayilerinde.",
      "Harper's Round Table, Harper & Brothers'ın gençlik dergisiydi. 1879'da Harper's Young People adıyla haftalık olarak çıkmaya başladı; Nisan 1895'in sonunda adı değişti ve dergi ergenlik çağındaki erkek çocuklara yöneldi. Afiş bu yeni adla çıkan ilk yıla ait. Yayınevi aynı yıl haritaları ayrıca da bastı: Library of Congress'te New Haven ile New London arasını gösteren 1895 tarihli bir Harper bisiklet yol haritası duruyor. Dergi 1899'da kapandı.",
      "Afişteki harita New York'un kuzeyinde, Hudson Nehri'nin doğu kıyısını izleyen bir rotayı gösteriyor. Üzerindeki yer adları okunabiliyor: Kings Bridge, Yonkers, Hastings, Dobbs Ferry, Irvington, Tarrytown ve en kuzeyde Sleepy Hollow. Kırmızı çizgi rotayı işaretliyor. Havalı lastiğin 1888'de icadından sonra bisiklet moda olmuş, 1890'lar bisiklet patlaması yıllarına dönüşmüştü; haritalar bu okur için hazırlandı.",
    ],
    pairs: ["man-riding-bicycle-penfield", "la-chaine-simpson"],
  },
  "beach-at-cabasson": {
    kunye: [
      ["Sanatçı", "Henri-Edmond Cross"],
      ["Yıl", "1891–1892"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "65,3 × 92,3 cm"],
      ["Koleksiyon", "Art Institute of Chicago"],
    ],
    paragraphs: [
      "Beach at Cabasson, Henri-Edmond Cross'un 1891–1892'de yaptığı yağlıboya resim. Fransızca adı Plage de Baigne-Cul; müze kaydında Beach at Cabasson (Baigne-Cul) olarak geçiyor. Tuval 65,3 × 92,3 cm ölçüsünde, sol altta ressamın imzası var. 1983'ten beri Art Institute of Chicago koleksiyonunda.",
      "Cabasson, Fransa'nın Akdeniz kıyısında küçük bir yerleşim. Cross 1891'de romatizmal hastalığı yüzünden buraya taşındı. Müzeye göre taşınma resmini de değiştirdi: rengi küçük nokta ve çizgilere bölen, o yıllarda bilimsel Empresyonizm de denen Neo-Empresyonist tekniği kıyıya yerleştikten sonra benimsedi. Bu tuval o tekniğin ilk örneklerinden.",
      "Resim 1892'de Paris'te Bağımsız Sanatçılar Derneği'nin sergisinde gösterildi. Aynı yılın aralık ayında Neo-Empresyonist ressamların Hôtel Brébant'daki sergisine, 1893'te de Brüksel'de Les XX grubunun sergisine girdi.",
      "Cross sonradan yakındaki Saint-Clair'e yerleşti. 1892'de Paul Signac da aynı kıyıdaki Saint-Tropez'ye geldi. Henri Matisse, André Derain ve Albert Marquet, Cross'un bahçesindeki toplantılara katılan ressamlar arasındaydı. Cross 1910'da Saint-Clair'de öldü.",
    ],
    pairs: ["venice-cross-1903", "entrance-of-the-river-signac"],
  },
  "bauhaus-three-circles": {
    kunye: [
      ["Konu", "Bauhaus ve temel geometrik biçimler"],
      ["Posterdeki yazı", "BAUHAUS"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, daire ve yarım dairelerden kurulmuş, Bauhaus üslubunda çağdaş bir poster.",
      "Daire, yarım küre ve silindirle tasarlamak Bauhaus'un maden atölyesinin alışkanlığıydı. Atölye 1923'te László Moholy-Nagy'nin yönetiminde yeniden düzenlendi. Wilhelm Wagenfeld ile Carl Jakob Jucker'in 1923–1924 tarihli masa lambası orada yapıldı: dairesel bir taban, silindir bir gövde, küre biçiminde opak camdan bir başlık. Marianne Brandt atölyedeki ilk yılının sonunda, 1924'te, gövdesi yarım küre, kulpu bir daire dilimi olan çay demliğini tasarladı. Lambanın 1924'teki ilk satış denemeleri tutmadı, çünkü parçaların çoğu hâlâ okulda elle birleştiriliyordu. Moholy-Nagy 1928'de ayrılınca atölyeyi Brandt yönetti.",
    ],
    pairs: ["bauhaus-geometric-orange", "bauhaus-1919-circles"],
  },
  "bauhaus-1919-teal-orange": {
    kunye: [
      ["Konu", "Bauhaus hazırlık kursu (Vorkurs)"],
      ["Posterdeki yazı", "Bauhaus 1919"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, daire, üçgen ve kareyle kurulmuş, Bauhaus üslubunda çağdaş bir poster. Üzerindeki 1919 okulun kuruluş yılı.",
      "Aynı birkaç biçimi ve rengi her karede başka türlü birleştirmek, Bauhaus'ta öğrencilerin atölyelerden önce geçtiği hazırlık kursunun, Vorkurs'un alıştırmalarını hatırlatıyor. Kursu 1919'da İsviçreli ressam Johannes Itten kurdu; malzemelerin özelliklerini, kompozisyonu ve rengi öğretiyordu. Itten renk karşıtlıklarını yedi türe ayırdı ve sonradan Renk Sanatı adlı kitabında on iki renkli bir renk çemberi yayımladı. 1923'te okuldan ayrılınca kursu László Moholy-Nagy devraldı ve Josef Albers ile birlikte yürüttü.",
    ],
    pairs: ["bauhaus-1919-circles", "bauhaus-geometric-orange"],
  },
  "bauhaus-juli-1923": {
    kunye: [
      ["Konu", "1923 Bauhaus Sergisi'nin duyuruları"],
      ["Posterdeki yazı", "BAUHAUS, JULI 1923"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus üslubunda yapılmış çağdaş bir poster. Üzerindeki yazılar iki ayrı kaynaktan geliyor. BAUHAUS ve JULI 1923, okulun Weimar'daki ilk büyük sergisinin duyurularını hatırlatıyor; o serginin afiş ve kartpostallarında tarih Temmuz'dan Eylül'e 1923 diye geçer. Üstteki Führend in der Herrenmode, yani erkek modasında önde, ile Sütterlin Badenerstrasse satırı ise eski afiş kayıtlarına göre Zürih'teki bir erkek giyim mağazasının 1950'lerdeki reklamından.",
      "Sergi 15 Ağustos 1923'te açıldı ve 30 Eylül'e kadar sürdü. Duyuru işlerini okul kendi içinde çözdü: afişleri öğrenciler tasarladı, on altı öğretmen ve öğrenci yirmi kartpostallık bir dizi hazırladı. Kartların arasında Lyonel Feininger, Wassily Kandinsky, Paul Klee ve Oskar Schlemmer'in işleri vardı. Sergi kataloğunun kapağını o sırada öğrenci olan Herbert Bayer elle yazdı.",
    ],
    pairs: ["bauhaus-1923-triangle", "bauhaus-ausstellung-weimar-1923"],
  },
  "bauhaus-geometric-orange": {
    kunye: [
      ["Konu", "Bauhaus ve desen"],
      ["Posterdeki yazı", "BAUHAUS"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, yarım ve çeyrek dairelerden kurulmuş bir desen posteri; Bauhaus üslubunda çağdaş bir tasarım.",
      "Tekrarlanan desen, Bauhaus'ta en çok dokuma atölyesinin işiydi. Atölye Weimar yıllarında bir kadınlar bölümü olarak başladı. 1919'da okula giren Gunta Stölzl, Dessau'ya taşınmayla atölyenin teknik yönetimini aldı ve 1927'de genç usta unvanıyla başına geçti. Onun döneminde atölye resimsi işlerden soyut, makineyle üretilebilecek kumaşlara yöneldi; Anni Albers ve Otti Berger yanında çalıştı. Okulun en çok satan ürünü de bir desen işiydi: Rasch firmasının 1929'da ilk koleksiyonunu çıkardığı Bauhaus duvar kâğıtları birkaç yıl içinde altı milyonu aşkın rulo sattı.",
    ],
    pairs: ["bauhaus-three-circles", "bauhaus-1919-teal-orange"],
  },
  "bauhaus-1923-triangle": {
    kunye: [
      ["Konu", "Bauhaus, 1923"],
      ["Posterdeki yazı", "BAUHAUS 1923, SUTTERLIN BADENERSTRASSE 109"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus üslubunda yapılmış çağdaş bir poster; okulun 1923'te bastığı bir afiş olduğuna dair kayıt yok. Alttaki adres satırı Bauhaus'a ait görünmüyor: eski afiş kayıtlarına göre Sütterlin, Zürih'te Badenerstrasse 109'daki bir erkek giyim mağazasıydı ve aynı satır mağazanın 1950'lerdeki bir reklam afişinde geçiyor. Bauhaus 1923'te Weimar'daydı.",
      "1923 okul için bir dönüm yılıydı. Hazırlık kursunu kuran Johannes Itten, mistik eğilimleri Walter Gropius'un seri üretime yönelen çizgisiyle çatışınca ayrıldı. Yerine gelen Macar sanatçı László Moholy-Nagy kursu yeniden yazdı ve maden atölyesinin başına geçti. Aynı yaz okul ilk büyük sergisini açtı; Gropius'un açılış konuşmasının başlığı yeni yönü özetliyordu: Sanat ve Teknik, Yeni Bir Birlik.",
    ],
    pairs: ["bauhaus-juli-1923", "bauhaus-ausstellung-stripes"],
  },
  "bauhaus-double-eye": {
    kunye: [
      ["Konu", "Bauhaus ve Yeni Görme"],
      ["Posterdeki yazı", "Bauhaus 1919"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, iki gözden oluşan, Bauhaus üslubunda çağdaş bir poster. Altındaki 1919 okulun kuruluş yılı. Göz, okulun belgelenmiş bir amblemi ya da afiş motifi olarak geçmiyor.",
      "Görmek ise Bauhaus'ta başlı başına bir konuydu. 1923'te okula katılan László Moholy-Nagy, 1925'te Bauhaus Kitapları dizisinin sekizinci cildi olarak Malerei, Photographie, Film'i, yani Resim, Fotoğraf, Film'i yayımladı. Kitapta Neues Sehen, yani Yeni Görme kavramını ortaya attı: fotoğraf makinesi, insan gözünün kendi başına göremediği bakış biçimlerini gösterebilirdi. Moholy-Nagy fotogramlar da yaptı; tekniği ona 1922 yazında eşi Lucia Moholy tanıtmıştı ve ışığa duyarlı kâğıdın üzerine nesneler koyarak çalışıyordu. 1937'de Chicago'da New Bauhaus'u kurdu.",
    ],
    pairs: ["bauhaus-single-eye", "bauhaus-riot"],
  },
  "bauhaus-archiv-bestande": {
    kunye: [
      ["Kurum", "Bauhaus-Archiv, Berlin"],
      ["Sergi", "Das Bauhaus: Bestände des Museums"],
      ["Özgün afiş", "Walter Allner, 1973"],
      ["Adres", "Schloßstraße 1, Berlin-Charlottenburg"],
      ["Tür", "Sergi afişi"],
    ],
    paragraphs: [
      "Bu, Berlin'deki Bauhaus-Archiv'in koleksiyon sergisinin afişi: Das Bauhaus: Bestände des Museums, yani Bauhaus: Müzenin Koleksiyonu. Müzenin kendi kayıtlarına göre bu serginin 1973 tarihli afişini Walter Allner tasarladı ve konu olarak okulun temel biçimleriyle renklerini aldı.",
      "Allner 1909'da doğdu, 1927–1930 arasında Dessau'da Bauhaus'ta okudu; hocaları arasında Josef Albers, Wassily Kandinsky, Paul Klee ve Joost Schmidt vardı. Afişi yaptığı sırada Amerika Birleşik Devletleri'nde yaşıyordu ve 1962'den 1974'e kadar Fortune dergisinin sanat yönetmeniydi. Arşiv Berlin'e yeni taşınmıştı; Allner müze için Bauhaus derslerine gönderme yapan iki afiş hazırladı. İkincisi 1979'da, koleksiyonun yeni binadaki sergisini duyurdu. Allner 2006'da öldü.",
      "Afişteki adres, Schloßstraße 1, arşivin Charlottenburg Sarayı'nın karşısındaki geçici yeriydi. Alt satır açılış saatlerini veriyor: pazartesi, perşembe, cuma, cumartesi ve pazar 11.00–18.00, çarşamba 14.00–21.00, salı kapalı. Bauhaus-Archiv 1960'ta Hans Maria Wingler tarafından Darmstadt'ta kuruldu. Walter Gropius'un tasarımına dayanan kalıcı binası 1979'da Berlin'de tamamlandı.",
    ],
    pairs: ["bauhaus-archiv-vom-bauhaus", "max-bill"],
  },
  "bauhaus-ausstellung-weimar-1923": {
    kunye: [
      ["Etkinlik", "Bauhaus Sergisi, Weimar"],
      ["Sergi tarihi", "15 Ağustos ile 30 Eylül 1923 arası"],
      ["Özgün tasarım", "Fritz Schleifer, 1923"],
      ["Özgün teknik", "Taşbaskı, 100,3 × 73,3 cm"],
      ["Tür", "Sergi afişi, yeniden çizim"],
    ],
    paragraphs: [
      "Bu, Bauhaus'un 1923 yazında Weimar'da açtığı ilk büyük sergi için Fritz Schleifer'in tasarladığı afişin yeniden çizilmiş, siyah beyaz bir versiyonu. Schleifer 1922–1924 arasında Weimar'da okulun öğrencisiydi; Oskar Schlemmer ve Wassily Kandinsky ile çalıştı. Afişi Weimar'daki Reineck & Klein matbaası taşbaskı olarak, yaklaşık 1.000 adet bastı.",
      "Dikdörtgenlerden kurulan profil, Bauhaus'un amblemindeki baş. Amblemi Oskar Schlemmer tasarladı ve okul onu 1922'de benimsedi; ondan önce, 1919–1921 arasında, Karl Peter Röhl'ün yıldız adam figürü kullanılıyordu. Sergi afişi için açılan yarışmada Schlemmer'in ambleminin kullanılması şarttı.",
      "Sergi, okulu finanse eden Thüringen hükümetinin istediği bir hesap verme gösterisiydi. Afişte Temmuz'dan Eylül'e 1923 yazıyor; kapılar 15 Ağustos'ta açıldı ve sergi 30 Eylül'e kadar sürdü. Bauhaus Haftası adlı bir etkinlik dizisiyle başladı. Walter Gropius açılışta Sanat ve Teknik: Yeni Bir Birlik başlıklı konuşmasını yaptı.",
      "Serginin merkezinde ressam Georg Muche'nin tasarladığı, dört ayda inşa edilen ve okulun atölyelerinde döşenen örnek ev Haus am Horn vardı. Weimar belediyesinin bugünkü değerlendirmesine göre sergi mali açıdan zararla kapandı, ama Bauhaus'u Almanya'da ve yurt dışında tanınır yaptı. Haus am Horn 1996'dan beri UNESCO Dünya Mirası Listesi'nde.",
    ],
    pairs: ["bauhaus-ausstellung-stripes", "bauhaus-exhibition-1923-blocks"],
  },
  "bauhaus-ausstellung-stripes": {
    kunye: [
      ["Konu", "1923 Bauhaus Sergisi, Weimar"],
      ["Posterdeki yazı", "BAUHAUS AUSSTELLUNG, JULI-SEPT 1923"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus'un 1923'teki Weimar sergisine gönderme yapan çağdaş bir poster. BAUHAUS AUSSTELLUNG ve JULI-SEPT 1923 yazıları serginin özgün duyurularından alınmış. Yandaki Sütterlin Badenerstrasse satırının sergiyle ilgisi yok: eski afiş kayıtlarına göre bu, Zürih'teki bir erkek giyim mağazasının adı ve adresi.",
      "Serginin en bilinen özgün afişi Joost Schmidt'in. Schmidt o sırada heykel öğrencisiydi; tasarımını bir yarışma için hazırladı ve dairelerle karelerden bir haç biçiminde kurdu. Yarışma şartı gereği Oskar Schlemmer'in Bauhaus amblemini de içine yerleştirdi. Sonradan okulda öğretmen oldu, baskı ve reklam atölyesini yönetti. Sergi 15 Ağustos 1923'te bir etkinlik haftasıyla açıldı: Walter Gropius'un açılış konuşmasını Wassily Kandinsky'nin sentetik sanat üzerine konferansı ile Hollandalı mimar Oud'un konferansı izledi.",
    ],
    pairs: ["bauhaus-ausstellung-weimar-1923", "bauhaus-juli-1923"],
  },
  "bauhaus-archiv-vom-bauhaus": {
    kunye: [
      ["Kurum", "Bauhaus-Archiv, Berlin"],
      ["Sergi", "Vom Bauhaus: Bestände in Auswahl"],
      ["Adres", "Schloßstraße 1, Berlin-Charlottenburg"],
      ["Dönem", "1970'ler"],
      ["Tür", "Sergi afişi"],
    ],
    paragraphs: [
      "Bu, Berlin'deki Bauhaus-Archiv'in koleksiyon sergisini duyuran bir afiş. Başlığı Vom Bauhaus: Bestände in Auswahl, yani Bauhaus'tan: Koleksiyondan Seçmeler. Üstteki adres satırı afişin dönemini veriyor: Schloßstraße 1, Charlottenburg Sarayı'nın karşısı. Arşiv bu geçici adreste 1970'lerde, kendi binası bitene kadar kaldı.",
      "Bauhaus-Archiv'i Hans Maria Wingler 1960'ta Darmstadt'ta kurdu; Walter Gropius ve okulun eski üyeleri projeyi destekledi. Arşiv 1961'de Darmstadt'ta açıldı. Gropius'un orası için tasarladığı müze binası yerel siyasi muhalefet yüzünden yapılamadı. 1969'da Gropius Berlin Senatosu'nu ikna etti; senato arsa ve ödenek verdi, arşiv 1970'lerin başında Berlin'e taşındı.",
      "Darmstadt için çizilen planları Gropius'un meslektaşı Alexander Cvijanović, Landwehr Kanalı kıyısındaki yeni arsaya uyarladı. Temel 1976'da atıldı, bina 1979'da tamamlandı. Arşiv, Bauhaus'un 1919–1933 arasındaki tarihine dair dünyanın en büyük koleksiyonunu barındırıyor; belge bölümünün çekirdeği Gropius'un özel arşivi.",
      "Afişteki üçgen, kare ve daire ile sarı, kırmızı ve mavi, okulun temel biçim ve renk derslerine gönderme. Arşiv aynı yıllarda başka koleksiyon afişleri de bastırdı; 1973 tarihli Das Bauhaus: Bestände des Museums afişini eski Bauhaus öğrencisi Walter Allner tasarladı.",
    ],
    pairs: ["bauhaus-archiv-bestande", "bauhaus-alternative"],
  },
  "bauhaus-exhibition-1923-blocks": {
    kunye: [
      ["Konu", "1923 Bauhaus Sergisi, Weimar"],
      ["Posterdeki yazı", "BAUHAUS EXHIBITION, JULY 23, 1923"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus'un 1923'teki Weimar sergisine adanmış çağdaş bir poster; serginin özgün afişlerinden biri sayılmaz. Üzerindeki 23 Temmuz 1923 tarihi kayıtlarla uyuşmuyor: sergi 15 Ağustos'ta açıldı ve 30 Eylül'e kadar sürdü.",
      "Serginin en çok konuşulan parçası bir evdi. Haus am Horn ressam Georg Muche'nin tasarımıydı; öğrenciler oylamada bu projeyi Walter Gropius'un önerisine tercih etti. Yapımı Gropius'un mimarlık bürosu üstlendi, parayı Berlinli müteahhit Adolf Sommerfeld faiz almadan verdiği krediyle sağladı. Ortada tepeden ışık alan bir oturma odası, çevresinde öbür odalar vardı. Mobilyaları Marcel Breuer, aydınlatmayı László Moholy-Nagy, mutfağı Benita Koch-Otte, çocuk odasının mobilya ve oyuncaklarını Alma Siedhoff-Buscher yaptı.",
      "Ana renklerin ve dik açılı blokların arkasında Hollanda'dan gelen bir etki de var. De Stijl grubundan Theo van Doesburg Nisan 1921 ile Kasım 1922 arasında aralıklarla Weimar'da kaldı ve 1922'nin mart ayından temmuzuna kadar Bauhaus öğrencilerinin de katıldığı bir De Stijl kursu verdi.",
    ],
    pairs: ["bauhaus-ausstellung-weimar-1923", "bauhaus-alternative"],
  },
  "bauhaus-1919-dots": {
    kunye: [
      ["Konu", "Bauhaus ve nokta"],
      ["Posterdeki yazı", "Bauhaus 1919"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, noktalardan kurulmuş, Bauhaus üslubunda çağdaş bir poster. Altındaki 1919 okulun kuruluş yılı.",
      "Nokta, Bauhaus'ta üzerine kitap yazılmış bir konu. Wassily Kandinsky 1922'de okulun öğretim kadrosuna katıldı ve yeni başlayanlara temel tasarım dersi verdi. Biçim üzerine çalışmalarını 1926'da Punkt und Linie zu Fläche, yani Nokta ve Çizgiden Düzleme adıyla kitaplaştırdı. Kitap, on dört ciltlik Bauhaus Kitapları dizisinin dokuzuncusu olarak çıktı. Kandinsky'ye göre nokta resmin ilk öğesidir, çizgi ondan sonra gelir. Kitap, nokta ile çizginin sınırlı bir yüzeyde nasıl davrandığını ve farklı dizilişlerin izleyende nasıl farklı etkiler bıraktığını inceler.",
    ],
    pairs: ["kleine-welten-v", "bauhaus-1919-circles"],
  },
  "bauhaus-1919-circles": {
    kunye: [
      ["Konu", "Bauhaus'un kuruluşu, 1919"],
      ["Posterdeki yazı", "Bauhaus 1919"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus üslubunda yapılmış çağdaş bir poster. Üzerindeki 1919 okulun kurulduğu yılı gösteriyor; posterin kendisi bugünün işi.",
      "Walter Gropius, Weimar'daki Büyük Dükalık Güzel Sanatlar Akademisi ile Uygulamalı Sanatlar Okulu'nu birleştirerek Bauhaus'u 1 Nisan 1919'da kurdu. Aynı ay dört sayfalık bir manifesto ve program yayımladı. Kapağında Lyonel Feininger'in Katedral adlı ağaç baskısı vardı; resim, bütün sanatların mimarlığın çatısı altında birleşmesini simgeliyordu. Bauhaus adı Almanca yapı evi demek ve Orta Çağ'ın taş ustası loncalarına, Bauhütte'ye de gönderme yapıyor. İlk öğretim kadrosunda Feininger'in yanında Gerhard Marcks ve Johannes Itten vardı.",
    ],
    pairs: ["bauhaus-1919-dots", "bauhaus-1919-teal-orange"],
  },
  "arctic-monkeys-2022-tour": {
    kunye: [
      ["Grup", "Arctic Monkeys"],
      ["Turne", "Ağustos ve Eylül 2022 konserleri"],
      ["Açılış", "Zorlu PSM, İstanbul, 9 Ağustos 2022"],
      ["Tür", "Turne afişi"],
    ],
    paragraphs: [
      "Bu, Arctic Monkeys'in 2022 yazındaki konserleri için tasarlanmış bir turne afişi. Üstteki liste 9 ve 10 Ağustos'ta İstanbul'daki Zorlu PSM ile başlıyor, 16 Eylül'de Los Angeles'taki Primavera Sound ile bitiyor.",
      "Aradaki duraklar sırasıyla Burgaz limanı, Romanya'da Summer Well, Budapeşte'de Sziget, Hırvatistan'da Pula Arena, Prag'da Výstaviště, Zurich Openair, Paris'te Rock en Seine, İngiltere'de Reading ve Leeds, İspanya'da Cala Mijas ve Lizbon'da Kalorama. Grup aynı haftalarda Hollanda'da Lowlands, Belçika'da Pukkelpop ve İrlanda'da Electric Picnic festivallerinde de çaldı; afiş bunları saymıyor.",
      "İstanbul'daki ilk gece, grubun 2019'dan sonra verdiği ilk konserdi. Bu konserler, sonradan The Car Tour adını alan turnenin ilk ayağı oldu. Yeni albümden ilk şarkı, I Ain't Quite Where I Think I Am, 23 Ağustos'ta Zürih'te çalındı. İlk ayağın sonraki konserlerinde Mr Schwartz, Big Ideas, The Car, There'd Better Be a Mirrorball ve Body Paint de ilk kez sahnede duyuldu.",
      "The Car 2022'de yayımlandı. Turne sekiz ayak ve 119 konserin ardından 19 Ekim 2023'te Dublin'deki 3Arena'da sona erdi. Afişin altındaki harita bir gök haritası; takımyıldızların Fransızca adlarını taşıyor.",
    ],
    pairs: ["arctic-monkeys-istanbul-2022", "radiohead-kid-a-mnesia-portraits"],
  },
  "arctic-monkeys-istanbul-2022": {
    kunye: [
      ["Grup", "Arctic Monkeys"],
      ["Etkinlik", "İstanbul konserleri, 9 ve 10 Ağustos 2022"],
      ["Yer", "Zorlu PSM, İstanbul"],
      ["Tür", "Konser afişi"],
    ],
    paragraphs: [
      "Bu, Arctic Monkeys'in 9 ve 10 Ağustos 2022'de İstanbul'da, Zorlu PSM'de verdiği iki konser için tasarlanmış bir afiş. Zemindeki eski harita bir gök haritası: üzerinde takımyıldızların Fransızca adları okunuyor, Lion, Vierge, Hydre ve Arcturus yıldızıyla birlikte Bouvier. Zorlu PSM, Beşiktaş'ta 2013'te açılan Zorlu Center'ın içindeki gösteri merkezi.",
      "9 Ağustos gecesi, grubun 2019'dan beri verdiği ilk konserdi ve sonradan The Car Tour adını alan turnenin açılışıydı. Grup İstanbul'da yeni şarkı çalmadı. 21 şarkılık set Do I Wanna Know? ile açıldı. Gecenin sürprizi, yaklaşık 11 yıldır sahnede çalınmayan Potion Approaching oldu. İki gecede de sahneye önce Inhaler çıktı.",
      "Turne İstanbul'dan sonra Burgaz, Budapeşte'deki Sziget, Pula, Prag ve Zürih üzerinden İngiltere'deki Reading ve Leeds festivallerine uzandı. Yeni albümden ilk şarkı, I Ain't Quite Where I Think I Am, 23 Ağustos'ta Zurich Openair'de çalındı. The Car aynı yıl yayımlandı. Turne sekiz ayakta 119 konser sürdü ve 19 Ekim 2023'te Dublin'de bitti.",
    ],
    pairs: ["arctic-monkeys-2022-tour", "radiohead-kid-a-mnesia-portraits"],
  },
  "william-morris-apple": {
    kunye: [
      ["Tasarımcı", "William Morris"],
      ["Desen adı", "Apple"],
      ["Yıl", "1877"],
      ["Teknik", "Ahşap kalıpla duvar kâğıdı baskısı"],
      ["Baskı", "Jeffrey & Co., Londra"],
    ],
    paragraphs: [
      "Bu, William Morris'in 1877'de tasarladığı Apple, yani Elma adlı duvar kâğıdı deseni. Morris & Co. için Londra'da, Islington'daki Jeffrey & Co. tarafından basıldı; firmanın bütün duvar kâğıtlarını bu matbaa basıyordu.",
      "Desen, sık bir yaprak zemini üzerinde elmaları ve kıvrılan akantus yapraklarını gösteriyor. Üç ahşap kalıpla, distemper denen tutkallı boyayla basılıyordu; tekrar eden birimi 30,5 × 26,7 cm. Kâğıt mavi, yeşil ve kahverengi-pembe renk seçenekleriyle üretildi. Bir örneği, Morris'in kızı May Morris'in Hammersmith'teki Kelmscott House'ta bulunan çalışma odasında kullanılmıştı.",
      "1870'ler Morris'in duvar kâğıdında yoğun çalıştığı yıllardı: Larkspur ve Jasmine 1872'de, Willow 1874'te, Marigold 1875'te çıktı. Bu dönemin desenleri kıvrılarak iç içe geçen yapraklarla doluydu ve çok sayıda kalıp gerektirdiği için ilk kâğıtlarından pahalıydı. Morris toplamda 50'den fazla duvar kâğıdı tasarladı.",
      "Apple'ın örnekleri Londra'da Victoria and Albert Museum'da ve Walthamstow'daki William Morris Gallery'de bulunuyor. William Morris Gallery'deki parça, firma 1940'ta kapanırken doğrudan Morris & Co.'dan alındı.",
    ],
    pairs: ["william-morris-fruit", "examples-of-chinese-ornament"],
  },
  "american-gothic": {
    kunye: [
      ["Sanatçı", "Grant Wood"],
      ["Yıl", "1930"],
      ["Teknik", "Beaverboard üzerine yağlıboya"],
      ["Koleksiyon", "Art Institute of Chicago"],
      ["Özgün boyut", "78 × 65,3 cm"],
    ],
    paragraphs: [
      "American Gothic, Grant Wood'un 1930'da yaptığı yağlıboya resim. Beaverboard denen lif levha üzerine boyanmış, 78 × 65,3 cm ölçüsünde. Yapıldığı yıldan beri Art Institute of Chicago'nun koleksiyonunda; posterin altındaki yazı da müzeyi, eserin adını ve ressamı veriyor.",
      "Wood, Ağustos 1930'da Iowa'nın Eldon kasabasında küçük beyaz bir ev gördü. Ev, 1880'lerin Carpenter Gothic denen ahşap üslubundaydı ve üst katında Gotik kemerli bir pencere vardı. Ertesi gün evin yağlıboya bir eskizini yaptı. Figürleri Cedar Rapids'teki atölyesine dönünce ekledi; Eldon'a bir daha gitmedi. Kadın için kız kardeşi Nan Wood Graham, erkek için ailenin dişçisi Byron McKeeby poz verdi. Wood'un 1941'de yazdığına göre resimdekiler bir çiftçi ile yetişkin kızı.",
      "Tablo 30 Ekim 1930'da Art Institute of Chicago'nun yıllık Amerikan resim ve heykel sergisinde gösterildi, bronz madalya ile 300 dolarlık ödül kazandı. Müze onu kasım ayında ressamdan satın aldı. Wood, figürleri eski aile albümündeki fotoğraflardan çıkmış gibi giydirdiğini söylüyordu; müzeye göre amacı kırsal Amerika'nın değerlerini olumlu bir gözle göstermekti.",
      "Resim Amerika Birleşik Devletleri'nden ilk kez 2016–2017'de çıktı: Paris'te Musée de l'Orangerie'de ve Londra'da Royal Academy'de sergilendi.",
    ],
    pairs: ["nighthawks", "early-sunday-morning"],
  },
  "alice-in-wonderland": {
    kunye: [
      ["Sanatçı", "David Klein"],
      ["Yıl", "1947"],
      ["Tür", "Tiyatro afişi"],
      ["Oyun", "Alice in Wonderland, Eva Le Gallienne ve Florida Friebus"],
      ["Şehir", "New York, Broadway"],
    ],
    paragraphs: [
      "Bu, Alice in Wonderland oyununun 1947'deki Broadway sahnelenişi için David Klein'ın çizdiği tiyatro afişi. Sol üst köşede sanatçının DAVID imzası duruyor. Özgün baskıda başlığın çevresinde oyuncu ve ekip adları da yazılıydı.",
      "Oyunu Eva Le Gallienne ile Florida Friebus, Lewis Carroll'ın iki kitabından uyarladı: Alice's Adventures in Wonderland (1865) ve devamı Through the Looking-Glass (1871). Metne yeni söz eklemediler; bütün replikler Carroll'dan alındı, sahneler yeniden sıralandı. Afişteki karakterler de iki kitaptan geliyor: Şapkacı ile Kupa Kralı ilkinden, satranç taşları ile Beyaz Şövalye ikincisinden.",
      "Oyun ilk kez 12 Aralık 1932'de Manhattan'daki Civic Repertory Theatre'da sahnelendi. Dekor ve kostümleri, John Tenniel'in kitap resimlerine sadık kalarak Irene Sharaff tasarladı; müziği Richard Addinsell yazdı. 1947'deki yeniden sahneleme 5 Nisan'da International Theatre'da açıldı, sonra Majestic Theatre'a taşındı ve 100 temsilin ardından 28 Haziran'da kapandı. Alice'i Bambi Linn oynadı.",
      "David Klein (1918–2005) Teksas'ın El Paso kentinde doğdu. Savaştan sonra New York'a yerleşti; Brigadoon ve The Music Man gibi Broadway yapımlarının afişlerini çizdi. 1955 ile 1965 arasında TWA için yaptığı seyahat afişleriyle tanındı; bunlardan biri 1957'de MoMA koleksiyonuna girdi.",
    ],
    pairs: ["new-york-fly-twa", "nina-simone-apollo-theatre"],
  },
  "the-age-of-innocence": {
    kunye: [
      ["Film", "The Age of Innocence (Masumiyet Çağı)"],
      ["Yönetmen", "Martin Scorsese"],
      ["Yıl", "1993"],
      ["Oyuncular", "Daniel Day-Lewis, Michelle Pfeiffer, Winona Ryder"],
      ["Afişteki eser", "George Bellows, Tennis at Newport (1919)"],
    ],
    paragraphs: [
      "Bu, Martin Scorsese'nin 1993 yapımı The Age of Innocence, yani Masumiyet Çağı filmi için sonradan tasarlanmış bir afiş. Üzerindeki resim George Bellows'un 1919 tarihli Tennis at Newport tablosu.",
      "Film, Edith Wharton'ın 1920'de yayımlanan aynı adlı romanından uyarlandı. Roman 1921'de Pulitzer aldı ve Wharton bu ödülü kazanan ilk kadın oldu. Hikâye 1870'lerin New York sosyetesinde geçer: avukat Newland Archer, May Welland ile nişanlıdır ve Avrupa'daki sorunlu evliliğinden dönen Kontes Ellen Olenska'ya âşık olur. Archer'ı Daniel Day-Lewis, Olenska'yı Michelle Pfeiffer, May'i Winona Ryder oynadı.",
      "Senaryoyu Scorsese ile Jay Cocks yazdı, müziği Elmer Bernstein besteledi, anlatıcı Joanne Woodward'dı. Çekimlerin çoğu New York eyaletindeki Troy'da yapıldı. Film beş dalda Oscar'a aday oldu ve Gabriella Pescucci'ye En İyi Kostüm Tasarımı ödülünü getirdi. Ryder Altın Küre, Mrs. Mingott rolündeki Miriam Margolyes BAFTA aldı.",
      "Tennis at Newport, Rhode Island'daki Newport Casino'da her ağustos düzenlenen tenis turnuvasını gösterir. Bellows o yaz ailesiyle yakınlarda kalıyordu; resimde maçtan çok seyirci kalabalığına baktı. 101,6 × 109,9 cm ölçüsündeki tuval New York'ta, Metropolitan Museum of Art'ta.",
    ],
    pairs: ["raging-bull", "love-of-winter-bellows"],
  },
  "absolut-haring": {
    kunye: [
      ["Sanatçı", "Keith Haring"],
      ["Yıl", "1986"],
      ["Marka", "Absolut Vodka"],
      ["Koleksiyon", "Spritmuseum, Stockholm"],
      ["Tür", "Reklam afişi"],
    ],
    paragraphs: [
      "Bu, Keith Haring'in 1986'da İsveç votkası Absolut için yaptığı reklam afişi. Şişenin dibindeki kalabalık Haring'in kolları havada figürlerinden oluşuyor; sağ üst köşede K. Haring 86 imzası var. Alttaki ABSOLUT HARING başlığı, markanın sanatçı adlarıyla kurduğu reklam dizisinin kalıbı.",
      "Diziyi Andy Warhol başlattı: 1985'te şişenin bir resmini yaptı. Markanın ABD dağıtımını yöneten Michel Roux, Warhol'dan başka sanatçılar önermesini isteyince Warhol arkadaşı Haring'in adını verdi. Haring böylece şişeyi yorumlayan ikinci sanatçı oldu. Dört ayrı çalışma hazırladı; kampanyada bunlardan biri kullanıldı. Afiş Ekim 1986'da New York'taki Whitney Museum'da tanıtıldı. Haring aynı yılın nisanında SoHo'da Pop Shop'u açmış, metro istasyonlarındaki tebeşir çizimlerini de o ay bırakmıştı.",
      "Absolut Art Collection adını alan dizi 1985'ten 2004'e kadar sürdü ve 550'den fazla sanatçıyı bir araya getirdi. Koleksiyon bugün Stockholm'deki Spritmuseum'da korunuyor; Haring'in dört çalışması da orada.",
    ],
    pairs: ["absolut-creative", "crack-down-haring"],
  },
  "absolut-creative": {
    kunye: [
      ["Marka", "Absolut Vodka"],
      ["Posterdeki yazı", "Absolut. Create a better tomorrow, tonight."],
      ["Üretim yeri", "Åhus, İsveç"],
      ["Tür", "İllüstrasyon"],
    ],
    paragraphs: [
      "Bu, İsveç votkası Absolut'un şişesi ve sloganı üzerine kurulmuş bir illüstrasyon. Ortadaki boş siluet markanın eski bir eczane şişesinden esinlenen şişesi. Alttaki cümle, Create a better tomorrow, tonight, yani daha iyi bir yarını bu gece yarat, Absolut'un 15 Eylül 2017'de duyurduğu küresel kampanyanın adı.",
      "Markanın adı Lars Olsson Smith'e uzanıyor: Smith 1860'larda Stockholm'ün hemen dışında damıttığı içkiyi Absolut rent brännvin, yani tamamen saf içki adıyla satıyordu. Bugünkü votka ihracat ürünü olarak 1979'da çıktı; ilk Amerikan siparişi 20 Nisan 1979'da Boston'dan geldi ve 700 kasaydı. Votka yalnızca İsveç'teki Åhus'ta, kışlık buğdaydan üretiliyor. Marka 2008'den beri Pernod Ricard'ın.",
      "Şişeyi sanatçılara açmak Absolut'un eski alışkanlığı. TBWA ajansı ilk ilanı 1981'de Absolut Perfection başlığıyla yayımladı. Andy Warhol 1985'te şişeyi resmetti, ertesi yıl Keith Haring geldi. Marka 2018'de Absolut Creative Competition adlı bir yarışma açtı ve katılımcılardan daha iyi bir yarın fikrini şişe siluetiyle anlatmalarını istedi. 7.500 başvuru arasından kazanan, Mayıs 2019'da Lübnanlı Sarah Saroufim oldu.",
    ],
    pairs: ["absolut-haring", "grace-kelly-warhol"],
  },
  "abigail-currier": {
    kunye: [
      ["Yayıncı", "N. Currier, New York"],
      ["Yıl", "1846 (telif kaydı)"],
      ["Teknik", "Elle renklendirilmiş litografi"],
      ["Tür", "Portre baskı"],
    ],
    paragraphs: [
      "Bu, New York'lu litografi yayıncısı Nathaniel Currier'ın elle renklendirilmiş bir portre baskısı. Altında yalnızca bir ad yazıyor: Abigail. Kâğıdın alt kenarındaki el yazısı baskının telif kaydıdır: 17 Eylül 1846'da New York Güney Bölgesi mahkeme kalemine teslim edildiğini bildirir.",
      "Currier 1813'te Massachusetts'te doğdu, on beş yaşlarında Boston'da bir litografi atölyesine çırak girdi ve 1835'te New York'ta kendi işini kurdu. Aynı yıl şehrin iş bölgesindeki yangını gösteren baskısı dört günde binlerce satıldı. Atölyede her baskı elle çekilir, sonra çoğu Alman göçmeni olan kadınlar tarafından sırayla boyanırdı. Küçük boy baskılar 5 ile 20 sent arasında satılırdı.",
      "1857'de James Merritt Ives ortak oldu ve firma Currier and Ives adını aldı. 1907'de kapanana kadar en az 7.500 ayrı litografi yayımladı. Abigail'in gerçek bir kişi olduğunu gösteren bir kayıt bulunmuyor; Currier aynı yıllarda Laura ve Hannah gibi yalnızca bir kadın adı taşıyan benzer portreler de bastı.",
    ],
    pairs: ["point-breeze-bonaparte", "in-the-garden-homer"],
  },
  "a-palm-beach": {
    kunye: [
      ["Sanatçı", "George Barbier"],
      ["Eser adı", "A Palm Beach. Tailleur, de Worth"],
      ["Yıl", "1921"],
      ["Yayın", "Gazette du Bon Ton, sayı 5, levha 40"],
      ["Teknik", "Pochoir (şablon baskı)"],
    ],
    paragraphs: [
      "Bu, Fransız illüstratör George Barbier'nin 1921'de Paris moda dergisi Gazette du Bon Ton için çizdiği bir moda levhası. Derginin o yılki 5. sayısında, 40 numaralı levha olarak yayımlandı. Alt yazısı ne gösterdiğini söylüyor: A Palm Beach, yani Palm Beach'te; tailleur de Worth, yani Worth modaevinin döpiyesi.",
      "Gazette du Bon Ton'u Lucien Vogel kurdu; dergi 1912'den 1925'e kadar çıktı. Yalnız abonelere gönderiliyordu ve yıllık aboneliği 100 franktı. Paris'in yedi büyük modaeviyle özel anlaşması vardı: Cheruit, Doeuillet, Doucet, Paquin, Poiret, Redfern ve Worth. Her sayıda on tam sayfa moda levhası yer alıyor, levhalar pochoir denen şablon tekniğiyle renklendiriliyordu. Çizerler giysiyi tek başına göstermek yerine bir sahnenin içine yerleştiriyordu; bu levhada sahne, Florida kıyısındaki tatil kasabası Palm Beach.",
      "Barbier 1882'de doğdu, 1932'de öldü ve Art Deco döneminin önde gelen moda çizerlerinden biriydi. Cornell Üniversitesi kütüphanesinin notuna göre moda levhalarının neredeyse tamamı Worth tasarımlarını gösterir. Levhanın bir örneği New York Public Library koleksiyonunda; kayıttaki ölçüsü 24 × 19 cm.",
    ],
    pairs: ["metropolitan-for-july", "bitter-campari"],
  },
  "a-channel-is-born": {
    kunye: [
      ["Konu", "KCOX 3 kanalının açılışı"],
      ["Şehir", "Santa Barbara, Kaliforniya"],
      ["Kurum", "Cox Cable Santa Barbara"],
      ["Tür", "Tanıtım afişi"],
    ],
    paragraphs: [
      "Bu, Kaliforniya'nın Santa Barbara şehrinde yayına başlayan bir kablo televizyon kanalının açılış afişi. Sol alttaki logo kanalın adını veriyor: KCOX 3. Altındaki küçük satıra göre kanal, Cox Cable Santa Barbara'nın bir hizmeti. Başlık A Channel Is Born, yani Bir Kanal Doğdu; bebekleri leyleklerin getirdiği masalına göndermeyle, leyleğin bohçasında bir televizyon var.",
      "Cox, kablo televizyon işine 1962'de Pennsylvania'daki birkaç yerel sistemi satın alarak girdi; ardından Kaliforniya, Oregon ve Washington'daki sistemler geldi. Şirket 1964'te Cox Broadcasting Corporation adıyla kuruldu, 1982'de Cox Communications adını aldı; Cox Cable adıyla da bilindi. Afişin üzerinde tarih ya da tasarımcı adı yazmıyor.",
    ],
    pairs: ["enjoy-summer-more-read-books", "pan-am-london"],
  },
  "wake-up-and-smell-the-coffee": {
    kunye: [
      ["Posterdeki yazı", "Wake up and smell the coffee"],
      ["Deyimin anlamı", "Gerçeği gör, kendine gel"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu posterdeki cümle Amerikan İngilizcesinden bir deyim: Wake up and smell the coffee. Kelimesi kelimesine, uyan ve kahvenin kokusunu al demek. Deyim olarak anlamı başka: hoşuna gitmeyen bir gerçekle yüzleş, kendine gel.",
      "Deyimin bilinen en eski basılı örneği 4 Haziran 1927 tarihli. Ohio'da çıkan Akron Beacon Journal gazetesine Purist imzasıyla yazan bir okurun mektubu bu sözle bitiyor. Oxford English Dictionary'nin en eski kaydı ise Chicago Daily Tribune'ün 18 Ocak 1943 tarihli sayısından.",
      "Sözü yaygınlaştıran, gazetelerde okur mektuplarını yanıtlayan köşe yazarı Ann Landers oldu; dert yanan okurlarına bunu sık sık söylerdi. Okurlar deyimi onun bulduğunu sandı. Landers ise sözü, ikiz kız kardeşinin kayınvalidesi olan Minneapolisli Bayan Jay Phillips'ten duyduğunu yazdı.",
    ],
    pairs: ["hot-and-fresh-coffee", "coffee-oclock"],
  },
  "new-yorker-july-2019": {
    kunye: [
      ["Yayın", "The New Yorker"],
      ["Sayı", "29 Temmuz 2019"],
      ["Kapak adı", "Power Trip"],
      ["Sanatçı", "Joost Swarte"],
    ],
    paragraphs: [
      "Bu, The New Yorker dergisinin 29 Temmuz 2019 sayısının kapağı. Adı Power Trip; Hollandalı çizer Joost Swarte'nin işi ve imzası sağ alt köşede.",
      "Kapakta tatile çıkmış iki dev turist var. Biri kâğıt haritaya, öbürü telefonundaki haritaya bakarak yürüyor ve ikisi de fark etmeden ayaklarının altındaki köyü yıkıyor. Başlık bir kelime oyunu: İngilizcede power trip güç gösterisi anlamına gelir, trip ise yolculuk demek. Yaz ortasında çıkan kapak, turizmin gidilen yere verdiği zararı konu alıyor.",
      "Swarte 24 Aralık 1947'de Hollanda'nın Heemstede kasabasında doğdu. Hergé'nin Tenten'de kullandığı çizim anlayışına ligne claire, yani açık çizgi adını veren kişi olarak bilinir. Çizgi romanın yanında mobilya, vitray ve duvar resmi tasarladı; Haarlem'deki Toneelschuur tiyatro binasının tasarımı da ona ait. The New Yorker için hem kapak hem iç sayfa illüstrasyonları çiziyor. Bu kapak yayımlandığında derginin sanat editörü Françoise Mouly onunla bir söyleşi de yaptı.",
    ],
    pairs: ["new-yorker-june-2014", "new-yorker-january-2020"],
  },
  "real-friends-bring-wine": {
    kunye: [
      ["Posterdeki yazı", "Real friends bring wine"],
      ["Konu", "Şarap"],
      ["Tür", "Tipografik poster"],
    ],
    paragraphs: [
      "Bu bir slogan posteri. Üzerindeki cümle, Real friends bring wine, gerçek dostlar şarap getirir demek: sofraya davet edilen misafirin eli boş gelmemesi âdetine bir gönderme.",
      "Getirilen şişe büyük olasılıkla 750 ml'dir. Avrupa'da ambalaj boylarını düzenleyen 1975 tarihli yönerge, yarım litre ile bir litre arasında tek boya, 75 cl'ye izin verdi. ABD de 1 Ocak 1979'dan itibaren şarap için metrik boyları zorunlu kıldı ve 750 ml bunların arasındaydı. Neden tam bu ölçünün seçildiği konusunda kaynaklar anlaşamıyor; sık anılan bir açıklama, 225 litrelik bir fıçının tam 300 şişe etmesi.",
    ],
    pairs: ["cin-cin", "food-and-wine"],
  },
  "pizza-menu": {
    kunye: [
      ["Konu", "Pizza ve şarap menüsü"],
      ["Posterdeki yazı", "Menù, Pizza, Vino"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster bir İtalyan lokantasının elle yazılmış menüsü gibi düzenlenmiş: yedi pizza, dört şarap. Çağdaş bir illüstrasyon; belirli bir lokantanın adını taşımıyor.",
      "Listedeki Margherita ile Marinara, Napoli pizzasının en katı gelenekte kabul edilen iki çeşidi. Margherita'nın domatesi, mozzarellası ve fesleğeni İtalyan bayrağının renklerini verir. Yaygın anlatıya göre pizzacı Raffaele Esposito onu 10 Haziran 1889'da Kraliçe Margherita için yaptı. Oysa aynı üç malzeme Napoli'de 1849'da zaten kayda geçmişti ve araştırmalar hikâyenin 1930'larda ve 1940'larda yayıldığını gösteriyor.",
      "Napoli pizzasının kuralları yazılı: hamur un, su, tuz ve mayadan yapılır, elle açılır, odun fırınında 485 derecede 60–90 saniye pişer. Avrupa Birliği pizza napoletana'yı 5 Şubat 2010'da geleneksel ürün olarak tescil etti. UNESCO da 2017'de Napolili pizzacıların zanaatını İnsanlığın Somut Olmayan Kültürel Mirası listesine aldı.",
      "Şarap listesinin başındaki Chianti Classico, Floransa ile Siena arasındaki yaklaşık 260 kilometrekarelik bölgenin Sangiovese üzümüne dayanan kırmızısı. Bölgenin sınırlarını ilk kez 1716'da Toskana Grandükü III. Cosimo bir fermanla çizdi.",
    ],
    pairs: ["food-and-wine", "cin-cin"],
  },
  "hot-and-fresh-coffee": {
    kunye: [
      ["Konu", "Amerikan diner kahvesi"],
      ["Posterdeki yazı", "Hot & Fresh Coffee Served Here!"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster Amerikan yol lokantalarının, yani diner'ların tabela diliyle konuşuyor: Hot & Fresh Coffee Served Here, burada sıcak ve taze kahve var. Çağdaş bir illüstrasyon; gülen fincan ile kahve sürahisi eski çizgi film karakterleri gibi çizilmiş.",
      "Diner'ın başlangıcı 1872 sayılıyor: Walter Scott, Rhode Island'ın Providence şehrinde at arabasından gazete çalışanlarına yemek satmaya başladı. Thomas Buckley 1887'de Massachusetts'in Worcester şehrinde bu yemek arabalarını seri üretmeye girişti; Charles Palmer 1893'te ilk patenti aldı. 1920'lerden 1940'lara kadar diner'lar fabrikada hazır üretilip yerlerine taşındı. New Jersey'deki O'Mahony şirketi 1917 ile 1952 arasında yaklaşık 2.000 tane yaptı.",
      "Kahve bu lokantaların değişmez kalemi; her diner'da bulunur. Hızlı yemek zincirleri 1970'lerde pek çok yerde diner'ların yerini aldı, ama New Jersey, New York ve New England'da bağımsız diner'lar yaygınlığını korudu.",
    ],
    pairs: ["coffee-club", "sunlight-in-a-cafeteria"],
  },
  "home-is-where-the-heart-is": {
    kunye: [
      ["Posterdeki yazı", "Home is where the heart is"],
      ["İlk basılı örnek", "1829, Amerikan gazeteleri"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu poster bilinen bir İngilizce atasözünü taşıyor: Home is where the heart is, yani ev, kalbin olduğu yerdir. Heart kelimesinin yerine bir kalp çizilmiş.",
      "Sözün basılı izleri 19. yüzyıl Amerika'sına çıkıyor. 1829'da, aralarında The Fayetteville Weekly Observer'ın da bulunduğu birkaç gazetede 'Tis Home Where the Heart Is başlıklı bir şiir yayımlandı. Bugünkü biçimiyle cümle ilk kez 1857'de, J. T. Bickford'un Scandal adlı romanında geçer. Atasözü sık sık Romalı yazar Yaşlı Plinius'a atfedilir, ancak onun metinlerinde bu cümleyi gösteren bir kaynak bulunmuyor.",
    ],
    pairs: ["real-friends-bring-wine", "art-will-live-on"],
  },
  "feed-me-negroni": {
    kunye: [
      ["İçki", "Negroni"],
      ["Posterdeki yazı", "Feed Me Negroni"],
      ["Tür", "Tipografik poster"],
    ],
    paragraphs: [
      "Bu bir slogan posteri. Feed me Negroni, kabaca beni Negroni'yle besle demek; cümle üç kez yineleniyor. Ortadaki fotoğraf içkinin bilinen hâlini gösteriyor: kısa bardak, buz, portakal kabuğu.",
      "Negroni'ye rengini ve acılığını veren Campari. Gaspare Campari bu bitteri 1860'ta Novara'da geliştirdi; ilk üretim tesisi 1904'te Milano yakınındaki Sesto San Giovanni'de açıldı. Kırmızısı 2006'ya kadar koşinil böceğinden elde edilen karmin boyasından geliyordu. Öbür iki malzeme cin ve kırmızı vermut; üçü eşit ölçüde konur.",
      "İçkinin kendi haftası da var. Negroni Week'i 2013'te Imbibe dergisi, Campari'nin desteğiyle başlattı; katılan barlar o hafta hayır kurumları için para topluyor. Yaklaşık 120 mekânla başlayan etkinlik 12 binden fazla bar ve lokantaya ulaştı; Campari'ye göre toplanan bağış 5 milyon doları geçti.",
      "Drinks International dergisi her yıl dünyanın önde gelen 100 barına en çok hangi klasik kokteyli sattıklarını soruyor. Ocak 2022'de yayımlanan listede Negroni, yıllardır birinci olan Old Fashioned'ı geçerek ilk sıraya çıktı.",
    ],
    pairs: ["negroni", "aperol-spritz"],
  },
  "turkish-coffee": {
    kunye: [
      ["Konu", "Kolezyum biçiminde çizilmiş kahve fincanı"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, çağdaş bir illüstrasyon: bir el küçük bir kahve fincanını kaldırıyor, öbürü tabağını tutuyor. Fincanın gövdesi, üst üste üç sıra kemeriyle Roma'daki Kolezyum'un dış cephesi gibi çizilmiş.",
      "Kolezyum'un yapımına 72 yılında İmparator Vespasianus döneminde başlandı; yapı 80 yılında, oğlu ve halefi Titus zamanında tamamlandı. Bugün Flavius Amfitiyatrosu adıyla da anılıyor; bu ad, yapıyı yaptıran Flavius hanedanından geliyor. Dış cephesi üst üste üç kat kemerden ve bunların üzerindeki bir çatı katından oluşuyor. Tarihinin farklı dönemlerinde 50.000 ile 80.000 arasında seyirci aldığı tahmin ediliyor.",
      "İtalya'da küçük fincanla içilen kahve espressodur. İlk espresso makinesinin patentini 1884'te Torinolu Angelo Moriondo aldı. Milanolu Luigi Bezzera 1901'de makineyi geliştiren patentler için başvurdu. Desiderio Pavoni 1903'te bu patenti satın aldı, La Pavoni şirketini kurdu ve makineyi seri olarak üretmeye başladı.",
    ],
    pairs: ["coffee-oclock", "cafe-pour-le-petit-dejeuner"],
  },
  "coffee-club": {
    kunye: [
      ["Posterdeki yazı", "Prima Cosa Coffee Club, Est. 1974, San Francisco"],
      ["Konu", "Kahve, San Francisco"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster bir kafe tabelası gibi kurulmuş: Prima Cosa Coffee Club, Est. 1974, San Francisco. Prima cosa İtalyancada ilk iş demek; ad, günün ilk işinin kahve olduğunu söylüyor. Çağdaş bir illüstrasyon.",
      "Tabeladaki şehrin kahveyle eski bir bağı var. James Folger San Francisco'ya 1850'de geldi ve 14 yaşında Pioneer Steam Coffee and Spice Mills adlı kavurma işletmesinde çalışmaya başladı; 1872'de şirket onun adını aldı. Hills Bros. 1900'de kavrulmuş kahveyi vakumlu kutuda satan ilk firma oldu. Yüzyıl dönerken şehrin önde gelen üç markası Folgers, Hills Bros. ve MJB'ydi.",
      "İtalyanca ad da şehre yabancı düşmüyor. Giovanni Giotta 1 Nisan 1956'da İtalyan mahallesi North Beach'te Caffe Trieste'yi açtı. Burası çoğu anlatıma göre Batı Yakası'nın ilk espresso kafesiydi ve Beat kuşağı şairlerinin uğrak yeri oldu. Körfezin karşı yakasındaki Berkeley'de Alfred Peet'in 1966'da açtığı dükkân ise ABD'de nitelikli kahve hareketinin başlangıcı sayılıyor.",
    ],
    pairs: ["hot-and-fresh-coffee", "wake-up-and-smell-the-coffee"],
  },
  "coffee-addicts": {
    kunye: [
      ["Konu", "Espresso makinesi"],
      ["İlk patent", "Angelo Moriondo, Torino, 1884"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu illüstrasyon bir espresso makinesini önden gösteriyor. Fincanların durması gereken yerde, kahvenin aktığı iki çıkışın altında iki insan bekliyor. Kahve düşkünlüğü üzerine çizilmiş çağdaş bir espri.",
      "Makinenin tarihi İtalya'da geçiyor. Buharla çalışan ilk hızlı kahve aygıtının patentini 1884'te Torinolu Angelo Moriondo aldı; bu aygıt kahveyi fincan fincan hazırlamıyor, toplu demliyordu. Milanolu Luigi Bezzera 19 Aralık 1901'de geliştirilmiş bir tasarım için başvurdu ve patentini 1902'de aldı. Desiderio Pavoni 1903'te bu patenti satın alıp seri üretime geçti.",
      "Resimdeki iki çıkış o yıllardan kalan bir düzen: sıkıştırılmış kahveyi taşıyan saplı süzgeç, yani portafiltre, sıcak suyu kahvenin üzerine dağıtan grup başlığına takılır. Bugünkü espresso 1945'te geldi. Achille Gaggia buhar yerine kolla kurulan yaylı bir piston kullandı; bu tür makineler 8–10 bar basınçla çalışır. 1961'de Faema E61, pistonun yerine pompayı koydu.",
    ],
    pairs: ["cafe-pour-le-petit-dejeuner", "new-yorker-coffee-break"],
  },
  "art-will-live-on": {
    kunye: [
      ["Posterdeki yazı", "ART WILL LIVE ON"],
      ["İlgili söz", "Ars longa, vita brevis"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu bir söz posteri: Art will live on, yani sanat yaşamaya devam edecek. Cümlenin belgelenmiş bir yazarı yok; çağdaş bir tipografi çalışması.",
      "Düşüncenin kendisi çok eski. En bilinen biçimi Latince Ars longa, vita brevis: sanat uzun, hayat kısa. Söz, Antik Yunan hekimi Hipokrat'a ait Aforizmalar'ın ilk iki satırının Latinceye aktarılmış hali; Yunanca aslında sıra terstir, önce hayatın kısalığı gelir. Asıl metindeki tekhne kelimesi zanaat ve ustalık anlamına gelir. Cümle başlangıçta bir işte ustalaşmanın uzun, ömrün ise kısa olduğunu söylüyordu; sanat yapıtının sanatçıdan uzun yaşadığı yorumu sonradan yaygınlaştı.",
    ],
    pairs: ["home-is-where-the-heart-is", "now-is-now"],
  },
  "whiplash": {
    kunye: [
      ["Film", "Whiplash"],
      ["Yönetmen", "Damien Chazelle"],
      ["Yıl", "2014"],
      ["Oyuncular", "Miles Teller, J. K. Simmons, Paul Reiser"],
      ["Tür", "Alternatif film afişi"],
    ],
    paragraphs: [
      "Bu, Damien Chazelle'in 2014 tarihli Whiplash filmi için tasarlanmış alternatif bir afiş. Üzerinde filmin künyesi ve özeti yazıyor; kırmızı kalemle yapılmış düzeltmeler, filmdeki hocanın hiçbir şeyi yeterli bulmayan tavrına gönderme.",
      "Film, New York'taki Shaffer Konservatuvarı'nda okuyan 19 yaşındaki caz davulcusu Andrew Neiman'ı (Miles Teller) ve okulun en gözde orkestrasını yöneten, öğrencilerini ezerek çalıştıran hocası Terence Fletcher'ı (J. K. Simmons) anlatıyor. Filmle aynı adı taşıyan Hank Levy bestesi, Andrew'nun ilk provada temposunu tutturamadığı parça.",
      "Chazelle önce senaryonun on beş sayfasını 18 dakikalık bir kısa filme çevirdi. Fletcher'ı yine J. K. Simmons'ın oynadığı kısa film 2013'te Sundance'te kurmaca dalında jüri ödülünü aldı ve uzun metraja yatırımcı bulunmasını sağladı. Uzun film 3,3 milyon dolarlık bütçeyle, yaklaşık yirmi günde çekildi.",
      "Whiplash 16 Ocak 2014'te Sundance Film Festivali'nin açılış gecesinde gösterildi; hem Büyük Jüri Ödülü'nü hem Seyirci Ödülü'nü kazandı. Beş dalda Oscar'a aday oldu ve üçünü aldı: En İyi Yardımcı Erkek Oyuncu (J. K. Simmons), En İyi Kurgu (Tom Cross) ve En İyi Ses Miksajı.",
    ],
    pairs: ["miles-davis-quintet-1967", "brubeck-and-basie"],
  },
  "vintage-paella": {
    kunye: [
      ["Yemek", "Paella"],
      ["Köken", "Valensiya, Albufera çevresi"],
      ["Posterdeki yazı", "Paella, Made in Spain"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu posterin konusu paella: Valensiya'nın geniş tavada pişen pirinç yemeği. Eski yemek afişlerinin düzeniyle hazırlanmış çağdaş bir illüstrasyon.",
      "Yemek adını piştiği kaptan alıyor: paella, iki kulplu, geniş ve sığ tavanın adı. İspanya'nın geri kalanında bu tavaya paellera da denir. Yemeğin bugünkü hâli 19. yüzyılın ortasında, Valensiya yakınındaki Albufera gölünü çevreleyen pirinç tarlalarında ortaya çıktı. Paella sözcüğünün tava yerine yemek için kullanıldığı bilinen ilk gazete yazısı 1840 tarihli.",
      "Posterdeki tavalarda karides var, ama geleneksel paella valenciana bir kara yemeği. Valensiya tarım idaresi ile Arroz de Valencia pirinç denetim kurulunun saydığı on temel malzeme şunlar: tavuk, tavşan, yeşil fasulye, garrofó denen iri fasulye, domates, pirinç, zeytinyağı, su, safran ve tuz. Bazı yörelerde salyangoz, enginar ya da ördek de eklenir.",
      "Geleneksel paella açık ateşte, portakal ve çam dallarıyla pişirilir. Tavanın dibinde tutan hafif kavrulmuş pirinç tabakasına socarrat denir ve yanmadıkça makbul sayılır. Valensiya hükümeti paellayı 2021'de kültürel miras (Bien de Interés Cultural) ilan etti.",
    ],
    pairs: ["vintage-tapas", "madrid-1982"],
  },
  "tour-de-france-2023": {
    kunye: [
      ["Etkinlik", "110. Tour de France"],
      ["Tarih", "1–23 Temmuz 2023"],
      ["Sanatçı", "Raisa Álava"],
      ["Eser adı", "Gelditu barik aurrera"],
      ["Başlangıç", "Bilbao"],
    ],
    paragraphs: [
      "Bu, 1–23 Temmuz 2023'te koşulan 110. Tour de France'ın resmi afişi. Bask illüstratör Raisa Álava'nın işi ve adı Baskça: Gelditu barik aurrera. Sarı mayolu bisikletçinin çevresinde yarışın işaretleri var: dağlar, tırmanış klasmanının kırmızı puantiyeli mayosunun deseni ve yarışın bittiği Paris'ten Zafer Takı.",
      "2023'te Tour Bask Ülkesi'nden başladı; ilk üç etap oradaydı ve start Bilbao'da verildi. Afiş de bir yarışmayla seçildi. Yarışmayı Bask hükümetinin kültür dairesi, Bask illüstratörler birliği Euskal Irudigileak ile birlikte düzenledi. Kazanan 27 Ekim 2022'de Paris'te açıklandı; altı finalistin afişleri yarıştan önce Bilbao Güzel Sanatlar Müzesi'nde sergilendi.",
      "1990 doğumlu Álava, yarış kentten geçerken sokaklarda yaşanan şenliği çizmek istediğini söylüyor; merkezde kentten hızla çıkan bir bisikletçi var. Jüri afişi Milton Glaser'ın kitap kapaklarına ve Push Pin Studio üslubuna benzetti.",
      "Yarış 21 etap ve yaklaşık 3.400 km sürdü; 22 takımdan 176 bisikletçi start aldı. İlk etabı ve ilk sarı mayoyu Adam Yates kazandı. Dokuzuncu etap, 1988'den beri ilk kez Puy de Dôme'un zirvesinde bitti. Genel klasmanı Jonas Vingegaard, Tadej Pogačar'ın 7 dakika 29 saniye önünde kazandı; bu, üst üste ikinci zaferiydi. Puantiyeli mayo Giulio Ciccone'nin, yeşil mayo Jasper Philipsen'in oldu.",
    ],
    pairs: ["tour-de-france-2022", "tour-de-france-london-2014"],
  },
  "the-scream": {
    kunye: [
      ["Sanatçı", "Edvard Munch"],
      ["Eser adı", "Skrik (Çığlık)"],
      ["Yıl", "1893"],
      ["Teknik", "Karton üzerine tempera ve pastel kalem"],
      ["Koleksiyon", "Nasjonalmuseet, Oslo"],
    ],
    paragraphs: [
      "Bu, Norveçli ressam Edvard Munch'un 1893'te yaptığı Skrik, yani Çığlık. Karton üzerine tempera ve pastel kalemle çalışılmış, 91 × 73,5 cm. Oslo'daki Ulusal Müze'de, Munch'a ayrılan salonda asılı; müzeye 1910'da Olaf Schou'nun bağışıyla girdi.",
      "Munch aynı konuyu dört kez resmetti: 1893'te bu tablo ile bir pastel, 1895'te ikinci bir pastel, 1910'da bir tempera. 1895'te taşbaskısını da yaptı. Resim ilk sergilendiğinde Almanca adı Der Schrei der Natur, yani Doğanın Çığlığı idi. Munch 22 Ocak 1892 tarihli günlük notunda çıkış noktasını anlatır: bir yolda yürürken fenalaşmış, bulutların kan kırmızısına döndüğünü görmüş ve doğadan geçen bir çığlık duymuştur. Sahnenin, Oslo'ya ve fiyorda bakan Ekeberg tepesindeki yol olduğu kabul edilir.",
      "Tablonun sol üst köşesinde kurşun kalemle yazılmış küçük bir cümle var: ancak bir deli yapmış olabilir. Yazı ilk kez 1904'te fark edildi. Kızılötesi fotoğraf ve el yazısı incelemesi, cümleyi Munch'un kendisinin yazdığını gösterdi.",
      "Bu tablo 12 Şubat 1994'te, Lillehammer Kış Olimpiyatları'nın açıldığı gün müzeden çalındı ve 7 Mayıs 1994'te hasarsız bulundu. 1910 tarihli versiyon 2004'te Munch Müzesi'nden çalındı, 2006'da geri alındı. 1895 pasteli 2 Mayıs 2012'de New York'ta yaklaşık 120 milyon dolara satıldı; o gün için müzayedede bir sanat eserine ödenen en yüksek tutardı.",
    ],
    pairs: ["street-in-roros-in-winter", "the-starry-night"],
  },
  "paris-review": {
    kunye: [
      ["Sanatçı", "Keith Haring"],
      ["Yayımlayan", "The Paris Review"],
      ["Yıl", "1988 (baskı 1989)"],
      ["Teknik", "Serigrafi, 200 adet"],
      ["Özgün boyut", "61 × 81 cm"],
    ],
    paragraphs: [
      "Bu, Keith Haring'in edebiyat dergisi The Paris Review için yaptığı baskı. Sol alttaki imza 1988 tarihli; dergi tasarımı 1989'da 200 adetlik, elle imzalı ve numaralı bir serigrafi olarak yayımladı.",
      "Baskı, derginin 1964'te başlattığı sanatçı baskıları dizisinin parçası. Dizinin amacı hem dergiye gelir sağlamak hem de baskı sanatını desteklemekti. Masrafı Drue Heinz üstlendi; derginin editörü George Plimpton'ın görevlendirdiği Jane Wilson, başlangıçta 23 sanatçıyı imzalı ve sınırlı sayıda baskı bağışlamaya ikna etti. MoMA 1967'de dizinin tam bir takımını koleksiyonuna aldı; Andy Warhol'un diziye yaptığı serigrafi afiş de aynı yıla ait.",
      "The Paris Review 1953'te Paris'te Harold L. Humes, Peter Matthiessen ve George Plimpton tarafından kuruldu; merkezi 1973'te New York'a taşındı. Plimpton, kuruluşundan 2003'teki ölümüne kadar derginin başında kaldı. Dergi en çok Writers at Work başlığıyla yayımladığı uzun yazar söyleşileriyle tanınır; dizi E. M. Forster söyleşisiyle başlamıştı.",
      "Haring, baskının yayımlanmasından yaklaşık bir yıl sonra, 16 Şubat 1990'da 31 yaşında öldü.",
    ],
    pairs: ["new-york-book-country", "keith-haring-tony-shafrazi"],
  },
  "new-yorker-coffee-break": {
    kunye: [
      ["Yayın", "The New Yorker"],
      ["Sayı", "16 Kasım 2015"],
      ["Kapak adı", "Coffee Break"],
      ["Sanatçı", "Christoph Niemann"],
    ],
    paragraphs: [
      "Bu, The New Yorker dergisinin 16 Kasım 2015 sayısının kapağı. Adı Coffee Break, yani Kahve Molası; Alman illüstratör Christoph Niemann çizdi. Alttaki borulardan birinin üzerinde imzası ve yılı okunuyor: Niemann '15.",
      "Kapak, sayfayı baştan sona kaplayan dev bir düzeneği gösteriyor: borular, göstergeler, uydu çanağı, güneş paneli, bilgisayarlar. Bütün bu mekanizmanın ucundan, laboratuvar önlüklü adamın tuttuğu fincana tek bir espresso akıyor. Niemann kapağı bir makinenin karikatürü olarak tanımladı. Aynı çizimi sonradan, önlüklü figürün kadın ve erkek olduğu iki sürümle, 100 adetlik imzalı ve numaralı tipo baskı olarak da yayımladı.",
      "Niemann 1970'te Almanya'nın Waiblingen kentinde doğdu, Stuttgart Devlet Güzel Sanatlar Akademisi'nde Heinz Edelmann'ın öğrencisi oldu. 1997'de New York'a taşındı ve yaklaşık on bir yıl orada yaşadı, sonra ailesiyle Berlin'e yerleşti. 2008'den itibaren The New York Times'ta Abstract City, sonraki adıyla Abstract Sunday köşesini yazıp çizdi. Abstract: The Art of Design belgesel dizisinin ilk sezonunda bir bölüm ona ayrıldı.",
    ],
    pairs: ["new-yorker-november-2015", "coffee-addicts"],
  },
  "military-philosophers": {
    kunye: [
      ["Kitap", "The Military Philosophers"],
      ["Yazar", "Anthony Powell"],
      ["Kapak tasarımı", "John Alcorn"],
      ["Yayınevi", "Little, Brown, Boston"],
      ["Yıl", "1968"],
    ],
    paragraphs: [
      "Bu, Anthony Powell'ın The Military Philosophers romanının Amerikan baskısı için yapılmış kitap kapağı. Kitabı 1968'de Boston'da Little, Brown yayımladı; kapağı Amerikalı illüstratör John Alcorn çizdi, imzası sol altta. Aynı yıl Londra'da Heinemann'dan çıkan İngiliz baskısının kapağı başka bir tasarımcıya aitti.",
      "The Military Philosophers, Powell'ın on iki ciltlik A Dance to the Music of Time dizisinin dokuzuncu romanı ve dizinin savaş üçlemesinin son kitabı. Kapaktaki küçük yazı da bunu söylüyor: Music of Time dizisinin yeni romanı. Anlatıcı Nicholas Jenkins, İkinci Dünya Savaşı'nın son yıllarında Londra'da, Whitehall'da masa başı bir görevde. İrtibat subayı olarak önce Polonyalılarla, sonra Belçikalılar ve Çeklerle çalışıyor; Müttefik askeri ataşelere Fransa, Belçika ve Hollanda gezisinde eşlik ediyor ve bu gezide Mareşal Montgomery ile karşılaşıyorlar.",
      "John Alcorn 1935'te New York'ta doğdu, Cooper Union'da grafik sanatlar okudu. Kurucuları arasında Milton Glaser ve Seymour Chwast'ın bulunduğu Push Pin Studios'ta yetişti, sonra CBS'in sanat bölümüne geçti ve 1961'den itibaren serbest çalıştı. Çok sayıda kitap kapağı ve çocuk kitabı resimledi, Federico Fellini'nin bazı filmlerinin açılış jeneriklerini tasarladı. 1992'de öldü.",
    ],
    pairs: ["enjoy-summer-more-read-books", "paris-review"],
  },
  "mew-yorker": {
    kunye: [
      ["Konu", "The New Yorker kapağı parodisi"],
      ["Posterdeki yazı", "The Mew Yorker"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, The New Yorker dergisinin kapağını taklit eden bir parodi poster. Başlıktaki N harfi M olmuş: Mew Yorker, kedi miyavlamasının İngilizcedeki yazılışı olan mew sözcüğüyle oynuyor. Gerçek bir dergi sayısına ait olmayan çağdaş bir illüstrasyon; üzerinde tarih yok.",
      "Taklit ettiği kapak düzeni derginin kendisi kadar eski. The New Yorker'ın ilk sayısı 21 Şubat 1925'te çıktı. O sayının kapağını Rea Irvin çizdi; Irvin, resmen bu unvanı taşımasa da derginin ilk sanat editörüydü ve başlıkta kullanılan harfleri de o tasarladı. İlk kapaktaki Eustace Tilley figürü derginin simgesi oldu ve 1994'e kadar her şubat kapağa geri döndü. Posterdeki başlık yazısı Irvin'in harflerini taklit ediyor.",
    ],
    pairs: ["new-yorker-coffee-break", "new-yorker-january-2020"],
  },
  "sunlight-in-a-cafeteria": {
    kunye: [
      ["Sanatçı", "Edward Hopper"],
      ["Yıl", "1958"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "102,1 × 152,7 cm"],
      ["Koleksiyon", "Yale University Art Gallery, New Haven"],
    ],
    paragraphs: [
      "Bu, Edward Hopper'ın 1958'de, yetmişli yaşlarının ortasında yaptığı yağlıboya tablo. Tuval 102,1 × 152,7 cm ve Connecticut'ın New Haven şehrindeki Yale University Art Gallery'de.",
      "Tabloyu yapıldığı sıralarda Stephen Carlton Clark aldı. Clark 1903'te Yale'den mezun olmuştu; resim 1961'de onun vasiyetiyle üniversitenin müzesine geçti.",
      "Müzenin notuna göre sahnedeki kadın ile erkek birbirinin farkında, ama ikisi de bunu belli etmiyor. Hopper şehir lokantalarındaki yabancılara onlarca yıl boyunca döndü: 1927'de Automat, 1929'da Chop Suey, 1942'de Nighthawks. Yale küratörü Mark D. Mitchell bu tabloyu Hopper'ın olgunluk dönemi çalışmasının tipik örneği sayıyor. Nighthawks lokantaya gece ve dışarıdan bakar; burada bakış içeriden ve gündüz vakti.",
      "Hopper 1913'te New York'ta Washington Square North 3 numaraya taşınmış ve hayatının sonuna kadar orada yaşamıştı. Bu tablodan dokuz yıl sonra, 15 Mayıs 1967'de oradaki atölyesinde öldü.",
    ],
    pairs: ["chop-suey-hopper", "nighthawks"],
  },
  "pan-am-london": {
    kunye: [
      ["Havayolu", "Pan American World Airways"],
      ["Sanatçı", "Aaron Fine (atıf)"],
      ["Tarih", "y. 1960"],
      ["Şehir", "Londra"],
      ["Teknik", "Ofset litografi"],
    ],
    paragraphs: [
      "Bu, Pan American World Airways'in Londra uçuşları için bastırdığı afiş: To London by Jet Clipper, yani Jet Clipper'la Londra'ya. Müzayede ve müze kayıtları tasarımı Amerikalı illüstratör Aaron Fine'a atfediyor ve 1958 ile 1962 arasına tarihliyor. Resimde bir otobüs biletçisi, kırmızı çift katlı otobüsün arka sahanlığından sarkıp LONDON yazısının O harfine uzanıyor. Arkadaki meydan Piccadilly Circus; ortasında Shaftesbury Anıt Çeşmesi duruyor.",
      "Jet Clipper, Pan Am'in jet uçaklarına verdiği addı. Şirket ilk Boeing 707'sini Ağustos 1958'de teslim aldı ve tarifeli jet seferlerine 26 Ekim 1958'de New York ile Paris arasında başladı. Atlantik'i jetle geçen ilk düzenli seferi üç hafta önce, 4 Ekim 1958'de, İngiliz BOAC şirketi Comet 4 uçağıyla Londra ile New York arasında yapmıştı. Afiş bu yeni dönemin ilk yıllarında Londra'yı Amerikalı yolcuya tanıtıyor.",
      "Aaron Fine'ın hayatı hakkında az şey biliniyor. Ticari sanatçı, kitap illüstratörü ve oyun yazarıydı; Pan Am için İtalya, Paris, Hawaii ve Japonya afişlerini de yaptı. Afişin altındaki World's Most Experienced Airline, yani dünyanın en deneyimli havayolu, şirketin sloganıydı.",
    ],
    pairs: ["new-york-fly-twa", "to-new-orleans-braniff"],
  },
  "bauhaus-riot": {
    kunye: [
      ["Konu", "Bauhaus okulu, 1919–1933"],
      ["Posterdeki yazı", "BAUHAUS"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus okulunun biçim anlayışına gönderme yapan çağdaş bir poster; okulun kendi döneminden kalma bir afiş sayılmaz. Altındaki İngilizce not Bauhaus üslubunu tek cümleyle tarif ediyor: dikdörtgen ve küre gibi yalın geometrik biçimler, ayrıntılı süsleme yok.",
      "Bu üslubun arkasındaki okul on dört yıl yaşadı ve üç şehir değiştirdi. 1919'da Weimar'da kuruldu. Muhafazakâr siyasetçilerin baskısı ve kesilen ödenek yüzünden 1925'te Dessau'ya taşındı. Dessau belediye meclisi 22 Ağustos 1932'de Nazi Partisi'nin isteğiyle okulun kapatılmasına karar verdi. Son müdür Ludwig Mies van der Rohe, eğitimi Berlin'de kendi parasıyla kiraladığı eski bir fabrikada sürdürdü. Nisan 1933'te Gestapo binayı kapattı; öğretim kadrosu aynı yıl okulu kendi kararıyla dağıttı.",
    ],
    pairs: ["bauhaus-single-eye", "bauhaus-double-eye"],
  },
  "negroni": {
    kunye: [
      ["İçki", "Negroni"],
      ["Köken", "Floransa, İtalya"],
      ["Tarif", "Eşit ölçüde cin, kırmızı vermut ve Campari"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster bir kokteyli resmediyor: Negroni. Kısa bardakta, buzla ve bir dilim portakalla içilen, üç malzemeli bir İtalyan aperitifi.",
      "En çok anlatılan hikâyeye göre içki 1919'da Floransa'da, Via de' Tornabuoni'deki Caffè Casoni'de doğdu. Kont Camillo Negroni her zamanki Americano'sunun daha sert olmasını istedi; barmen Fosco Scarselli de sodayı çıkarıp yerine cin koydu. Americano, yani vermut ve Campari'yle yapılan uzun içki, 1800'lerden beri biliniyordu.",
      "Bu anlatının kendi dönemine ait bir belgesi yok ve tarihçiler ayrıntılarını tartışıyor. Eşit ölçülü tarifin bilinen ilk basılı örnekleri 1929 tarihli Fransız kitaplarında, Campari Mixte adıyla geçiyor. Negroni adı İtalya'da ilk kez 1947'de basılı olarak görülüyor.",
      "Uluslararası Barmenler Birliği'nin (IBA) tarifi üç eşit ölçü: 3 cl cin, 3 cl tatlı kırmızı vermut, 3 cl Campari. Hepsi buz dolu kısa bardakta birleştirilir ve portakal dilimiyle süslenir.",
    ],
    pairs: ["feed-me-negroni", "aperol-spritz"],
  },
  "montreal-1976": {
    kunye: [
      ["Etkinlik", "1976 Yaz Olimpiyatları (XXI. Olimpiyat Oyunları)"],
      ["Şehir", "Montréal"],
      ["Tarih", "17 Temmuz ile 1 Ağustos 1976 arası"],
      ["Amblem", "Georges Huel"],
    ],
    paragraphs: [
      "Bu, 1976 Montréal Yaz Olimpiyatları'nın amblemini büyük boy gösteren bir afiş. Amblem, grafik tasarımcı Georges Huel'in işi. Beş olimpiyat halkasının üstünde yükselen üç kol aynı anda üç şeyi anlatıyor: madalya kürsüsü, stadyumun pisti ve Montréal'in M harfi.",
      "Huel 1930'da Saskatchewan'da doğdu, küçük yaştan itibaren Montréal'de yaşadı. Oyunların bütün grafik işlerinden o sorumluydu: programlar, afişler, işaretler. Bu işte Pierre-Yves Pelletier ile çalıştı; olimpiyat meşalesini de Michel Dallaire ile birlikte tasarladı. Expo 67 için yaptığı işlerle de tanınır. 11 Aralık 2002'de Montréal'de öldü.",
      "Montréal, oyunları 12 Mayıs 1970'te Amsterdam'daki oylamada Moskova ve Los Angeles'ın önünde aldı. Oyunlar 17 Temmuz ile 1 Ağustos 1976 arasında yapıldı; Kanada'da düzenlenen tek yaz olimpiyatı hâlâ bu. Çoğu Afrikalı 29 ülke, Yeni Zelanda'nın oyunlardan men edilmemesi üzerine katılmadı.",
      "Oyunların en bilinen anı jimnastik salonunda yaşandı. 14 yaşındaki Rumen Nadia Comăneci olimpiyat tarihinin ilk tam puanını, 10,00'ı aldı. Skor tabelası yalnızca üç hane gösterebildiği için puan 1,00 olarak göründü. Comăneci oyunları yedi tam puan ve üç altın madalyayla bitirdi. Oyunların maskotu Amik adlı bir kunduzdu.",
    ],
    pairs: ["tokyo-1964-kamekura", "london-olympics"],
  },
  "mad-men": {
    kunye: [
      ["Dizi", "Mad Men, yedinci ve son sezon"],
      ["Sanatçı", "Milton Glaser"],
      ["Yıl", "2014"],
      ["Kanal", "AMC"],
    ],
    paragraphs: [
      "Bu, Mad Men dizisinin yedinci ve son sezonu için Milton Glaser'ın tasarladığı afiş. AMC onu 7 Mart 2014'te, sezonun 13 Nisan'daki ilk bölümünden önce yayımladı. Alttaki siyah siluet dizinin baş karakteri Don Draper.",
      "Glaser'ı bu iş için dizinin yaratıcısı Matthew Weiner çağırdı; Weiner'ın büyüdüğü evde bir Glaser afişi asılıydı. Glaser, AMC'ye verdiği söyleşide ilk fikrinin soyut bir desen olduğunu, sonra anlatı katmak için kadın başı ve dökülen şarap gibi figürler eklediğini anlatır. En zor kısım, dizinin simgesi olmuş Draper siluetini ayrı bir resmin parçası gibi göstermekti.",
      "Glaser 1929'da Bronx'ta doğdu, 1954'te Push Pin Studios'u kuranlar arasındaydı. 1966'da Bob Dylan's Greatest Hits albümü için yaptığı afiş yaklaşık altı milyon adet basıldı. 1968'de Clay Felker ile New York dergisini kurdu, 1977'de I Love New York logosunu çizdi. 2020'de, 91. doğum gününde öldü.",
      "Mad Men 19 Temmuz 2007 ile 17 Mayıs 2015 arasında yedi sezon ve 92 bölüm sürdü. Mart 1960'tan Kasım 1970'e uzanan hikâye Manhattan'daki Sterling Cooper reklam ajansında geçer; Don Draper'ı Jon Hamm oynadı. Dizi ilk dört sezonunun her biriyle En İyi Drama Dizisi Emmy'sini kazandı.",
    ],
    pairs: ["brubeck-and-basie", "new-york-fly-twa"],
  },
  "love-wins": {
    kunye: [
      ["Posterdeki yazı", "STANDFOR LOVE"],
      ["Posterdeki imza", "Matthew McDonald, Richmond, VA"],
      ["Tür", "Mesaj posteri"],
    ],
    paragraphs: [
      "Bu bir mesaj posteri. Üstte küçük harflerle STANDFOR etiketi, ortada büyük LOVE kelimesi var; ikisi birlikte okununca stand for love, yani sevgiden yana dur. Alt köşede bir ad ve bir şehir yazıyor: Matthew McDonald, Richmond, Virginia.",
      "Fotoğraftaki iki el farklı ten renginde ve birbirine kenetlenmiş; posterin sözünü ettiği sevgi, insanlar arasında ayrım gözetmeyen türden.",
    ],
    pairs: ["equality", "womens-day-march-1975"],
  },
  "lighthouse-hill": {
    kunye: [
      ["Sanatçı", "Edward Hopper"],
      ["Yıl", "1927"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Yer", "Two Lights, Cape Elizabeth, Maine"],
      ["Koleksiyon", "Dallas Museum of Art"],
    ],
    paragraphs: [
      "Bu, Edward Hopper'ın 1927'de yaptığı yağlıboya tablo. Maine eyaletinde, Cape Elizabeth'teki Two Lights fenerlerinden birini ve yanındaki evi gösteriyor. Tuval 73,8 × 102,2 cm; Dallas Museum of Art'ta, Mr. ve Mrs. Maurice Purnell bağışı olarak kayıtlı.",
      "Hopper ile eşi Jo 1927 yazını Portland'ın güneyindeki Cape Elizabeth'te geçirdi. Ressam çalışma üssü olarak Two Lights köyünü seçti ve 1929'da buraya yeniden geldi. Köy adını iki fenerden alıyor. İlk kuleler 1828'de moloz taştan yapılmıştı; 1870'lerde yerlerine yaklaşık 20 metre yüksekliğinde dökme demir kuleler dikildi. Çift ışık uygulaması 1924'te, yani Hopper gelmeden üç yıl önce bitti ve batıdaki fener hizmetten çıkarıldı. Doğudaki kule Cape Elizabeth Light adıyla bugün de çalışıyor.",
      "Hopper Two Lights'tan başka resimler de çıkardı: 1927'de Captain Upton's House ile bugün Metropolitan Museum'da olan Coast Guard Station, 1929'da The Lighthouse at Two Lights. Sonuncusu 1970'te bir ABD posta pulunda kullanıldı. Lighthouse Hill, Museum of Modern Art'ın 1933'te Hopper için düzenlediği ilk büyük retrospektifte sergilendi.",
    ],
    pairs: ["ground-swell", "blackwells-island"],
  },
  "keith-haring-tony-shafrazi": {
    kunye: [
      ["Sanatçı", "Keith Haring"],
      ["Etkinlik", "Into 84, Tony Shafrazi Gallery"],
      ["Şehir", "New York"],
      ["Tarih", "3 Aralık 1983'ten 7 Ocak 1984'e"],
      ["Fotoğraf", "Tseng Kwong Chi; model Bill T. Jones"],
    ],
    paragraphs: [
      "Bu, Keith Haring'in New York'taki Tony Shafrazi Gallery'de açtığı Into 84 sergisinin afişi. Alttaki el yazısına göre sergi 3 Aralık'ta açıldı ve 7 Ocak'a kadar sürdü; adı, 1983'ten 1984'e geçen bu takvimden geliyor.",
      "Afişteki figür bir fotoğraf: Haring'in bedenini baştan ayağa boyadığı dansçı ve koreograf Bill T. Jones. İkisi Ekim 1983'te, Haring'in Londra'daki Robert Fraser Gallery sergisi sırasında tanıştı. Haring bu iş için ayrı bir stüdyo kiraladı; boyama dört saatten uzun sürdü. Fotoğrafları, Haring'in arkadaşı Tseng Kwong Chi çekti. Afişin sağ alt köşesinde ikisinin de adı yazıyor.",
      "Tony Shafrazi Gallery SoHo'da, afişte de yazan 163 Mercer Street adresindeydi. Haring burada Ekim 1982'de açtığı kişisel sergiyle olumlu eleştiriler almıştı. Into 84 afişinin bir kopyası New York'taki Cooper Hewitt tasarım müzesinin koleksiyonunda bulunuyor.",
      "Haring 1958'de Pennsylvania'nın Reading kentinde doğdu ve 1978'de School of Visual Arts'ta okumak için New York'a geldi. Aralık 1980'de metro istasyonlarındaki boş reklam panolarına tebeşirle çizmeye başladı.",
    ],
    pairs: ["keith-haring-83-tokyo", "montreux-jazz-1983"],
  },
  "joan-miro-1966": {
    kunye: [
      ["Sanatçı", "Joan Miró"],
      ["Sergi", "Miró: resim, litografi, ağaç baskı, gravür, guaş"],
      ["Yer", "Lyngby Rådhus, Danimarka"],
      ["Tarih", "11–30 Haziran 1966"],
      ["Tür", "Sergi afişi"],
    ],
    paragraphs: [
      "Bu, Joan Miró'nun Haziran 1966'da Danimarka'da, Lyngby'nin belediye binasında açılan sergisinin afişi. Alttaki Danca satırlar sergiyi özetliyor: resim, litografi, ağaç baskı, gravür ve guaş; Lyngby Rådhus, 11–30 Haziran 1966, her gün açık. Özgün afiş 1966'da Thejls matbaasında serigrafiyle basıldı ve 67 × 42 cm ölçüsündeydi.",
      "Lyngby Belediye Binası o yıllarda sergilere de ev sahipliği yapıyordu. Belediye başkanı Paul Fenneberg, 1952'de kurulan Lyngby Sanat Derneği'nin kurucuları arasındaydı; 9 Ekim 1954'te aynı binada açtığı Picasso sergisini 18 binden fazla kişi gezdi. Belediye binasındaki sergi geleneğini 1967'de halka açılan Sophienholm köşkü devraldı; Miró sergisi bu geleneğin son yıllarına denk geliyor.",
      "1966 Miró için yoğun bir sergi yılıydı. Aynı yaz Tokyo ve Kyoto'daki ulusal modern sanat müzelerinde büyük bir sergisi açıldı ve sanatçı bu vesileyle ilk kez Japonya'ya gitti. Sonbaharda Philadelphia Museum of Art grafik işlerini gösterdi.",
    ],
    pairs: ["joan-miro-1949", "miro-tokyo-1966"],
  },
  "joan-miro-1949": {
    kunye: [
      ["Esin kaynağı", "Joan Miró"],
      ["Anılan eser", "El Sol (Güneş), 1949"],
      ["Tür", "Sergi afişi biçiminde çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Joan Miró'nun 1949 tarihli El Sol, yani Güneş adlı işine gönderme yapan, sergi afişi biçiminde çağdaş bir tasarım. Belgelenmiş bir serginin afişi olduğuna dair kayıt bulunmuyor. Alttaki Danca teknik listesi, yani resim, litografi, ağaç baskı, gravür ve guaş, Miró'nun 1966'da Danimarka'da Lyngby Belediye Binası'nda açılan sergisinin afişinden alınmış.",
      "El Sol'un hikâyesi bir duvar kâğıdı firmasıyla başlar. New York'taki Katzenbach & Warren 1948'de dört sanatçıdan büyük boy duvar resmi tasarımı istedi: Henri Matisse, Alexander Calder, Roberto Matta ve Joan Miró. Tasarımlar Mural Scrolls adıyla, ipek baskıyla ve 200'er adetlik sınırlı baskılar halinde çoğaltıldı. Miró'nun katkısı El Sol'du; Matisse Arbre en fleur'ü, Calder A Piece of My Workshop'u verdi. New York'taki Museum of Modern Art'ın koleksiyonundaki El Sol tuval üzerine ipek baskı ve yaklaşık 126 × 191 cm ölçüsünde.",
      "Miró o yıllarda baskıya yoğunlaşmıştı. 1948–1949'da Barselona'da yaşıyor, sık sık Paris'e gidip Mourlot ve Lacourière atölyelerinde baskı teknikleri üzerinde çalışıyordu. Fernand Mourlot ile ortaklığından binden fazla litografi baskısı çıktı.",
    ],
    pairs: ["joan-miro-1966", "miro-galerie-maeght-colour"],
  },
  "white-rabbit": {
    kunye: [
      ["Konu", "White Rabbit şarkısı"],
      ["Grup", "Jefferson Airplane"],
      ["Söz ve müzik", "Grace Slick"],
      ["Albüm", "Surrealistic Pillow (1967)"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster, Jefferson Airplane'in 1967 tarihli White Rabbit şarkısına adanmış çağdaş bir illüstrasyon. Üstteki ve alttaki iki satır şarkının açılış dizeleri; tavşanlar da şarkıya adını veren Beyaz Tavşan'a gönderme.",
      "Şarkıyı Grace Slick, Aralık 1965 ile Ocak 1966 arasında, The Great Society grubunda söylerken yazdı. Sonra Jefferson Airplane'e geçti ve şarkıyı yanında götürdü. Grup parçayı 3 Kasım 1966'da Hollywood'daki RCA Victor stüdyosunda kaydetti. Şarkı 1967'de Surrealistic Pillow albümünde, aynı yılın haziran ayında da 45'lik olarak yayımlandı ve Billboard Hot 100'de 8 numaraya çıktı. Süresi 2 dakika 31 saniye.",
      "Sözler Lewis Carroll'ın iki Alice kitabına dayanıyor: Alice's Adventures in Wonderland (1865) ve Through the Looking-Glass (1871). Alice, Beyaz Tavşan, nargile içen tırtıl, Beyaz Şövalye, Kızıl Kraliçe ve fındık faresi şarkıda art arda geçiyor. Posterdeki dizeler de Alice'in yiyip içtikçe büyüyüp küçülmesini anlatıyor.",
      "Slick, müzikte Miles Davis'in Sketches of Spain albümünden ve Ravel'in Boléro'sundan etkilendiğini söyledi; şarkı Boléro gibi baştan sona yükselerek ilerliyor. 1998'de Grammy Hall of Fame'e alındı.",
    ],
    pairs: ["alice-in-wonderland", "temple-music-festival-1975"],
  },
  "basquiat-street-art": {
    kunye: [
      ["Konu", "Jean-Michel Basquiat'ın resim dili"],
      ["Posterdeki yazı", "BASQUIAT, 1988, Abstract Street Art"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, Jean-Michel Basquiat'ın resim diliyle yapılmış çağdaş bir çalışma. Üzerinde BASQUIAT adı ve 1988 yılı yazıyor, ancak resim sanatçının kayıtlı bir tablosu olarak belgelenmiyor. Altındaki Abstract Street Art başlığı ve Print n.098 numarası, onun tarzına öykünen bir baskı dizisine işaret ediyor.",
      "Öykünülen dil tanıdık: dişleri görünen maske gibi yüzler, karalanmış çizgiler, araya giren sayılar. Basquiat bu dili New York sokaklarında kurdu. Mayıs 1978'de okul arkadaşı Al Diaz'la birlikte SAMO imzasıyla Manhattan'ın güneyindeki sokaklara kısa, şiirsel sloganlar yazmaya başladı. İlk kişisel sergisini 1981'de İtalya'nın Modena kentinde açtı; 1982'de, 21 yaşında, Kassel'deki Documenta'ya katılan en genç sanatçı oldu.",
      "Posterdeki 1988, Basquiat'ın öldüğü yıl: 12 Ağustos 1988'de Manhattan'daki evinde, 27 yaşında hayatını kaybetti. Kafatasını andıran bir başı gösteren 1982 tarihli adsız tablosu 2017'de 110,5 milyon dolara satıldı.",
    ],
    pairs: ["basquiat-drawing", "basquiat-brainstorming"],
  },
  "portrait-of-a-chair": {
    kunye: [
      ["Konu", "Ofis sandalyesi"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, yandan görülen bir ofis sandalyesinin çağdaş bir illüstrasyonu: sırtlık, oturak, ayar kolları, gövde ve tekerlekli ayak. Hangi model olduğu resimden kesin olarak okunmuyor.",
      "Tekerlekli ve dönen çalışma sandalyesinin geçmişi eskiye gider. Nürnbergli Martin Löffelholz von Kolberg 1505'te bir elyazmasında tekerlekli, dönen bir sandalye çizdi. Charles Darwin, örneklerine daha çabuk ulaşmak için çalışma koltuğunun ayaklarına tekerlek taktırdı. Amerikalı mucit Thomas E. Warren 1849'da Centripetal Spring Armchair'i, yani merkezcil yaylı koltuğu tasarladı; koltuğu New York eyaletinin Troy kentindeki American Chair Company üretti ve 1851'de Londra'daki Büyük Sergi'de tanıtıldı. Ergonomi, ofis sandalyesi tasarımında 1970'lerde belirleyici bir ölçüt haline geldi.",
    ],
    pairs: ["less-is-more", "max-bill"],
  },
  "ground-swell": {
    kunye: [
      ["Sanatçı", "Edward Hopper"],
      ["Yıl", "1939"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "91,9 × 127,2 cm"],
      ["Koleksiyon", "National Gallery of Art, Washington"],
    ],
    paragraphs: [
      "Bu, Edward Hopper'ın 1939'da yaptığı yağlıboya tablo. Ground swell, uzaktaki bir fırtınanın denizde bıraktığı uzun dalgalara verilen ad; Türkçede soluğan denir. Tuval 91,9 × 127,2 cm ve Washington'daki National Gallery of Art'ta, Corcoran Koleksiyonu içinde.",
      "Hopper tabloyu Ağustos ve Eylül 1939'da Massachusetts'te, Truro'daki atölyesinde yaptı; çiftin tuttuğu deftere göre 15 Eylül 1939'da bitirdi. Hopperlar 1930'da South Truro'da bir kulübe kiralamış, 1934'te kendi yazlık evlerini yaptırmıştı ve her yaz oraya dönüyorlardı. Whitney Museum of American Art'ta tablo için yapılmış hazırlık çizimleri var.",
      "Teknedekiler yosun tutmuş bir çan şamandırasına bakıyor. Ufuktaki koyu çizgi ile tüy bulutlar yaklaşan bir fırtınayı düşündürüyor. National Gallery küratörü Adam Greenhalgh, resmin İkinci Dünya Savaşı'nın başlangıcına gönderme yapıyor olabileceğini söylüyor: savaş, Hopper tablo üzerinde çalışırken patlak verdi. 1938'de New England'ı vuran kasırganın da payı olabilir.",
      "Hopper 1943'te Washington'daki Corcoran Gallery of Art'ın 18. bienalinde jüri üyesiydi ve galeri tabloyu o sergiden aldı. Corcoran 2014'te kapanınca eser National Gallery of Art'a geçti.",
    ],
    pairs: ["lighthouse-hill", "the-boating-party"],
  },
  "girl-with-a-pearl-earring": {
    kunye: [
      ["Sanatçı", "Johannes Vermeer"],
      ["Yıl", "y. 1665"],
      ["Teknik", "Tuval üzerine yağlıboya"],
      ["Özgün boyut", "44,5 × 39 cm"],
      ["Koleksiyon", "Mauritshuis, Lahey"],
    ],
    paragraphs: [
      "Meisje met de parel, yani İnci Küpeli Kız, Johannes Vermeer'in 1665 dolaylarında yaptığı yağlıboya resim. Tuval 44,5 × 39 cm ölçüsünde; IVMeer diye imzalı ama tarihsiz. Tür olarak bir tronie: 17. yüzyıl Hollanda'sında belirli bir kişinin portresi olması amaçlanmayan baş çalışmalarına bu ad verilirdi. Modelin kim olduğu bilinmiyor.",
      "1881'de Lahey'deki bir müzayedede Arnoldus Andries des Tombe tabloyu iki gulden ve otuz sent komisyon karşılığında satın aldı. Resim o sırada kötü durumdaydı, boya tabakası yer yer kalkmıştı. Des Tombe tabloyu vasiyetiyle Mauritshuis'e bıraktı; resim 1902'den beri müzede. İkinci Dünya Savaşı'nda önce müzenin altındaki sığınakta, sonra Maastricht yakınlarındaki mağaralarda saklandı.",
      "Vermeer mavilerde doğal ultramarin kullandı. 2018'de müze tabloyu ziyaretçilerin önünde, cam bir atölyede iki hafta boyunca inceledi. Araştırma kızın ince kirpikleri olduğunu, bugün düz ve koyu görünen arka planın da aslında yeşil bir perde olduğunu gösterdi; perdedeki iki bitkisel boya zamanla solmuş.",
      "Resim müzeye girdikten sonra Türbanlı Kız diye anıldı; inciyi öne çıkaran bugünkü adı 1990'lardan sonra yerleşti. Tracy Chevalier 1999'da tablonun yapılışını kurgulayan aynı adlı romanı yazdı, roman 2003'te filme uyarlandı. Yıllarca yurt dışında sergilenen tablo 2014'te Mauritshuis'e kalıcı olarak döndü.",
    ],
    pairs: ["the-little-street-vermeer", "portrait-of-a-young-woman-rembrandt"],
  },
  "food-and-wine": {
    kunye: [
      ["Konu", "Bistro menüsü"],
      ["Posterdeki yazı", "Food & Wine Menu"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster, menü biçiminde düzenlenmiş çağdaş bir illüstrasyon. Başlığı Food & Wine; altında antipasti, makarna, pizza ve içki listeleri var. Belirli bir lokantanın adresini ya da tarihini taşımıyor; konusu, İtalyan ağırlıklı bir bistro sofrası.",
      "Makarna listesinin ilk üç tabağı Roma mutfağının akraba yemekleri. Cacio e pepe pecorino peyniri ve karabiberle yapılır. Gricia'ya guanciale, yani kürlenmiş domuz yanağı girer. Amatriciana ise gricia'ya domates eklenmiş hâlidir ve adını Lazio'daki Amatrice kasabasından alır; bu adı taşıyan bilinen en eski tarif 1914 tarihli bir yemek kitabında.",
      "İçki listesindeki French 75 cin, limon suyu, şeker şurubu ve şampanyayla yapılır. Adını Fransız ordusunun 75 mm'lik sahra topundan alıyor; bugünkü tarifi ve adı ilk kez 1927'de basılan bir kokteyl kitabında görülüyor, 1930'da The Savoy Cocktail Book'a girmesiyle yayıldı. Bir satır altındaki Negroni eşit ölçüde cin, kırmızı vermut ve Campari'den oluşur.",
    ],
    pairs: ["pizza-menu", "real-friends-bring-wine"],
  },
  "floresta-donut": {
    kunye: [
      ["Marka", "Floresta Nature Doughnuts"],
      ["Kuruluş", "2002, Nara"],
      ["Posterdeki yazı", "体にやさしくおいしいドーナツのお店"],
      ["Tür", "Dükkân afişi"],
    ],
    paragraphs: [
      "Bu, Japon donut dükkânı Floresta'nın adını ve logosunu taşıyan bir afiş. Sol üstte floresta nature doughnuts, Since 2002 Nara yazıyor. Alttaki Japonca satır dükkânın kendini tanıtma cümlesi: bedene iyi gelen, lezzetli donutların dükkânı.",
      "Floresta 2002'de Nara'da, bir karı kocanın girişimi olarak başladı. Amaç, çocuklara gönül rahatlığıyla verilebilecek bir donut yapmaktı: un, yumurta, tuz ve şeker organik ve Japonya'da üretilmiş, katkı maddesi ve koruyucu kullanılmıyor. Donutlar büyük partiler hâlinde hazırlanmıyor, gün içinde ihtiyaç oldukça yapılıyor; bu yüzden erken tükenebiliyor. Dükkân zamanla Kyushu'dan Hokkaido'ya uzanan bir zincire dönüştü ve en çok, yüzleri şeker kaplamayla çizilen hayvan biçimli donutlarıyla tanındı.",
      "Ortadaki geyik dükkânın doğduğu şehre gönderme. Nara, parkında serbestçe dolaşan ve kutsal sayılan geyikleriyle bilinir.",
    ],
    pairs: ["coffee-club", "yatsuo-no-tsubaki"],
  },
  "decadent-young-woman": {
    kunye: [
      ["Sanatçı", "Ramon Casas"],
      ["Eser adı", "Jove decadent. Després del ball"],
      ["Yıl", "1899"],
      ["Teknik", "Tuval üzerine yağlıboya, 46,5 × 56 cm"],
      ["Koleksiyon", "Museu de Montserrat"],
    ],
    paragraphs: [
      "Jove decadent, Katalan ressam Ramon Casas'ın 1899'da Paris'te yaptığı yağlıboya resim. Tam adı Jove decadent. Després del ball; Türkçesi Dekadan Genç Kadın, Balodan Sonra. Tuval 46,5 × 56 cm ölçüsünde.",
      "Poz veren kadın Parisli model Madeleine Boisguillaume. Bir kumaş tüccarının kızıydı; babası ölünce terzilik ve modellik yaptı. Önce Toulouse-Lautrec'e, sonra Casas'a ve arkadaşı Miquel Utrillo'ya poz verdi. Elindeki sarı kapaklı kitap bir roman. O yıllarda sarı kapak, ağırbaşlı okurların ayıpladığı cüretkâr Fransız romanlarının işaretiydi.",
      "Tablo 1899'da Barselona'da sergilendi. Casas aynı yılın haziran ayında Utrillo ile Pèl & Ploma dergisini çıkarmaya başlamıştı. Derginin parasını o veriyor, kapaklarının ve çizimlerinin çoğunu da o yapıyordu; yazı işlerini Utrillo yönetiyordu. Dergi Aralık 1903'e kadar 100 sayı yayımlandı. Casas bu resmi derginin tanıtım afişine de uyarladı.",
      "Resim bugün Katalonya'da, Montserrat Manastırı'nın müzesi olan Museu de Montserrat'ta. Müzeye, Josep Sala Ardiz'in 1982'de bağışlanan koleksiyonuyla girdi.",
    ],
    pairs: ["la-chaine-simpson", "job-cigarette-papers"],
  },
  "daily-problems": {
    kunye: [
      ["Konu", "Reklam ve kişisel gelişim hicvi"],
      ["Posterdeki yazı", "Your Problems Are Definitely Over."],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu bir hiciv posteri. Başlığı Your Problems Are Definitely Over, yani Sorunların Kesinlikle Bitti. Arkasında bir kampanya, marka ya da etkinlik yok; çağdaş bir illüstrasyon ve hedefi, her derde bir ürün öneren reklam dili.",
      "Rafta hayali ürünler diziliyor: Anxiety Whatever adlı kaygı ilacı, ömür boyu günde bir tane alınacak The Perfect Lover hapı, kurumsal mutluluk için Corporate Happiness, yüzde yüz doğal saç çıkarma yağı, iki haftada karın kası vaat eden bir şırınga ve günde iki kez tekrarlanacak kişisel mantra. Aralarında gerçek bir ürün adı da var: Bach Flower, İngiliz hekim Edward Bach'ın geliştirdiği çiçek özleri. Sağ üstteki küçük liste vaatleri sıralıyor ve son satırlarda poster kendini de aynı rafa koyuyor: bu posteri al, bütün sorunların çözülsün, memnuniyet garantili.",
    ],
    pairs: ["equality", "now-is-now"],
  },
  "crack-is-wack-white": {
    kunye: [
      ["Kaynak eser", "Keith Haring, Crack Is Wack (1986)"],
      ["Yer", "Harlem, New York"],
      ["Tür", "Duvar resminden uyarlama"],
    ],
    paragraphs: [
      "Bu poster, Keith Haring'in Crack Is Wack sloganını ve figürlerini beyaz zemine taşıyan bir düzenleme. Kaynağı, sanatçının 1986'da Harlem'de bir el topu kortuna yaptığı aynı adlı resim. Üstte bir figürü kovalayan yılan, altta göğüslerinde çarpı işareti taşıyan insanlar var; yılandan kaçan figür Harlem'deki resimde de yer alıyor.",
      "Crack, kokainin içilen türü; 1980'lerin ortasından sonuna kadar kullanımı salgın boyutuna vardı. Haring'in atölye asistanı Benny Soto da bağımlılar arasındaydı. Haring resmi onun için, gençleri uyarmak amacıyla yaptı. Kort, Harlem River Drive'dan geçenlerin görebileceği bir yerde.",
      "İlk resmi 27 Haziran 1986'da yaptı. Resim bozulup üzeri kapatılınca parklar idaresinin çağrısıyla 3 Ekim'de geri döndü ve betonun iki yüzünü de yeniden boyadı. İki resim aynı dili ve aynı sloganı kullanır, figürlerin düzeni ise farklıdır.",
      "1986, Haring'in sokaktan çekildiği yıldı: nisanda SoHo'da Pop Shop'u açtı ve metro istasyonlarındaki tebeşir çizimlerini bıraktı. Crack Is Wack, New York'ta özgün yerinde duran az sayıdaki sokak işinden biri. Haring 1990'da 31 yaşında öldü.",
    ],
    pairs: ["crack-is-wack", "crack-down-haring"],
  },
  "crack-is-wack": {
    kunye: [
      ["Sanatçı", "Keith Haring"],
      ["Eser adı", "Crack Is Wack"],
      ["Yıl", "1986"],
      ["Yer", "East 128th Street, Harlem, New York"],
      ["Tür", "Duvar resmi"],
    ],
    paragraphs: [
      "Bu poster, Keith Haring'in 1986'da New York'ta, Harlem'deki bir el topu kortunun beton duvarı üzerine yaptığı Crack Is Wack resmine dayanıyor. Slogan sokak diliyle kurulmuş: crack, kokainin içilen türü; wack ise berbat, işe yaramaz demek. Köşedeki NYC 1986 yazısı yeri ve yılı veriyor.",
      "Haring resmi atölye asistanı Benny Soto için yaptı. Güney Bronx'lu genç crack bağımlısıydı ve Haring'in ona yardım etme çabaları sonuç vermemişti. 27 Haziran 1986'da, izin almadan, Second Avenue ile East 128th Street'in köşesindeki terk edilmiş kortu bir günde boyadı. Kamu malına zarar vermekten gözaltına alındı ve para cezası ödedi.",
      "Resim kısa süre sonra bozuldu: biri sloganı crack'i öven bir cümleye çevirdi, parklar idaresi de üzerini griye boyadı. Ardından Parklar Komiseri Henry J. Stern, Haring'i yeni bir resim yapmaya çağırdı. Haring 3 Ekim 1986'da aynı yere döndü ve beton yüzeyin iki tarafını da yeniden boyadı; bugün duran resim bu ikinci hali. Yüzey yaklaşık 4,9 metre yüksekliğinde ve 7,9 metre genişliğinde.",
      "Alan artık Crack Is Wack Playground adını taşıyor. Resim 2007, 2012 ve 2019'da onarıldı; son onarımı Keith Haring Foundation'ın desteğiyle Louise Hunnicutt ve William Tibbals yaptı.",
    ],
    pairs: ["crack-is-wack-white", "crack-down-haring"],
  },
  "cafe-terrace-at-night": {
    kunye: [
      ["Sanatçı", "Vincent van Gogh"],
      ["Eser adı", "Caféterras bij nacht (Place du Forum)"],
      ["Yıl", "y. 16 Eylül 1888"],
      ["Teknik", "Tuval üzerine yağlıboya, 80,7 × 65,3 cm"],
      ["Koleksiyon", "Kröller-Müller Museum, Otterlo"],
    ],
    paragraphs: [
      "Bu, Van Gogh'un Eylül 1888'de Arles'daki Place du Forum'da yaptığı gece resmi. 1891'de ilk kez sergilendiğinde adı Café, le soir, yani Akşam Vakti Kahvehane'ydi. Tuval 80,7 × 65,3 cm.",
      "Van Gogh bir süredir gece resmi yapmak istiyordu; alışılmış siyah ve gri tonlar yerine bol renkle. Şövalesini meydanın kuzeydoğu köşesine kurdu ve tabloyu karanlıkta, yerinde boyadı. Kız kardeşi Wil'e, geceleyin yerinde resim yapmaktan çok hoşlandığını ve ortaya siyahsız bir gece resmi çıktığını yazdı. Aynı mektupta Maupassant'ın Bel-Ami romanının başındaki Paris gecesini andı.",
      "Yıldızlı bir gökyüzünü ilk kez bu tabloda kullandı. Aynı ay Rhône Üzerinde Yıldızlı Gece'yi, bir yıl sonra Yıldızlı Gece'yi yaptı. Sonradan yapılan astronomi araştırması, gökteki yıldızların 16 ya da 17 Eylül 1888 gecesindeki konumlarıyla örtüştüğünü gösterdi; müze tabloyu bu yüzden 16 Eylül dolaylarına tarihliyor.",
      "Tablo imzasız. Van Gogh'un işi olduğu, ondan söz ettiği üç mektuptan biliniyor. Aynı aya ait hazırlık çizimi ABD'de, Dallas Museum of Art'ta.",
    ],
    pairs: ["the-starry-night", "langlois-bridge-at-arles"],
  },
  "bauhaus-sketch": {
    kunye: [
      ["Konu", "Bauhaus'un 100. yılı"],
      ["Posterdeki yazı", "BAUHAUS 1919–2019"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus okulunun yüzüncü yılı için yapılmış çağdaş bir poster. Üzerindeki iki tarih okulun kuruluş yılı ile yüzüncü yılını gösteriyor: 1919 ve 2019.",
      "Bauhaus'u mimar Walter Gropius 1 Nisan 1919'da Weimar'da kurdu; okul 1933'te Berlin'de kapandı. Almanya yüzüncü yılı bütün bir yıla yayılan bir programla kutladı. Açılış festivali 16–24 Ocak 2019'da Berlin'deki Akademie der Künste'de yapıldı. 6 Nisan'da okulun doğduğu şehir Weimar'da, 8 Eylül'de Dessau'da yeni birer Bauhaus müzesi açıldı. Weimar'daki binayı Heike Hanada, Dessau'dakini Barselonalı Addenda Architects tasarladı. Dessau'daki müze, Bauhaus Dessau Vakfı'nın yaklaşık 49 bin parçalık koleksiyonunu gösteriyor.",
    ],
    pairs: ["bauhaus-ausstellung-weimar-1923", "bauhaus-archiv-vom-bauhaus"],
  },
  "aperol-spritz": {
    kunye: [
      ["İçki", "Aperol Spritz"],
      ["Köken", "Veneto, İtalya"],
      ["Tarif", "9 cl prosecco, 6 cl Aperol, bir fışkırtma soda"],
      ["Aperol", "Padova, 1919"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster bir kokteyli resmediyor: Aperol Spritz. Şarap kadehinde buzla ve bir dilim portakalla servis edilen, Kuzey İtalya'nın yemek öncesi içkisi.",
      "Spritz'in kökü 1800'lere, Veneto'nun Habsburg yönetiminde olduğu yıllara gidiyor. Bölgeye gelen askerler, tüccarlar ve memurlar yerel şarapları sert buldu ve içine su kattırdı. 1920'lerde ve 1930'larda Venedik ve Padova'da bu sulu şaraba yerel bitterler eklenmeye başladı. Durgun şarabın yerini prosecco'nun aldığı bugünkü tarif 1970'lerde yerleşti.",
      "Aperol 1919'da Padova'da doğdu. Luigi ve Silvio Barbieri kardeşler bu düşük alkollü bitteri o yıl Padova Uluslararası Fuarı'nda tanıttı; alkol oranı yüzde 11. Marka 2003'te Campari Grubu'na geçti.",
      "Uluslararası Barmenler Birliği (IBA) spritz'i 2011'de resmi kokteyl listesine aldı. Tarifi kısa: buz dolu şarap kadehine 9 cl prosecco, 6 cl Aperol ve bir fışkırtma soda konur, hafifçe karıştırılır, portakal dilimiyle süslenir. İçkinin İtalya dışında yaygınlaşması 2010'ları buldu; Drinks International 2019'da onu dünyanın en çok satan dokuzuncu kokteyli olarak sıraladı.",
    ],
    pairs: ["negroni", "cin-cin"],
  },
  "amsterdam": {
    kunye: [
      ["Konu", "Amsterdam kanal evleri"],
      ["Şehir", "Amsterdam"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, Amsterdam'ın kanal evlerini gösteren çağdaş bir illüstrasyon: yan yana beş dar cephe, rıhtımda bir bisiklet, suda Hollanda bayraklı bir tekne. Belirli bir adresi resmetmiyor; şehrin tanınan öğelerini tek sahnede topluyor.",
      "Amsterdam'ın kanal evleri dar, yüksek ve derindir; 17. yüzyılda arsalar dar parseller halinde satıldığı için cepheler birbirine sıkışır. Çatı katındaki kiriş ve makara, baharat, pamuk ya da kakao gibi malları yukarıdaki depoya çekmek içindi. Resimdeki basamaklı ve boyunlu çatı alınlıkları bu evlerin bilinen biçimleri. Kanal halkası 16. yüzyılın sonunda tasarlandı, 17. yüzyılda tamamlandı ve Ağustos 2010'da UNESCO Dünya Mirası Listesi'ne girdi.",
    ],
    pairs: ["bonjour-paris", "hot-dog-spot-london"],
  },
  "bauhaus-alternative": {
    kunye: [
      ["Konu", "Bauhaus'un temel biçimleri ve ana renkleri"],
      ["Posterdeki yazı", "BAUHAUS"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus adını okulla özdeşleşen üç biçim ve üç renkle bir araya getiren çağdaş bir poster: kare, üçgen ve daire; kırmızı, sarı ve mavi.",
      "Bu eşleşmenin bilinen kaynağı Wassily Kandinsky'nin 1923'te Weimar'daki okulda yaptığı anket. Duvar resmi atölyesi, katılımcılardan üçgen, kare ve daireyi sarı, kırmızı ve maviyle eşleştirmelerini ve seçimlerini açıklamalarını istedi. Kandinsky'nin kendi önerisi sarı üçgen, kırmızı kare ve mavi daireydi; biçimlerle renkler arasında doğrudan bir karşılıklılık olduğunu düşünüyordu. Sonraki yıllarda yapılan tekrar deneyleri bu eşleşmeyi doğrulamadı, katılımcılar çoğunlukla başka birleşimler seçti. Bu posterde de üçgen sarı kalmış, ama kare mavi, daire kırmızı.",
    ],
    pairs: ["less-is-more", "bauhaus-exhibition-1923-blocks"],
  },
  "less-talking-more-kissing": {
    kunye: [
      ["Posterdeki yazı", "Less talking more kissing"],
      ["Posterdeki imza", "Athene"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu bir söz posteri: Less talking, more kissing, yani daha az konuşma, daha çok öpüşme. Cümlenin alındığı bir film, şarkı ya da kitap belgelenmiş görünmüyor; çağdaş bir tipografi çalışması. Sağ alt köşede Athene olarak okunan küçük bir imza var.",
      "Less ile more karşıtlığı İngilizcede eski bir söz kalıbı. En bilinen örneği Less is more, yani az çoktur, basılı olarak ilk kez 1855'te Robert Browning'in Andrea del Sarto şiirinde geçti; yirminci yüzyılda mimar Ludwig Mies van der Rohe'nin benimsemesiyle yayıldı.",
    ],
    pairs: ["happiness-belly-laughing", "less-is-more"],
  },
  "basquiat-drawing": {
    kunye: [
      ["Kaynak eser", "Beat Bop plak kapağı"],
      ["Kapak tasarımı", "Jean-Michel Basquiat"],
      ["Yıl", "1983"],
      ["Plak", "Rammellzee ve K-Rob, Tartown"],
      ["Tür", "Çağdaş uyarlama"],
    ],
    paragraphs: [
      "Bu posterdeki çizim, Jean-Michel Basquiat'ın 1983'te Beat Bop adlı plak için yaptığı kapak resminden uyarlanmış. Yazılar kapaktakilerle aynı: TEST PRESSING, VERSION ONE VOLUME ONE, Roma rakamıyla 1983 ve New York. Poster bu çizimin üzerine Basquiat'ın imza işareti olan üç sivri uçlu tacı büyük boyda yerleştiriyor.",
      "Beat Bop, rapçi Rammellzee ile o sırada 15 yaşlarında olan K-Rob'un karşılıklı atışması; kaydın yapımcılığını ve düzenlemesini Basquiat üstlendi. On dakikayı biraz aşan parça önce Basquiat'ın kendi etiketi Tartown'dan, yaklaşık 500 kopyalık bir deneme baskısı olarak çıktı. Aynı yıl Profile Records tarafından tekli olarak yayımlandı, ama bu kez Basquiat'ın kapağı kullanılmadı.",
      "Özgün kapak siyah beyaz: taç, kemik eskizleri, içinde BANG yazan bir patlama. Plağın bir kopyası New York'taki MoMA'nın koleksiyonunda. Rolling Stone parçayı 2017'de tüm zamanların en iyi 100 hip-hop şarkısı listesine 79. sıradan aldı.",
      "Taç, Basquiat'ın en sık kullandığı işaretlerden. Ressam Francesco Clemente üç ucu sanatçının üç soyuna bağlar: şair, müzisyen ve boks şampiyonu.",
    ],
    pairs: ["basquiat-brainstorming", "basquiat-street-art"],
  },
  "basquiat-brainstorming": {
    kunye: [
      ["Konu", "Jean-Michel Basquiat'ın sözleri ve işaretleri"],
      ["Alıntının kaynağı", "Basquiat-isms (Princeton University Press)"],
      ["Tür", "Çağdaş tipografik düzenleme"],
    ],
    paragraphs: [
      "Bu poster, Jean-Michel Basquiat'ın sözlerinden ve işaretlerinden kurulmuş çağdaş bir düzenleme. Ortadaki uzun İngilizce metin sanatçının kendi sözü. Basquiat burada bir fikir iletmeye ve çok kentli bir manzara boyamaya çalıştığını, o dönemde çokça gördüğü minimal ve mesafeli resimlerden farklı, çoğu insanın arkasındaki duyguyu hemen alacağı dolaysız işler yapmak istediğini söylüyor. Söz, Larry Warsh'un derlediği Basquiat-isms kitabında yer alıyor.",
      "Çevredeki kelimeler Basquiat'ın tablolarında ve defterlerinde dolaşan türden: Haiti, Bonaparte ile L'Ouverture, Dreyfus, tuz, iktidar. Haiti, babası Gérard Basquiat'ın doğduğu ülke; annesi Matilde Andrades ise Porto Rikolu bir ailenin Brooklyn'de doğan kızıydı. Alt köşedeki SAMO, Basquiat'ın 1978'de okul arkadaşı Al Diaz'la birlikte Manhattan sokaklarına yazdığı sloganların imzası; açılımı da yanında yazıyor.",
      "Kelimeler, harfler ve sayılar Basquiat'ın resimlerinin her yerinde görülür. Brooklyn Museum 2015'te defterlerine ayrılmış The Unknown Notebooks sergisini açtı. Basquiat 22 Aralık 1960'ta Brooklyn'de doğdu, 12 Ağustos 1988'de 27 yaşında öldü.",
    ],
    pairs: ["basquiat-drawing", "basquiat-street-art"],
  },
  "jour-de-fete": {
    kunye: [
      ["Film", "Jour de fête (Bayram Günü)"],
      ["Yönetmen", "Jacques Tati"],
      ["Yıl", "1949"],
      ["Oyuncular", "Jacques Tati, Guy Decomble, Paul Frankeur"],
      ["Çekim yeri", "Sainte-Sévère-sur-Indre"],
    ],
    paragraphs: [
      "Bu, Jacques Tati'nin ilk uzun metrajlı filmi Jour de fête'in, yani Bayram Günü'nün Fransız afişi. Mavi üniformalı, bisikletli adam Tati'nin oynadığı köy postacısı François. Oyuncu adlarının altında bir satır daha var: Sainte-Sévère-sur-Indre'nin bütün sakinleri.",
      "Film bu köyde, 1947 yazında çekildi. Tati ile senaryoyu birlikte yazdığı Henri Marquet, savaş yıllarında köyün yakınındaki bir çiftliğe sığınmıştı. Oyuncuların çoğu tanınmamış isimlerdi, köylüler figüranlık yaptı. Hikâyede köye bir panayır gelir; panayırcılar Marcel (Paul Frankeur) ile Roger (Guy Decomble) postacıyı sarhoş eder. Amerikan postasının hızını gösteren bir film izleyen François, mektupları bisikletiyle aynı hızda dağıtmaya kalkar.",
      "Tati filmi aynı anda iki türlü çekti: siyah beyaz ve o güne dek denenmemiş bir renk yöntemi olan Thomsoncolor. Renkli negatiften kopya basılamadı ve film 1949'da siyah beyaz gösterildi. 1964'te Tati yeni bir kurgu yaptı; bayraklar gibi küçük ayrıntıları animatör Paul Grimault elle boyadı. Tam renkli sürüm ancak 1995'te, Tati'nin kızı Sophie Tatischeff ile François Ede baskı sorununu çözünce ortaya çıktı.",
      "Jour de fête Fransa'da Mayıs 1949'da sinemalara girdi ve aynı yıl Venedik Film Festivali'nde en iyi senaryo ödülünü aldı.",
    ],
    pairs: ["playtime-tati", "jules-and-jim"],
  },
  "temple-music-festival-1975": {
    kunye: [
      ["Etkinlik", "Temple University Music Festival"],
      ["Sanatçı", "Milton Glaser"],
      ["Yıl", "1975"],
      ["Koleksiyon", "Poster House, New York"],
      ["Özgün boyut", "91,4 × 61 cm"],
    ],
    paragraphs: [
      "Bu, Temple University Music Festival'in 1975 afişi ve Milton Glaser'ın işi. Glaser 1960'larda ve 1970'lerde bu festival için birkaç afiş yaptı; bu onlardan biri. Bir örneği New York'taki Poster House'un kalıcı koleksiyonunda.",
      "Festivali Philadelphia'daki Temple Üniversitesi 1968'de bir enstitüyle birlikte kurdu. İki amacı vardı: genç profesyonel müzisyenleri yetiştirmek ve üst düzey konserlere sahne açmak. Yaz festivali üniversitenin Ambler kampüsünde yapıldı. İlk sezonda Ella Fitzgerald, Benny Goodman ve Van Cliburn çıktı; sonraki yıllarda Duke Ellington ve Dionne Warwick de bu sahnede yer aldı.",
      "Poster House kaydı resmi şöyle okuyor: Glaser'ın birleşik imgelerinden biri. Bir kuğu, miğferli ve sert klasik profilli bir figürün başına dolanmış; figür tanrı Merkür'ü akla getiriyor. Arkadaki tapınak sütunları ise üniversitenin binalarından çok adına, Temple yani tapınak kelimesine gönderme yapıyor.",
      "Glaser 1929'da New York'ta doğdu, 1954'te Push Pin Studios'un kurucuları arasında yer aldı, 1977'de I ♥ NY logosunu çizdi. 2009'da ABD'nin Ulusal Sanat Madalyası'nı aldı; 2020'de öldü.",
    ],
    pairs: ["brubeck-and-basie", "montreux-jazz-festival-10th"],
  },
  "oh-maria-maria": {
    kunye: [
      ["Konu", "Santana, Maria Maria"],
      ["Albüm", "Supernatural (1999)"],
      ["Vokal", "The Product G&B"],
      ["Yapımcılar", "Wyclef Jean, Jerry Duplessis"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu posterdeki sözler Santana'nın Maria Maria şarkısından. Kırmızı harfler şarkının adını yineleyen nakaratı, üzerindeki el yazısı ise film yıldızı gibi yaşayan bir kadından söz eden bir dizeyi taşıyor.",
      "Maria Maria, Santana'nın 1999 tarihli Supernatural albümünün yedinci parçası; Supernatural grubun 18. stüdyo albümüydü. Vokalleri The Product G&B ikilisi, yani Marvin Moore ile David McRae söylüyor. Şarkıyı Wyclef Jean ve Jerry Duplessis yazdı; yazar kadrosunda Carlos Santana, Karl Perazzo ve Raul Rekow da var. Yapımcılığı da Jean ile Duplessis üstlendi. Sözler, çevresindeki kargaşayı izleyen ve daha iyi bir hayat isteyen Maria adlı bir kadını anlatır.",
      "Şarkı 14 Eylül 1999'da radyolara verildi. 8 Nisan 2000'de Billboard Hot 100 listesinde bir numaraya çıktı ve on hafta orada kaldı. 2000'deki 42. Grammy Ödülleri'nde vokalli ikili ya da grup dalında en iyi pop performansı ödülünü aldı. 2017'de DJ Khaled, Rihanna ve Bryson Tiller'ın yer aldığı Wild Thoughts şarkısında Maria Maria'yı örnekledi; o parça listede iki numaraya kadar yükseldi.",
    ],
    pairs: ["fun", "less-talking-more-kissing"],
  },
  "happiness-belly-laughing": {
    kunye: [
      ["Posterdeki yazı", "Happiness is belly laughing with friends"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu bir söz posteri. Üzerindeki cümle Happiness is belly laughing with friends, yani mutluluk, arkadaşlarla katıla katıla gülmektir. Cümlenin bilinen bir yazarı ya da alındığı bir kaynak yok; çağdaş bir tipografi çalışması.",
      "Belly laugh, İngilizcede karından gelen, tutulamayan kahkaha demek; Merriam-Webster sözlüğü deyimin ilk kullanımını 1916'ya tarihliyor. Happiness is diye başlayan tanım cümlelerinin en bilinen örneği ise 1962 tarihli: Peanuts'ın çizeri Charles M. Schulz o yıl Happiness Is a Warm Puppy adlı küçük kitabı yayımladı.",
    ],
    pairs: ["less-talking-more-kissing", "real-friends-bring-wine"],
  },
  "fun": {
    kunye: [
      ["Posterdeki yazı", "Welcome to the house of FUN"],
      ["İlgili şarkı", "Madness, House of Fun (1982)"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu posterin cümlesi Welcome to the house of fun, yani eğlence evine hoş geldin. Aynı cümle, İngiliz grup Madness'ın 1982 tarihli House of Fun şarkısının nakaratı.",
      "House of Fun 14 Mayıs 1982'de Stiff Records etiketiyle tekli olarak çıktı. Müziğini Mike Barson, sözlerini Lee Thompson yazdı. Şarkı, 16. yaş gününde eczaneye giden bir gencin büyüme hikâyesini anlatır. İlk kaydı Chemist Facade adını taşıyordu ve nakaratı yoktu; hoş geldin cümlesi sonradan eklendi.",
      "Tekli İngiltere listesinde bir numaraya çıktı ve grubun bu sıraya ulaşan tek şarkısı oldu. Üç hafta önce yayımlanan toplama albüm Complete Madness'ta yeni parça olarak yer alıyordu; albüm de listenin başına geçti. Klibin büyük bölümü 7 Mart 1982'de Great Yarmouth'taki lunaparkta çekildi. Şarkı 1992'de yeniden yayımlandı ve 40. sıraya girdi.",
    ],
    pairs: ["oh-maria-maria", "happiness-belly-laughing"],
  },
  "bauhaus-single-eye": {
    kunye: [
      ["Konu", "Staatliches Bauhaus, 1919–1933"],
      ["Posterdeki yazı", "BAUHAUS"],
      ["Tür", "Çağdaş tasarım"],
    ],
    paragraphs: [
      "Bu, Bauhaus okulunu konu alan çağdaş bir poster. Başlığın altındaki İngilizce not okulu tek cümleyle tanıtıyor: resmi adı Staatliches Bauhaus, yani Devlet Bauhaus'u; 1919'dan 1933'e kadar açık kaldı ve zanaatla güzel sanatları birleştirdi.",
      "O birleşme okulun kuruluşunda yazılıydı: Walter Gropius 1919'da Weimar'daki güzel sanatlar akademisi ile uygulamalı sanatlar okulunu tek çatı altında topladı. 1933'te okul kapanınca öğretmenleri dağıldı ve yöntemi başka ülkelere taşıdı. Gropius ile Marcel Breuer Harvard'da ders verdi, Ludwig Mies van der Rohe Chicago'da Armour Enstitüsü'nün mimarlık okulunun başına geçti, László Moholy-Nagy 1937'de aynı şehirde New Bauhaus'u kurdu. Weimar ve Dessau'daki Bauhaus yapıları 1996'da UNESCO Dünya Mirası Listesi'ne alındı.",
    ],
    pairs: ["bauhaus-double-eye", "bauhaus-riot"],
  },
  "wait-in-the-tube": {
    kunye: [
      ["Konu", "Londra metrosu"],
      ["İstasyon", "Waterloo"],
      ["Hat", "Bakerloo, Elephant & Castle yönü"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster Londra metrosunda bir sabahı gösteriyor: saat 09:45, Waterloo istasyonu, Bakerloo hattının güneye giden peronu. Eski metro afişlerinin diliyle çizilmiş çağdaş bir illüstrasyon.",
      "Waterloo, Londra metrosunun en çok kullanılan istasyonu; yılda 70 milyondan fazla yolcu buradan geçiyor. Dört hat burada buluşuyor. İlki 1898'de açılan, The Drain lakabıyla bilinen Waterloo & City hattı. Bakerloo 1906'da, Northern 1926'da, Jubilee 1999'da geldi. Posterdeki tabelalar da bunu gösteriyor: çıkış okları Northern ve Waterloo & City hatlarını işaret ediyor.",
      "Bakerloo hattı 10 Mart 1906'da Baker Street & Waterloo Railway adıyla açıldı. İki istasyon adından türeyen kısaltma hemen tuttu ve aynı yılın temmuz ayında hattın resmi adı oldu. 5 Ağustos 1906'da Elephant & Castle'a uzatıldı; burası bugün de hattın güney ucu ve Waterloo'dan iki durak ötede. Göstergedeki iki tren de oraya gidiyor. Hat metro haritasında kahverengi çizilir, 25 istasyonu ve 23,2 km uzunluğu var.",
    ],
    pairs: ["lure-of-the-underground", "sketch-of-manhattan"],
  },
  "lure-of-the-underground": {
    kunye: [
      ["Sanatçı", "Alfred Leete"],
      ["Yıl", "1927"],
      ["Yayımlayan", "Londra metrosu (Underground)"],
      ["Özgün boyut", "101,6 × 63,5 cm"],
      ["Tür", "Resimli ulaşım afişi"],
    ],
    paragraphs: [
      "The Lure of the Underground, Londra metrosunun 1927'de yayımladığı bir reklam afişi. Karikatürist Alfred Leete çizdi. Adı metronun çekimi anlamına geliyor ve şaka da burada: yolcular, bir mıknatısa kapılmış gibi sayfanın her yanından istasyon girişine doğru uçuyor. Özgün baskı bugün London Transport Museum koleksiyonunda.",
      "Leete (1882–1933) dönemin tanınmış mizah çizerlerindendi; Punch, Strand Magazine ve Tatler'a düzenli çizdi, Rowntree's, Guinness ve Bovril için reklamlar yaptı. En bilinen işi, parmağıyla bakanı işaret eden Lord Kitchener çizimi. İlk kez 5 Eylül 1914'te London Opinion dergisinin kapağında çıktı, sonra Birinci Dünya Savaşı'nın asker toplama afişine dönüştü. Metro için yaptığı reklam serisi de en tanınan işleri arasında.",
      "Afişteki ayrıntılar 1920'lerin Londra'sını gösteriyor. Sol alttaki üstü açık kırmızı otobüslerin üzerinde GENERAL yazıyor: London General Omnibus Company, 1933'e kadar şehrin otobüslerini işleten ve 1912'den beri metroyla aynı gruba bağlı olan şirket. Otobüsün üst katındaki yolcular kalabalığın metroya akışını izliyor. Girişin üstündeki kırmızı halkalı, mavi çubuklu Underground işareti 1908'den beri kullanılıyor ve bugün de Londra ulaşımının simgesi.",
    ],
    pairs: ["wait-in-the-tube", "london-is-the-place-for-me"],
  },
  "tennis-match-by-the-sea": {
    kunye: [
      ["Konu", "Monte-Carlo Masters tenis turnuvası"],
      ["Yer", "Monte Carlo Country Club, Roquebrune-Cap-Martin"],
      ["Zemin", "Toprak kort"],
      ["İlk turnuva", "1896"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster Monte-Carlo Masters'ı gösteriyor: her nisanda Akdeniz kıyısındaki Monte Carlo Country Club'da oynanan toprak kort turnuvası. Kortun zeminindeki Monte Carlo yazısı yeri belli ediyor. Çağdaş bir illüstrasyon; üzerinde belirli bir yıla ya da maça işaret eden bir yazı yok.",
      "Kulüp, adının aksine Fransa topraklarında, Roquebrune-Cap-Martin beldesinde duruyor; Monako sınırı yaklaşık 150 metre ötede. Turnuva 1896'da Monte-Carlo International adıyla başladı; erkekler teklerde ilk şampiyon George Whiteside Hillyard'dı. İlk yıllarda maçlar Grand Hôtel de Paris'in altındaki kortlarda oynandı. Turnuva 1906'da La Condamine'e taşındı, bir dönem de Beausoleil'de bir garajın çatısında oynandı.",
      "Turnuva 1969'da profesyonellere açıldı; kadınlar turnuvası 1982'ye kadar sürdü. Bugün erkekler tenisinde ATP Masters 1000 düzeyindeki dokuz turnuvadan biri ve 2009'dan beri katılımın zorunlu olmadığı tek Masters. Rekor Rafael Nadal'da: 2005 ile 2012 arasında üst üste sekiz kez kazandı, 2018'de on birinci kupasını aldı.",
    ],
    pairs: ["london-olympics", "tour-de-france-2023"],
  },
  "sketch-of-manhattan": {
    kunye: [
      ["Konu", "Batı 34. Sokak ve Empire State Binası"],
      ["Şehir", "New York"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, Manhattan'da Batı 34. Sokak boyunca bakan çağdaş bir mürekkep çizimi. Tabelalar sokağın adını veriyor: W 34 ST. Dipteki kule Empire State Binası. Gerçekte bina sokağın güney kenarında, Beşinci Cadde köşesinde durur; çizim onu tam ortaya, kaçış noktasına yerleştirmiş.",
      "34. Sokak, Manhattan'ı bir kıyıdan öbürüne kesen yaklaşık 3,2 km'lik bir cadde. 1811 tarihli şehir planı onu 100 fit genişliğinde açılacak 15 doğu batı caddesinden biri olarak belirledi; öteki sokakların çoğu 60 fit genişliğindeydi. Macy's'in Herald Square mağazası da bu cadde üzerinde.",
      "Empire State Binası'nın yapımına 17 Mart 1930'da başlandı, bina 1 Mayıs 1931'de açıldı. Mimarları Shreve, Lamb & Harmon. 102 katlı; çatısı 381 metre, anteniyle birlikte 443,2 metre yüksekliğinde. 1931'den 1970'e kadar dünyanın en yüksek binasıydı.",
    ],
    pairs: ["new-york-fly-twa", "city-on-the-move"],
  },
  "how-long-is-now": {
    kunye: [
      ["Konu", "Kunsthaus Tacheles"],
      ["Yer", "Oranienburger Straße, Berlin-Mitte"],
      ["Bina", "1907–1908, mimar Franz Ahrens"],
      ["Sanat evi", "1990–2012"],
    ],
    paragraphs: [
      "Bu poster Berlin'deki Kunsthaus Tacheles'i ve yan cephesine yazılmış soruyu konu alıyor: HOW LONG IS NOW. Tacheles, Mitte semtinde, Oranienburger Straße üzerinde yıkımdan kurtarılıp 22 yıl boyunca sanatçıların elinde kalan bir binaydı.",
      "Bina 1907–1908'de Friedrichstraßenpassage adıyla, mimar Franz Ahrens'in çizdiği kubbeli bir alışveriş pasajı olarak yapıldı. 1928'den sonra AEG ürünlerini burada sergiledi ve yapı Haus der Technik adını aldı. Savaşta hasar gördü, Doğu Berlin yıllarında bakımsız kaldı. 1980'de yıkımına başlandı ve kubbesi patlatıldı; kalan bölümün yıkımı Nisan 1990'a planlanmıştı.",
      "13 Şubat 1990'da, yıkımdan iki ay önce, Künstlerinitiative Tacheles adlı sanatçı grubu binayı işgal etti. Yıkım durduruldu ve yapı 1992'de koruma altına alındı. Tacheles, Yidiş kökenli bir söz ve lafı dolandırmadan konuşmak anlamına geliyor; grup bu adı Doğu Almanya'daki ifade kısıtlamalarına karşılık seçti. İçeride yaklaşık 30 atölye, sergi salonları, bir sinema ve Café Zapata, avluda metal heykel bahçesi vardı.",
      "Son sanatçılar 4 Eylül 2012'de binadan çıktı. Arazi 2014'te satıldı; Herzog & de Meuron'un yönettiği yeni yapılaşma 2019'da başladı ve 2023'te tamamlandı. Tarihi bina korundu, Eylül 2023'ten beri içinde fotoğraf müzesi Fotografiska Berlin var. Posterin alt şeridindeki zaman çizelgesi yazının kendi hikâyesini de veriyor: 1997'de ışık enstalasyonu, 2006'da 14 × 12 metrelik duvar resmi, 2019'da üzerinin kapatılması.",
    ],
    pairs: ["london-is-the-place-for-me", "sketch-of-manhattan"],
  },
  "equality": {
    kunye: [
      ["Konu", "Eşitlik"],
      ["Posterdeki yazı", "EQUALITY"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu bir mesaj posteri. Üzerinde etkinlik adı, tarih ya da kurum yok; tek bir kelime var: EQUALITY, yani eşitlik. Çağdaş bir illüstrasyon ve söyleyeceğini resmin kendisiyle söylüyor.",
      "Resimde farklı ten renginden, yaştan ve tarzdan onlarca insan omuz omuza duruyor. Ortadaki kalın siyah çizgi bir şişenin hatlarını çiziyor ve kalabalığı ikiye ayırıyor gibi görünüyor. Oysa şişenin içindekilerle dışındakiler aynı: aynı üslupla çizilmişler, kimse diğerinden büyük ya da önde değil, çizginin iki yanında da insanlar birbirine sarılıyor. Sınır var ama bir şeyi değiştirmiyor; posterin eşitlik dediği şey bu.",
      "Aynı konuyu katalogda iki poster daha işliyor: 1975 tarihli Women's Day yürüyüş afişi ve Stand for Love. Üçü de ofis girişi, toplantı odası ya da ortak çalışma alanı gibi herkesin geçtiği duvarlara uygun.",
    ],
    pairs: ["womens-day-march-1975", "love-wins"],
  },
  "colorful-energy": {
    kunye: [
      ["Konu", "Kâğıt kesme tekniği"],
      ["Esin kaynağı", "Henri Matisse'in kâğıt kesmeleri"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, kâğıt kesme görünümünde yapılmış çağdaş bir illüstrasyon. Belgelenmiş bir konusu yok; motifleri bir göz, bir yağmur bulutu, bir yaprak, iki kuş, bir papatya ve bir uğur böceği.",
      "Düz renkli, makasla kesilmiş biçimlerin bilinen ustası Henri Matisse. 1941'de geçirdiği ameliyat onu yatağa ve tekerlekli sandalyeye bağlayınca resim ve heykel yapamaz oldu, renkli kâğıt kesmeye yöneldi. Yönteme makasla çizmek diyordu: önce kontur çizip içini boyamak yerine doğrudan rengin içinden kesiyordu. Yirmi kâğıt kesme kompozisyonundan oluşan Jazz kitabını 30 Eylül 1947'de yayıncı Tériade çıkardı. Matisse 1949'dan 1954'teki ölümüne kadar kesmeleri büyüttü; işler Nice'teki Hôtel Régina'da yaşadığı odalara yayıldı.",
    ],
    pairs: ["matisse-jazz-1947", "blue-nude-ii"],
  },
  "city-on-the-move": {
    kunye: [
      ["Konu", "Yağmurlu şehir caddesi"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, yağmurlu bir şehir caddesini gösteren çağdaş bir suluboya ve mürekkep resmi. Gerçek bir caddeyi belgelemiyor: sarı taksi New York'la, kırmızı çift katlı otobüs Londra'yla özdeşleşmiş araçlar ve burada aynı sokakta yan yana duruyorlar.",
      "İki rengin de bir tarihi var. New York'ta ruhsatlı taksilerin sarıya boyanması 1967'de zorunlu oldu; amaç yolcunun ruhsatlı aracı ruhsatsız olandan ayırabilmesiydi. Londra'da kırmızı, 20. yüzyılın başında London General Omnibus Company'nin otobüslerini rakiplerinden ayırmak için benimsediği renkti. 1933'te kurulan London Transport da bu rengi korudu.",
    ],
    pairs: ["sketch-of-manhattan", "hot-dog-spot-london"],
  },
  "hot-dog-spot-london": {
    kunye: [
      ["Konu", "Londra sokağı ve metro amblemi"],
      ["Şehir", "Londra"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, Londra'da bir sokak köşesini gösteren çağdaş bir çizim. Belirli bir adrese karşılık gelmiyor; kubbeli taş bina, metro tabelası ve sosisli büfesi şehrin tanıdık öğelerinden kurulmuş bir sahne. Tabeladaki SUBWAY sözcüğü İngiltere'de yayaların caddenin altından geçtiği alt geçit için kullanılır; metronun adı Underground'dur.",
      "Kırmızı halka ile mavi şeritten oluşan metro amblemi 1908'de istasyon peronlarında, yolcular istasyon adını kolay seçsin diye kullanılmaya başladı. İlk hâli içi dolu kırmızı bir diskti. Bugünkü halka biçimini, yönetici Frank Pick'in şirketin yazı tipini ısmarladığı hattat Edward Johnston verdi; onun standartlaştırdığı amblem 1919'da tanıtım malzemelerinde kullanılıyordu. Amblem 1972'de London Transport'un kurumsal simgesi oldu.",
    ],
    pairs: ["wait-in-the-tube", "city-on-the-move"],
  },
  "zorba-the-greek": {
    kunye: [
      ["Film", "Zorba the Greek (Zorba)"],
      ["Yönetmen", "Michael Cacoyannis"],
      ["Yıl", "1964"],
      ["Oyuncular", "Anthony Quinn, Alan Bates, Irene Papas, Lila Kedrova"],
      ["Ödül", "3 Oscar"],
    ],
    paragraphs: [
      "Bu, Michael Cacoyannis'in 1964 yapımı Zorba the Greek filmi için bir afiş. Ortadaki figür, kollarını kaldırmış dans eden Zorba. Aynı duruş, filmin 1960'lardaki ABD afişlerinde de kullanılmıştı.",
      "Film, Nikos Kazancakis'in 1946 tarihli romanından uyarlandı. Kıbrıslı Rum sinemacı Cacoyannis filmin yönetmeni, senaristi, yapımcısı ve kurgucusuydu. İngiltere'de büyümüş Yunan yazar Basil, bir linyit madenini yeniden işletmek için Girit'e gider ve Zorba'yı işe alır. Zorba'yı Anthony Quinn, Basil'i Alan Bates oynadı. Madame Hortense rolüne Simone Signoret ile başlandı; çekimlerin başında yerini Lila Kedrova aldı.",
      "Çekimler Girit'te, Hanya'da, Kokkino Chorio köyünde ve Akrotiri yarımadasındaki Stavros plajında yapıldı. Finaldeki dans bu plajda çekildi. Sirtaki adıyla bilinen dans bu film için yaratıldı; sirtos ile hasapikonun yavaş ve hızlı adımlarını birleştirir. Müziği Mikis Theodorakis besteledi.",
      "İlk gösterim 14 Aralık 1964'te Yunanistan'da, üç gün sonra New York'ta yapıldı. Film yedi dalda Oscar'a aday oldu ve üçünü kazandı: Kedrova En İyi Yardımcı Kadın Oyuncu, Walter Lassally siyah beyaz görüntü yönetimi, Vassilis Photopoulos siyah beyaz sanat yönetimi ödülünü aldı. 783 bin dolarlık bütçeyle çekildi ve ABD'de 9 milyon dolar hasılat yaptı.",
    ],
    pairs: ["lavventura", "jules-and-jim"],
  },
  "womens-day-march-1975": {
    kunye: [
      ["Etkinlik", "Dünya Kadınlar Günü yürüyüşü"],
      ["Tarih", "8 Mart 1975"],
      ["Şehir", "Londra"],
      ["Tasarım ve baskı", "See Red Women's Workshop"],
      ["Teknik", "Serigrafi"],
    ],
    paragraphs: [
      "Bu, 8 Mart 1975'te Londra'nın doğusunda yapılan Dünya Kadınlar Günü yürüyüşünün çağrı afişi. Ortadaki halkanın çevresinde yürüyüşün sloganı yazıyor: Solidarity with women's struggles all over the world, yani dünyanın her yerindeki kadın mücadeleleriyle dayanışma. İki yanda Women Unite, kadınlar birleşin. Kadın simgesinin içindeki sıkılı yumruk, kadın kurtuluş hareketinin kullandığı amblem. İletişim için Earlham Street 38 numaradaki Women's Liberation Workshop'un adresi verilmiş.",
      "Afişi See Red Women's Workshop tasarlayıp bastı. Atölye 1974'te Londra'da Pru Stevenson, Julia Franco ve Suzy Mackie tarafından kuruldu; üçü, bir feminist dergide görsel işler yapan kadınları arayan bir ilan üzerine tanışmıştı. Amaçları reklamlardaki ve basındaki kadın imgesine karşı kendi görsellerini üretmekti. Kolektif olarak çalışıyor, afişlerini serigrafiyle basıyorlardı. 1975 yürüyüşünün afişi, dışarıdan aldıkları ilk sipariş olarak anılır.",
      "1975, Birleşmiş Milletler'in Uluslararası Kadın Yılı ilan ettiği yıldı; BM 8 Mart'ı da aynı yıl Dünya Kadınlar Günü olarak tanıdı. See Red 1990'a kadar çalıştı; üreme hakları, kadın sığınakları, ırkçılık ve kadına yönelik şiddet üzerine afişler üretti. Atölyenin işleri 2016'da See Red Women's Workshop: Feminist Posters 1974–1990 adlı kitapta toplandı. Bu afişin bir kopyası Londra'daki Feminist Library koleksiyonunda.",
    ],
    pairs: ["london-is-the-place-for-me", "equality"],
  },
  "tokyo-film-festival-26th": {
    kunye: [
      ["Etkinlik", "26. Tokyo Uluslararası Film Festivali"],
      ["Tarih", "17–25 Ekim 2013"],
      ["Şehir", "Tokyo"],
      ["Yer", "Roppongi Hills"],
      ["Büyük ödül", "We Are the Best! (Lukas Moodysson)"],
    ],
    paragraphs: [
      "Bu, 26. Tokyo Uluslararası Film Festivali'nin afişi. Festival 17–25 Ekim 2013'te yapıldı; afişin altında da aynı tarihler yazıyor: 17 Ekim perşembeden 25 Ekim cumaya. Kırmızı biçim, festivalin o yıl kullanmaya başladığı yeni logo: bir kalbi film kamerasıyla birleştiriyor.",
      "Festival 1985'te kuruldu. 1991'e kadar iki yılda bir, sonra her yıl düzenlendi. Japonya'da FIAPF'in akredite ettiği tek festival. 2013'te ana mekânı Roppongi Hills'ti.",
      "26. edisyon bir yönetim değişikliğiyle geldi: Mart 2013'te genel direktörlüğe Kadokawa'dan Yasushi Shiina atandı. Bölümlerin adı değişti; Winds of Asia, Asian Future oldu, Japanese Eyes ise Japanese Cinema Splash adını aldı. Program yaklaşık 95 filme indi; 2006–2012 ortalaması 133'tü.",
      "Festival, Paul Greengrass'ın Captain Phillips filmiyle açıldı; başrol oyuncusu Tom Hanks açılışa katıldı. Uluslararası yarışma jürisinin başkanı Chen Kaige'ydi. On beş filmlik yarışmada büyük ödülü, Lukas Moodysson'ın 1980'lerin başında Stockholm'de punk grubu kuran üç kızı anlatan We Are the Best! filmi kazandı. Seyirci Ödülü Lee Ju-hyoung'un Red Family filmine gitti.",
    ],
    pairs: ["cannes-2023", "tokyo-1964-kamekura"],
  },
  "tragedy-of-macbeth": {
    kunye: [
      ["Film", "The Tragedy of Macbeth"],
      ["Yönetmen", "Joel Coen"],
      ["Yıl", "2021"],
      ["Oyuncular", "Denzel Washington, Frances McDormand, Kathryn Hunter"],
      ["Afişteki resim", "Henry Fuseli, The Weird Sisters (1783)"],
    ],
    paragraphs: [
      "Bu, Joel Coen'in 2021 tarihli The Tragedy of Macbeth filmi için tasarlanmış bir afiş. Üstteki resim Henry Fuseli'nin Macbeth'teki üç cadıyı gösteren kompozisyonu: The Weird Sisters, öteki adıyla The Three Witches. Filmden alınmış bir kare yok.",
      "Zürih doğumlu ressam Fuseli sahneyi 1783'te yağlıboya olarak yaptı; oyunun birinci perdesinin üçüncü sahnesinden, cadıların Macbeth'le karşılaştığı andan yola çıktı. Tablonun bir nüshası 1941'den beri Kunsthaus Zürich'te, bir başkası Stratford-upon-Avon'da. John Raphael Smith 1785'te resmi mezzotint tekniğiyle siyah beyaz baskıya aktardı.",
      "Coen'in filmi de siyah beyaz. Tümüyle Los Angeles'ta, stüdyoda kurulan dekorlarda ve 1,37:1 oranında çekildi; görüntü yönetmeni Bruno Delbonnel, besteci Carter Burwell. Macbeth'i Denzel Washington, Lady Macbeth'i Frances McDormand oynuyor. Üç cadıyı tek bir oyuncu, Kathryn Hunter canlandırıyor.",
      "Film ilk kez 24 Eylül 2021'de New York Film Festivali'nde gösterildi. A24 onu 25 Aralık 2021'de sınırlı sayıda salonda vizyona soktu; 14 Ocak 2022'de dijital platformda yayımlandı. Joel Coen'in kardeşi Ethan olmadan yönettiği ilk film. Üç dalda Oscar'a aday oldu: En İyi Erkek Oyuncu, En İyi Görüntü Yönetimi ve En İyi Yapım Tasarımı.",
    ],
    pairs: ["melancholia", "cabinet-of-dr-caligari"],
  },
  "killing-of-a-sacred-deer-alt": {
    kunye: [
      ["Film", "The Killing of a Sacred Deer (Kutsal Geyiğin Ölümü)"],
      ["Yönetmen", "Yorgos Lanthimos"],
      ["Yıl", "2017"],
      ["Senaryo", "Yorgos Lanthimos, Efthimis Filippou"],
      ["Tür", "Film afişi, alternatif tasarım"],
    ],
    paragraphs: [
      "Bu, Yorgos Lanthimos'un The Killing of a Sacred Deer (2017) filmi için tasarlanmış ikinci bir afiş. Gravür tarzındaki resimde ayakta duran bir ayı, kucağında cansız bir geyik taşıyor. Üstte filmin Kuzey Amerika dağıtımcısı A24'ün logosu, altta Cannes yarışma seçkisi amblemi var.",
      "Filmin adı bir mitten gelir. Euripides'in Iphigenia Aulis'te oyununda Agamemnon, Artemis'in kutsal geyiğini öldürdüğü için kızı Iphigenia'yı kurban etmeye zorlanır. Oyunun bugüne ulaşan metni, sunakta kızın yerine bir geyiğin konduğunu bildiren bir haberciyle biter; araştırmacılar genellikle bu sonun Euripides'e ait olmadığını düşünür.",
      "Film bu hikâyeyi Cincinnati'de yaşayan bir aileye taşır. Kalp cerrahı Steven'ı Colin Farrell, eşi Anna'yı Nicole Kidman oynadı. Steven'ın yakınlık kurduğu genç Martin'i Barry Keoghan, çocukları Kim ile Bob'u Raffey Cassidy ve Sunny Suljic, Martin'in annesini Alicia Silverstone canlandırdı.",
      "Lanthimos ile ortak senaristi Efthimis Filippou, 2015'te The Lobster ile Jüri Ödülü aldıkları Cannes'a bu filmle döndü ve 2017'de En İyi Senaryo ödülünü paylaştı. Görüntü yönetmeni Thimios Bakatakis'ti. Film ABD'de 20 Ekim 2017'de, İrlanda ve Birleşik Krallık'ta 3 Kasım 2017'de gösterime girdi. Dünya genelinde 10,7 milyon dolar hasılat yaptı.",
    ],
    pairs: ["killing-of-a-sacred-deer", "the-lobster"],
  },
  "killing-of-a-sacred-deer": {
    kunye: [
      ["Film", "The Killing of a Sacred Deer (Kutsal Geyiğin Ölümü)"],
      ["Yönetmen", "Yorgos Lanthimos"],
      ["Yıl", "2017"],
      ["Oyuncular", "Colin Farrell, Nicole Kidman, Barry Keoghan"],
      ["Ödül", "Cannes 2017, En İyi Senaryo"],
    ],
    paragraphs: [
      "Bu, Yorgos Lanthimos'un 2017 yapımı The Killing of a Sacred Deer, Türkçe adıyla Kutsal Geyiğin Ölümü filmi için tasarlanmış bir afiş. Resim gravür tarzında bir av sahnesi: önde koşan bir geyik, arkada atlı avcılar. Filmin adındaki geyiğe gönderme yapıyor; üstteki amblem Cannes yarışma seçkisine ait.",
      "Adın kaynağı Euripides'in Iphigenia Aulis'te tragedyası. Mitte Yunan donanması rüzgârsızlık yüzünden Aulis'te bekler. Tanrıça Artemis, kutsal geyiğini öldüren Agamemnon'a öfkelidir ve rüzgârı ancak kralın büyük kızı Iphigenia kurban edilirse geri verecektir. Oyun ilk kez MÖ 405'te Atina'da sahnelendi.",
      "Lanthimos bu ikilemi bugünün Cincinnati'sine taşır. Kalp cerrahı Steven Murphy, geçmişiyle bağı olan genç Martin'le arkadaşlık kurar ve onu ailesiyle tanıştırır; ardından aile üyeleri açıklanamayan biçimde hastalanmaya başlar. Steven'ı Colin Farrell, eşi Anna'yı Nicole Kidman, Martin'i Barry Keoghan oynadı.",
      "Senaryoyu Lanthimos, Efthimis Filippou ile birlikte yazdı. Çekimler Ağustos 2016'da Cincinnati'deki The Christ Hospital'da başladı. Film ilk kez 22 Mayıs 2017'de 70. Cannes Film Festivali'nde gösterildi; En İyi Senaryo ödülünü Lynne Ramsay'nin You Were Never Really Here filmiyle paylaştı. ABD'de A24 dağıttı ve 20 Ekim 2017'de vizyona girdi.",
    ],
    pairs: ["killing-of-a-sacred-deer-alt", "the-lobster"],
  },
  "punch-drunk-love": {
    kunye: [
      ["Film", "Punch-Drunk Love"],
      ["Yönetmen", "Paul Thomas Anderson"],
      ["Yıl", "2002"],
      ["Oyuncular", "Adam Sandler, Emily Watson, Philip Seymour Hoffman"],
      ["Ödül", "Cannes 2002, En İyi Yönetmen"],
    ],
    paragraphs: [
      "Bu, Paul Thomas Anderson'ın 2002 yapımı Punch-Drunk Love filmi için tasarlanmış bir afiş. Başlık Japonca katakana ile yazılmış; filmin adının Japonca okunuşu. Dikey renk şeritleri, filmde sahne aralarına giren Jeremy Blake işlerine gönderme yapıyor.",
      "Adam Sandler, yedi kız kardeşi olan, tuvalet pompası satan yalnız iş adamı Barry Egan'ı oynuyor. Barry, kız kardeşinin iş arkadaşı Lena'ya (Emily Watson) âşık olurken bir telefon seks hattının şantaj çetesiyle uğraşır. Puding satın alarak bir milyon uçuş mili toplama planı gerçek bir olaya, David Phillips'in Healthy Choice kampanyasında yaptığına dayanır.",
      "Jeremy Blake (1971–2007) Amerikalı bir dijital sanatçı ve ressamdı. Filmin soyut ara sekanslarını o hazırladı. İşleri 2000, 2002 ve 2004 Whitney Bienali'ne seçildi.",
      "Film ilk kez 19 Mayıs 2002'de Cannes'da gösterildi. Anderson En İyi Yönetmen ödülünü, Chihwaseon'un yönetmeni Im Kwon-taek ile paylaştı. Müziği Jon Brion besteledi, görüntü yönetmeni Robert Elswit'ti; Philip Seymour Hoffman ve Luis Guzmán yan rollerdeydi. Sandler bu rolle Altın Küre'ye aday gösterildi. 25 milyon dolar bütçeli film dünya genelinde yaklaşık 24,6 milyon dolar hasılat yaptı.",
    ],
    pairs: ["the-lobster", "whiplash"],
  },
  "parasite": {
    kunye: [
      ["Film", "Gisaengchung (Parazit)"],
      ["Yönetmen", "Bong Joon-ho"],
      ["Yıl", "2019"],
      ["Afiş tasarımı", "Kim Sang-man"],
      ["Ödül", "Altın Palmiye, dört Oscar"],
    ],
    paragraphs: [
      "Bu, Bong Joon-ho'nun Gisaengchung, yani Parazit filminin Güney Kore'deki vizyon afişi. Tasarım, kariyerine afişçi olarak başlayan ve sonradan yönetmenlik de yapan Kim Sang-man'ın. Sağ alttaki yeşil yazı filmin adı; üstteki Korece cümle bir slogan: mutluluk paylaştıkça büyür.",
      "Afişteki herkesin gözü bir bantla kapatılmış: Kim ailesininkiler siyah, Park ailesininkiler beyaz. Film, Seul'de yoksul Kim ailesinin, birbirini tanımıyormuş gibi davranarak varlıklı Parkların evinde birer birer işe girmesini anlatıyor. Baba Ki-taek'i Song Kang-ho oynuyor; şoför olarak işe alınan o.",
      "Fikir 2013'te doğdu. Tiyatrocu bir arkadaşı Bong'u bir oyun yazmaya özendirmiş, yönetmen de yirmili yaşlarının başında Seul'de zengin bir ailenin oğluna özel ders verdiği günleri hatırlamıştı. Senaryo bu oyun fikrinden çıktı. Park ailesinin evini yapım tasarımcısı Lee Ha-jun film için tasarladı.",
      "Parazit ilk kez 21 Mayıs 2019'da Cannes'da gösterildi ve Altın Palmiye'yi oybirliğiyle aldı; bu ödülü kazanan ilk Güney Kore filmi oldu. Kore'de 30 Mayıs 2019'da vizyona girdi. 92. Akademi Ödülleri'nde dört Oscar kazandı: En İyi Film, En İyi Yönetmen, En İyi Özgün Senaryo ve En İyi Uluslararası Film. Yaklaşık 11,4 milyon dolarlık bütçeyle çekildi, dünya genelinde 258 milyon dolar hasılat yaptı.",
    ],
    pairs: ["anatomy-of-a-fall", "killing-of-a-sacred-deer"],
  },
  "now-is-now": {
    kunye: [
      ["Posterdeki yazı", "Now is now. Are you going to be here or not?"],
      ["Sözün kaynağı", "Ram Dass, Be Here Now (1971)"],
      ["Tür", "Çağdaş tipografik poster"],
    ],
    paragraphs: [
      "Bu posterdeki cümle Ram Dass'ın 1971 tarihli Be Here Now kitabından: Now is now. Are you going to be here or not? Türkçesiyle: Şimdi, şimdidir. Burada olacak mısın, olmayacak mısın?",
      "Ram Dass'ın asıl adı Richard Alpert'ti. Psikologdu; Harvard'da Timothy Leary ile birlikte psikedelik maddeler üzerine araştırmalar yaptı, sonra Hindistan'a gitti ve gurusu Neem Karoli Baba'nın öğrencisi oldu. Be Here Now, yani Şimdi Burada Ol, bu yolculuklardan doğdu.",
      "Kitabı 1971'de New Mexico'daki Lama Foundation yayımladı; bir yıl önce From Bindu to Ojas adıyla küçük bir baskısı yapılmıştı. Dört bölümden oluşuyor: kısa bir özyaşamöyküsü, serbest biçimli ana metin, yoga ve meditasyon kılavuzu, bir de okuma listesi. İki milyondan fazla sattı ve ilk baskısından beri basılmaya devam ediyor. Ram Dass Aralık 2019'da 88 yaşında öldü.",
    ],
    pairs: ["how-long-is-now", "art-will-live-on"],
  },
  "new-york-book-country": {
    kunye: [
      ["Sanatçı", "Keith Haring"],
      ["Etkinlik", "New York Is Book Country"],
      ["Tarih", "22 Eylül 1985"],
      ["Yer", "Beşinci Cadde, New York"],
      ["Tür", "Etkinlik afişi"],
    ],
    paragraphs: [
      "Bu, Keith Haring'in New York Is Book Country kitap fuarı için çizdiği 1985 afişi. Resimde kitaplar kol ve bacak takıp Manhattan'da yürüyor. Kapaklarındaki başlıkları Haring uydurmuş: Big 'N' Book, The Bird Novel, Beauty Secrets, The Dog Book ve Illustrated Guide to Breaking; sonuncusu breakdansa gönderme.",
      "Fuar ilk kez 16 Eylül 1979'da, Beşinci Cadde'nin 47. ve 57. sokakları arasındaki on blokta kuruldu. Afişleri tanınmış çizerlere yaptırmak baştan beri gelenekti: açılış afişini Maurice Sendak çizdi, 1979 fuarı için Edward Gorey de afiş sözü vermişti. Haring'in afişi 1985 fuarının saatlerini de veriyor: 11.00 ile 17.00 arası.",
      "2003'te 25. yılını kutladığında etkinlik beş günlük bir edebiyat festivaline dönüşmüştü. Pazar günkü sokak bölümü 57. Sokak'tan 40. Sokak'taki New York Halk Kütüphanesi'ne kadar uzanıyor, 300'den fazla stant açılıyordu. Yıl dönümü logosunu Milton Glaser tasarladı. Fuar sonraki yıllarda bırakıldı; 2008'de Central Park'ta yeniden canlandırıldı.",
    ],
    pairs: ["enjoy-summer-more-read-books", "paris-review"],
  },
  "montreux-jazz-festival-10th": {
    kunye: [
      ["Etkinlik", "10. Montreux International Festival"],
      ["Sanatçı", "Milton Glaser"],
      ["Yıl", "1976"],
      ["Şehir", "Montreux, İsviçre"],
      ["Özgün boyut", "128 × 90 cm"],
    ],
    paragraphs: [
      "Bu, 1976'daki 10. Montreux International Festival'in afişi. Tasarım Milton Glaser'ın. Resimdeki kadının sigarasından yükselen duman bir sol anahtarına dönüşüyor; afişin müzikle bağını kuran ayrıntı bu.",
      "Üst köşedeki program, festivalin o yıl üçe bölündüğünü gösteriyor: 25–27 Haziran folk, 2–4 Temmuz soul, 6–11 Temmuz caz. Festival 1967'de Claude Nobs, Géo Voumard ve René Langel tarafından kuruldu; ilk yıl üç gün sürdü ve neredeyse yalnız caz çalındı. 1970'lerde blues, soul ve rock'a açıldı, on yılın sonunda üç haftaya yayılmıştı.",
      "Eski Montreux Kumarhanesi Aralık 1971'de, bir Frank Zappa konseri sırasında yandı. Festival, yeniden yapılan bina 1975'te açılana kadar kentteki başka mekânlarda sürdü; 1976 edisyonu yeni binanın ilk yıllarına denk geliyor.",
      "Afişin özgün baskısı 128 × 90 cm boyutunda ve ofset. Aynı tasarım ertesi yıl, 1977 festivalinde farklı renklerle bir kez daha kullanıldı. Glaser (1929–2020) New York'taki Push Pin Studios'un kurucularından; 1966 tarihli Bob Dylan afişi ve 1977'de çizdiği I ♥ NY logosuyla tanınıyor.",
    ],
    pairs: ["montreux-jazz-1983", "brubeck-and-basie"],
  },
  "montreux-jazz-1983": {
    kunye: [
      ["Etkinlik", "17. Montreux Jazz Festival"],
      ["Tarih", "8–24 Temmuz 1983"],
      ["Sanatçı", "Keith Haring"],
      ["Şehir", "Montreux, İsviçre"],
    ],
    paragraphs: [
      "Bu, 8–24 Temmuz 1983'te düzenlenen 17. Montreux Jazz Festival'in afişi ve Keith Haring'in işi. Haring o yıl festival için üç ayrı renk düzeninde üç afiş yaptı; bu, üçlünün sarı olanı.",
      "Haring'e afişi festivalin sanat yönetmeni Pierre Keller ısmarladı ve ondan dans eden bir figür istedi. Haring üç öneri gönderdi, üçü de kabul edildi. Ardından Keller ile festivalin kurucusu Claude Nobs onu Montreux'ye davet etti. Haring orada da çalıştı: konserler sırasında sahnedeki büyük boş panolara, müzisyenlerin yanında resim yaptı.",
      "1983 Haring için yoğun bir yıldı. 1958'de Pennsylvania'da doğmuş, 1978'de New York'a taşınıp School of Visual Arts'ta okumuş, Aralık 1980'de metro istasyonlarında tebeşirle çizmeye başlamıştı. Tony Shafrazi Gallery'deki ilk kişisel sergisini Ekim 1982'de açtı; 1983'te hem São Paulo Bienali'ne hem Whitney Bienali'ne katıldı.",
      "Montreux ile bağı sürdü: 1986'da, festivalin yirminci yılında, afişi Andy Warhol ile birlikte yaptı. Haring 16 Şubat 1990'da New York'ta öldü. Festival 1967'de kuruldu ve o günden beri her yılın afişini bir sanatçıya yaptırıyor.",
    ],
    pairs: ["keith-haring-83-tokyo", "montreux-jazz-festival-10th"],
  },
  "melancholia": {
    kunye: [
      ["Film", "Melancholia"],
      ["Yönetmen", "Lars von Trier"],
      ["Yıl", "2011"],
      ["Afişteki resim", "John Everett Millais, Ophelia (1851–1852)"],
      ["Koleksiyon", "Tate Britain, Londra"],
    ],
    paragraphs: [
      "Bu, Lars von Trier'in 2011 tarihli Melancholia filmi için bir afiş. Üstteki resim John Everett Millais'in Ophelia tablosu. Filmin açılışındaki görüntülerden birinde Kirsten Dunst gelinliğiyle suda sürüklenir; sahne bu tabloya göndermedir ve afiş göndermenin kaynağını gösteriyor.",
      "Millais tabloyu 1851–1852'de yağlıboya olarak yaptı. 76,2 × 111,8 cm ölçüsündeki resim 1894'teki Henry Tate bağışıyla müzeye girdi ve bugün Londra'da, Tate Britain'da. Konu Hamlet'ten: Ophelia'nın dereye düşüp boğulması. Model Elizabeth Siddal, altına ısıtmak için yağ lambaları konmuş su dolu bir küvette poz verdi; lambalar sönünce ağır biçimde üşüttü.",
      "Film iki bölümden oluşur ve bölümler iki kız kardeşin adını taşır: Justine (Dunst) ve Claire (Charlotte Gainsbourg). Von Trier fikri geçirdiği bir depresyon döneminden çıkardı; bir terapi seansında depresyondaki insanların baskı altında daha sakin kaldığını öğrenmişti. Dış çekimler İsveç'teki Tjolöholm Şatosu'nda yapıldı. Müzikte Wagner'in Tristan und Isolde operasının prelüdü kullanıldı.",
      "Melancholia 18 Mayıs 2011'de Cannes'da yarışmada gösterildi. Aynı festivalde von Trier basın toplantısındaki sözleri yüzünden istenmeyen kişi ilan edildi. Film o yıl Avrupa Film Ödülleri'nde en iyi film seçildi.",
    ],
    pairs: ["hunters-in-the-snow", "tragedy-of-macbeth"],
  },
  "max-bill": {
    kunye: [
      ["Sanatçı", "Max Bill"],
      ["Sergi", "Bilder, Grafik, Plastiken"],
      ["Yer", "Galerie Lesz & Co., Augsburg"],
      ["Tarih", "26 Kasım 1983 ile 5 Ocak 1984 arası"],
      ["Tür", "Sergi afişi"],
    ],
    paragraphs: [
      "Bu, Max Bill'in 75. doğum günü için Augsburg'da açılan serginin afişi. Üzerindeki el yazısına göre sergi Maximilianstrasse 48'deki Galerie Lesz & Co.'da 26 Kasım 1983'te açıldı, 5 Ocak 1984'e kadar sürdü ve sanatçının resim, grafik ve heykellerini bir araya getirdi. Bill 75 yaşına serginin ortasında, 22 Aralık 1983'te bastı. Aynı kış Zürih'teki Helmhaus da doğum günü için bir sergi açtı.",
      "Bill 1908'de İsviçre'nin Winterthur kentinde doğdu. Gümüş işçiliği çıraklığının ardından 1927–1929 arasında Dessau'da Bauhaus'ta okudu; hocaları arasında Wassily Kandinsky, Paul Klee ve Oskar Schlemmer vardı. Geometrik resimleri ve bir bölümü Möbius şeridine dayanan heykelleriyle Somut Sanat'ın önde gelen adlarından oldu.",
      "1953'te Inge Aicher-Scholl ve Otl Aicher ile Ulm Tasarım Okulu'nu kurdu; okul 1968'de kapandı. 1954'te Hans Gugelot ile Ulm taburesini tasarladı, Alman saat üreticisi Junghans için saatler çizdi. 1967–1971 arasında İsviçre Ulusal Meclisi'nde milletvekilliği yaptı. 1993'te heykel dalında Praemium Imperiale ödülünü aldı ve 9 Aralık 1994'te Berlin'de öldü.",
    ],
    pairs: ["bauhaus-archiv-bestande", "less-is-more"],
  },
  "madrid-1982": {
    kunye: [
      ["Etkinlik", "1982 FIFA Dünya Kupası, İspanya"],
      ["Şehir", "Madrid"],
      ["Sanatçı", "Eduardo Arroyo"],
      ["Eser adı", "El portero (Kaleci)"],
      ["Yıl", "1982"],
    ],
    paragraphs: [
      "Bu, 1982 FIFA Dünya Kupası'nın Madrid afişi. İspanyol ressam Eduardo Arroyo'nun işi ve adı El portero, yani Kaleci. Sarı zemindeki siyah figür, arkası dönük ve kıpırdamadan bekleyen bir kaleci; sırtındaki kırmızı yazı afişin şehrini ve yılını söylüyor.",
      "Turnuva için tek bir afiş yapılmadı. Ülkenin genel afişini Joan Miró hazırladı; maçların oynandığı 14 şehrin her biri de ayrı bir sanatçıya verildi. Barselona'yı Antoni Tàpies, Bilbao'yu Eduardo Chillida, Sevilla'yı Antonio Saura yaptı. On beş afişlik seri, Paris'teki Galerie Maeght'in adıyla numaralı sanat baskısı olarak da yayımlandı.",
      "Madrid, şehrin kendi ressamına düştü. Arroyo 1937'de Madrid'de doğdu, 21 yaşında Paris'e gitti ve resmini orada kurdu. Anlatımcı figürasyon ile pop art arasında duran, siyasi tavrı açık işleriyle tanındı; afişin yılı olan 1982'de İspanya'nın Ulusal Plastik Sanatlar Ödülü'nü aldı. 2018'de öldü.",
      "1982 Dünya Kupası 13 Haziran ile 11 Temmuz arasında, 14 şehirdeki 17 statta oynandı ve turnuvaya ilk kez 24 takım katıldı. Madrid'de maçlar Santiago Bernabéu ve Vicente Calderón'daydı. Final 11 Temmuz'da Bernabéu'da oynandı: İtalya, Batı Almanya'yı 3-1 yenerek üçüncü kupasını aldı. Gol kralı, ikinci turda Brezilya'ya üç gol atan Paolo Rossi oldu.",
    ],
    pairs: ["tokyo-1964-kamekura", "montreal-1976"],
  },
  "london-olympics": {
    kunye: [
      ["Etkinlik", "2012 Yaz Olimpiyatları (XXX. Olimpiyat Oyunları)"],
      ["Şehir", "Londra"],
      ["Tarih", "27 Temmuz ile 12 Ağustos 2012 arası"],
      ["Konu", "Atletizm pisti"],
      ["Tür", "Çağdaş grafik afiş"],
    ],
    paragraphs: [
      "Bu, 2012 Londra Olimpiyatları'na adanmış çağdaş bir grafik afiş. Üzerinde oyunların adı ve tarihi yazıyor; resimde bir atletizm pisti ve virajı tek başına dönen bir koşucu var. Oyunların resmi afiş serisine ait olduğunu gösteren bir kayıt yok.",
      "Londra, ev sahipliğini 6 Temmuz 2005'te Singapur'daki Uluslararası Olimpiyat Komitesi oturumunda kazandı. Rakipleri Paris, Madrid, New York ve Moskova'ydı; süreç boyunca favori Paris sayılıyordu. Adaylık çalışmasını eski olimpiyat şampiyonu Sebastian Coe yönetti.",
      "Atletizm yarışları Stratford'daki Olimpiyat Stadyumu'nda yapıldı. Stadyumun inşaatı 22 Mayıs 2008'de başladı; oyunlar sırasında 80 bin seyirci alıyordu ve pistinde dokuz kulvar vardı. 27 Temmuz akşamındaki açılış töreni de buradaydı; Isles of Wonder adlı töreni yönetmen Danny Boyle hazırladı. Stadyum sonradan yeniden düzenlendi ve 2016'dan beri West Ham United'ın sahası.",
      "Oyunlara yaklaşık 10.500 sporcu katıldı. Kadınlar boksu programa ilk kez girdi; böylece Londra, her spor dalında kadın sporcuların yarıştığı ilk olimpiyat oldu. Madalya sıralamasını 48 altınla Amerika Birleşik Devletleri kazandı; ev sahibi Büyük Britanya 29 altın ve toplam 65 madalyayla üçüncü oldu. Yüzücü Michael Phelps 22. madalyasını alarak olimpiyat tarihinin en çok madalya kazanan sporcusu oldu.",
    ],
    pairs: ["tokyo-1964-kamekura", "montreal-1976"],
  },
  "london-is-the-place-for-me": {
    kunye: [
      ["Sanatçı", "Eliza Southwood"],
      ["Eser adı", "London is the Place for Me"],
      ["Yıl", "2019"],
      ["Teknik", "Kalem ve mürekkep, dijital renklendirme"],
      ["Konu", "Empire Windrush'ın Tilbury'ye varışı, 1948"],
    ],
    paragraphs: [
      "Bu, illüstratör Eliza Southwood'un 2019 tarihli posteri: London is the Place for Me, yani Londra tam bana göre. Kalem ve mürekkeple çizilip dijital olarak renklendirildi. Konusu, Empire Windrush gemisinin Haziran 1948'de Tilbury Limanı'na varışı. Adını, o gemiyle gelen kalipso şarkıcısı Lord Kitchener'ın aynı adlı şarkısından alıyor.",
      "Gemi 21 Haziran 1948'de Tilbury'ye yanaştı, yolcular ertesi gün karaya çıktı. Gemide 1.027 yolcu vardı; kayıtlara göre 802'si son ikamet yeri olarak bir Karayip ülkesini bildirmişti. Kalacak yeri olmayanlar Londra'nın güneybatısındaki Clapham South sığınağına yerleştirildi. 22 Haziran bugün Birleşik Krallık'ta Windrush Günü olarak anılıyor.",
      "Empire Windrush 1930'da Hamburg'da Monte Rosa adıyla bir Alman yolcu gemisi olarak denize indirildi. İkinci Dünya Savaşı'ndan sonra savaş ganimeti olarak Britanya'ya geçti ve 1947'de yeni adını aldı. 28 Mart 1954'te Akdeniz'de makine dairesinde çıkan yangının ardından terk edildi, 30 Mart'ta battı.",
      "Southwood'un posteri, London Transport Museum'un Association of Illustrators'la birlikte düzenlediği Poster Prize for Illustration yarışmasının 2019'daki London Stories edisyonunda birincilik ödülünü aldı ve müzenin koleksiyonuna girdi. Sanatçı on yıl mimarlık yaptıktan sonra 2010'da resim ve illüstrasyona geçti.",
    ],
    pairs: ["womens-day-march-1975", "equality"],
  },
  "lavventura": {
    kunye: [
      ["Film", "L'Avventura (Serüven)"],
      ["Yönetmen", "Michelangelo Antonioni"],
      ["Yıl", "1960"],
      ["Oyuncular", "Monica Vitti, Gabriele Ferzetti, Lea Massari"],
      ["Afişteki eser", "Winslow Homer, Northeaster (1895)"],
    ],
    paragraphs: [
      "Bu, Michelangelo Antonioni'nin 1960 yapımı L'Avventura, yani Serüven filmi için sonradan tasarlanmış bir afiş. Üzerindeki deniz resmi Amerikalı ressam Winslow Homer'ın 1895 tarihli Northeaster tablosu. Homer onu Maine kıyısındaki Prouts Neck'te yaptı, 1901'e kadar yeniden elden geçirdi; tablo 1910'dan beri New York'ta, Metropolitan Museum of Art'ta.",
      "Filmde Anna, Akdeniz'de bir yat gezisi sırasında ortadan kaybolur. Sevgilisi Sandro ile arkadaşı Claudia onu ararken birbirine yakınlaşır. Anna'yı Lea Massari, Sandro'yu Gabriele Ferzetti, Claudia'yı Monica Vitti oynadı; film Vitti'yi uluslararası bir yıldız yaptı. Senaryoyu Antonioni, Elio Bartolini ve Tonino Guerra yazdı.",
      "Çekimler Ağustos 1959'dan 15 Ocak 1960'a kadar Roma'da, Eolie Adaları'nda ve Sicilya'da sürdü. Üç hafta için planlanan ada bölümü yaklaşık dört ay aldı: yapım şirketi çekimlerin ilk haftasında iflas etti, hava soğudu, tekne ulaşımı aksadı.",
      "Film ilk kez 15 Mayıs 1960'ta Cannes'da gösterildi; salondan gülüşmeler ve yuhalamalar yükseldi. Ertesi gün bir grup sinemacı ve yazar filmi öven imzalı bir metin yolladı; ikinci gösterimin ardından film Jüri Ödülü'nü aldı. La Notte (1961) ve L'Eclisse (1962) ile bir üçleme oluşturur. Sight & Sound'un 1962 eleştirmenler anketinde ikinci sırada yer aldı.",
    ],
    pairs: ["in-the-garden-homer", "jules-and-jim"],
  },
  "jules-and-jim": {
    kunye: [
      ["Film", "Jules et Jim"],
      ["Yönetmen", "François Truffaut"],
      ["Yıl", "1962"],
      ["Oyuncular", "Jeanne Moreau, Oskar Werner, Henri Serre"],
      ["Afiş resmi", "Christian Broutin"],
    ],
    paragraphs: [
      "Bu, François Truffaut'nun 1962 tarihli Jules et Jim filminin yeniden gösterim afişi. Resim, filmin 1962'deki özgün Fransız afişinden alınma ve Christian Broutin'in işi. Alttaki mk2 ve NonStop Entertainment amblemleri bu düzenlemenin sonraki bir dağıtıma ait olduğunu gösteriyor.",
      "1933 doğumlu Broutin, 1954 ile 1966 arasında yüzden fazla film afişi yaptı; en bilineni bu. İşi ona, Yeni Dalga filmlerinin aranan afişçisi René Ferracci verdi. Ferracci'nin üç oyuncunun yırtılmış fotoğraflarına dayanan ilk fikri reddedilince Jeanne Moreau'yu öne alan bir düzene geçildi. Broutin yalnızca oyuncunun yüzü için fotoğraf kullandı, gerisini elle çizdi. Truffaut eskizlere baktı, birini çok sevdiğini söyledi ve işine döndü.",
      "Film, Henri-Pierre Roché'nin 1953'te yayımlanan yarı otobiyografik romanından uyarlandı. Roché kitapta yazar Franz Hessel ve eşi Helen Grund'la yaşadıklarını anlatmıştı. Truffaut romanı 1950'lerin ortasında Paris'te bir kitapçıda buldu, sonra yazarıyla dost oldu; Roché uyarlamayı onayladı.",
      "Jules'ü Oskar Werner, Jim'i Henri Serre oynuyor. Görüntü yönetmeni Raoul Coutard, besteci Georges Delerue. Film Fransa'da 23 Ocak 1962'de gösterime girdi. Truffaut bu filmle Mar del Plata'da en iyi yönetmen ödülünü aldı; film Danimarka'nın Bodil ödüllerinde en iyi Avrupa filmi seçildi.",
    ],
    pairs: ["lavventura", "playtime-tati"],
  },
  "joan-miro-granollers": {
    kunye: [
      ["Sanatçı", "Joan Miró"],
      ["Etkinlik", "1. Uluslararası Sanat Sergisi: Joan Miró'ya Saygı"],
      ["Şehir", "Granollers, Katalonya"],
      ["Tarih", "15 Mayıs ile 15 Eylül 1971 arası"],
      ["Özgün teknik", "Taşbaskı"],
    ],
    paragraphs: [
      "Bu, 1971'de Katalonya'nın Granollers kentinde düzenlenen 1ª Muestra Internacional de Arte: Homenaje a Joan Miró, yani Birinci Uluslararası Sanat Sergisi: Joan Miró'ya Saygı için Miró'nun kendi yaptığı afiş. Afişteki tarihlere göre sergi 15 Mayıs'tan 15 Eylül 1971'e kadar sürdü. Sağ kenardaki imza Miró'nun; alt bölümdeki iri harfler de şehrin adını onun el yazısıyla yazıyor: Granollers.",
      "Sergiyi şehrin turizm ve girişim merkezi, Centro de Iniciativas y Turismo düzenledi; yeri Plaça Maluquer i Salvador'daki bir tasarruf sandığının sergi mekânıydı. Aynı mayısta şehirde elli kadar sanatçının katıldığı bir genç sanat yarışması da yapıldı. Granollers Müzesi, 2010'da açtığı bir sergide Miró'ya saygı sergisini, şehirde 1971–1973 arasında art arda gelen çağdaş sanat etkinliklerinin başlangıcı olarak anlattı.",
      "Özgün afiş taşbaskıydı ve baskı kataloglarında Katalanca adıyla, Homenatge a Joan Miró olarak da geçer. Sergi açıldığında Miró 78 yaşındaydı. 20 Nisan 1893'te Barselona'da doğmuş, 1920'de Paris'e gitmiş, 1924'te Sürrealist gruba katılmıştı. 1975'te Barselona'da adını taşıyan Fundació Joan Miró kuruldu. Sanatçı 25 Aralık 1983'te Palma de Mallorca'daki evinde öldü.",
    ],
    pairs: ["miro-galerie-maeght-colour", "joan-miro-1966"],
  },
  "gloria": {
    kunye: [
      ["Film", "Gloria"],
      ["Yönetmen", "John Cassavetes"],
      ["Yıl", "1980"],
      ["Oyuncular", "Gena Rowlands, John Adames"],
      ["Ödül", "Altın Aslan, Venedik 1980"],
    ],
    paragraphs: [
      "Bu, John Cassavetes'in 1980 tarihli Gloria filminin İspanya gösterimi için basılmış afişi. Yazılar İspanyolca: soldaki amblem Venedik 1980 Altın Aslanı'nı duyuruyor, sağdaki cümle mafyayla kendi sahasında dövüştü diyor. Altta Columbia Pictures'ın yanında İspanyol şirketi Suevia Films'in amblemi var.",
      "Gena Rowlands, bir gangsterin eski sevgilisi Gloria Swenson'ı oynuyor. Gloria, mafyanın bildiklerinden ötürü peşine düştüğü küçük Phil'le (John Adames) birlikte kaçmak zorunda kalır.",
      "Cassavetes senaryoyu Columbia Pictures'a satmak için yazmıştı, yönetmeyi düşünmüyordu. Başrole Rowlands seçildi ve filmi onun çekmesini istedi; Cassavetes de yönetmenliği üstlendi. Yapımcı Sam Shaw, müzik Bill Conti'nin.",
      "Film ilk kez 37. Venedik Film Festivali'nde gösterildi ve Altın Aslan'ı Louis Malle'in Atlantic City filmiyle paylaştı. ABD'de 1 Ekim 1980'de vizyona girdi. Rowlands bu rolle En İyi Kadın Oyuncu dalında Oscar'a aday oldu. 1999'da Sidney Lumet filmi Sharon Stone'la yeniden çekti.",
    ],
    pairs: ["killing-of-a-chinese-bookie", "raging-bull"],
  },
  "fukushima-mon-amour": {
    kunye: [
      ["Sanatçı", "Yossi Lemel"],
      ["Yıl", "y. 2012"],
      ["Yer", "Tel Aviv"],
      ["Konu", "11 Mart 2011 Tōhoku depremi ve Fukushima nükleer kazası"],
      ["Tür", "Politik afiş"],
    ],
    paragraphs: [
      "Bu, İsrailli tasarımcı Yossi Lemel'in Fukushima nükleer kazası üzerine yaptığı politik afiş. Alttaki 11.3.11 felaketin tarihi: 11 Mart 2011. Los Angeles'taki Center for the Study of Political Graphics, işi Tel Aviv'de yaklaşık 2012'de basılmış bir ofset afiş olarak kaydediyor.",
      "O gün saat 14.46'da Japonya'nın Tōhoku bölgesi açıklarında 9,0–9,1 büyüklüğünde bir deprem oldu. Ardından gelen tsunami kıyıda yer yer 40 metreye ulaştı. Resmi rakamlara göre 19.759 kişi öldü, 2.553 kişi kayboldu. Dalgalar Fukushima Daiichi nükleer santralinin elektriğini ve soğutmasını kesti, üç reaktörde çekirdek erimesi yaşandı. Kaza uluslararası ölçeğin en üst basamağı olan 7. düzeyde sınıflandırıldı; en az 164 bin kişi evinden ayrıldı.",
      "Başlık, Alain Resnais'nin 1959 tarihli Hiroshima mon amour filminden geliyor. Senaryosunu Marguerite Duras'ın yazdığı film atom bombasından sonraki Hiroşima'da geçer; savaşı, hatırlamayı ve unutmayı konu alır. Lemel şehrin adını değiştirerek 2011'deki kazayı 1945'teki bombaya bağlıyor. Kırmızı yarım daire Japon bayrağındaki güneş; çizginin altında suya dağılan kırmızı, santralden Büyük Okyanus'a karışan radyoaktif suyu akla getiriyor.",
      "Lemel 1957'de Kudüs'te doğdu. Bezalel Sanat ve Tasarım Akademisi'nde okudu, sonra aynı okulda ders verdi. Siyasi konulu afişleriyle tanınıyor.",
    ],
    pairs: ["great-wave-off-kanagawa", "tokyo-1964-kamekura"],
  },
  "climax": {
    kunye: [
      ["Film", "Climax"],
      ["Yönetmen", "Gaspar Noé"],
      ["Yıl", "2018"],
      ["Oyuncular", "Sofia Boutella, Souheila Yacoub"],
      ["Ödül", "Art Cinema Ödülü, Cannes Yönetmenlerin On Beş Günü"],
    ],
    paragraphs: [
      "Bu, Gaspar Noé'nin 2018 tarihli Climax filmi için bir afiş. Alttaki amblem, filmin ilk kez gösterildiği Cannes'ın Yönetmenlerin On Beş Günü bölümüne ait. Ortadaki kadın Selva'yı oynayan Sofia Boutella; öndeki bardakta hikâyeyi başlatan sangria var.",
      "Film 1996'da geçiyor ve gerçek bir olaydan yola çıkıyor: 1990'larda bir Fransız dans topluluğunun prova sonrası partisinde içkiye LSD katılmıştı. Gerçek olayda başka bir şey yaşanmadı; filmdeki gece Noé'nin kurgusu.",
      "Çekimler Paris'te terk edilmiş bir okulda, 15 günde ve olayların sırasıyla yapıldı. Yazılı senaryo ya da diyalog yoktu; oyuncular sahnelerin çoğunu provasız doğaçladı. 24 kişilik kadroda Boutella ile Souheila Yacoub dışında kimsenin oyunculuk deneyimi yoktu, çoğu dansçıydı. Filmin ortasındaki tek plan 42 dakikadan uzun sürüyor; bu, toplam sürenin yarısına yakın.",
      "Climax, Mayıs 2018'de Yönetmenlerin On Beş Günü'nde Art Cinema Ödülü'nü kazandı. Fransa'da 19 Eylül 2018'de vizyona girdi.",
    ],
    pairs: ["melancholia", "the-lobster"],
  },
  "chicago-jazz-festival": {
    kunye: [
      ["Etkinlik", "Chicago Jazz Festival"],
      ["Şehir", "Chicago"],
      ["Afişteki yıl", "1998"],
      ["İlk festival", "1979"],
      ["Giriş", "Ücretsiz"],
    ],
    paragraphs: [
      "Bu afiş Chicago Jazz Festival'e adanmış ve üzerinde 1998 yazıyor: festivalin yirminci yılı. Chicago Jazz Festival her yıl eylül başında, İşçi Bayramı hafta sonunda yapılan ve bütün konserleri ücretsiz olan bir şehir festivali.",
      "Festivalin kökü bir anma konserine dayanıyor. Duke Ellington 1974'te öldüğünde, şarkıcı ve yapımcı Geraldine de Haas'ın öncülüğünde Chicago'lu müzisyenler Grant Park'ta onun için bir konser düzenledi. On binden fazla kişi geldi ve konser her yıl tekrarlandı. 1978'de başka bir grup aynı parkta John Coltrane'i anan bir festival yaptı. 1979'da Jazz Institute of Chicago da kendi festivalini hazırlamaya başlayınca belediye üçünü tek çatı altında birleştirdi.",
      "İlk Chicago Jazz Festival 1979'da Grant Park'taki Petrillo Music Shell'de yedi gece sürdü ve 125 bin kişi izledi. Bir gecesi Ellington'a, bir gecesi Coltrane'e ayrılmıştı; sahneye Benny Goodman, Benny Carter ve McCoy Tyner çıktı. Sonraki yıllarda Miles Davis, Ella Fitzgerald, Sarah Vaughan, Sun Ra ve Ornette Coleman da burada çaldı.",
      "Festivali bugün de şehir yönetimi düzenliyor, programı Jazz Institute of Chicago hazırlıyor. Ana sahnesi artık Millennium Park'taki Jay Pritzker Pavilion.",
    ],
    pairs: ["montreux-jazz-festival-2022", "nina-simone-apollo-theatre"],
  },
  "brubeck-and-basie": {
    kunye: [
      ["Sanatçı", "Milton Glaser"],
      ["Etkinlik", "Dave Brubeck Quartet ve Count Basie Orchestra konseri"],
      ["Yer", "Philharmonic Hall, Lincoln Center, New York"],
      ["Yıl", "1964 (Poster House tarihlemesi)"],
    ],
    paragraphs: [
      "Bu, Dave Brubeck Quartet ile Count Basie Orchestra'nın New York'ta, Lincoln Center'daki Philharmonic Hall'de aynı gece sahneye çıktığı konserin afişi. Tasarım Milton Glaser'ın. Afişte konserin günü ve saati yazıyor, 18 Ekim, 20.30; yıl yazmıyor. New York'taki Poster House koleksiyonu afişi 1964'e tarihliyor.",
      "Glaser iki müzisyenin profilini adlarının baş harfine bağladı: iki B, biri Brubeck, biri Basie. Poster House bu işi Glaser'ın en yalın tasarımlarından biri sayıyor. Alttaki satırlar plak şirketlerini de veriyor: Brubeck Columbia, Basie Verve sanatçısı.",
      "Konseri K&F Productions sundu. Poster House kaydı yapımcı olarak Gary Keys'i gösteriyor. Keys 1950'lerin sonunda caz ve pop konserleri düzenleyerek başladı, popüler müziği Lincoln Center, Carnegie Hall ve Museum of Modern Art gibi mekânlara taşıdı ve tanıtım işlerini dönemin önde gelen grafik tasarımcılarına verdi. Glaser, K&F Productions için aynı yerde Count Basie ile Stan Getz'i buluşturan konserin afişini de yaptı.",
      "Milton Glaser 26 Haziran 1929'da Bronx'ta doğdu. 1954'te Seymour Chwast, Reynold Ruffins ve Edward Sorel ile Push Pin Studios'u kurdu. 1966'daki Bob Dylan afişi ve 1977 tarihli I ♥ NY logosu en bilinen işleri. Brubeck için de çalıştı: 1960'ta Southern Scene albümünün kapağını yaptı. 26 Haziran 2020'de, 91. doğum gününde öldü.",
    ],
    pairs: ["temple-music-festival-1975", "montreux-jazz-festival-10th"],
  },
  "anatomy-of-a-fall": {
    kunye: [
      ["Film", "Anatomie d'une chute (Bir Düşüşün Anatomisi)"],
      ["Yönetmen", "Justine Triet"],
      ["Yıl", "2023"],
      ["Oyuncular", "Sandra Hüller, Swann Arlaud, Milo Machado-Graner"],
      ["Tür", "Çağdaş illüstrasyon, alternatif film afişi"],
    ],
    paragraphs: [
      "Bu, Justine Triet'nin 2023 tarihli Anatomie d'une chute, yani Bir Düşüşün Anatomisi filmi için çizilmiş bir illüstrasyon afiş. Resim filmin başındaki anı gösteriyor: dağ evinin önünde karda yatan Samuel, onu bulan oğlu Daniel ve köpekleri Snoop.",
      "Film bu andan sonrasını soruşturur. Samuel evin çatı katından düşmüştür; kaza mı, intihar mı, cinayet mi olduğu belli olmaz ve eşi, Alman yazar Sandra Voyter (Sandra Hüller) yargılanır. Görme engelli Daniel (Milo Machado-Graner) davanın kilit tanığıdır. Sandra'nın avukatını Swann Arlaud, Samuel'i Samuel Theis oynuyor. Filmde Fransızca ve İngilizce konuşulur.",
      "Triet senaryoyu Arthur Harari'yle birlikte yazdı. Çekimler Şubat ile Mayıs 2022 arasında, çoğunlukla Savoie ve Isère'de yapıldı; mahkeme sahneleri Saintes adliyesinde çekildi.",
      "Film 21 Mayıs 2023'te Cannes'da gösterildi ve Altın Palmiye'yi kazandı; Triet bu ödülü alan üçüncü kadın yönetmen oldu. Snoop'u oynayan köpek Messi de aynı festivalde Palm Dog ödülünü aldı. Fransa'da 23 Ağustos 2023'te vizyona giren film ardından altı César ve iki Altın Küre kazandı; beş dalda Oscar'a aday oldu.",
    ],
    pairs: ["cannes-2023", "parasite"],
  },
  "vintage-pool-day": {
    kunye: [
      ["Konu", "Modernist ev ve böbrek biçimli havuz"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu, deniz kıyısındaki modernist bir evi ve havuzunu kuş bakışı gösteren çağdaş bir illüstrasyon. Belirli bir yapıyı ya da yeri resmetmiyor. Konusu, 20. yüzyıl ortasının ev mimarlığıyla birlikte anılan bir biçim: kıvrımlı, böbrek biçimli yüzme havuzu.",
      "Bu havuz tipinin ilk örneği genellikle Alvar Aalto'nun Finlandiya'da, Noormarkku'daki Villa Mairea için 1939'da yaptığı havuz sayılır. Amerika'daki erken örnek, peyzaj mimarı Thomas Church'ün 1948'de Kaliforniya'nın Sonoma bölgesinde Dewey ve Jean Donnell için tasarladığı bahçededir; ekipte genç Lawrence Halprin ve mimar George Rockrise de vardı. Donnell havuzu Kaliforniya'da türünün ilki olarak anılır.",
    ],
    pairs: ["summer-people", "winter-people"],
  },
  "summer-people": {
    kunye: [
      ["Konu", "Sörf"],
      ["Sahne", "Kuş bakışı sörf dalgası"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster, kırılan bir dalganın çevresindeki sörfçüleri tepeden gösteriyor. Kimi tahtasının üstünde oturmuş sıradaki dalgayı bekliyor, kimi kürek çekiyor, biri dalgaya girmiş. Belirli bir sahili ya da yarışmayı anmıyor; çağdaş bir illüstrasyon ve kayak pistini gösteren Winter People posterinin yaz eşi.",
      "Sörf, Olimpiyat programına yakın tarihte girdi. Eylül 2015'te Tokyo 2020 için aday sporlar listesine alındı, 3 Ağustos 2016'da programa kabul edildi ve ilk Olimpiyat sörf yarışı Japonya'da, Tsurigasaki sahilinde yapıldı. Olimpiyatlarda tek dalda yarışılıyor: kısa tahta, yani shortboard. Sörf 2020 ve 2024'te ev sahibinin önerdiği ek sporlar arasındaydı; 2028 oyunlarında programın zorunlu sporlarından biri olacak.",
    ],
    pairs: ["winter-people", "tennis-match-by-the-sea"],
  },
  "winter-people": {
    kunye: [
      ["Konu", "Kayak ve snowboard"],
      ["Sahne", "Kuş bakışı kayak pisti"],
      ["Tür", "Çağdaş illüstrasyon"],
    ],
    paragraphs: [
      "Bu poster bir kayak pistini tepeden gösteriyor: yirmiye yakın kayakçı ve snowboardcu, taze karın üzerinde her biri kendi hattında aşağı iniyor. Belirli bir kayak merkezini, yarışı ya da etkinliği anmıyor; çağdaş bir illüstrasyon ve sörfçüleri gösteren Summer People posteriyle bir çift oluşturuyor.",
      "Resimdeki iki spor Olimpiyat programına altmış yılı aşkın arayla girdi. Alp disiplini kayak, 1936'da Almanya'nın Garmisch-Partenkirchen kasabasındaki Kış Oyunları'nda bir kombine yarışıyla başladı ve o tarihten beri her Kış Olimpiyatı'nda yer aldı. Snowboard ilk kez 1998'de Japonya'nın Nagano kentinde yarışıldı; o yıl büyük slalom ve half-pipe olmak üzere iki dal vardı.",
    ],
    pairs: ["summer-people", "love-of-winter-bellows"],
  },
};
