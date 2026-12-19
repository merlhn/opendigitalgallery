// Customer reviews from the Open Digital Gallery Google Maps listing
// (collected 2026-12-15). Texts are verbatim; the trailing " …" Google
// renders after emoji is dropped. Reviewers are shown by first name and
// surname initial. Rating-only reviews (no text) count toward the total
// but aren't listed. The owner's own review is excluded.

/** The listing itself (Organization schema). */
export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/dYvwuZxAdVjMYyfKA";

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Open+Digital+Gallery/@39.9372101,32.8908439,17z/data=!4m8!3m7!1s0x2de6e4e41992f597:0x41cbd97a503a1a0c!8m2!3d39.9372101!4d32.8908439!9m1!1b1!16s%2Fg%2F11py9zhbzv";

// Overall score shown on the listing at collection time.
export const GOOGLE_RATING = { score: 5, count: 38 };

export type Review = { name: string; rating: number; text: string };

export const REVIEWS: Review[] = [
  { name: "Cemre Su Ö.", rating: 5, text: "Ben çekiliş ile 5 tane poster kazandım, çerçevelettik, harika posterler hepsi, çok şık durdu. İletisim de harika, çok güzel paketlenmişti, kesinlikle bir kaç tane de alacağım 💙" },
  { name: "Oğuzhan M.", rating: 5, text: "Art Print’lerin baskı kalitesi çok tatlı. Çerçevelerle de çok şık duruyor. Teşekkürler @opendigitalgallery" },
  { name: "Defne S.", rating: 5, text: "Özel bir sipariş için kendileri ile iletişime geçtim. Çok ilgili ve profesyoneller. Ürünün bana ulaşmasında ve ulaştıktan sonrasında da çok yardımcı oldular. Baskı kalitesi zaten çok iyi. Kendilerini bulduğum için çok şanslıyım 🙏🏻" },
  { name: "Enis K.", rating: 5, text: "Art printlerin ve çerçevelerin kalitesi, gönderilmiş olan kutunun sağlamlığı, kırılma ya da hasar görme riskinin en aza e indirilmiş olmasıyla kocaman bir teşekkürü kesinikle hak ediyorlar. Kusursuz..." },
  { name: "Tuba A.", rating: 5, text: "Paketlemeleri güzel, teslimatları hızlı. Posterin baskı kalitesi de çok iyiydi. Her şeyiyle çok memnun kaldık. Odamıza ayrı bir hava kattı, teşekkür ederiz open digital gallery." },
  { name: "Ceren C.", rating: 5, text: "Tabloların kalitesi ve kargolaması son derece mükemmel. Gönül rahatlığıyla alışveriş yapılabilir. İşinize verdiğiniz öneme çok teşekkür ederiz" },
  { name: "Sema Ö.", rating: 5, text: "Tasarım ve kağıt kalitesini çok beğendim, kargo hızlı bir şekilde, güzel paketlenmiş olarak elime ulaştı. Teşekkürler" },
  { name: "Mert G.", rating: 5, text: "İçerikler gayet güzel ve yaratıcı. İyi iletişim ve hızlı gönderim ile süper bir deneyim diyebilirim. Kendini ya da yakınlarını sürpriz hediyelerle mutlu etmek isteyenlere tavsiye ederim." },
  { name: "Kürşat P.", rating: 5, text: "Baskı kalitesi çok iyi, paketleme koruması çok güzel, sitede gözüken renklerle birebir olması açısından da hiç bir kuşkunuz olmasın. Teşekkürler:)" },
  { name: "Gönenç G.", rating: 5, text: "Ürünlerin kalitesi çok çok iyi,ilgi alaka iletişim çok çok çok iyi,kargo ve paketleme,koruyucu kutu inanılmaz iyi,her konuda beklentimin çok çok üzerinde çıktınız.Aklınızda hiçbir soru işareti kalmadan alışveriş yapabilirsiniz👍🏻👍🏻👍🏻👍🏻👍🏻" },
  { name: "Mustafa Remzi S.", rating: 5, text: "Birbirinden güzel özenle seçilmiş kaliteli artprint ürünlerinizle takdiri hakediyorsunuz. Tebrikler👏👏👏" },
  { name: "Azra A.", rating: 5, text: "Mükemmel, daha iyisi olamazdı. İletişim, kalite her şey harika. Özellikle kargolamadaki hassasiyetleri ve güzel paketleme için de teşekkür ederim." },
  { name: "Ömür", rating: 5, text: "Art Print işinde iç rahatlığıyla başvuracağım yeri bulduğumu söyleyebilirim. Ürünlerde özen ve incelik rahatlıkla görülebiliyor. En önemlisi, ürün kalitesi gerçek ev-iş ortamında (örneğin duvarımda) tıpkı fotoğraflarda olduğu gibi müthiş! Ürünlerini gerçek kullanım yerlerinde deneyerek geliştirmiş olmalılar. Nitelikli Art Print işleriniz için teşekkürler Open Digital Gallery!" },
  { name: "Halil Ö.", rating: 5, text: "I appreciate your quick response and help. You guys are really amazing helpful. Paper quality is impressing. I will buy exclusive designs to my family when I come back to Turkey" },
  { name: "Kutay Ö.", rating: 5, text: "Baskının bu kadar kalite olacağını beklemiyorduk, sipariş sonrası ilgi alaka çok iyi, kargo da çok özenliydi. Ev hediyesi için çok uygun" },
  { name: "Özkan K.", rating: 5, text: "Süperlerr.. Çok hızlı geliyor kargo ve müşteri memnuniyetini çok önemsiyorlar.  Printler de çok kaliteli :))" },
  { name: "Hüseyin Ç.", rating: 5, text: "Birbirinden harika, ince düşünülmüş ve herkesin kendinden bir şeyler bulabileceği posterlerin olduğu güzel bir yer" },
  { name: "Özge Ö.", rating: 5, text: "Kaliteli baskı hızlı kargo. Teşekkürler odg! :)" },
  { name: "Ata H.", rating: 5, text: "Harika bir ekip ve harika bir iş çıkartıyorlar. Süreç boyunca hep iletişimdeler ve istediğinizi çok iyi anlıyorlar." },
  { name: "Burak B.", rating: 5, text: "Kaliteli ve orjinal urunler. Musteri hizmetleri iyi calisiyor" },
  { name: "Alperen T.", rating: 5, text: "özenle seçilmiş harika posterler ! Ellerinize sağlık.." },
  { name: "İnanç Ç.", rating: 5, text: "İnanılmaz güzel bir çalışma çıkardığınız için teşekkür ederiz" },
  { name: "İlayda G.", rating: 5, text: "Çerçeve kalitesi mükemmel işini bilen insanlardan alışveriş yapmak daha da mükemmel" },
  { name: "Polen Y.", rating: 5, text: "Baskı çok kaliteli, fiyat performans çok çok iyi :)" },
  { name: "Ece K.", rating: 5, text: "Amazing piece! Thank you Open Digital Gallery. I love it." },
  { name: "Oscar A.", rating: 5, text: "Ofisimize mutluluk kattığınız için teşekkürler:)" },
  { name: "Murat", rating: 5, text: "Kalitelin urunler, tavsiye ederim." },
  { name: "S. A.", rating: 5, text: "Kalite." },
  { name: "Büşra Ş.", rating: 5, text: "Ba yıl dım :)" },
  { name: "Ekin Fırat A.", rating: 5, text: "I enjoyed every second of it." },
  { name: "Ozan U.", rating: 5, text: "Suppppperrr bi yer" },
  { name: "Burak A.", rating: 5, text: "muadzzam!" },
  { name: "Mehmet Akif Ş.", rating: 5, text: "😊😊" },
  { name: "Gökhan K.", rating: 5, text: "😊😊" },
  { name: "Abdullah D.", rating: 5, text: "😎🤝" },
  { name: "İlnur İ.", rating: 5, text: "😊😌" },
];
