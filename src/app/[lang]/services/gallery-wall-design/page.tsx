import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import TrackedAnchor from "./TrackedAnchor";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const SITE_URL = "https://opendigitalgallery.com";
const PATH = "/services/gallery-wall-design";

// Hard inputs from the SEO brief — booking surfaces. WhatsApp uses URL-encoded
// em-dash (%E2%80%94) and apostrophe (%27) so the prefilled text renders cleanly.
const CALENDAR_URL = "https://calendar.app.google/6rs2jrKLmbq5VtR18";
const WHATSAPP_URL =
  "https://wa.me/905073202363?text=Hi%20%E2%80%94%20I%27d%20like%20a%20gallery%20wall%20design";

const CONTENT: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    ogTitle: string;
    ogDescription: string;
    ogAlt: string;
    serviceName: string;
    serviceDescription: string;
    serviceType: string;
    areaServed: string;
    audienceType: string;
    offerPriceDescription: string;
    reserveName: string;
    breadcrumbHome: string;
    breadcrumbService: string;
    faqs: { q: string; a: string }[];
    heroEyebrow: string;
    heroH1: string;
    heroIntroBefore: string;
    heroIntroLink: string;
    heroIntroAfter: string;
    heroBookConsult: string;
    heroWhatsApp: string;
    heroFreeNote: string;
    heroImageAlt: string;
    howH2: string;
    howIntro: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step3Title: string;
    step3Body: string;
    howBookConsult: string;
    includedH2: string;
    includedIntro: string;
    included1Title: string;
    included1Body: string;
    included2Title: string;
    included2Body: string;
    included3Title: string;
    included3Body: string;
    included4Title: string;
    included4Body: string;
    included5Title: string;
    included5Body: string;
    includedClosingBefore: string;
    includedClosingLink: string;
    includedClosingAfter: string;
    examplesH2: string;
    examplesIntro: string;
    example1ImageAlt: string;
    example1Eyebrow: string;
    example1Title: string;
    example1BodyBefore: string;
    example1Link: string;
    example1BodyAfter: string;
    example2ImageAlt: string;
    example2Eyebrow: string;
    example2Title: string;
    example2BodyBefore: string;
    example2Link: string;
    example2BodyAfter: string;
    example3ImageAlt: string;
    example3Eyebrow: string;
    example3Title: string;
    example3BodyBefore: string;
    example3Link: string;
    example3BodyAfter: string;
    whyH2: string;
    why1Title: string;
    why1Body: string;
    why2Title: string;
    why2Body: string;
    why3Title: string;
    why3Body: string;
    why4Title: string;
    why4Body: string;
    faqH2: string;
    bookH2: string;
    bookIntro: string;
    bookCalendarTitle: string;
    bookCalendarBody: string;
    bookCalendarCta: string;
    bookWhatsAppTitle: string;
    bookWhatsAppBody: string;
    bookWhatsAppCta: string;
    finalH2: string;
    finalIntro: string;
    finalBookConsult: string;
    finalWhatsApp: string;
    finalLinksBefore: string;
    finalLink1: string;
    finalLink2: string;
    finalLink3: string;
  }
> = {
  en: {
    metaTitle: "Gallery Wall Design Service — Custom Layouts by a Designer",
    metaDescription:
      "Free consultation, custom gallery wall layout designed for your room. Real-cm scale, vendor-neutral frame picks, delivered in days. Book or WhatsApp us.",
    ogTitle: "A real designer plans your gallery wall — book a free consult",
    ogDescription:
      "Skip the trial-and-error. Send your wall photo and dimensions; get a measured, to-scale layout designed for your room. Free 20-min consult, no signup.",
    ogAlt:
      "Custom gallery wall layout designed for a living room — twelve framed pieces in mixed wood and gold frames over a vintage credenza, designed to centimeter scale",
    serviceName: "Custom Gallery Wall Design Service",
    serviceDescription:
      "A real designer plans your gallery wall to the centimeter. Free 20-minute consultation, custom to-scale layout, hanging guide PDF, and a vendor-neutral frame list.",
    serviceType: "Gallery Wall Design Service",
    areaServed: "United States",
    audienceType: "Homeowners and renters planning a gallery wall",
    offerPriceDescription: "Pricing confirmed after free consultation.",
    reserveName: "Free gallery wall design consultation",
    breadcrumbHome: "Home",
    breadcrumbService: "Gallery Wall Design",
    faqs: [
      {
        q: "How much does the gallery wall design service cost?",
        a: "Pricing is shared after the free consultation. Cost depends on wall size, number of frames, and how much sourcing help you need — we quote per project rather than a flat fee so you only pay for what your wall actually needs. The consult itself is always free, and you decide whether to move forward after we send the quote.",
      },
      {
        q: "Is the consultation really free?",
        a: "Yes. The 20-minute consult is genuinely free, with no obligation to book the design afterwards. We use it to understand your wall, room, and the photos or art you want to feature, then send a quote based on what we'd actually deliver.",
      },
      {
        q: "How long does it take to receive my design?",
        a: "Within 3–5 business days of approval. Once you confirm the brief and we have your wall photo and dimensions, our designer drafts two layout options and sends them back inside that window. Revisions add a couple of days each round.",
      },
      {
        q: "Do I have to buy frames from you?",
        a: "No — we are vendor-neutral. The shoppable list we deliver names exact frame sizes and recommends a handful of vendors at different price points, but you buy directly from whichever shop you prefer. We do not mark up frames or earn commission on the sale.",
      },
      {
        q: "What do you need from me to start?",
        a: "A photo of the empty wall, the wall's width and height in cm or inches, the dimensions of any furniture sitting in front of it (couch, bed, credenza), and the photos or art you want to feature. A short note on the vibe you are going for helps too — calm, salon-style, vintage, monochrome.",
      },
      {
        q: "Can you design walls other than gallery walls?",
        a: "Yes. We design above-couch gallery walls, above-bed walls, staircase walls, dining-room walls, hallways, and entryways. Anywhere a multi-piece composition lives, we can plan it. The same to-scale process applies.",
      },
      {
        q: "Can I just use the free tool myself?",
        a: "Absolutely — our free gallery wall designer tool is available at /app and runs entirely in your browser, no signup. Many people use it to plan their own walls. The service is for people who want a designer to do the layout for them, with a measured PDF and a curated frame list at the end.",
      },
      {
        q: "What if I don't like the design?",
        a: "Two rounds of revisions are included with every project, and additional rounds are available on request. You see two layout options in the first round; we iterate from there until you're happy with the composition. We do not charge extra for small tweaks like swapping a frame size or shifting a piece.",
      },
    ],
    heroEyebrow: "Gallery wall design service",
    heroH1: "Have a designer plan your gallery wall — to the centimeter.",
    heroIntroBefore: "We're the team behind the ",
    heroIntroLink: "free gallery wall designer tool",
    heroIntroAfter:
      ". This is the upgrade: send us your wall photo and dimensions, and a real designer drafts a measured, to-scale layout PDF you can hang from. Free 20-minute consult; pricing shared after we see your wall.",
    heroBookConsult: "Book a free consult",
    heroWhatsApp: "Message on WhatsApp",
    heroFreeNote: "100% free to talk. Pricing shared after we see your wall.",
    heroImageAlt:
      "Custom gallery wall layout designed for a living room — twelve framed pieces in mixed wood and gold frames over a vintage credenza, designed to centimeter scale",
    howH2: "How a custom gallery wall design works",
    howIntro:
      "Three steps from “I have an empty wall” to a measured, to-scale layout you can hang from. No commitment until you see the design and the quote.",
    step1Title: "Tell us about the wall",
    step1Body:
      "Book the free 20-minute consult or message us on WhatsApp. We ask about the wall, the room, the vibe you're after, and the photos or art you want to feature. Send us a wall photo and rough dimensions — that's enough to start.",
    step2Title: "We draft two layouts",
    step2Body:
      "Our designer drafts two to-scale layout options using our own real-cm planner. You see exactly how the composition sits on your wall — frame by frame, in centimeters and inches — with vendor-neutral frame picks. Revisions are included.",
    step3Title: "Hang it with confidence",
    step3Body:
      "You approve the layout; we deliver a measured hanging guide PDF (cm + inches) and a shoppable frame list with sizes and where to buy. Hang once, no second-guessing, no patch-and-paint do-overs.",
    howBookConsult: "Book the free consult",
    includedH2: "What's included",
    includedIntro:
      "Every project ships with the same set of artifacts. No upsells, no tiers — the deliverable is the deliverable.",
    included1Title: "Two custom layout options, to-scale",
    included1Body:
      "Two distinct compositions designed for your wall and your photos. Both rendered at real-cm scale so you can see exactly how the gallery sits in the room before you commit.",
    included2Title: "Measured hanging guide PDF",
    included2Body:
      "Every frame placement marked in centimeters and inches, with reference points off the floor, ceiling, and any furniture sitting in front of the wall. Print it; hang from it.",
    included3Title: "Shoppable frame list (vendor-neutral)",
    included3Body:
      "Exact sizes, with a handful of vendor recommendations at different price points. We don't sell frames and don't take commission — buy from whichever shop you prefer. See our vendor-neutral frame guide for the long version.",
    included4Title: "Revisions included",
    included4Body:
      "Two rounds of revisions are included with every project; additional rounds are available on request. We iterate on size, placement, and frame mix until the composition is yours.",
    included5Title: "Optional follow-up after install",
    included5Body:
      "Send us a photo once it's up. We'll flag anything that's a few centimeters off and tell you whether it's worth re-hanging or living with.",
    includedClosingBefore: "Want to see the kind of frame logic we apply? Read our ",
    includedClosingLink: "vendor-neutral frame guide",
    includedClosingAfter: ".",
    examplesH2: "Walls we've designed",
    examplesIntro:
      "A few example designs our team has produced. Each is a concept built at real-cm scale to show how we approach a room and a brief — they're here to give you a feel for the style, not a portfolio of past clients.",
    example1ImageAlt:
      "Above-couch gallery wall designed for a 240 cm sofa — six frames balanced asymmetrically with two-thirds-of-couch-width sizing",
    example1Eyebrow: "Above-couch · 240 cm sofa",
    example1Title: "Six-piece asymmetric balance",
    example1BodyBefore:
      "Brief: a calm modern composition that respected the two-thirds rule above a wide sofa. We design gallery wall above couch layouts at every couch width from 180–280 cm. Delivered: six frames at three sizes, mixed portrait and landscape, with consistent 5 cm gaps. See more ",
    example1Link: "above-couch gallery walls",
    example1BodyAfter: ".",
    example2ImageAlt:
      "Staircase gallery wall designed along a 14-step rise — frames stepped at 12 cm gaps, scaled to follow the slope",
    example2Eyebrow: "Staircase · 14-step rise",
    example2Title: "Stepped layout that follows the slope",
    example2BodyBefore:
      "Brief: family photos along a tall staircase without crowding the handrail. Delivered: a staircase wall design with frames stepped at 12 cm gaps, parallel to the slope, scaled to keep visual weight even from bottom to top. More on ",
    example2Link: "staircase gallery walls",
    example2BodyAfter: ".",
    example3ImageAlt:
      "Vintage gallery wall designed over a credenza — twelve framed pieces in mixed wood and gold frames, layered for a salon-style feel at centimeter scale",
    example3Eyebrow: "Vintage · over a credenza",
    example3Title: "Twelve-piece salon-style cluster",
    example3BodyBefore:
      "Brief: a warm, lived-in mix of wood and gold frames over a vintage credenza. Delivered: twelve pieces at five sizes, tight 3 cm gaps for the salon feel, anchored slightly left of center. Pairs well with our ",
    example3Link: "gallery wall layout templates",
    example3BodyAfter: ".",
    whyH2: "Why work with us",
    why1Title: "Real-cm scale, every time",
    why1Body:
      "Every layout is rendered at true wall scale, not eyeballed. Composition decisions get made at the actual centimeter the frame will hang at — not at “feels about right” resolution.",
    why2Title: "Vendor-neutral by design",
    why2Body:
      "We don't sell frames and we don't take commission. The shoppable list points at whichever vendor fits your budget and timeline — Framebridge, IKEA, Etsy, your local framer. Your call.",
    why3Title: "We built the open-source tool",
    why3Body:
      "The free gallery wall designer at /app is ours. Thousands of people use it to plan their own walls. The service is what we do for people who'd rather have a designer handle it.",
    why4Title: "Free consult before any commitment",
    why4Body:
      "No card on file, no “starts at $99” anchor. We talk for 20 minutes, look at your wall, and quote based on what your project actually needs. You decide whether to move forward.",
    faqH2: "Frequently asked questions",
    bookH2: "Book your free consult",
    bookIntro:
      "Your free gallery wall consultation runs about 20 minutes, no commitment. We'll ask about your wall, the room, and what you want to feature, then tell you whether we're a fit and roughly what the project would look like. Pick a slot below or message us on WhatsApp — both go straight to the designer.",
    bookCalendarTitle: "Pick a time on Calendar",
    bookCalendarBody:
      "Choose a 20-minute slot that works for you. The link opens our Google Calendar booking page in a new tab — you'll get a confirmation email with a Meet link.",
    bookCalendarCta: "Open Calendar to book",
    bookWhatsAppTitle: "Prefer to message?",
    bookWhatsAppBody:
      "Send us a quick WhatsApp — drop a wall photo, tell us what you're thinking, and we'll reply with times and what we'd need to scope the project. Same designer, same response time.",
    bookWhatsAppCta: "Message on WhatsApp",
    finalH2: "Ready to stop second-guessing your wall?",
    finalIntro:
      "Book the free 20-minute consult or message us on WhatsApp — both surfaces reach the designer directly.",
    finalBookConsult: "Book a free consult",
    finalWhatsApp: "Message on WhatsApp",
    finalLinksBefore: "Or explore on your own — ",
    finalLink1: "free gallery wall designer tool",
    finalLink2: "gallery wall layout templates",
    finalLink3: "how to plan a gallery wall",
  },
  tr: {
    metaTitle: "Galeri Duvarı Tasarım Hizmeti — Tasarımcı Eliyle Özel Düzenler",
    metaDescription:
      "Ücretsiz danışma, odanız için tasarlanmış özel galeri duvarı düzeni. Gerçek cm ölçeği, marka bağımsız çerçeve önerileri, günler içinde teslim. Randevu alın ya da WhatsApp'tan yazın.",
    ogTitle: "Galeri duvarınızı gerçek bir tasarımcı planlasın — ücretsiz danışma alın",
    ogDescription:
      "Deneme yanılmayı bırakın. Duvarınızın fotoğrafını ve ölçülerini gönderin; odanız için tasarlanmış, ölçülü ve gerçek ölçekli bir düzen alın. Ücretsiz 20 dakikalık danışma, kayıt gerektirmez.",
    ogAlt:
      "Bir oturma odası için tasarlanmış özel galeri duvarı düzeni — vintage bir büfenin üstünde, karışık ahşap ve altın çerçevelerle on iki çerçeveli parça, santimetre ölçeğinde tasarlandı",
    serviceName: "Özel Galeri Duvarı Tasarım Hizmeti",
    serviceDescription:
      "Gerçek bir tasarımcı galeri duvarınızı santimetresine kadar planlar. Ücretsiz 20 dakikalık danışma, özel ve gerçek ölçekli düzen, asma kılavuzu PDF'i ve marka bağımsız çerçeve listesi.",
    serviceType: "Galeri Duvarı Tasarım Hizmeti",
    areaServed: "United States",
    audienceType: "Galeri duvarı planlayan ev sahipleri ve kiracılar",
    offerPriceDescription: "Fiyatlandırma ücretsiz danışmadan sonra netleşir.",
    reserveName: "Ücretsiz galeri duvarı tasarım danışması",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbService: "Galeri Duvarı Tasarımı",
    faqs: [
      {
        q: "Galeri duvarı tasarım hizmeti ne kadar tutar?",
        a: "Fiyatlandırma ücretsiz danışmadan sonra paylaşılır. Tutar; duvar boyutuna, çerçeve sayısına ve ne kadar tedarik desteğine ihtiyaç duyduğunuza bağlıdır — sabit bir ücret yerine proje bazında fiyat veririz, böylece yalnızca duvarınızın gerçekten ihtiyaç duyduğu kadarını ödersiniz. Danışmanın kendisi her zaman ücretsizdir ve teklifimizi gönderdikten sonra devam edip etmeyeceğinize siz karar verirsiniz.",
      },
      {
        q: "Danışma gerçekten ücretsiz mi?",
        a: "Evet. 20 dakikalık danışma tamamen ücretsizdir ve sonrasında tasarımı satın alma zorunluluğu yoktur. Bu görüşmeyi; duvarınızı, odanızı ve öne çıkarmak istediğiniz fotoğraf ya da sanatı anlamak için kullanır, ardından gerçekte teslim edeceğimiz işe göre bir teklif göndeririz.",
      },
      {
        q: "Tasarımım ne kadar sürede elime ulaşır?",
        a: "Onaydan sonra 3–5 iş günü içinde. Brifi onayladığınızda ve duvarınızın fotoğrafı ile ölçüleri elimizde olduğunda, tasarımcımız iki düzen seçeneği hazırlar ve bu süre içinde size geri gönderir. Revizyonlar her turda birkaç gün ekler.",
      },
      {
        q: "Çerçeveleri sizden almak zorunda mıyım?",
        a: "Hayır — biz marka bağımsızız. Teslim ettiğimiz alışveriş listesi tam çerçeve boyutlarını belirtir ve farklı fiyat aralıklarında birkaç satıcı önerir; ancak satın almayı doğrudan tercih ettiğiniz mağazadan yaparsınız. Çerçevelere fiyat farkı koymaz, satıştan komisyon almayız.",
      },
      {
        q: "Başlamak için sizden neye ihtiyacınız var?",
        a: "Boş duvarın bir fotoğrafı, duvarın cm ya da inç cinsinden genişliği ve yüksekliği, önünde duran mobilyaların (koltuk, yatak, büfe) ölçüleri ve öne çıkarmak istediğiniz fotoğraflar ya da sanat eserleri. İstediğiniz havayı anlatan kısa bir not da işe yarar — sakin, salon tarzı, vintage, monokrom.",
      },
      {
        q: "Galeri duvarı dışındaki duvarları da tasarlıyor musunuz?",
        a: "Evet. Koltuk üstü galeri duvarları, yatak üstü duvarlar, merdiven duvarları, yemek odası duvarları, koridorlar ve girişler tasarlıyoruz. Çok parçalı bir kompozisyonun yaşadığı her yeri planlayabiliriz. Aynı gerçek ölçekli süreç geçerlidir.",
      },
      {
        q: "Ücretsiz aracı kendim kullanamaz mıyım?",
        a: "Kesinlikle kullanabilirsiniz — ücretsiz galeri duvarı tasarlayıcısı aracımız /app adresinde, tamamen tarayıcınızda ve kayıt gerektirmeden çalışır. Pek çok kişi kendi duvarlarını planlamak için onu kullanır. Bu hizmet ise düzeni kendisi yerine bir tasarımcının yapmasını, sonunda ölçülü bir PDF ve özenle seçilmiş bir çerçeve listesi almak isteyenler içindir.",
      },
      {
        q: "Tasarımı beğenmezsem ne olur?",
        a: "Her projeye iki tur revizyon dahildir, talep üzerine ek turlar da sağlanır. İlk turda iki düzen seçeneği görürsünüz; kompozisyondan memnun kalana dek oradan ilerleyerek düzenler üzerinde çalışırız. Bir çerçeve boyutunu değiştirmek ya da bir parçayı kaydırmak gibi küçük rötuşlar için ekstra ücret almayız.",
      },
    ],
    heroEyebrow: "Galeri duvarı tasarım hizmeti",
    heroH1: "Galeri duvarınızı bir tasarımcı planlasın — santimetresine kadar.",
    heroIntroBefore: "Biz, ",
    heroIntroLink: "ücretsiz galeri duvarı tasarlayıcısı aracının",
    heroIntroAfter:
      " arkasındaki ekibiz. Bu, üst sürümü: duvarınızın fotoğrafını ve ölçülerini bize gönderin, gerçek bir tasarımcı asarken kullanabileceğiniz, ölçülü ve gerçek ölçekli bir düzen PDF'i hazırlasın. Ücretsiz 20 dakikalık danışma; fiyatlandırma duvarınızı gördükten sonra paylaşılır.",
    heroBookConsult: "Ücretsiz danışma al",
    heroWhatsApp: "WhatsApp'tan yaz",
    heroFreeNote: "Konuşmak %100 ücretsiz. Fiyatlandırma duvarınızı gördükten sonra paylaşılır.",
    heroImageAlt:
      "Bir oturma odası için tasarlanmış özel galeri duvarı düzeni — vintage bir büfenin üstünde, karışık ahşap ve altın çerçevelerle on iki çerçeveli parça, santimetre ölçeğinde tasarlandı",
    howH2: "Özel galeri duvarı tasarımı nasıl işler",
    howIntro:
      "“Boş bir duvarım var”dan, asarken kullanabileceğiniz ölçülü ve gerçek ölçekli bir düzene üç adım. Tasarımı ve teklifi görene dek hiçbir taahhüt yok.",
    step1Title: "Bize duvarı anlatın",
    step1Body:
      "Ücretsiz 20 dakikalık danışma için randevu alın ya da WhatsApp'tan yazın. Duvarı, odayı, istediğiniz havayı ve öne çıkarmak istediğiniz fotoğraf ya da sanatı sorarız. Bize bir duvar fotoğrafı ve kabaca ölçüler gönderin — başlamak için bu yeterli.",
    step2Title: "İki düzen hazırlarız",
    step2Body:
      "Tasarımcımız kendi gerçek cm planlayıcımızı kullanarak gerçek ölçekli iki düzen seçeneği hazırlar. Kompozisyonun duvarınızda tam olarak nasıl durduğunu görürsünüz — çerçeve çerçeve, santimetre ve inç cinsinden — marka bağımsız çerçeve önerileriyle. Revizyonlar dahildir.",
    step3Title: "Gönül rahatlığıyla asın",
    step3Body:
      "Düzeni onaylarsınız; biz ölçülü bir asma kılavuzu PDF'i (cm + inç) ve boyutlarla nereden alınacağını içeren alışverişe hazır bir çerçeve listesi teslim ederiz. Bir kez asın; tereddüt yok, sıva-boya tekrarı yok.",
    howBookConsult: "Ücretsiz danışma al",
    includedH2: "Neler dahil",
    includedIntro:
      "Her proje aynı çıktı setiyle teslim edilir. Ek satış yok, kademe yok — teslimat neyse odur.",
    included1Title: "İki özel düzen seçeneği, gerçek ölçekli",
    included1Body:
      "Duvarınız ve fotoğraflarınız için tasarlanmış iki farklı kompozisyon. İkisi de gerçek cm ölçeğinde sunulur; böylece karar vermeden önce galerinin odada tam olarak nasıl durduğunu görürsünüz.",
    included2Title: "Ölçülü asma kılavuzu PDF'i",
    included2Body:
      "Her çerçeve yerleşimi santimetre ve inç cinsinden işaretlenir; zeminden, tavandan ve duvarın önünde duran her mobilyadan referans noktalarıyla. Yazdırın; ona bakarak asın.",
    included3Title: "Alışverişe hazır çerçeve listesi (marka bağımsız)",
    included3Body:
      "Tam boyutlar ve farklı fiyat aralıklarında birkaç satıcı önerisiyle. Çerçeve satmaz, komisyon almayız — tercih ettiğiniz mağazadan alın. Ayrıntılı hali için marka bağımsız çerçeve rehberimize göz atın.",
    included4Title: "Revizyonlar dahil",
    included4Body:
      "Her projeye iki tur revizyon dahildir; talep üzerine ek turlar sağlanır. Kompozisyon tam sizin olana dek boyut, yerleşim ve çerçeve karışımı üzerinde çalışırız.",
    included5Title: "Kurulumdan sonra isteğe bağlı takip",
    included5Body:
      "Asıldığında bize bir fotoğraf gönderin. Birkaç santim şaşmış bir şey varsa işaretler, yeniden asmaya değip değmeyeceğini ya da öylece bırakılabileceğini söyleriz.",
    includedClosingBefore: "Uyguladığımız çerçeve mantığını görmek ister misiniz? ",
    includedClosingLink: "Marka bağımsız çerçeve rehberimizi",
    includedClosingAfter: " okuyun.",
    examplesH2: "Tasarladığımız duvarlar",
    examplesIntro:
      "Ekibimizin ürettiği birkaç örnek tasarım. Her biri, bir odaya ve brife nasıl yaklaştığımızı göstermek için gerçek cm ölçeğinde kurulmuş bir konsepttir — geçmiş müşterilerin portfolyosu değil, üsluba dair bir fikir vermek için buradalar.",
    example1ImageAlt:
      "240 cm'lik bir koltuk için tasarlanmış koltuk üstü galeri duvarı — koltuğun üçte iki genişliğinde ölçülenmiş, asimetrik dengelenen altı çerçeve",
    example1Eyebrow: "Koltuk üstü · 240 cm koltuk",
    example1Title: "Altı parçalı asimetrik denge",
    example1BodyBefore:
      "Brif: geniş bir koltuğun üstünde üçte iki kuralına saygılı, sakin ve modern bir kompozisyon. Koltuk üstü galeri duvarı düzenlerini 180–280 cm arası her koltuk genişliği için tasarlıyoruz. Teslim edilen: üç boyutta altı çerçeve, karışık dikey ve yatay, tutarlı 5 cm boşluklarla. Daha fazla ",
    example1Link: "koltuk üstü galeri duvarı",
    example1BodyAfter: " görün.",
    example2ImageAlt:
      "14 basamaklı bir yükseliş boyunca tasarlanmış merdiven galeri duvarı — 12 cm boşluklarla kademelendirilmiş, eğimi izleyecek şekilde ölçeklenmiş çerçeveler",
    example2Eyebrow: "Merdiven · 14 basamaklı yükseliş",
    example2Title: "Eğimi izleyen kademeli düzen",
    example2BodyBefore:
      "Brif: yüksek bir merdiven boyunca, tırabzanı kalabalıklaştırmadan aile fotoğrafları. Teslim edilen: 12 cm boşluklarla kademelendirilmiş, eğime paralel, alttan üste görsel ağırlığı eşit tutacak şekilde ölçeklenmiş bir merdiven duvarı tasarımı. ",
    example2Link: "Merdiven galeri duvarları",
    example2BodyAfter: " hakkında daha fazlası.",
    example3ImageAlt:
      "Bir büfenin üstünde tasarlanmış vintage galeri duvarı — karışık ahşap ve altın çerçevelerle on iki çerçeveli parça, santimetre ölçeğinde salon tarzı bir his için katmanlandı",
    example3Eyebrow: "Vintage · büfe üstü",
    example3Title: "On iki parçalı salon tarzı küme",
    example3BodyBefore:
      "Brif: vintage bir büfenin üstünde sıcak, yaşanmış bir ahşap ve altın çerçeve karışımı. Teslim edilen: beş boyutta on iki parça, salon hissi için sıkı 3 cm boşluklar, merkezin hafif soluna çapalanmış. ",
    example3Link: "Galeri duvarı düzen şablonlarımızla",
    example3BodyAfter: " iyi gider.",
    whyH2: "Neden bizimle çalışmalısınız",
    why1Title: "Her seferinde gerçek cm ölçeği",
    why1Body:
      "Her düzen, göz kararı değil, gerçek duvar ölçeğinde sunulur. Kompozisyon kararları çerçevenin asılacağı gerçek santimetrede alınır — “yaklaşık doğru gibi” çözünürlüğünde değil.",
    why2Title: "Tasarımı gereği marka bağımsız",
    why2Body:
      "Çerçeve satmaz, komisyon almayız. Alışveriş listesi bütçenize ve takviminize uyan satıcıyı gösterir — Framebridge, IKEA, Etsy, mahallenizdeki çerçeveci. Karar sizin.",
    why3Title: "Açık kaynaklı aracı biz geliştirdik",
    why3Body:
      "/app adresindeki ücretsiz galeri duvarı tasarlayıcısı bize ait. Binlerce kişi kendi duvarlarını planlamak için onu kullanıyor. Bu hizmet ise işi bir tasarımcının üstlenmesini tercih edenler için yaptığımız şey.",
    why4Title: "Herhangi bir taahhütten önce ücretsiz danışma",
    why4Body:
      "Kayıtlı kart yok, “99 dolardan başlayan” çıpası yok. 20 dakika konuşur, duvarınıza bakar ve projenizin gerçekte ihtiyaç duyduğuna göre fiyat veririz. Devam edip etmeyeceğinize siz karar verirsiniz.",
    faqH2: "Sıkça sorulan sorular",
    bookH2: "Ücretsiz danışmanı al",
    bookIntro:
      "Ücretsiz galeri duvarı danışmanız yaklaşık 20 dakika sürer, taahhüt yok. Duvarınızı, odayı ve neyi öne çıkarmak istediğinizi sorar, ardından size uygun olup olmadığımızı ve projenin kabaca nasıl görüneceğini söyleriz. Aşağıdan bir saat seçin ya da WhatsApp'tan yazın — ikisi de doğrudan tasarımcıya gider.",
    bookCalendarTitle: "Calendar'dan bir saat seçin",
    bookCalendarBody:
      "Size uyan 20 dakikalık bir saat dilimi seçin. Bağlantı, Google Calendar randevu sayfamızı yeni bir sekmede açar — Meet bağlantılı bir onay e-postası alırsınız.",
    bookCalendarCta: "Randevu için Calendar'ı aç",
    bookWhatsAppTitle: "Yazmayı mı tercih edersiniz?",
    bookWhatsAppBody:
      "Bize kısa bir WhatsApp atın — bir duvar fotoğrafı bırakın, ne düşündüğünüzü anlatın, biz de uygun saatler ve projeyi kapsamlandırmak için neye ihtiyacımız olduğuyla yanıt verelim. Aynı tasarımcı, aynı yanıt süresi.",
    bookWhatsAppCta: "WhatsApp'tan yaz",
    finalH2: "Duvarınız konusunda tereddüt etmeyi bırakmaya hazır mısınız?",
    finalIntro:
      "Ücretsiz 20 dakikalık danışma için randevu alın ya da WhatsApp'tan yazın — her iki kanal da doğrudan tasarımcıya ulaşır.",
    finalBookConsult: "Ücretsiz danışma al",
    finalWhatsApp: "WhatsApp'tan yaz",
    finalLinksBefore: "Ya da kendi başınıza keşfedin — ",
    finalLink1: "ücretsiz galeri duvarı tasarlayıcısı aracı",
    finalLink2: "galeri duvarı düzen şablonları",
    finalLink3: "galeri duvarı nasıl planlanır",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];
  return {
    // Override the layout's title.template so the SERP shows the full long-tail
    // copy without the brand suffix pushing it past Google's ~60-char clip.
    title: {
      absolute: c.metaTitle,
    },
    description: c.metaDescription,
    alternates: {
      canonical: localePath(locale, PATH),
      languages: hreflangFor(PATH),
    },
    openGraph: {
      title: c.ogTitle,
      description: c.ogDescription,
      url: localePath(locale, PATH),
      type: "website",
      images: [
        {
          url: "/seo/services/vintage.png",
          width: 1672,
          height: 941,
          alt: c.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: c.ogTitle,
      description: c.ogDescription,
      images: ["/seo/services/vintage.png"],
    },
  };
}

export default async function GalleryWallDesignServicePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}${localePath(locale, PATH)}#service`,
        serviceType: c.serviceType,
        name: c.serviceName,
        description: c.serviceDescription,
        provider: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: {
          "@type": "Country",
          name: c.areaServed,
        },
        url: `${SITE_URL}${localePath(locale, PATH)}`,
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          url: CALENDAR_URL,
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            description: c.offerPriceDescription,
          },
        },
        audience: {
          "@type": "Audience",
          audienceType: c.audienceType,
        },
        termsOfService: `${SITE_URL}${localePath(locale, "/terms")}`,
        potentialAction: {
          "@type": "ReserveAction",
          target: CALENDAR_URL,
          result: {
            "@type": "Reservation",
            name: c.reserveName,
          },
        },
      },
      {
        // Two-position breadcrumb only — there is no /services index page yet,
        // so we skip that level rather than point schema at a 404.
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}${localePath(locale, PATH)}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: c.breadcrumbHome,
            item: `${SITE_URL}${localePath(locale, "/")}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: c.breadcrumbService,
            item: `${SITE_URL}${localePath(locale, PATH)}`,
          },
        ],
      },
    ],
  };

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          {/* ---------- Section 1 — Hero ---------- */}
          <section className="relative pt-12 md:pt-20 pb-12 md:pb-16">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 pointer-events-none"
              style={{
                background:
                  "radial-gradient(80% 60% at 50% 0%, rgba(91,95,233,0.08) 0%, rgba(91,95,233,0) 55%)",
              }}
            />
            <div className="max-w-7xl mx-auto px-4 md:px-6 grid gap-10 lg:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center">
              <div>
                <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
                  {c.heroEyebrow}
                </p>
                <h1 className="mt-3 text-[40px] md:text-[56px] lg:text-[64px] font-bold tracking-tight leading-[1.05] text-text">
                  {c.heroH1}
                </h1>
                <p className="mt-5 text-[16px] md:text-[18px] leading-relaxed text-text-muted max-w-xl">
                  {c.heroIntroBefore}
                  <Link
                    href={localePath(locale, "/app")}
                    className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                  >
                    {c.heroIntroLink}
                  </Link>
                  {c.heroIntroAfter}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <TrackedAnchor
                    href={CALENDAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="design_service_book_a_free_consult_click"
                    eventParams={{ cta_location: "hero" }}
                    className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full bg-text hover:bg-text/85 text-bg text-[14px] font-bold transition-colors"
                  >
                    {c.heroBookConsult}
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </TrackedAnchor>
                  <TrackedAnchor
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="design_service_whatsapp_click"
                    eventParams={{ cta_location: "hero" }}
                    className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full border border-border-strong hover:border-text bg-transparent hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                    {c.heroWhatsApp}
                  </TrackedAnchor>
                </div>
                <p className="mt-5 text-[13px] text-text-muted">
                  {c.heroFreeNote}
                </p>
              </div>
              <figure className="rounded-xl overflow-hidden border border-border bg-surface">
                <Image
                  src="/seo/services/vintage.png"
                  alt={c.heroImageAlt}
                  width={1672}
                  height={941}
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="w-full h-auto"
                />
              </figure>
            </div>
          </section>

          {/* ---------- Section 2 — How it works ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border bg-surface">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight max-w-2xl mx-auto">
                {c.howH2}
              </h2>
              <p className="mt-4 text-center text-text-muted max-w-2xl mx-auto leading-relaxed">
                {c.howIntro}
              </p>
              <ol className="mt-12 grid gap-6 md:grid-cols-3">
                <li className="rounded-lg border border-border bg-bg p-7 flex flex-col gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xl font-bold tracking-wider text-text-muted">
                      01
                    </span>
                    <h3 className="text-xl font-bold text-text tracking-tight">
                      {c.step1Title}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {c.step1Body}
                  </p>
                </li>
                <li className="rounded-lg border border-border bg-bg p-7 flex flex-col gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xl font-bold tracking-wider text-text-muted">
                      02
                    </span>
                    <h3 className="text-xl font-bold text-text tracking-tight">
                      {c.step2Title}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {c.step2Body}
                  </p>
                </li>
                <li className="rounded-lg border border-border bg-bg p-7 flex flex-col gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xl font-bold tracking-wider text-text-muted">
                      03
                    </span>
                    <h3 className="text-xl font-bold text-text tracking-tight">
                      {c.step3Title}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {c.step3Body}
                  </p>
                </li>
              </ol>
              <div className="mt-10 flex justify-center">
                <a
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-[40px] px-6 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                >
                  {c.howBookConsult}
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
            </div>
          </section>

          {/* ---------- Section 3 — What's included ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border">
            <div className="max-w-3xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                {c.includedH2}
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed">
                {c.includedIntro}
              </p>
              <ul className="mt-8 divide-y divide-border border-y border-border">
                <IncludedRow title={c.included1Title} body={c.included1Body} />
                <IncludedRow title={c.included2Title} body={c.included2Body} />
                <IncludedRow title={c.included3Title} body={c.included3Body} />
                <IncludedRow title={c.included4Title} body={c.included4Body} />
                <IncludedRow title={c.included5Title} body={c.included5Body} />
              </ul>
              <p className="mt-8 text-text-muted leading-relaxed">
                {c.includedClosingBefore}
                <Link
                  href={localePath(locale, "/guides/gallery-wall-frames")}
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.includedClosingLink}
                </Link>
                {c.includedClosingAfter}
              </p>
            </div>
          </section>

          {/* ---------- Section 4 — Examples ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border bg-surface">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                {c.examplesH2}
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed max-w-2xl">
                {c.examplesIntro}
              </p>
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article className="rounded-xl border border-border bg-bg overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] bg-surface">
                    <Image
                      src="/seo/services/above-couch.png"
                      alt={c.example1ImageAlt}
                      width={1672}
                      height={941}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
                      {c.example1Eyebrow}
                    </p>
                    <h3 className="text-[17px] font-bold text-text tracking-tight leading-snug">
                      {c.example1Title}
                    </h3>
                    <p className="text-[13px] text-text-muted leading-relaxed">
                      {c.example1BodyBefore}
                      <Link
                        href={localePath(locale, "/ideas/gallery-wall-above-couch")}
                        className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                      >
                        {c.example1Link}
                      </Link>
                      {c.example1BodyAfter}
                    </p>
                  </div>
                </article>
                <article className="rounded-xl border border-border bg-bg overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] bg-surface">
                    <Image
                      src="/seo/services/staircase-wall-design.png"
                      alt={c.example2ImageAlt}
                      width={1672}
                      height={941}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
                      {c.example2Eyebrow}
                    </p>
                    <h3 className="text-[17px] font-bold text-text tracking-tight leading-snug">
                      {c.example2Title}
                    </h3>
                    <p className="text-[13px] text-text-muted leading-relaxed">
                      {c.example2BodyBefore}
                      <Link
                        href={localePath(locale, "/ideas/staircase-gallery-wall")}
                        className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                      >
                        {c.example2Link}
                      </Link>
                      {c.example2BodyAfter}
                    </p>
                  </div>
                </article>
                <article className="rounded-xl border border-border bg-bg overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] bg-surface">
                    <Image
                      src="/seo/services/vintage.png"
                      alt={c.example3ImageAlt}
                      width={1672}
                      height={941}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
                      {c.example3Eyebrow}
                    </p>
                    <h3 className="text-[17px] font-bold text-text tracking-tight leading-snug">
                      {c.example3Title}
                    </h3>
                    <p className="text-[13px] text-text-muted leading-relaxed">
                      {c.example3BodyBefore}
                      <Link
                        href={localePath(locale, "/templates/gallery-wall-layouts")}
                        className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                      >
                        {c.example3Link}
                      </Link>
                      {c.example3BodyAfter}
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* ---------- Section 5 — Why us ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight max-w-2xl">
                {c.whyH2}
              </h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <WhyCard title={c.why1Title} body={c.why1Body} />
                <WhyCard title={c.why2Title} body={c.why2Body} />
                <WhyCard title={c.why3Title} body={c.why3Body} />
                <WhyCard title={c.why4Title} body={c.why4Body} />
              </div>
            </div>
          </section>

          {/* ---------- Section 6 — FAQ ---------- */}
          <section className="py-[44px] md:py-[68px] border-t border-border bg-surface">
            <div className="max-w-3xl mx-auto px-4 md:px-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                {c.faqH2}
              </h2>
              <dl className="mt-8 divide-y divide-border border-y border-border">
                {c.faqs.map((item) => (
                  <div key={item.q} className="py-6">
                    <dt className="text-[16px] md:text-[17px] font-bold text-text leading-snug">
                      {item.q}
                    </dt>
                    <dd className="mt-3 text-[15px] leading-relaxed text-text/85">
                      {item.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* ---------- Section 7 — Booking surface ---------- */}
          <section
            id="book"
            className="py-[48px] md:py-[80px] border-t border-border"
          >
            <div className="max-w-6xl mx-auto px-4 md:px-6">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text leading-tight">
                  {c.bookH2}
                </h2>
                <p className="mt-4 text-text-muted leading-relaxed">
                  {c.bookIntro}
                </p>
              </div>
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                <article className="rounded-2xl border border-border bg-surface p-8 md:p-10 flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center h-10 w-10 rounded-md bg-text/5 text-text shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M3 9h18M8 3v4M16 3v4" />
                      </svg>
                    </span>
                    <h3 className="text-2xl font-bold text-text tracking-tight">
                      {c.bookCalendarTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {c.bookCalendarBody}
                  </p>
                  <a
                    href={CALENDAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 h-[48px] px-7 rounded-full bg-text hover:bg-text/85 text-bg text-[14px] font-bold transition-colors"
                  >
                    {c.bookCalendarCta}
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </a>
                </article>
                <article className="rounded-2xl border border-border bg-surface p-8 md:p-10 flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span className="grid place-items-center h-10 w-10 rounded-md bg-text/5 text-text shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                      </svg>
                    </span>
                    <h3 className="text-2xl font-bold text-text tracking-tight">
                      {c.bookWhatsAppTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {c.bookWhatsAppBody}
                  </p>
                  <TrackedAnchor
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="design_service_whatsapp_click"
                    eventParams={{ cta_location: "section_7" }}
                    className="mt-auto inline-flex items-center justify-center gap-2 h-[48px] px-7 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                  >
                    {c.bookWhatsAppCta}
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </TrackedAnchor>
                </article>
              </div>
            </div>
          </section>

          {/* ---------- Section 8 — Final CTA + link bank ---------- */}
          <section className="py-[48px] md:py-[80px] border-t border-border bg-surface">
            <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight text-text">
                {c.finalH2}
              </h2>
              <p className="mt-4 text-base text-text-muted">
                {c.finalIntro}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 items-center justify-center">
                <TrackedAnchor
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="design_service_book_a_free_consult_click"
                  eventParams={{ cta_location: "final_cta" }}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full bg-text hover:bg-text/85 text-bg text-[14px] font-bold transition-colors"
                >
                  {c.finalBookConsult}
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </TrackedAnchor>
                <TrackedAnchor
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  eventName="design_service_whatsapp_click"
                  eventParams={{ cta_location: "final_cta" }}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-7 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-[14px] font-semibold transition-colors"
                >
                  {c.finalWhatsApp}
                </TrackedAnchor>
              </div>
              <p className="mt-10 text-[14px] text-text-muted leading-relaxed">
                {c.finalLinksBefore}
                <Link
                  href={localePath(locale, "/app")}
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.finalLink1}
                </Link>
                ,{" "}
                <Link
                  href={localePath(locale, "/templates/gallery-wall-layouts")}
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.finalLink2}
                </Link>
                ,{" "}
                <Link
                  href={localePath(locale, "/guides/how-to-plan-a-gallery-wall")}
                  className="font-semibold text-text underline decoration-text-muted/40 underline-offset-4 hover:decoration-text"
                >
                  {c.finalLink3}
                </Link>
                .
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

function IncludedRow({ title, body }: { title: string; body: string }) {
  return (
    <li className="py-5 flex gap-4">
      <span className="mt-0.5 grid place-items-center h-6 w-6 rounded-full border border-border-strong text-text shrink-0">
        <svg
          viewBox="0 0 16 16"
          className="h-3 w-3"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8.5l3.5 3L13 5" />
        </svg>
      </span>
      <div>
        <p className="text-[16px] font-bold text-text leading-snug">{title}</p>
        <p className="mt-1.5 text-[14px] leading-relaxed text-text/85">
          {body}
        </p>
      </div>
    </li>
  );
}

function WhyCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-xl border border-border bg-surface p-7 flex flex-col gap-3">
      <h3 className="text-[18px] font-bold text-text tracking-tight leading-snug">
        {title}
      </h3>
      <p className="text-[14px] text-text-muted leading-relaxed">{body}</p>
    </article>
  );
}
