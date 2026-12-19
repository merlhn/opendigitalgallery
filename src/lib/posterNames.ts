// The name a work is known by in Turkish, by poster slug. The catalog keeps
// each work's original title ("De sterrennacht", "Gisaengchung"); people in
// Turkey search with the Turkish one ("Yıldızlı Gece", "Parazit"). The name
// goes into the page <title>, the meta description, the H1,
// the description's first sentence, the image alt, the card caption, the
// site search and Product.alternateName.
//
// Only names in real use: the established Turkish title of a painting, the
// title a film was released under in Turkey, or a plain translation of a
// descriptive title ("Vase of Flowers"). A work with no Turkish name is
// simply left out.
export const POSTER_TR_NAME: Record<string, string> = {
  // Famous paintings
  "the-starry-night": "Yıldızlı Gece",
  "great-wave-off-kanagawa": "Kanagawa'nın Büyük Dalgası",
  "girl-with-a-pearl-earring": "İnci Küpeli Kız",
  "the-scream": "Çığlık",
  nighthawks: "Gece Kuşları",
  "cafe-terrace-at-night": "Gece Kafe Terası",
  "irises-van-gogh": "İrisler",
  "vase-with-twelve-sunflowers": "Ayçiçekleri",
  "vase-with-pink-roses": "Pembe Güller",
  "roses-van-gogh": "Güller",
  "van-gogh-self-portrait-1887": "Van Gogh Otoportresi",
  "portrait-of-joseph-roulin": "Postacı Joseph Roulin'in Portresi",
  "langlois-bridge-at-arles": "Arles'da Langlois Köprüsü",
  "farmhouse-in-provence": "Provence'ta Çiftlik Evi",
  "lady-with-an-ermine": "Kakımlı Kadın",
  "the-kiss-hayez": "Öpücük",
  "hunters-in-the-snow": "Karda Avcılar",
  "the-harvesters-bruegel": "Hasatçılar",
  "blue-nude-ii": "Mavi Nü II",
  "american-gothic": "Amerikan Gotiği",
  "the-little-street-vermeer": "Küçük Sokak",
  "the-railway-manet": "Demiryolu",
  "boating-manet": "Kayıkta",
  "the-boating-party": "Tekne Gezisi",
  "early-sunday-morning": "Erken Pazar Sabahı",
  "sunlight-in-a-cafeteria": "Kafeteryada Gün Işığı",
  "lighthouse-hill": "Deniz Feneri Tepesi",
  "carnation-lily-lily-rose": "Karanfil, Zambak, Zambak, Gül",
  "fine-wind-clear-morning": "Kırmızı Fuji",
  "thunderstorm-beneath-the-summit": "Zirvenin Altında Fırtına",
  "kajikazawa-in-kai-province": "Kai Eyaleti'nde Kajikazawa",
  "portrait-of-johanna-staude": "Johanna Staude'nin Portresi",
  "portrait-of-a-young-woman-rembrandt": "Genç Kadın Portresi",
  "portrait-of-a-young-woman-botticelli": "Genç Kadın Portresi",
  "street-scene-vrel": "Sokak Manzarası",
  "the-fountain-of-love-fragonard": "Aşk Çeşmesi",
  "astronomer-by-candlelight": "Mum Işığında Astronom",
  "flower-still-life-bosschaert": "Çiçekli Natürmort",
  "vase-of-flowers-van-huysum": "Çiçek Vazosu",
  "vase-of-flowers-de-heem": "Çiçek Vazosu",
  "fruit-piece-van-huysum": "Meyveli Natürmort",
  "still-life-with-assorted-fruit": "Çeşitli Meyvelerle Natürmort",
  "still-life-with-flowers-bosschaert": "Wan-Li Vazoda Çiçekler",
  "battle-scene-lingelbach": "Savaş Sahnesi",
  "la-surprise-watteau": "Sürpriz",
  "the-deposition": "Çarmıhtan İndiriliş",
  "dido-and-aeneas-verkolye": "Dido ve Aeneas",
  "demolition-of-the-chateau-of-meudon": "Meudon Şatosu'nun Yıkımı",
  "landscape-with-a-calm": "Sakin Havada Manzara",
  "the-country-dance": "Köy Dansı",
  "view-of-paris-from-the-pont-neuf": "Pont Neuf'ten Paris Manzarası",
  "holy-family-gerard-david": "Kutsal Aile",
  "wooded-landscape-hobbema": "Ormanlık Manzara",
  "musical-group-on-a-balcony": "Balkonda Müzisyenler",
  "landscape-with-a-nymph-and-satyr": "Nimfa ve Satirli Manzara",
  "yeni-cami-and-port-of-istanbul": "Yeni Cami ve İstanbul Limanı",
  "sehzade-mosque-laleli": "Şehzade Camii",
  "rustem-pasha-mosque-gerome": "Rüstem Paşa Camii",
  "view-of-the-golden-horn-preziosi": "Haliç Manzarası",
  "women-with-a-dog-bonnard": "Köpekli Kadınlar",
  "view-from-the-artists-window": "Sanatçının Penceresinden Manzara",
  "venice-cross-1903": "Venedik",
  "valley-with-fir-cross": "Köknarlı Vadi",
  "beach-at-cabasson": "Cabasson Plajı",
  "two-women-embracing-schiele": "Kucaklaşan İki Kadın",
  "seated-couple-schiele": "Oturan Çift",
  "schieles-wife-with-nephew": "Schiele'nin Eşi ve Küçük Yeğeni",
  "two-girls-on-a-lawn": "Çimende İki Kız",
  "the-cannon-shot": "Top Atışı",
  "street-in-roros-in-winter": "Kışın Røros'ta Sokak",
  "portrait-of-auguste-rodin": "Heykeltıraş Auguste Rodin'in Portresi",
  "lychees-ding-fuzhi": "Liçiler",
  "fruit-ding-fuzhi": "Meyveler",
  "dish-of-iced-summer-fruit": "Buzlu Yaz Meyveleri Tabağı",
  "love-of-winter-bellows": "Kış Sevgisi",
  "the-lantern-bearers": "Fener Taşıyıcılar",
  "interior-with-etruscan-vase": "Etrüsk Vazolu İç Mekân",
  "in-the-garden-homer": "Bahçede",
  "in-a-roman-osteria": "Bir Roma Meyhanesinde",
  // Films, under their Turkish release titles
  parasite: "Parazit",
  "anatomy-of-a-fall": "Bir Düşüşün Anatomisi",
  casablanca: "Kazablanka",
  "raging-bull": "Kızgın Boğa",
  "the-age-of-innocence": "Masumiyet Çağı",
  "cabinet-of-dr-caligari": "Dr. Caligari'nin Muayenehanesi",
  "jules-and-jim": "Jules ve Jim",
  lavventura: "Serüven",
  "jour-de-fete": "Bayram Günü",
  "playtime-tati": "Oyun Vakti",
  "killing-of-a-sacred-deer": "Kutsal Geyiğin Ölümü",
  "killing-of-a-sacred-deer-alt": "Kutsal Geyiğin Ölümü, alternatif afiş",
  melancholia: "Melankoli",
  "zorba-the-greek": "Zorba",
  "tragedy-of-macbeth": "Macbeth'in Trajedisi",
  "alice-in-wonderland": "Alice Harikalar Diyarında",
  // Botanical and nature
  "pink-flamingo-audubon": "Amerikan Flamingosu",
  "william-morris-apple": "Elma Deseni",
  // Descriptive names for works whose original title says little in Turkish
  "turkish-coffee": "Kahve Fincanı",
  "man-riding-bicycle-penfield": "Bisikletli Adam",
  "round-yellow-fruit": "Langsat Meyvesi",
  "european-architecture-1894": "Demir Yapılar",
  "love-wins": "Sevgiden Yana Dur",
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Works the Turkish name into a description's first mention of the work:
 * "De sterrennacht (The Starry Night, 1889)" becomes "De sterrennacht
 * (Yıldızlı Gece, The Starry Night, 1889)"; "Nighthawks (1942)" becomes
 * "Nighthawks (Gece Kuşları, 1942)"; a bare "Street Scene," becomes "Street
 * Scene (Sokak Manzarası),". A description that never names the work is
 * returned as it is (the H1 carries the name there).
 */
export function describeWithName(description: string, title: string, name: string): string {
  if (description.includes(name)) return description;
  const at = description.indexOf(title);
  if (at < 0 || at > 120) return description;
  const after = at + title.length;
  const paren = new RegExp(`^${escapeRe(title)} \\(`);
  if (paren.test(description.slice(at))) {
    return `${description.slice(0, after)} (${name}, ${description.slice(after + 2)}`;
  }
  return `${description.slice(0, after)} (${name})${description.slice(after)}`;
}
