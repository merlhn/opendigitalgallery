import type { Metadata } from "next";
import Link from "next/link";
import { WallProvider } from "@/lib/store";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/seo/Breadcrumb";
import { isLocale, localePath, hreflangFor, type Locale } from "@/lib/i18n";

const PATH = "/templates/gallery-wall-layouts";
const PUBLISHED = "2026-05-07";
const SITE_URL = "https://opendigitalgallery.com";

type TemplateCopy = {
  name: string;
  category: string;
  summary: string;
  detail: string;
  spans: string;
  bestFor: string;
};

// Stable slug list — drives the SVG asset path, anchor id, and designer
// deep-link. Order here is the render/numbering order.
const TEMPLATE_SLUGS = [
  "tight-grid-2x3",
  "tight-grid-3x3",
  "salon-style",
  "asymmetric-anchor",
  "spotlight",
  "horizontal-triptych",
  "two-line-stagger",
  "single-line-ascending",
] as const;

type TemplateSlug = (typeof TEMPLATE_SLUGS)[number];

const TEMPLATE_COPY: Record<Locale, Record<TemplateSlug, TemplateCopy>> = {
  en: {
    "tight-grid-2x3": {
      name: "Tight grid (2 × 3)",
      category: "Grid",
      summary:
        "Six identical frames in two rows of three, equal spacing on every gap.",
      detail:
        "The safest first gallery wall. Use 30 × 40 cm frames with 5 cm gaps for a composition spanning ~95 × 80 cm — sized for a 200–220 cm sofa or queen headboard. Pull all six prints from a single subject family (botanicals, photography, abstract) for maximum calm.",
      spans: "~95 × 80 cm · 6 frames · 5 cm gaps",
      bestFor: "First gallery wall · modern living rooms · over a couch",
    },
    "tight-grid-3x3": {
      name: "Tight grid (3 × 3)",
      category: "Grid",
      summary:
        "Nine identical frames in three rows of three, equal spacing throughout.",
      detail:
        "Reads architectural, almost wallpaper-grade in its discipline. Best in entryways and over wide consoles where the wall can carry a square composition. 28 × 36 cm frames with 4 cm gaps span roughly 92 × 124 cm.",
      spans: "~92 × 124 cm · 9 frames · 4 cm gaps",
      bestFor: "Entryways · wide consoles · square wall sections",
    },
    "salon-style": {
      name: "Salon-style cluster",
      category: "Cluster",
      summary: "One anchor with 6–8 mixed-size pieces packed at tight spacing.",
      detail:
        "The maximalist composition. One 50 × 70 cm anchor surrounded by 3 medium and 3 small pieces at 3 cm spacing. Asymmetric anchor placement is deliberate — perfect symmetry kills the salon feel. Best in vintage rooms or spaces with strong visual character.",
      spans: "~150 × 130 cm · 7–9 frames · 3 cm gaps",
      bestFor: "Vintage rooms · maximalist spaces · over a chesterfield",
    },
    "asymmetric-anchor": {
      name: "Asymmetric anchor",
      category: "Asymmetric",
      summary:
        "One large anchor offset to one side, smaller satellites stacked on the other.",
      detail:
        "Reads dynamic, intentional, and works in awkward bays. One 60 × 80 cm anchor 15–20 cm off-center, three 30 × 40 cm satellites stacked vertically beside it. Anchor's vertical center sits at gallery eye level (165–180 cm from floor).",
      spans: "~135 × 100 cm · 4 frames · 5 cm gaps",
      bestFor: "Off-center sofas · narrow walls · doorway-adjacent compositions",
    },
    spotlight: {
      name: "Spotlight",
      category: "Single",
      summary:
        "One oversized statement piece with deliberate negative space around it.",
      detail:
        "The cheapest layout if the piece carries weight. A 100 × 140 cm anchor centered over the dominant furniture with breathing room on both sides. Best for strong photography, abstracts, or vintage posters. Hangs 30 cm above couch back.",
      spans: "100 × 140 cm · 1 piece · n/a",
      bestFor: "Statement art · minimalist rooms · low-effort high-impact",
    },
    "horizontal-triptych": {
      name: "Horizontal triptych",
      category: "Triptych",
      summary:
        "Three landscape-oriented prints in a single row, equal spacing.",
      detail:
        "The calmest option. Three 40 × 30 cm landscape prints with 5 cm gaps span ~140 cm. Echoes the horizontal line of a sofa or console below. Reads almost architectural — a frieze of art rather than a gallery.",
      spans: "~140 × 30 cm · 3 frames · 5 cm gaps",
      bestFor: "Above wide sofas · long consoles · narrow horizontal walls",
    },
    "two-line-stagger": {
      name: "Two-line stagger (staircase)",
      category: "Staircase",
      summary:
        "Two parallel lines of frames climbing the staircase slope, offset vertically.",
      detail:
        "For taller staircase walls. A primary line of 40 × 50 cm frames climbs the slope; a parallel secondary line of 25 × 35 cm frames sits 30 cm above, also climbing. Both lines stay parallel — same slope ratio as the stairs themselves.",
      spans: "Spans the staircase · 8–12 frames · 35 cm horizontal between centers",
      bestFor: "Staircases with tall walls · high ceilings · two-story landings",
    },
    "single-line-ascending": {
      name: "Single-line ascending (staircase)",
      category: "Staircase",
      summary:
        "One line of frames climbing the staircase slope at consistent center spacing.",
      detail:
        "The simplest staircase composition. Six 28 × 36 cm portraits, all identical, climbing the slope at 35 cm horizontal spacing between centers. Each frame center sits 145 cm above its own tread. Reads almost like a printed handrail.",
      spans: "Spans the staircase · 6 frames · 35 cm horizontal between centers",
      bestFor: "Staircases · ascending photo series · single-artist hangs",
    },
  },
  tr: {
    "tight-grid-2x3": {
      name: "Sıkı ızgara (2 × 3)",
      category: "Izgara",
      summary:
        "Üçerli iki sırada altı özdeş çerçeve, her boşlukta eşit aralık.",
      detail:
        "En güvenli ilk galeri duvarı. 30 × 40 cm çerçeveleri 5 cm boşluklarla kullanın; yaklaşık 95 × 80 cm yer kaplayan bir kompozisyon elde edersiniz — 200–220 cm'lik bir koltuk ya da çift kişilik yatak başlığı için ölçülenmiştir. En sakin sonuç için altı baskının hepsini tek bir konu ailesinden seçin (botanik, fotoğraf, soyut).",
      spans: "~95 × 80 cm · 6 çerçeve · 5 cm boşluk",
      bestFor: "İlk galeri duvarı · modern oturma odaları · koltuk üstü",
    },
    "tight-grid-3x3": {
      name: "Sıkı ızgara (3 × 3)",
      category: "Izgara",
      summary: "Üçerli üç sırada dokuz özdeş çerçeve, baştan sona eşit aralık.",
      detail:
        "Mimari, neredeyse duvar kâğıdı disiplininde okunur. Duvarın kare bir kompozisyonu taşıyabildiği girişlerde ve geniş konsolların üstünde en iyisidir. 28 × 36 cm çerçeveler 4 cm boşluklarla yaklaşık 92 × 124 cm yer kaplar.",
      spans: "~92 × 124 cm · 9 çerçeve · 4 cm boşluk",
      bestFor: "Girişler · geniş konsollar · kare duvar bölümleri",
    },
    "salon-style": {
      name: "Salon tarzı küme",
      category: "Küme",
      summary:
        "Bir çapa parça ile sıkı aralıklarla yerleştirilmiş 6–8 karışık boyutlu parça.",
      detail:
        "Maksimalist kompozisyon. 50 × 70 cm'lik tek bir çapayı 3 orta ve 3 küçük parça 3 cm aralıkla çevreler. Çapanın asimetrik yerleşimi bilinçlidir — kusursuz simetri salon hissini öldürür. Vintage odalarda ya da güçlü görsel karaktere sahip mekânlarda en iyisidir.",
      spans: "~150 × 130 cm · 7–9 çerçeve · 3 cm boşluk",
      bestFor: "Vintage odalar · maksimalist mekânlar · chesterfield üstü",
    },
    "asymmetric-anchor": {
      name: "Asimetrik çapa",
      category: "Asimetrik",
      summary:
        "Bir yana kaydırılmış büyük bir çapa, diğer yanda üst üste dizilmiş küçük uydular.",
      detail:
        "Dinamik, kasıtlı okunur ve zorlu nişlerde işe yarar. 60 × 80 cm'lik bir çapa merkezden 15–20 cm kaymış, yanında dikey olarak üst üste dizilmiş üç adet 30 × 40 cm uydu. Çapanın dikey merkezi galeri göz hizasında durur (yerden 165–180 cm).",
      spans: "~135 × 100 cm · 4 çerçeve · 5 cm boşluk",
      bestFor: "Merkezden kaymış koltuklar · dar duvarlar · kapı yanı kompozisyonlar",
    },
    spotlight: {
      name: "Tek odak",
      category: "Tekli",
      summary:
        "Etrafında bilinçli bir boşlukla duran, abartılı tek bir iddialı parça.",
      detail:
        "Parça yeterince güçlüyse en ucuz düzen budur. Baskın mobilyanın üstüne ortalanmış, iki yanında nefes alma payı bırakılmış 100 × 140 cm'lik bir çapa. Güçlü fotoğraflar, soyutlar ya da vintage posterler için en iyisidir. Koltuk sırtının 30 cm üstüne asılır.",
      spans: "100 × 140 cm · 1 parça · yok",
      bestFor: "İddialı sanat · minimalist odalar · az emekle yüksek etki",
    },
    "horizontal-triptych": {
      name: "Yatay üçleme",
      category: "Üçleme",
      summary: "Tek sırada, eşit aralıklı, yatay yönlü üç baskı.",
      detail:
        "En sakin seçenek. 5 cm boşluklu üç adet 40 × 30 cm yatay baskı yaklaşık 140 cm yer kaplar. Altındaki koltuğun ya da konsolun yatay çizgisini yankılar. Neredeyse mimari okunur — galeriden çok bir sanat frizi gibidir.",
      spans: "~140 × 30 cm · 3 çerçeve · 5 cm boşluk",
      bestFor: "Geniş koltuk üstü · uzun konsollar · dar yatay duvarlar",
    },
    "two-line-stagger": {
      name: "Çift hatlı kaydırma (merdiven)",
      category: "Merdiven",
      summary:
        "Merdiven eğimini tırmanan, dikeyde kaydırılmış iki paralel çerçeve hattı.",
      detail:
        "Daha yüksek merdiven duvarları için. 40 × 50 cm çerçevelerden oluşan birincil hat eğimi tırmanır; 25 × 35 cm çerçevelerden oluşan paralel ikincil hat ise 30 cm üstte, yine tırmanarak durur. İki hat da paralel kalır — merdivenlerin kendisiyle aynı eğim oranında.",
      spans: "Merdiven boyunca · 8–12 çerçeve · merkezler arası 35 cm yatay",
      bestFor: "Yüksek duvarlı merdivenler · yüksek tavanlar · iki katlı sahanlıklar",
    },
    "single-line-ascending": {
      name: "Tek hatlı yükseliş (merdiven)",
      category: "Merdiven",
      summary:
        "Merdiven eğimini tutarlı merkez aralığıyla tırmanan tek bir çerçeve hattı.",
      detail:
        "En basit merdiven kompozisyonu. Hepsi özdeş altı adet 28 × 36 cm dikey baskı, merkezler arası 35 cm yatay aralıkla eğimi tırmanır. Her çerçevenin merkezi, kendi basamağının 145 cm üstünde durur. Neredeyse basılı bir tırabzan gibi okunur.",
      spans: "Merdiven boyunca · 6 çerçeve · merkezler arası 35 cm yatay",
      bestFor: "Merdivenler · yükselen fotoğraf serileri · tek sanatçı asımları",
    },
  },
};

const CONTENT: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    ogDescription: string;
    itemListName: string;
    itemListDescription: string;
    breadcrumbHome: string;
    breadcrumbTemplates: string;
    breadcrumbCurrent: string;
    eyebrow: string;
    h1: string;
    byline: string;
    intro: string;
    mockHeading: string;
    mockBody: string;
    mockCta: string;
    pickHeading: string;
    pickIntro: string;
    pickItem1Label: string;
    pickItem1Body: string;
    pickItem2Label: string;
    pickItem2Body: string;
    pickItem3Label: string;
    pickItem3Body: string;
    pickClosing: string;
    serviceEyebrow: string;
    serviceHeading: string;
    serviceBody: string;
    serviceCta: string;
    keepHeading: string;
    relatedGuideEyebrow: string;
    relatedGuideTitle: string;
    relatedFramesEyebrow: string;
    relatedFramesTitle: string;
    relatedCouchEyebrow: string;
    relatedCouchTitle: string;
    publishedLine: (date: string) => string;
    spansLabel: string;
    bestForLabel: string;
    cardCta: string;
  }
> = {
  en: {
    metaTitle: "Gallery wall layouts — 8 templates you can copy",
    metaDescription:
      "Eight gallery wall layout templates with sizing and spacing specs — grids, salon-style, asymmetric, spotlights, triptychs, staircase.",
    ogDescription:
      "Eight gallery wall layout templates with sizing and spacing specs.",
    itemListName: "Gallery wall layouts",
    itemListDescription:
      "Eight gallery wall layout templates with sizing and spacing specs, covering grids, salon-style clusters, asymmetric anchors, spotlights, triptychs, and staircase variants.",
    breadcrumbHome: "Home",
    breadcrumbTemplates: "Templates",
    breadcrumbCurrent: "Gallery wall layouts",
    eyebrow: "Gallery wall templates",
    h1: "Gallery wall layouts — 8 templates you can copy.",
    byline: "By Ömer İlhan · Updated May 7, 2026 · 6 min read",
    intro:
      "Eight layouts that solve more gallery wall compositions than the rest combined. Each one is sized to specific furniture and wall conditions, with spacing and frame dimensions you can copy directly. Open any template in the designer to mock it up at real scale before you commit to nails. Pick the one whose shape matches your wall and the dominant furniture below it.",
    mockHeading: "Mock the layout before you commit.",
    mockBody:
      "The free gallery wall designer previews every template at real wall-scale centimeters in your browser. Set the wall dimensions, drop in your prints, and adjust frame and mat width per piece. No signup, runs entirely in your browser.",
    mockCta: "Open the gallery wall designer",
    pickHeading: "Picking the right template",
    pickIntro:
      "The template that works best on your wall is determined more by what sits below the wall than by personal taste. Three quick filters:",
    pickItem1Label: "Above a sofa or console:",
    pickItem1Body:
      "tight grid, asymmetric anchor, horizontal triptych, or spotlight. Width should sit at roughly two-thirds of the furniture below.",
    pickItem2Label: "On a tall standalone wall:",
    pickItem2Body:
      "tight grid 3×3 or salon-style cluster. The composition fills more vertical space and reads as a focal element in its own right.",
    pickItem3Label: "Climbing a staircase:",
    pickItem3Body:
      "single-line ascending or two-line stagger. Both follow the slope, not horizontal lines, and avoid the stair-stepped frame anti-pattern.",
    pickClosing:
      "If you're unsure, default to the tight grid (2×3). It's the safest first gallery wall and the easiest to evolve into something more complex later.",
    serviceEyebrow: "Custom design service",
    serviceHeading: "Want a designer to adapt a template to your wall?",
    serviceBody:
      "Pick the template you like; we re-scale it to your wall in centimeters, swap pieces to match your prints, and deliver a measured hanging-guide PDF with the frame list.",
    serviceCta: "See the design service",
    keepHeading: "Keep planning",
    relatedGuideEyebrow: "Full guide",
    relatedGuideTitle: "How to plan a gallery wall — start to finish",
    relatedFramesEyebrow: "Frames guide",
    relatedFramesTitle: "Sizes, mat depth, mixing, and a buying guide",
    relatedCouchEyebrow: "Above the couch",
    relatedCouchTitle: "Sizing, spacing, and 5 layouts that work",
    publishedLine: (date) => `Published ${date}. Updated ${date}.`,
    spansLabel: "Spans",
    bestForLabel: "Best for",
    cardCta: "Try this layout in the designer",
  },
  tr: {
    metaTitle: "Galeri duvarı düzenleri — kopyalayabileceğin 8 şablon",
    metaDescription:
      "Ölçü ve aralık bilgileriyle sekiz galeri duvarı düzen şablonu — ızgaralar, salon tarzı, asimetrik, tek odak, üçlemeler, merdiven.",
    ogDescription: "Ölçü ve aralık bilgileriyle sekiz galeri duvarı düzen şablonu.",
    itemListName: "Galeri duvarı düzenleri",
    itemListDescription:
      "Izgaralar, salon tarzı kümeler, asimetrik çapalar, tek odaklar, üçlemeler ve merdiven çeşitlemelerini kapsayan, ölçü ve aralık bilgileriyle sekiz galeri duvarı düzen şablonu.",
    breadcrumbHome: "Ana Sayfa",
    breadcrumbTemplates: "Şablonlar",
    breadcrumbCurrent: "Galeri duvarı düzenleri",
    eyebrow: "Galeri duvarı şablonları",
    h1: "Galeri duvarı düzenleri — kopyalayabileceğin 8 şablon.",
    byline: "Ömer İlhan tarafından · 7 Mayıs 2026 güncellendi · 6 dk okuma",
    intro:
      "Geri kalan tüm düzenlerin toplamından daha fazla galeri duvarı kompozisyonunu çözen sekiz düzen. Her biri belirli mobilya ve duvar koşullarına göre ölçülenmiştir; aralıkları ve çerçeve boyutlarını doğrudan kopyalayabilirsiniz. Çiviye karar vermeden önce herhangi bir şablonu tasarlayıcıda açıp gerçek ölçekte deneyin. Duvarınızın ve altındaki baskın mobilyanın biçimine uyan düzeni seçin.",
    mockHeading: "Karar vermeden önce düzeni dene.",
    mockBody:
      "Ücretsiz galeri duvarı tasarlayıcısı her şablonu tarayıcınızda gerçek duvar ölçeğinde, santimetre cinsinden önizler. Duvar boyutlarını ayarlayın, baskılarınızı bırakın ve her parça için çerçeve ile paspartu genişliğini ayarlayın. Kayıt gerektirmez, tamamen tarayıcınızda çalışır.",
    mockCta: "Galeri duvarı tasarlayıcısını aç",
    pickHeading: "Doğru şablonu seçmek",
    pickIntro:
      "Duvarınızda en iyi sonucu veren şablonu, kişisel zevkten çok duvarın altında ne olduğu belirler. Üç hızlı filtre:",
    pickItem1Label: "Koltuğun ya da konsolun üstünde:",
    pickItem1Body:
      "sıkı ızgara, asimetrik çapa, yatay üçleme ya da tek odak. Genişlik, altındaki mobilyanın kabaca üçte ikisi kadar olmalı.",
    pickItem2Label: "Tek başına yüksek bir duvarda:",
    pickItem2Body:
      "sıkı ızgara 3×3 ya da salon tarzı küme. Kompozisyon daha fazla dikey alanı doldurur ve kendi başına bir odak öğesi olarak okunur.",
    pickItem3Label: "Merdiveni tırmanırken:",
    pickItem3Body:
      "tek hatlı yükseliş ya da çift hatlı kaydırma. İkisi de yatay çizgileri değil eğimi izler ve basamaklı çerçeve hatasından kaçınır.",
    pickClosing:
      "Emin değilseniz sıkı ızgaraya (2×3) yönelin. En güvenli ilk galeri duvarıdır ve ileride daha karmaşık bir şeye dönüştürmesi en kolay olanıdır.",
    serviceEyebrow: "Özel tasarım hizmeti",
    serviceHeading: "Bir tasarımcının şablonu duvarına uyarlamasını ister misin?",
    serviceBody:
      "Beğendiğiniz şablonu seçin; biz onu santimetre cinsinden duvarınıza yeniden ölçeklendirir, parçaları baskılarınıza göre değiştirir ve çerçeve listesiyle birlikte ölçülü bir asma kılavuzu PDF'i teslim ederiz.",
    serviceCta: "Tasarım hizmetini incele",
    keepHeading: "Planlamaya devam et",
    relatedGuideEyebrow: "Tam rehber",
    relatedGuideTitle: "Galeri duvarı baştan sona nasıl planlanır",
    relatedFramesEyebrow: "Çerçeve rehberi",
    relatedFramesTitle: "Boyutlar, paspartu derinliği, karışım ve satın alma rehberi",
    relatedCouchEyebrow: "Koltuk üstü",
    relatedCouchTitle: "Boyutlandırma, aralık ve işe yarayan 5 düzen",
    publishedLine: (date) => `${date} tarihinde yayımlandı. ${date} tarihinde güncellendi.`,
    spansLabel: "Yer kaplar",
    bestForLabel: "İdeal kullanım",
    cardCta: "Bu düzeni tasarlayıcıda dene",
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
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: {
      canonical: localePath(locale, PATH),
      languages: hreflangFor(PATH),
    },
    openGraph: {
      title: c.metaTitle,
      description: c.ogDescription,
      url: localePath(locale, PATH),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: c.metaTitle,
      description: c.ogDescription,
    },
  };
}

export default async function TemplatesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const c = CONTENT[locale];
  const copy = TEMPLATE_COPY[locale];

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: c.itemListName,
    description: c.itemListDescription,
    numberOfItems: TEMPLATE_SLUGS.length,
    itemListElement: TEMPLATE_SLUGS.map((slug, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: copy[slug].name,
      description: copy[slug].summary,
      url: `${SITE_URL}${localePath(locale, PATH)}#${slug}`,
    })),
  };

  const breadcrumbItems = [
    { name: c.breadcrumbHome, href: localePath(locale, "/") },
    { name: c.breadcrumbTemplates, href: localePath(locale, PATH) },
    { name: c.breadcrumbCurrent },
  ];

  return (
    <WallProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="min-h-screen w-full bg-bg text-text overflow-x-clip flex flex-col">
        <SiteHeader />
        <main className="flex-1 w-full">
          <article className="max-w-6xl w-full mx-auto px-4 md:px-6 py-12 md:py-20">
            <Breadcrumb items={breadcrumbItems} />

            <p className="mt-8 text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
              {c.eyebrow}
            </p>
            <h1 className="mt-2 text-[36px] md:text-[48px] font-bold leading-[1.05] tracking-tight">
              {c.h1}
            </h1>
            <p className="mt-4 text-text-muted text-[13px]">{c.byline}</p>

            <p className="mt-8 max-w-3xl text-[16px] md:text-[17px] leading-relaxed text-text/90">
              {c.intro}
            </p>

            <section className="mt-12 grid gap-5 md:gap-6 md:grid-cols-2">
              {TEMPLATE_SLUGS.map((slug, idx) => (
                <TemplateCard
                  key={slug}
                  slug={slug}
                  template={copy[slug]}
                  number={String(idx + 1).padStart(2, "0")}
                  locale={locale}
                  spansLabel={c.spansLabel}
                  bestForLabel={c.bestForLabel}
                  ctaLabel={c.cardCta}
                />
              ))}
            </section>

            <section className="mt-16 rounded-xl border border-border bg-surface p-8 md:p-10">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.mockHeading}
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed max-w-2xl">
                {c.mockBody}
              </p>
              <Link
                href={localePath(locale, "/")}
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full bg-text hover:bg-text/85 text-bg text-sm font-bold transition-colors"
              >
                {c.mockCta}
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
              </Link>
            </section>

            <section className="mt-16 max-w-3xl">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.pickHeading}
              </h2>
              <div className="mt-4 text-[15px] md:text-[16px] leading-relaxed text-text/90">
                <p>{c.pickIntro}</p>
                <ul className="mt-3 list-disc pl-5 space-y-2">
                  <li>
                    <strong className="font-semibold text-text">
                      {c.pickItem1Label}
                    </strong>{" "}
                    {c.pickItem1Body}
                  </li>
                  <li>
                    <strong className="font-semibold text-text">
                      {c.pickItem2Label}
                    </strong>{" "}
                    {c.pickItem2Body}
                  </li>
                  <li>
                    <strong className="font-semibold text-text">
                      {c.pickItem3Label}
                    </strong>{" "}
                    {c.pickItem3Body}
                  </li>
                </ul>
                <p className="mt-3">{c.pickClosing}</p>
              </div>
            </section>

            <section className="mt-12 rounded-xl border border-border bg-surface p-8 md:p-10">
              <p className="text-[12px] uppercase tracking-[0.18em] font-bold text-text-muted">
                {c.serviceEyebrow}
              </p>
              <h2 className="mt-3 text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.serviceHeading}
              </h2>
              <p className="mt-3 text-text-muted leading-relaxed">
                {c.serviceBody}
              </p>
              <Link
                href={localePath(locale, "/services/gallery-wall-design")}
                className="mt-6 inline-flex items-center gap-2 h-[36px] px-6 rounded-full border border-border-strong hover:border-text bg-bg hover:bg-surface text-text text-sm font-bold transition-colors"
              >
                {c.serviceCta}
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
              </Link>
            </section>

            <section className="mt-16">
              <h2 className="text-[22px] md:text-[26px] font-bold tracking-tight leading-tight">
                {c.keepHeading}
              </h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-3">
                <RelatedLink
                  href={localePath(locale, "/guides/how-to-plan-a-gallery-wall")}
                  eyebrow={c.relatedGuideEyebrow}
                  title={c.relatedGuideTitle}
                />
                <RelatedLink
                  href={localePath(locale, "/guides/gallery-wall-frames")}
                  eyebrow={c.relatedFramesEyebrow}
                  title={c.relatedFramesTitle}
                />
                <RelatedLink
                  href={localePath(locale, "/ideas/gallery-wall-above-couch")}
                  eyebrow={c.relatedCouchEyebrow}
                  title={c.relatedCouchTitle}
                />
              </ul>
            </section>

            <p className="mt-12 text-[12px] text-text-muted">
              {c.publishedLine(PUBLISHED)}
            </p>
          </article>
        </main>
        <Footer />
      </div>
    </WallProvider>
  );
}

function TemplateCard({
  slug,
  template,
  number,
  locale,
  spansLabel,
  bestForLabel,
  ctaLabel,
}: {
  slug: TemplateSlug;
  template: TemplateCopy;
  number: string;
  locale: Locale;
  spansLabel: string;
  bestForLabel: string;
  ctaLabel: string;
}) {
  return (
    <article
      id={slug}
      className="rounded-lg border border-border bg-surface p-6 flex flex-col"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/seo/layouts/${slug}.svg`}
        alt={`${template.name} — schematic of frame positions and sizes on a 400 × 250 cm wall`}
        width={400}
        height={250}
        className="w-full h-auto rounded border border-border bg-bg mb-5"
      />
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[13px] font-bold tracking-wider text-text-muted">
          {number}
        </span>
        <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
          {template.category}
        </p>
      </div>
      <h2 className="mt-2 text-[20px] md:text-[22px] font-bold tracking-tight leading-tight text-text">
        {template.name}
      </h2>
      <p className="mt-2 text-[14px] font-semibold text-text leading-snug">
        {template.summary}
      </p>
      <p className="mt-3 text-[14px] leading-relaxed text-text/80">
        {template.detail}
      </p>
      <dl className="mt-4 space-y-1.5 text-[12px] text-text-muted">
        <div className="flex items-baseline gap-2">
          <dt className="shrink-0 font-bold uppercase tracking-[0.12em]">
            {spansLabel}
          </dt>
          <dd className="text-text/80">{template.spans}</dd>
        </div>
        <div className="flex items-baseline gap-2">
          <dt className="shrink-0 font-bold uppercase tracking-[0.12em]">
            {bestForLabel}
          </dt>
          <dd className="text-text/80">{template.bestFor}</dd>
        </div>
      </dl>
      <Link
        href={localePath(locale, `/?template=${slug}#tool`)}
        className="mt-5 inline-flex items-center gap-2 h-[32px] px-5 rounded-full bg-text hover:bg-text/85 text-bg text-[12px] font-bold transition-colors self-start"
      >
        {ctaLabel}
        <svg
          viewBox="0 0 16 16"
          className="h-3 w-3"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </Link>
    </article>
  );
}

function RelatedLink({
  href,
  eyebrow,
  title,
}: {
  href: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="block h-full rounded-lg border border-border bg-bg p-5 hover:border-text transition-colors"
      >
        <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-text-muted">
          {eyebrow}
        </p>
        <p className="mt-2 text-[15px] font-bold text-text leading-snug">
          {title}
        </p>
      </Link>
    </li>
  );
}
