// Poster catalog — drives the /posters listing and /posters/[slug] detail
// pages. Each entry corresponds to a folder under public/posters/{slug}/
// containing these variants:
//   tile.jpg  ~600 × 900   ~150 KB  listing thumbnail
//   hero.jpg  ~1600 × 2400 ~1.4 MB  large image (footer band, wall
//                                    designer, structured data)
//   hero-<w>.avif / .webp            product-page poster, pre-built at
//                                    HERO_WIDTHS by `npm run image-variants`
//   og.jpg    1200 × 630   ~280 KB  social share card (Facebook /
//                                    Twitter / LinkedIn / Slack)
// The master print-resolution PNG lives in /Poster/ at the repo root
// (gitignored) and never ships.

import type { Locale } from "@/lib/i18n";
import { HERO_WIDTHS } from "@/lib/posterVariants";

type PosterSize = {
  widthCm: number;
  heightCm: number;
  label: string;
};

// Localizable copy for a poster — the four editorial fields that get
// translated. The top-level Poster fields hold the English original;
// each poster also carries a `tr` block of the same shape. `localizedPoster`
// below resolves these per locale (falling back to English).
export type PosterText = {
  title: string;
  description: string;
  tileCaption: string;
  alt: string;
};

// Dominant-colour buckets used by the /posters colour filter. "white" and
// "black" are kept distinct (the catalog has both ink-on-white and dark
// sheets); "neutral" = cream / beige / warm off-white grounds. A poster
// carries its genuinely dominant colours, hand-tagged in POSTER_COLORS below.
export type PosterColor =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "purple"
  | "pink"
  | "white"
  | "neutral"
  | "black";

// Single primary category per poster — drives the /posters/c/[category] pages
// and the "same category" recommendations on the detail page. Slugs stay in
// English for both locales (matching the /tr/posters route convention); the
// display names are translated via i18n (see CATEGORY_NAME_KEY in lib/collections).
// Image-file version per poster. Bump a poster's number whenever its
// tile/hero/og files are regenerated: the URL changes (?v=N), so browsers,
// the Next image optimizer and Vercel's CDN fetch the new files instead of
// serving stale copies for hours. Each version in use must also be allowed
// in next.config.ts (images.localPatterns).
const POSTER_IMAGE_VERSION: Record<string, number> = {
  // Regenerated Dec 2026 after removing a baked-in white edge.
  "tennis-match-by-the-sea": 2,
};

export function posterImage(slug: string, kind: "tile" | "hero" | "og"): string {
  const v = POSTER_IMAGE_VERSION[slug];
  return `/posters/${slug}/${kind}.jpg${v ? `?v=${v}` : ""}`;
}

/**
 * srcset of the pre-built product-page poster files in one format
 * (hero-<w>.avif / .webp, see lib/posterVariants). They are plain static
 * files, so no visitor waits for the image optimizer.
 */
export function posterHeroSrcSet(slug: string, format: "avif" | "webp"): string {
  const v = POSTER_IMAGE_VERSION[slug];
  return HERO_WIDTHS.map((w) => `/posters/${slug}/hero-${w}.${format}${v ? `?v=${v}` : ""} ${w}w`).join(", ");
}

export function posterHeroFile(slug: string, width: (typeof HERO_WIDTHS)[number], format: "avif" | "webp"): string {
  const v = POSTER_IMAGE_VERSION[slug];
  return `/posters/${slug}/hero-${width}.${format}${v ? `?v=${v}` : ""}`;
}

export type PosterCategory =
  | "film-posters"
  | "music"
  | "sports"
  | "cities-travel"
  | "abstract-art"
  | "typography"
  | "culture"
  | "illustration";

export type Poster = {
  slug: string;
  title: string;
  // Short editorial blurb, used on the detail page intro and as the
  // shared description in metadata + JSON-LD.
  description: string;
  // One-sentence tile caption — shorter than `description`, surfaces
  // on the listing grid below the thumbnail.
  tileCaption: string;
  // Print sizes offered, derived from digitalPixels at module load by
  // `sizesForPixels` below. Largest first.
  sizes: PosterSize[];
  // Native pixel dimensions of the digital master delivered to digital-
  // licence buyers. Surfaced on the customizer when the Digital type is
  // selected so the buyer sees exactly what they're getting.
  digitalPixels: { width: number; height: number };
  // Alt text reused for tile and hero <img>. Keep informative.
  alt: string;
  // Dominant colours of the printed sheet — drives the listing colour filter.
  // Resolved from POSTER_COLORS by slug at module load.
  colors: PosterColor[];
  // Primary category — resolved from POSTER_CATEGORY by slug at module load.
  category: PosterCategory;
  // Turkish translation of the four localizable fields. Resolved by
  // `localizedPoster(poster, "tr")`; proper nouns (film/festival/artist
  // names, years, places) are deliberately kept as-is.
  tr: PosterText;
};

// Canonical print sets per source aspect ratio. Each set lists the cm
// sizes that match the aspect exactly, largest first. The picker below
// matches a source's aspect against these and falls back to the closest.
const PRINT_SIZE_SETS: Array<{ aspect: number; sizes: PosterSize[] }> = [
  // 2:3 portrait — film posters and PDF rasters; the largest part of the
  // catalog. 60 × 90, 40 × 60, 20 × 30 are the standard 2:3 cm sizes.
  {
    aspect: 2 / 3,
    sizes: [
      { widthCm: 60, heightCm: 90, label: "60 × 90 cm" },
      { widthCm: 40, heightCm: 60, label: "40 × 60 cm" },
      { widthCm: 20, heightCm: 30, label: "20 × 30 cm" },
    ],
  },
  // 5:7 portrait — vintage event posters and film reissues. 50 × 70 is
  // the canonical large size; 30 × 42 and 20 × 28 keep the same ratio.
  {
    aspect: 5 / 7,
    sizes: [
      { widthCm: 50, heightCm: 70, label: "50 × 70 cm" },
      { widthCm: 30, heightCm: 42, label: "30 × 42 cm" },
      { widthCm: 20, heightCm: 28, label: "20 × 28 cm" },
    ],
  },
  // 4:5 portrait — squarer posters like Vintage Pool Day. 60 × 75 is
  // the largest typical 4:5 frame; 40 × 50 and 24 × 30 step down.
  {
    aspect: 4 / 5,
    sizes: [
      { widthCm: 60, heightCm: 75, label: "60 × 75 cm" },
      { widthCm: 40, heightCm: 50, label: "40 × 50 cm" },
      { widthCm: 24, heightCm: 30, label: "24 × 30 cm" },
    ],
  },
  // 3:2 landscape — wide film posters like Jour de Fête.
  {
    aspect: 3 / 2,
    sizes: [
      { widthCm: 90, heightCm: 60, label: "90 × 60 cm" },
      { widthCm: 60, heightCm: 40, label: "60 × 40 cm" },
      { widthCm: 30, heightCm: 20, label: "30 × 20 cm" },
    ],
  },
];

// Minimum print DPI we'll surface. 100 DPI is the floor for posters
// viewed from typical room distance (1–2 m). Any cm size that would
// fall below this on the longest dimension gets filtered out.
const MIN_PRINT_DPI = 100;
const CM_PER_INCH = 2.54;

// sizesForPixels — pick the size set whose aspect ratio is closest to
// the source, then drop any size that would print below MIN_PRINT_DPI
// given the source's longest pixel dimension. Returns the resolved
// list, largest first.
function sizesForPixels(pixels: { width: number; height: number }): PosterSize[] {
  const sourceAspect = pixels.width / pixels.height;
  const closest = PRINT_SIZE_SETS.reduce((best, set) =>
    Math.abs(set.aspect - sourceAspect) < Math.abs(best.aspect - sourceAspect)
      ? set
      : best,
  );
  // Convert the longest pixel dimension to the largest printable cm
  // length at MIN_PRINT_DPI and compare it with each size's longest side
  // (height for portrait sets, width for the landscape one).
  const maxLongCm = (Math.max(pixels.width, pixels.height) * CM_PER_INCH) / MIN_PRINT_DPI;
  return closest.sizes.filter((s) => Math.max(s.widthCm, s.heightCm) <= maxLongCm);
}

type PosterDef = Omit<Poster, "sizes" | "colors" | "category">;

const POSTER_DEFS: PosterDef[] = [
  {
    slug: "winter-people",
    title: "Winter People",
    description:
      "An aerial view of twenty-odd skiers and snowboarders scattered across a fresh-powder slope, painted in warm vintage tones against a soft white ground. The matte texture of the snow and the long late-afternoon shadows turn the print into a piece of quiet narrative — every figure on its own line, every line about to cross another's.",
    tileCaption: "Aerial ski slope · warm vintage palette",
    digitalPixels: { width: 7056, height: 10560 },
    alt:
      "Aerial view of around twenty skiers and snowboarders descending a fresh-powder slope; figures wear warm vintage-toned jackets — red, yellow, orange, mustard, green — casting long soft shadows across the matte-textured snow.",
    tr: {
      title: "Winter People",
      description:
        "Taze pudra karla kaplı bir yamaca dağılmış yirmi kadar kayakçı ve snowboardçunun, yumuşak beyaz bir zemin üzerine sıcak vintage tonlarıyla resmedilmiş kuş bakışı görünümü. Karın mat dokusu ve öğleden sonranın uzun gölgeleri baskıyı sessiz bir anlatıya dönüştürür — her figür kendi çizgisinde, her çizgi bir başkasınınkiyle kesişmek üzere.",
      tileCaption: "Kuş bakışı kayak yamacı · sıcak vintage palet",
      alt:
        "Taze pudra karla kaplı bir yamaçtan inen yirmi kadar kayakçı ve snowboardçunun kuş bakışı görünümü; figürler sıcak vintage tonlarda — kırmızı, sarı, turuncu, hardal, yeşil — montlar giymiş, mat dokulu karın üzerine uzun ve yumuşak gölgeler düşürüyor.",
    },
  },
  {
    slug: "summer-people",
    title: "Summer People",
    description:
      "An aerial view of fifteen surfers strung along a single breaking wave, painted in deep cobalt and turquoise impasto that catches every brush mark. Wetsuited figures wait, paddle, and drop in along a clean diagonal of white water — the summer counterpart to Winter People, the same quiet narrative now staged on the surface of the sea instead of fresh-powder snow.",
    tileCaption: "Aerial surf break · cobalt & turquoise impasto",
    digitalPixels: { width: 7056, height: 10560 },
    alt:
      "Aerial view of around fifteen surfers in wetsuits scattered along a single breaking ocean wave; deep cobalt and turquoise water painted in textured impasto strokes, with a clean white-water line running diagonally across the composition.",
    tr: {
      title: "Summer People",
      description:
        "Kırılan tek bir dalga boyunca dizilmiş on beş sörfçünün, her fırça izini yakalayan koyu kobalt ve turkuaz impasto dokuyla resmedilmiş kuş bakışı görünümü. Wetsuit giymiş figürler, köpüklü suyun tertemiz diyagonali boyunca bekliyor, kürek çekiyor ve dalgaya giriyor — Winter People'ın yaz karşılığı; aynı sessiz anlatı bu kez taze pudra kar yerine denizin yüzeyinde sahneleniyor.",
      tileCaption: "Kuş bakışı sörf dalgası · kobalt ve turkuaz impasto",
      alt:
        "Kırılan tek bir okyanus dalgası boyunca dağılmış, wetsuit giymiş on beş kadar sörfçünün kuş bakışı görünümü; dokulu impasto fırça darbeleriyle resmedilmiş koyu kobalt ve turkuaz su, kompozisyonu diyagonal olarak kesen tertemiz bir köpük çizgisiyle birlikte.",
    },
  },
  {
    slug: "vintage-pool-day",
    title: "Vintage Pool Day",
    description:
      "A bird's-eye view of a modernist seaside villa, its colonnaded white wing sitting on a strip of cut green lawn that curves around a kidney pool. Four bathers float and lean at the water's edge while two small boats drift across the deep cobalt bay beyond. Flat color blocks and crisp shadows give the scene the pared-back, mid-century calm of a vintage travel poster.",
    tileCaption: "Modernist poolside villa · mid-century travel-poster palette",
    digitalPixels: { width: 7680, height: 9600 },
    alt:
      "Bird's-eye view of a modernist white villa with a kidney-shaped pool on a strip of green lawn beside a deep cobalt sea; four bathers swim and stand around the pool, sun loungers sit on the grass, and two small boats drift on the water beyond.",
    tr: {
      title: "Vintage Pool Day",
      description:
        "Sütunlu beyaz kanadı, böbrek biçimli bir havuzun çevresinde kıvrılan biçilmiş yeşil çim şeridinin üzerinde yükselen modernist bir sahil villasının kuş bakışı görünümü. Dört yüzücü suyun kenarında süzülüp uzanırken, arkadaki koyu kobalt körfezde iki küçük tekne sürükleniyor. Düz renk blokları ve keskin gölgeler, sahneye bir vintage seyahat afişinin sade, mid-century dinginliğini katıyor.",
      tileCaption: "Modernist havuz başı villası · mid-century seyahat afişi paleti",
      alt:
        "Koyu kobalt bir denizin yanında, yeşil çim şeridi üzerinde böbrek biçimli havuzu olan modernist beyaz bir villanın kuş bakışı görünümü; havuzun çevresinde dört yüzücü yüzüp duruyor, çimde şezlonglar var ve ilerideki suda iki küçük tekne sürükleniyor.",
    },
  },
  {
    slug: "anatomy-of-a-fall",
    title: "Anatomy of a Fall",
    description:
      "A graphic-design poster for Justine Triet's Anatomy of a Fall (2023), winner of the Palme d'Or at Cannes and Best Original Screenplay at the Academy Awards. The film stars Sandra Hüller as a German writer put on trial in the French Alps after her husband is found dead in the snow below their isolated chalet — a forensic, patient courtroom drama about a marriage reconstructed from the witness stand.",
    tileCaption: "Justine Triet · 2023 · Palme d'Or",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Isometric pen-and-ink illustration of a wood-and-glass A-frame chalet cut open like an architectural section, set on a snowed clearing in a bare-tree forest; a small figure stands beside a red shape on the ground in front of the cabin.",
    tr: {
      title: "Anatomy of a Fall",
      description:
        "Justine Triet'in, Cannes'da Altın Palmiye ve Akademi Ödülleri'nde En İyi Özgün Senaryo ödüllerini kazanan Anatomy of a Fall (2023) filmi için bir grafik tasarım afişi. Filmde Sandra Hüller, ücra bir dağ evinin altındaki karda ölü bulunan kocasının ardından Fransız Alpleri'nde yargılanan Alman bir yazarı canlandırıyor — tanık kürsüsünden yeniden kurulan bir evliliğe dair sabırlı, adli bir mahkeme dramı.",
      tileCaption: "Justine Triet · 2023 · Altın Palmiye",
      alt:
        "Çıplak ağaçlı bir ormandaki karlı açıklığa yerleştirilmiş, mimari bir kesit gibi açılmış ahşap ve cam üçgen çatılı bir dağ evinin izometrik mürekkep çizimi; kulübenin önünde, yerdeki kırmızı bir şeklin yanında küçük bir figür duruyor.",
    },
  },
  {
    slug: "brubeck-and-basie",
    title: "Brubeck & Basie",
    description:
      "Milton Glaser's concert poster for a single legendary night at Lincoln Center's Philharmonic Hall — the Dave Brubeck Quartet and the Count Basie Orchestra sharing one bill on October 18th, 1962. Two giants of post-war American jazz on the same programme, printed by K&F Productions and sold at the door for $3.50 to $5.50.",
    tileCaption: "Milton Glaser · Lincoln Center, 1962",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Concert poster with two black silhouetted profiles facing each other, set into flat red and blue rectangular fields that read as the letter B; bold serif title above and a Lincoln Center date and price list along the bottom edge.",
    tr: {
      title: "Brubeck & Basie",
      description:
        "Milton Glaser'ın, Lincoln Center'ın Philharmonic Hall'ündeki tek bir efsanevi gece için tasarladığı konser afişi — 18 Ekim 1962'de Dave Brubeck Quartet ile Count Basie Orchestra aynı sahneyi paylaşıyordu. Savaş sonrası Amerikan caz dünyasının iki devi aynı programda; K&F Productions tarafından basılmış ve kapıda 3,50 ila 5,50 dolardan satılmıştı.",
      tileCaption: "Milton Glaser · Lincoln Center, 1962",
      alt:
        "Birbirine dönük iki siyah profil silüetinin, B harfi gibi okunan düz kırmızı ve mavi dikdörtgen alanlara yerleştirildiği konser afişi; üstte kalın serifli başlık, alt kenar boyunca bir Lincoln Center tarihi ve fiyat listesi yer alıyor.",
    },
  },
  {
    slug: "chicago-jazz-festival",
    title: "Chicago Jazz Fest",
    description:
      "Poster for the 1998 edition of the Chicago Jazz Festival — the city's long-running free outdoor festival held in Millennium and Grant Park every Labor Day weekend. Founded in 1979 by the Chicago Department of Cultural Affairs, it's one of the oldest municipally-run jazz events in the United States and a public fixture of the Chicago summer.",
    tileCaption: "Chicago Jazz Festival · 1998 edition",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Festival poster of a golden saxophone in black outline floating across a collage of cobalt, green, red, mustard, and black cut-paper shapes; \"Chicago\" and \"Jazz Fest International 1998\" lettering frames the composition top and bottom.",
    tr: {
      title: "Chicago Jazz Fest",
      description:
        "Chicago Jazz Festival'ın 1998 baskısı için afiş — kentin her İşçi Bayramı hafta sonu Millennium ve Grant Park'ta düzenlenen, uzun soluklu ve ücretsiz açık hava festivali. 1979'da Chicago Kültür İşleri Dairesi tarafından kurulan festival, Amerika Birleşik Devletleri'nin belediye eliyle yürütülen en eski caz etkinliklerinden biri ve Chicago yazının değişmez bir parçası.",
      tileCaption: "Chicago Jazz Festival · 1998 baskısı",
      alt:
        "Kobalt, yeşil, kırmızı, hardal ve siyah kesme kâğıt şekillerinden oluşan bir kolajın üzerinde süzülen, siyah konturlu altın rengi bir saksofonun yer aldığı festival afişi; \"Chicago\" ve \"Jazz Fest International 1998\" yazıları kompozisyonu üstten ve alttan çerçeveliyor.",
    },
  },
  {
    slug: "climax",
    title: "Climax",
    description:
      "Cannes Quinzaine poster for Gaspar Noé's Climax (2018), a single-night descent in which a French dance troupe's post-rehearsal sangria has been laced with LSD. Premiered at Cannes Directors' Fortnight where it won the Art Cinema Award; choreographed by Nina McNeely and shot largely in unbroken takes by Benoît Debie.",
    tileCaption: "Gaspar Noé · 2018 · Cannes Quinzaine",
    digitalPixels: { width: 4488, height: 6280 },
    alt:
      "Film poster with a nightclub crowd reaching and dancing under coloured stage light, washed in blues and reds; a hand in the foreground holds up a clear bowl of dark red punch, and a woman in a yellow dress stands centred among the figures.",
    tr: {
      title: "Climax",
      description:
        "Gaspar Noé'nin Climax (2018) filmi için Cannes Quinzaine afişi; Fransız bir dans topluluğunun prova sonrası sangriasının LSD ile zehirlendiği tek bir gecelik çöküşü anlatıyor. Filmin dünya prömiyeri Cannes Yönetmenlerin On Beş Günü'nde yapıldı ve Art Cinema Ödülü'nü kazandı; koreografisi Nina McNeely'e ait, büyük ölçüde kesintisiz çekimlerle Benoît Debie tarafından görüntülendi.",
      tileCaption: "Gaspar Noé · 2018 · Cannes Quinzaine",
      alt:
        "Renkli sahne ışığı altında uzanıp dans eden bir gece kulübü kalabalığının, mavi ve kırmızıya boğulmuş halde resmedildiği film afişi; ön plandaki bir el koyu kırmızı punç dolu şeffaf bir kâseyi yukarı kaldırıyor, figürlerin ortasında sarı elbiseli bir kadın duruyor.",
    },
  },
  {
    slug: "fukushima-mon-amour",
    title: "Fukushima, Mon Amour",
    description:
      "A commemorative print for 11 March 2011 — the Tōhoku earthquake, the tsunami that followed, and the meltdown at the Fukushima Daiichi nuclear plant. The title borrows from Alain Resnais's Hiroshima, Mon Amour (1959), tying one Japanese catastrophe to another through a single red sun bleeding into the sea.",
    tileCaption: "11.3.11 · Tōhoku commemoration",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Minimalist poster on a white ground with a flat red half-disc above a thin blue waterline and a column of red ink billowing down into the water below, distorting a small pale rectangle of script.",
    tr: {
      title: "Fukushima, Mon Amour",
      description:
        "11 Mart 2011 için bir anma baskısı — Tōhoku depremi, ardından gelen tsunami ve Fukushima Daiichi nükleer santralindeki erime. Başlık, Alain Resnais'nin Hiroshima, Mon Amour (1959) filminden ödünç alınarak, denize sızan tek bir kırmızı güneş aracılığıyla bir Japon felaketini bir diğerine bağlıyor.",
      tileCaption: "11.3.11 · Tōhoku anması",
      alt:
        "Beyaz zemin üzerinde, ince mavi bir su çizgisinin üstündeki düz kırmızı yarım disk ve aşağıdaki suya doğru savrulan, soluk küçük bir yazı dikdörtgenini bozan kırmızı bir mürekkep sütununun yer aldığı minimalist afiş.",
    },
  },
  {
    slug: "gloria",
    title: "Gloria",
    description:
      "Spanish-market poster for John Cassavetes's Gloria (1980), starring Gena Rowlands as a Bronx ex-mob girlfriend turned reluctant guardian of a small boy who's seen too much. Winner of the Golden Lion at the Venice Film Festival in 1980 — printed for the Spanish release by Sueva Films under the Columbia banner.",
    tileCaption: "John Cassavetes · 1980 · Venice Golden Lion",
    digitalPixels: { width: 4286, height: 6000 },
    alt:
      "Vintage film poster with a woman in a long dark trench coat holding a revolver, flanked by ghosted grey duplicates of herself with arms outstretched and guns raised; white background, with a red brushed logotype at the lower centre.",
    tr: {
      title: "Gloria",
      description:
        "John Cassavetes'in Gloria (1980) filminin İspanya pazarı için afişi; Gena Rowlands, fazlasını görmüş küçük bir çocuğun gönülsüz koruyucusuna dönüşen, eski bir Bronx mafya sevgilisini canlandırıyor. Film 1980'de Venedik Film Festivali'nde Altın Aslan'ı kazandı — İspanya gösterimi için Columbia çatısı altında Sueva Films tarafından basıldı.",
      tileCaption: "John Cassavetes · 1980 · Venedik Altın Aslan",
      alt:
        "Uzun, koyu renk bir trençkot giymiş, elinde tabanca tutan bir kadının yer aldığı vintage film afişi; iki yanında, kolları açık ve silahları havada kendisinin gri hayalet kopyaları duruyor; beyaz arka plan ve alt ortada kırmızı fırça darbeli bir logo.",
    },
  },
  {
    slug: "joan-miro-granollers",
    title: "Homage to Miró",
    description:
      "Joan Miró's own 1971 poster for the 1ª Muestra Internacional de Arte: Homenaje a Joan Miró — an international group show held in the painter's honour in Granollers, Catalonia, from 15 May to 15 September 1971. Drawn and signed by Miró himself in the language of his late ink-and-primary-colour paintings.",
    tileCaption: "Joan Miró · Granollers, 1971",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Vintage gallery poster with loose, gestural black ink strokes, a blue cloud-shape, scattered red and yellow dots, and a yellow disc arranged across a warm cream ground; red sans-serif title text stacks at the top left.",
    tr: {
      title: "Homage to Miró",
      description:
        "Joan Miró'nun, 1ª Muestra Internacional de Arte: Homenaje a Joan Miró için 1971'de kendi elinden çıkan afişi — Katalonya'nın Granollers kentinde, 15 Mayıs–15 Eylül 1971 tarihleri arasında ressamın onuruna düzenlenen uluslararası bir karma sergi. Miró tarafından, geç dönem mürekkep ve ana renk resimlerinin diliyle çizilip imzalandı.",
      tileCaption: "Joan Miró · Granollers, 1971",
      alt:
        "Sıcak krem rengi bir zemine yayılmış serbest, jestsel siyah mürekkep darbeleri, mavi bir bulut biçimi, dağınık kırmızı ve sarı noktalar ve sarı bir diskten oluşan vintage galeri afişi; kırmızı sans-serif başlık metni sol üstte üst üste diziliyor.",
    },
  },
  {
    slug: "jules-and-jim",
    title: "Jules and Jim",
    description:
      "Reissue poster for François Truffaut's Jules et Jim (1962), starring Jeanne Moreau as Catherine — the woman two friends, an Austrian and a Frenchman, love across thirty years and a world war. Adapted from Henri-Pierre Roché's autobiographical novel; a cornerstone of the French New Wave and the film that made Moreau's smile a generational image.",
    tileCaption: "François Truffaut · 1962 · French New Wave",
    digitalPixels: { width: 5632, height: 7886 },
    alt:
      "Film poster of a red-haired woman laughing with head thrown back against a textured teal-green background; loose white hand-lettered title sits at her shoulder, with a small farmhouse on the lower left and two tiny figures on the lower right.",
    tr: {
      title: "Jules and Jim",
      description:
        "François Truffaut'nun Jules et Jim (1962) filminin yeniden gösterim afişi; Jeanne Moreau, biri Avusturyalı diğeri Fransız iki arkadaşın otuz yıl ve bir dünya savaşı boyunca sevdiği kadın Catherine'i canlandırıyor. Henri-Pierre Roché'nin otobiyografik romanından uyarlanan film, Fransız Yeni Dalgası'nın köşe taşlarından biri ve Moreau'nun gülümsemesini bir kuşağın imgesine dönüştüren yapım.",
      tileCaption: "François Truffaut · 1962 · Fransız Yeni Dalgası",
      alt:
        "Dokulu deniz mavisi-yeşil bir arka plan önünde başını geriye atıp gülen kızıl saçlı bir kadının yer aldığı film afişi; omzunun yanında serbest, beyaz el yazısıyla başlık, sol altta küçük bir çiftlik evi ve sağ altta iki minik figür var.",
    },
  },
  {
    slug: "lavventura",
    title: "L'Avventura",
    description:
      "Italian-market poster for Michelangelo Antonioni's L'Avventura (1960), starring Monica Vitti — a film about a woman who disappears on a Sicilian island and the lovers who, looking for her, gradually stop looking. Jury Prize at Cannes 1960 and the opening of Antonioni's modernist trilogy of alienation.",
    tileCaption: "Michelangelo Antonioni · 1960 · Cannes Jury Prize",
    digitalPixels: { width: 5000, height: 7000 },
    alt:
      "Film poster centred on a nineteenth-century-style oil painting of a stormy sea breaking white against dark coastal rocks; calm flat-colour bands of cast type at top and a clean lower title block frame the painting.",
    tr: {
      title: "L'Avventura",
      description:
        "Michelangelo Antonioni'nin L'Avventura (1960) filminin İtalya pazarı için afişi; başrolde Monica Vitti var — bir Sicilya adasında kaybolan bir kadını ve onu ararken giderek aramayı bırakan sevgilileri anlatıyor. 1960 Cannes'da Jüri Ödülü'nü kazandı ve Antonioni'nin modernist yabancılaşma üçlemesinin açılışı oldu.",
      tileCaption: "Michelangelo Antonioni · 1960 · Cannes Jüri Ödülü",
      alt:
        "On dokuzuncu yüzyıl üslubunda, koyu kıyı kayalıklarına çarparak beyaz beyaz kırılan fırtınalı bir denizi resmeden yağlı boya tablonun merkeze alındığı film afişi; üstte dingin düz renk şeritleri halinde dökme yazı, altta tabloyu çerçeveleyen sade bir başlık bloğu yer alıyor.",
    },
  },
  {
    slug: "londeners",
    title: "Londoners",
    description:
      "A commemorative print of the HMT Empire Windrush arriving at Tilbury Docks on 22 June 1948 — the morning hundreds of Caribbean passengers stepped off the gangway and began the postwar transformation of British cultural life. The Windrush generation, and the country it would help make, take their name from this ship.",
    tileCaption: "Empire Windrush · 22 June 1948",
    digitalPixels: { width: 5500, height: 7701 },
    alt:
      "Flat-colour illustration of the Empire Windrush ship at dock with a Union Jack on the gangway; in the foreground, a crowd of newly arrived passengers in coats and hats walks toward the viewer, including a girl in a star-printed dress and a man in a red coat with a small dog.",
    tr: {
      title: "Londoners",
      description:
        "HMT Empire Windrush'ın 22 Haziran 1948'de Tilbury Limanı'na varışını anan bir baskı — yüzlerce Karayipli yolcunun iskeleden indiği ve savaş sonrası Britanya kültür hayatının dönüşümünü başlattığı sabah. Windrush kuşağı ve onun şekillenmesine katkıda bulunduğu ülke, adını bu gemiden alıyor.",
      tileCaption: "Empire Windrush · 22 Haziran 1948",
      alt:
        "İskele halatında bir Birleşik Krallık bayrağı asılı, limana yanaşmış Empire Windrush gemisinin düz renk illüstrasyonu; ön planda paltolu ve şapkalı, yeni gelmiş bir yolcu kalabalığı izleyiciye doğru yürüyor; aralarında yıldız desenli elbiseli bir kız ve yanında küçük bir köpek olan kırmızı paltolu bir adam var.",
    },
  },
  {
    slug: "london-olympics",
    title: "London Olympics",
    description:
      "Graphic poster for the 2012 Summer Olympics, the Games of the XXX Olympiad — held in London from 27 July to 12 August 2012. The third time the city had hosted the modern Games (after 1908 and 1948), centred on the new Olympic Stadium in Stratford and the East London regeneration that came with it.",
    tileCaption: "London 2012 · Games of the XXX Olympiad",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Minimalist poster of an athletics track from a high angle; long orange lane lines curve from the lower right around the top of the page with a single small runner taking the bend at the back, against a white ground and a thin crowd band at the horizon.",
    tr: {
      title: "London Olympics",
      description:
        "2012 Yaz Olimpiyatları, yani XXX. Olimpiyat Oyunları için grafik bir afiş — Londra'da 27 Temmuz–12 Ağustos 2012 tarihleri arasında düzenlendi. Kentin modern Oyunlara üçüncü kez ev sahipliği yapışı (1908 ve 1948'in ardından); merkezinde Stratford'daki yeni Olimpiyat Stadyumu ve onunla gelen Doğu Londra dönüşümü vardı.",
      tileCaption: "Londra 2012 · XXX. Olimpiyat Oyunları",
      alt:
        "Yüksek açıdan görülen bir atletizm pistinin yer aldığı minimalist afiş; uzun turuncu kulvar çizgileri sağ alttan sayfanın üst kısmına doğru kıvrılıyor, arkadaki virajı alan tek bir küçük koşucuyla birlikte; beyaz zemin ve ufukta ince bir seyirci şeridi var.",
    },
  },
  {
    slug: "madrid-1982",
    title: "España '82",
    description:
      "A commemorative poster for the 1982 FIFA World Cup, held across Spain from 13 June to 11 July — the first tournament to expand to 24 teams and the one that crowned Italy world champions for the third time after Paolo Rossi's hat-trick against Brazil and a 3–1 final against West Germany at the Bernabéu in Madrid.",
    tileCaption: "FIFA World Cup · Spain 1982",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "World-cup poster with a figure in a wide black cape and flat cap seen from behind against a saturated yellow background, with \"Madrid 1982\" hand-brushed in red across the cape; a thin black footer runs along the bottom edge.",
    tr: {
      title: "España '82",
      description:
        "13 Haziran–11 Temmuz arasında İspanya genelinde düzenlenen 1982 FIFA Dünya Kupası için bir anma afişi — turnuvanın 24 takıma genişletildiği ilk yıl ve Paolo Rossi'nin Brezilya'ya attığı hat-trick ile Madrid'deki Bernabéu'da Batı Almanya'yı 3-1 yenen finalin ardından İtalya'yı üçüncü kez dünya şampiyonu yapan edisyon.",
      tileCaption: "FIFA Dünya Kupası · İspanya 1982",
      alt:
        "Doygun sarı bir arka plan önünde, geniş siyah bir pelerin ve kasket giymiş, arkadan görülen bir figürün yer aldığı Dünya Kupası afişi; pelerinin üzerine kırmızıyla, fırçayla \"Madrid 1982\" yazılmış; alt kenar boyunca ince bir siyah şerit uzanıyor.",
    },
  },
  {
    slug: "max-bill",
    title: "Max Bill",
    description:
      "Exhibition poster for max bill — bilder, grafik, plastiken at Galerie Lesz & Co., Augsburg, running 26 November 1983 to 5 January 1984 — a retrospective marking the Swiss artist's 75th birthday. Bauhaus-trained pioneer of Concrete Art, sculptor, industrial designer, and co-founder of the Hochschule für Gestaltung Ulm.",
    tileCaption: "Galerie Lesz, Augsburg · 75th-birthday retrospective",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Exhibition poster with a square grid of interlaced ribbons in primary red, blue, green, and yellow weaving over and under each other on a warm off-white ground; hand-lettered title sits above and gallery details handwritten below.",
    tr: {
      title: "Max Bill",
      description:
        "Augsburg'daki Galerie Lesz & Co.'da, 26 Kasım 1983–5 Ocak 1984 tarihleri arasında düzenlenen max bill — bilder, grafik, plastiken sergisinin afişi — İsviçreli sanatçının 75. doğum gününü işaret eden bir retrospektif. Bauhaus eğitimli, Somut Sanat'ın öncülerinden, heykeltıraş, endüstriyel tasarımcı ve Hochschule für Gestaltung Ulm'ün kurucularından biri.",
      tileCaption: "Galerie Lesz, Augsburg · 75. yaş retrospektifi",
      alt:
        "Sıcak kırık beyaz bir zemin üzerinde birbirinin üstünden ve altından geçen, ana renklerde — kırmızı, mavi, yeşil ve sarı — örülmüş şeritlerden oluşan kare bir ızgaranın yer aldığı sergi afişi; üstte el yazısıyla başlık, altta el yazısıyla galeri bilgileri yer alıyor.",
    },
  },
  {
    slug: "melancholia",
    title: "Melancholia",
    description:
      "Festival poster for Lars von Trier's Melancholia (2011), starring Kirsten Dunst, Charlotte Gainsbourg, Alexander Skarsgård and Kiefer Sutherland — two sisters at a country wedding waiting for a rogue planet to collide with the Earth. Kirsten Dunst won Best Actress at Cannes that year; the artwork pulls Millais's Ophelia (1851) into the film's gravity field.",
    tileCaption: "Lars von Trier · 2011 · Cannes Best Actress",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Film poster with a nineteenth-century painting of a woman floating in a flowered pond surrounded by wild green foliage filling the upper portion; a clean white field below holds festival marks and a dark sans-serif title block, with small cast names along the top edge.",
    tr: {
      title: "Melancholia",
      description:
        "Lars von Trier'in Melancholia (2011) filmi için festival afişi; başrollerde Kirsten Dunst, Charlotte Gainsbourg, Alexander Skarsgård ve Kiefer Sutherland var — bir kır düğününde, başıboş bir gezegenin Dünya'ya çarpmasını bekleyen iki kız kardeş. Kirsten Dunst o yıl Cannes'da En İyi Kadın Oyuncu ödülünü kazandı; afiş, Millais'nin Ophelia (1851) tablosunu filmin çekim alanına çekiyor.",
      tileCaption: "Lars von Trier · 2011 · Cannes En İyi Kadın Oyuncu",
      alt:
        "Üst kısmı dolduran, vahşi yeşil yapraklarla çevrili çiçekli bir gölette süzülen bir kadını betimleyen on dokuzuncu yüzyıl tablosunun yer aldığı film afişi; altta sade beyaz bir alanda festival işaretleri ve koyu sans-serif bir başlık bloğu, üst kenar boyunca da küçük oyuncu adları var.",
    },
  },
  {
    slug: "montreux-jazz-1983",
    title: "Montreux 1983",
    description:
      "Keith Haring's poster for the 17th Montreux Jazz Festival, held on the shores of Lake Geneva from 8 to 24 July 1983. The first of three festival sheets Haring drew for Claude Nobs — pulled from the same dancing-figure language as his New York subway chalks and signed in the corner.",
    tileCaption: "Keith Haring · Montreux Jazz, 1983",
    digitalPixels: { width: 5716, height: 8004 },
    alt:
      "Festival poster with a thickly outlined magenta cartoon figure with curling limbs dancing across a sea-green rectangular panel, framed by a hard yellow border and a hand-painted pink festival footer.",
    tr: {
      title: "Montreux 1983",
      description:
        "Keith Haring'in, 8–24 Temmuz 1983'te Cenevre Gölü kıyısında düzenlenen 17. Montreux Jazz Festival için tasarladığı afiş. Haring'in Claude Nobs için çizdiği üç festival afişinin ilki — New York metro tebeşir çizimleriyle aynı dans eden figür dilinden doğmuş ve köşesinde imzalanmış.",
      tileCaption: "Keith Haring · Montreux Jazz, 1983",
      alt:
        "Deniz yeşili dikdörtgen bir panel boyunca dans eden, kıvrılan uzuvlarıyla kalın konturlu macenta bir çizgi figürün yer aldığı festival afişi; sert sarı bir kenarlık ve elle boyanmış pembe bir festival şeridiyle çerçevelenmiş.",
    },
  },
  {
    slug: "montreux-jazz-festival-10th",
    title: "Montreux 1976",
    description:
      "Tenth-edition poster for the Montreux International Festival, 1976 — the year folk and soul programmes joined the long-running jazz week on the Swiss lakefront, splitting the calendar into Folk (25–27 June), Soul (2–4 July) and Jazz (6–11 July). Programmed by Claude Nobs at the Montreux Casino under a single international banner.",
    tileCaption: "Montreux · 10th edition, 1976",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Festival poster of a black-haired woman in a black floral dress sitting sideways on a red modernist chair against a flat marigold-yellow ground, with long pale-yellow curls of smoke rising from her mouth; a black title bar runs across the top edge.",
    tr: {
      title: "Montreux 1976",
      description:
        "Montreux International Festival'ın 1976 onuncu edisyonu için afiş — İsviçre göl kıyısındaki uzun soluklu caz haftasına folk ve soul programlarının katıldığı, takvimi Folk (25–27 Haziran), Soul (2–4 Temmuz) ve Jazz (6–11 Temmuz) olarak bölen yıl. Montreux Kazinosu'nda Claude Nobs tarafından tek bir uluslararası çatı altında programlandı.",
      tileCaption: "Montreux · 10. edisyon, 1976",
      alt:
        "Düz kadife çiçeği sarısı bir zemin önünde, kırmızı modernist bir sandalyede yan oturan, siyah çiçekli elbiseli, siyah saçlı bir kadının yer aldığı festival afişi; ağzından uzun, soluk sarı duman kıvrımları yükseliyor; üst kenar boyunca siyah bir başlık çubuğu uzanıyor.",
    },
  },
  {
    slug: "new-york-book-country",
    title: "New York is Book Country",
    description:
      "Keith Haring's 1985 poster for New York Is Book Country, the open-air book fair held on Fifth Avenue between 48th and 57th Streets on 22 September that year. A free Manhattan street festival that ran from 1979 into the early 2000s, drawing publishers, illustrators, and crowds out for the last warm Sunday of the season.",
    tileCaption: "Keith Haring · NY Is Book Country, 1985",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Festival poster with a loose ink line drawing of large book characters with arms and legs walking along Fifth Avenue past Manhattan skyscrapers; shadowed comic-style title runs across the top in red and yellow; flat hand-drawn flowers run along the lower border.",
    tr: {
      title: "New York is Book Country",
      description:
        "Keith Haring'in, o yıl 22 Eylül'de Beşinci Cadde üzerinde 48. ve 57. Sokaklar arasında düzenlenen açık hava kitap fuarı New York Is Book Country için 1985'te tasarladığı afiş. 1979'dan 2000'lerin başına kadar süren, yayıncıları, illüstratörleri ve mevsimin son sıcak pazar gününde sokağa dökülen kalabalıkları bir araya getiren ücretsiz bir Manhattan sokak festivali.",
      tileCaption: "Keith Haring · NY Is Book Country, 1985",
      alt:
        "Manhattan gökdelenlerinin önünden Beşinci Cadde boyunca yürüyen, kollu ve bacaklı büyük kitap karakterlerinin serbest mürekkep çizgileriyle resmedildiği festival afişi; üstte kırmızı ve sarı, gölgeli çizgi roman tarzı bir başlık uzanıyor; alt kenar boyunca elle çizilmiş düz çiçekler yer alıyor.",
    },
  },
  {
    slug: "now-is-now",
    title: "Now is Now",
    description:
      "A contemporary typographic print built around a single aphorism widely attributed to Bill Murray — \"Now is now. Are you going to be here or not?\" The question is stencilled in handwritten ink beneath a torn block of yellow-green; a sheet that does most of its work as a sentence on a wall.",
    tileCaption: "Bill Murray aphorism · contemporary typographic print",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Minimalist poster with a flat yellow-green block of paint filling the upper four-fifths of the page with a torn lower edge, sitting on a white ground; handwritten ink text reads \"Now is Now. Are you going to be here or not?\" below.",
    tr: {
      title: "Now is Now",
      description:
        "Yaygın olarak Bill Murray'e atfedilen tek bir özlü söz etrafında kurulmuş çağdaş bir tipografik baskı — \"Now is now. Are you going to be here or not?\" Soru, yırtık bir sarı-yeşil bloğun altına el yazısı mürekkebiyle yazılmış; işinin büyük kısmını bir duvardaki cümle olarak yapan bir afiş.",
      tileCaption: "Bill Murray özlü sözü · çağdaş tipografik baskı",
      alt:
        "Sayfanın üst beşte dördünü dolduran, alt kenarı yırtık, düz sarı-yeşil bir boya bloğunun beyaz zemin üzerinde durduğu minimalist afiş; altında el yazısı mürekkebiyle \"Now is Now. Are you going to be here or not?\" yazıyor.",
    },
  },
  {
    slug: "parasite",
    title: "Parasite",
    description:
      "Korean poster for Bong Joon-ho's Parasite (2019), starring Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong and Choi Woo-shik — a dark social comedy about two families on opposite ends of Seoul that crashes into a single house. Palme d'Or at Cannes 2019 and the first non-English-language film to win the Academy Award for Best Picture.",
    tileCaption: "Bong Joon-ho · 2019 · Palme d'Or · Best Picture",
    digitalPixels: { width: 5892, height: 8250 },
    alt:
      "Film poster of a man in a black shirt with eyes blacked out standing at the centre of a manicured lawn beside a modern glass house, flanked by two other figures with eyes obscured; a small white teepee sits on the lawn at left and a single barefoot leg lies on the grass in the lower-left foreground.",
    tr: {
      title: "Parasite",
      description:
        "Bong Joon-ho'nun Parasite (2019) filminin Kore afişi; başrollerde Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong ve Choi Woo-shik var — Seul'ün iki ayrı ucundaki iki ailenin tek bir evde çarpıştığı kara bir sosyal komedi. 2019 Cannes'da Altın Palmiye'yi kazandı ve En İyi Film Akademi Ödülü'nü alan ilk İngilizce olmayan film oldu.",
      tileCaption: "Bong Joon-ho · 2019 · Altın Palmiye · En İyi Film",
      alt:
        "Modern bir cam evin yanındaki bakımlı çimenliğin ortasında duran, siyah gömlekli ve gözleri karartılmış bir adamın yer aldığı film afişi; iki yanında gözleri kapatılmış iki figür var, solda çimde küçük beyaz bir çadır duruyor ve sol alt köşede çimenin üzerinde tek bir çıplak ayak uzanıyor.",
    },
  },
  {
    slug: "punch-drunk-love",
    title: "Punch-Drunk Love",
    description:
      "Japanese-market poster for Paul Thomas Anderson's Punch-Drunk Love (2002), starring Adam Sandler as a lonely novelty-toilet-plunger salesman with a rage problem and Emily Watson as the woman who finds him. Best Director at Cannes 2002; artwork by the late Jeremy Blake, whose looping colour fields punctuate the film itself.",
    tileCaption: "P. T. Anderson · 2002 · Jeremy Blake artwork",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Film poster of softly blurred vertical bands of magenta, cyan, cobalt blue, orange, and scarlet running the full height of the sheet; white Japanese katakana spells out the title near the bottom, with a fine black credit block beneath.",
    tr: {
      title: "Punch-Drunk Love",
      description:
        "Paul Thomas Anderson'ın Punch-Drunk Love (2002) filminin Japonya pazarı için afişi; Adam Sandler, öfke sorunu olan yalnız bir novelty tuvalet pompası satıcısını, Emily Watson ise onu bulan kadını canlandırıyor. 2002 Cannes'da En İyi Yönetmen ödülünü kazandı; afiş, döngüsel renk alanları filmin kendisini de noktalayan rahmetli Jeremy Blake'e ait.",
      tileCaption: "P. T. Anderson · 2002 · Jeremy Blake çalışması",
      alt:
        "Sayfanın tüm yüksekliği boyunca uzanan, yumuşakça bulanıklaştırılmış macenta, camgöbeği, kobalt mavisi, turuncu ve al renkli dikey şeritlerin yer aldığı film afişi; alt kısımda başlık beyaz Japonca katakana ile yazılmış, altında ise ince siyah bir künye bloğu var.",
    },
  },
  {
    slug: "killing-of-a-sacred-deer",
    title: "The Killing of a Sacred Deer",
    description:
      "Cannes Competition poster for Yorgos Lanthimos's The Killing of a Sacred Deer (2017), starring Colin Farrell, Nicole Kidman, and Barry Keoghan — a contemporary retelling of the Iphigenia myth in which a Cincinnati cardiac surgeon is forced to choose which member of his family to sacrifice. Best Screenplay at Cannes that year, distributed by A24.",
    tileCaption: "Yorgos Lanthimos · 2017 · A24 · Cannes Best Screenplay",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Film poster of a nineteenth-century black engraving of a large stag and a smaller running deer crossing a rural landscape with distant city spires; the sky above the engraving is washed in a dipped-dye gradient from pale yellow at the horizon up through crimson red to deep cobalt blue.",
    tr: {
      title: "The Killing of a Sacred Deer",
      description:
        "Yorgos Lanthimos'un The Killing of a Sacred Deer (2017) filmi için Cannes Yarışma afişi; başrollerde Colin Farrell, Nicole Kidman ve Barry Keoghan var — Iphigenia mitinin çağdaş bir yeniden anlatımı; Cincinnati'li bir kalp cerrahı, ailesinin hangi üyesini feda edeceğini seçmek zorunda kalıyor. O yıl Cannes'da En İyi Senaryo ödülünü kazandı, A24 tarafından dağıtıldı.",
      tileCaption: "Yorgos Lanthimos · 2017 · A24 · Cannes En İyi Senaryo",
      alt:
        "Uzaktaki kent kuleleriyle kırsal bir manzarayı geçen büyük bir erkek geyik ile daha küçük, koşan bir geyiği betimleyen on dokuzuncu yüzyıl siyah gravürünün yer aldığı film afişi; gravürün üstündeki gökyüzü, ufuktaki soluk sarıdan al kırmızıya ve oradan koyu kobalt maviye uzanan, daldırma boya etkili bir gradyanla yıkanmış.",
    },
  },
  {
    slug: "killing-of-a-sacred-deer-alt",
    title: "The Killing of a Sacred Deer — Alternative Version",
    description:
      "Alternate A24 release sheet for Yorgos Lanthimos's The Killing of a Sacred Deer (2017) — the same myth restaged as a single nineteenth-century engraving of a bear cradling the body of a deer. One of two posters the studio printed for the film's North American run, alongside the Cannes Competition primary.",
    tileCaption: "Yorgos Lanthimos · 2017 · A24 · alternate sheet",
    digitalPixels: { width: 6428, height: 9000 },
    alt:
      "Film poster on a pure white background showing a finely engraved nineteenth-century-style standing bear holding the limp body of a small deer in its arms; the antlers fall forward, with red serif title text below.",
    tr: {
      title: "The Killing of a Sacred Deer — Alternatif Versiyon",
      description:
        "Yorgos Lanthimos'un The Killing of a Sacred Deer (2017) filmi için alternatif A24 afişi — aynı mit bu kez, kollarında bir geyiğin cansız bedenini taşıyan bir ayının tek bir on dokuzuncu yüzyıl gravürü olarak yeniden sahneleniyor. Stüdyonun, filmin Kuzey Amerika gösterimi için Cannes Yarışma afişiyle birlikte bastığı iki posterden biri.",
      tileCaption: "Yorgos Lanthimos · 2017 · A24 · alternatif afiş",
      alt:
        "Bembeyaz bir arka plan üzerinde, kollarında küçük bir geyiğin cansız bedenini tutan, ayakta duran, on dokuzuncu yüzyıl üslubunda ince işlenmiş bir ayının gravürünü gösteren film afişi; geyiğin boynuzları öne sarkmış, altında kırmızı serifli başlık metni yer alıyor.",
    },
  },
  {
    slug: "tragedy-of-macbeth",
    title: "The Tragedy of Macbeth",
    description:
      "A24 / Apple Original Films poster for Joel Coen's The Tragedy of Macbeth (2021), starring Denzel Washington and Frances McDormand — the director's first solo feature, a stripped-back black-and-white Shakespeare staged inside studio sets that pull the play somewhere between Welles and Bergman. Adapted from the 1606 play.",
    tileCaption: "Joel Coen · 2021 · A24 / Apple",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Film poster with a charcoal-style black-and-white scene of three hooded figures in pointed cowls leaning together against a dark smoky field with a single arm reaching forward; a clean white field beneath holds chiselled black title type and two small smudged red-streaked daggers flanking the title.",
    tr: {
      title: "The Tragedy of Macbeth",
      description:
        "Joel Coen'in The Tragedy of Macbeth (2021) filmi için A24 / Apple Original Films afişi; başrollerde Denzel Washington ve Frances McDormand var — yönetmenin ilk tek başına imzaladığı uzun metraj; oyunu Welles ile Bergman arasında bir yere çeken stüdyo dekorları içinde sahnelenen, sade siyah-beyaz bir Shakespeare uyarlaması. 1606 tarihli oyundan uyarlandı.",
      tileCaption: "Joel Coen · 2021 · A24 / Apple",
      alt:
        "Sivri başlıklı, kukuletalı üç figürün koyu, dumanlı bir alan önünde birbirine yaslandığı, öne uzanan tek bir kolun göründüğü kömür kalem üslubunda siyah-beyaz bir sahnenin yer aldığı film afişi; altta sade beyaz bir alanda yontulmuş siyah başlık tipografisi ve başlığın iki yanında kırmızı izli, lekeli iki küçük hançer var.",
    },
  },
  {
    slug: "tokyo-film-festival-26th",
    title: "Tokyo 2013",
    description:
      "Festival sheet for the 26th Tokyo International Film Festival, held 17–25 October 2013 across Roppongi Hills and the surrounding Tokyo cinemas. Japan's largest film festival, founded in 1985 and the year the heart-and-projector logo was reworked for the festival's silver-anniversary identity.",
    tileCaption: "TIFF · 26th edition, Tokyo 2013",
    digitalPixels: { width: 4400, height: 6160 },
    alt:
      "Festival poster with a single large red heart on a pure white ground, modified into a film-projector shape with a small triangular cone protruding from the left side and a triangular notch cut into the top; black sans-serif title and Japanese characters with a date sit beneath.",
    tr: {
      title: "Tokyo 2013",
      description:
        "26. Tokyo International Film Festival için festival afişi; 17–25 Ekim 2013 tarihlerinde Roppongi Hills ve çevresindeki Tokyo sinemalarında düzenlendi. Japonya'nın en büyük film festivali, 1985'te kuruldu ve kalp-projektör logosunun festivalin gümüş yıl kimliği için yeniden tasarlandığı yıl.",
      tileCaption: "TIFF · 26. edisyon, Tokyo 2013",
      alt:
        "Bembeyaz bir zemin üzerinde, sol tarafından çıkan küçük üçgen bir koni ve üstüne açılmış üçgen bir çentikle film projektörü biçimine dönüştürülmüş tek bir büyük kırmızı kalbin yer aldığı festival afişi; altında siyah sans-serif başlık ile bir tarih içeren Japonca karakterler bulunuyor.",
    },
  },
  {
    slug: "womens-day-march-1975",
    title: "Women's Day, 1975",
    description:
      "Mobilising sheet for the International Women's Day march on 8 March 1975 — the London Women's Liberation Workshop's annual demonstration, assembling at 1:30 pm at St Mary's Churchyard in Whitechapel and marching through Aldgate East to Victoria Park, Hackney. Printed in the second-wave moment that produced the UK Sex Discrimination Act later the same year.",
    tileCaption: "London Women's Lib · 8 March 1975",
    digitalPixels: { width: 4718, height: 6605 },
    alt:
      "1970s protest poster in black, white, and saturated red with a central Venus symbol containing a clenched fist circled by a solidarity slogan; archival black-and-white photographs of marching women fill the four corners, and march details for 8 March 1975 from Whitechapel to Victoria Park sit in typewriter text below.",
    tr: {
      title: "Women's Day, 1975",
      description:
        "8 Mart 1975'teki Dünya Kadınlar Günü yürüyüşü için bir çağrı afişi — London Women's Liberation Workshop'un her yıl düzenlediği gösteri, 13.30'da Whitechapel'deki St Mary's Churchyard'da toplanıp Aldgate East üzerinden Hackney'deki Victoria Park'a yürüyordu. Aynı yıl ilerleyen aylarda Birleşik Krallık Cinsiyet Ayrımcılığı Yasası'nı doğuran ikinci dalga ortamında basıldı.",
      tileCaption: "London Women's Lib · 8 Mart 1975",
      alt:
        "Siyah, beyaz ve doygun kırmızıyla basılmış, ortasında yumruk sıkmış bir Venüs sembolünü bir dayanışma sloganının çevrelediği 1970'ler protesto afişi; dört köşeyi yürüyen kadınların arşivlik siyah-beyaz fotoğrafları dolduruyor, altta ise daktilo yazısıyla 8 Mart 1975'teki Whitechapel'den Victoria Park'a yürüyüşün ayrıntıları yer alıyor.",
    },
  },
  {
    slug: "zorba-the-greek",
    title: "Zorba the Greek",
    description:
      "20th Century Fox poster for Michael Cacoyannis's Zorba the Greek (1964), starring Anthony Quinn as the irrepressible Cretan peasant Alexis Zorba opposite Alan Bates's buttoned-up English bookman and Lila Kedrova's Madame Hortense. Adapted from Nikos Kazantzakis's 1946 novel; the dance on the beach has stood in for Greek life ever since.",
    tileCaption: "Michael Cacoyannis · 1964 · Anthony Quinn",
    digitalPixels: { width: 5446, height: 7700 },
    alt:
      "Vintage film poster with a single brush-and-ink black silhouette of a dancing man with arms raised overhead at the centre of an otherwise blank white sheet; a flat red sans-serif title runs across the top, with small cast and credit text along the lower edge.",
    tr: {
      title: "Zorba the Greek",
      description:
        "Michael Cacoyannis'in Zorba the Greek (1964) filmi için 20th Century Fox afişi; Anthony Quinn, dizginlenemez Giritli köylü Alexis Zorba'yı, Alan Bates'in ağzı sıkı İngiliz kitap kurdu ve Lila Kedrova'nın Madame Hortense'ı karşısında canlandırıyor. Nikos Kazancakis'in 1946 tarihli romanından uyarlandı; sahildeki dans, o günden beri Yunan yaşamının simgesi oldu.",
      tileCaption: "Michael Cacoyannis · 1964 · Anthony Quinn",
      alt:
        "Aksi halde bomboş, beyaz bir sayfanın merkezinde, kolları başının üzerinde havaya kalkmış, dans eden bir adamın tek bir fırça ve mürekkep siyahı silüetiyle resmedildiği vintage film afişi; üstte düz kırmızı sans-serif bir başlık uzanıyor, alt kenar boyunca küçük oyuncu ve künye metni yer alıyor.",
    },
  },
  {
    slug: "hot-dog-spot-london",
    title: "Hot Dog Spot, London",
    description:
      "A loose pen-and-ink street study of a London corner, washed in selective watercolour. A grand domed Edwardian building rises behind the unmistakable red-and-blue UNDERGROUND roundel, its SUBWAY and PUBLIC SUBWAY arms pointing off the page, while a little Hot Dog Spot kiosk — hot dogs, ice cream — anchors the pavement below. Energetic black linework carries the architecture; small bursts of red and yellow do the rest.",
    tileCaption: "London street sketch · ink & watercolour",
    digitalPixels: { width: 6144, height: 9216 },
    alt:
      "Pen-and-ink and watercolour sketch of a London street corner: a grand domed Edwardian building behind a red-and-blue London Underground roundel sign reading UNDERGROUND with SUBWAY and PUBLIC SUBWAY direction arms, and a small yellow-and-red Hot Dog Spot kiosk on the pavement below.",
    tr: {
      title: "Hot Dog Spot, London",
      description:
        "Bir Londra köşesinin, seçili suluboya yıkamalarıyla renklendirilmiş gevşek bir mürekkep–kalem sokak etüdü. İnkâr edilemez kırmızı-mavi UNDERGROUND amblemli tabelanın ardında kubbeli, görkemli bir Edward dönemi binası yükselir; SUBWAY ve PUBLIC SUBWAY kolları sayfanın dışını işaret eder, aşağıda ise küçük bir Hot Dog Spot büfesi — sosisli, dondurma — kaldırımı sabitler. Mimariyi enerjik siyah çizgiler taşır; gerisini küçük kırmızı ve sarı patlamalar tamamlar.",
      tileCaption: "Londra sokak eskizi · mürekkep ve suluboya",
      alt:
        "Bir Londra sokak köşesinin mürekkep–kalem ve suluboya eskizi: kırmızı-mavi bir Londra metrosu (Underground) amblemli tabelanın ardında kubbeli, görkemli bir Edward dönemi binası; tabelada UNDERGROUND yazar, SUBWAY ve PUBLIC SUBWAY yön kolları bulunur, aşağıdaki kaldırımda ise sarı-kırmızı küçük bir Hot Dog Spot büfesi yer alır.",
    },
  },
  {
    slug: "city-on-the-move",
    title: "City on the Move",
    description:
      "A rain-slicked downtown avenue caught in loose watercolour and ink — wet asphalt mirroring the tall facades that crowd in from both sides, a red double-decker bus and a lone yellow cab pushing through the traffic toward the viewer. Ochres and greys carry the architecture; the reflections do the rest, turning an ordinary overcast morning into something luminous.",
    tileCaption: "Rainy downtown avenue · ink & watercolour",
    digitalPixels: { width: 6480, height: 9720 },
    alt:
      "Watercolour and ink painting of a wet, rain-reflected city avenue lined with tall buildings; a red double-decker bus, a yellow taxi and several cars move down the street toward the viewer under an overcast sky.",
    tr: {
      title: "City on the Move",
      description:
        "Gevşek suluboya ve mürekkeple yakalanmış, yağmurdan ıslanmış bir şehir bulvarı — iki yandan üzerine kapanan yüksek cepheleri yansıtan ıslak asfalt, trafiğin içinden izleyiciye doğru ilerleyen kırmızı bir çift katlı otobüs ve yalnız bir sarı taksi. Mimariyi okra ve griler taşır; gerisini yansımalar halleder ve sıradan, bulutlu bir sabahı ışıltılı bir şeye dönüştürür.",
      tileCaption: "Yağmurlu şehir bulvarı · mürekkep ve suluboya",
      alt:
        "Yüksek binalarla çevrili, yağmurdan ıslanmış ve yansımalarla parlayan bir şehir bulvarının suluboya ve mürekkep resmi; kapalı bir gökyüzü altında kırmızı bir çift katlı otobüs, bir sarı taksi ve birkaç araba caddede izleyiciye doğru ilerliyor.",
    },
  },
  {
    slug: "colorful-energy",
    title: "Colorful Energy",
    description:
      "A bold cut-paper composition in the spirit of Matisse and mid-century folk art: organic black islands floating on cream, each cradling a bright motif — a weeping all-seeing eye, a rain cloud, a coral-red hand, two white doves, a single daisy and a ladybird — stitched together by loops of pure red, blue, green and yellow. Playful, graphic and unmistakably optimistic.",
    tileCaption: "Matisse-style cut-paper motifs",
    digitalPixels: { width: 8192, height: 12288 },
    alt:
      "Bright, flat cut-paper-style illustration on a cream ground: organic black shapes holding colourful symbols including a crying eye with an orange iris, a blue rain cloud, a red hand, a green leaf, two white birds, a ladybird and a white daisy, surrounded by loose red, blue, green and yellow shapes.",
    tr: {
      title: "Colorful Energy",
      description:
        "Matisse ve yüzyıl ortası halk sanatının ruhuyla yapılmış cesur bir kâğıt kesme kompozisyonu: krem rengi zeminde yüzen organik siyah adacıklar, her biri parlak bir motifi kucaklıyor — ağlayan, her şeyi gören bir göz, bir yağmur bulutu, mercan kırmızısı bir el, iki beyaz güvercin, tek bir papatya ve bir uğur böceği — saf kırmızı, mavi, yeşil ve sarı kıvrımlarla birbirine dikilmiş. Oyuncu, grafik ve apaçık iyimser.",
      tileCaption: "Matisse tarzı kâğıt kesme motifler",
      alt:
        "Krem zemin üzerine parlak, düz kâğıt kesme tarzı bir illüstrasyon: turuncu irisli ağlayan bir göz, mavi bir yağmur bulutu, kırmızı bir el, yeşil bir yaprak, iki beyaz kuş, bir uğur böceği ve beyaz bir papatya gibi renkli sembolleri tutan organik siyah şekiller; etrafları gevşek kırmızı, mavi, yeşil ve sarı biçimlerle çevrili.",
    },
  },
  {
    slug: "equality",
    title: "Equality",
    description:
      "A crowd of people of every skin tone, age and style packed shoulder to shoulder, their silhouettes forming and filling the outline of a single bottle at the centre of the frame — many bodies, one vessel. The word EQUALITY is set in a heavy black slab serif across the foot of the poster. A simple, generous visual argument.",
    tileCaption: "Many people, one form · flat illustration",
    digitalPixels: { width: 8192, height: 12288 },
    alt:
      "Flat vector illustration of a large crowd of diverse people of varied skin tones and clothing standing close together, arranged so their figures fill the silhouette of a bottle at the centre; the word EQUALITY is printed in bold black capitals along the bottom.",
    tr: {
      title: "Equality",
      description:
        "Her ten rengine, yaşa ve tarza sahip insanlardan oluşan, omuz omuza sıkışmış bir kalabalık; silüetleri karenin merkezindeki tek bir şişenin hatlarını oluşturup dolduruyor — çok beden, tek kap. EQUALITY sözcüğü posterin alt kenarında kalın siyah bir slab serif ile diziliyor. Sade ve cömert bir görsel argüman.",
      tileCaption: "Çok insan, tek biçim · düz illüstrasyon",
      alt:
        "Farklı ten renkleri ve kıyafetlerdeki çeşitli insanlardan oluşan büyük bir kalabalığın düz vektör illüstrasyonu; figürler birbirine yakın durarak merkezdeki bir şişenin silüetini dolduruyor; altta kalın siyah büyük harflerle EQUALITY yazıyor.",
    },
  },
  {
    slug: "how-long-is-now",
    title: "How Long Is Now?",
    description:
      "An editorial black-and-white poster built around the Kunsthaus Tacheles in Berlin-Mitte and the question once painted across its scarred façade: HOW LONG IS NOW. Photograph, timeline and typographic marginalia sit together like a museum wall label — squatted in 1990, evicted, covered over — turning a demolished artists' ruin into a meditation on impermanence.",
    tileCaption: "Tacheles, Berlin · editorial photo poster",
    digitalPixels: { width: 8188, height: 10916 },
    alt:
      "Black-and-white editorial poster dominated by a photograph of the ruined Kunsthaus Tacheles building in Berlin with the words HOW LONG IS NOW painted on its façade; large headline type also reads HOW LONG IS NOW, with a timeline, coordinates, a barcode and explanatory captions arranged around it.",
    tr: {
      title: "How Long Is Now?",
      description:
        "Berlin-Mitte'deki Kunsthaus Tacheles'in ve bir zamanlar yara almış cephesine boyanmış sorunun etrafında kurulmuş, editoryal siyah-beyaz bir poster: HOW LONG IS NOW. Fotoğraf, zaman çizelgesi ve tipografik kenar notları bir müze duvar etiketi gibi bir arada duruyor — 1990'da işgal edildi, tahliye edildi, üzeri kapatıldı — yıkılmış bir sanatçı harabesini geçicilik üzerine bir tefekküre dönüştürüyor.",
      tileCaption: "Tacheles, Berlin · editoryal fotoğraf posteri",
      alt:
        "Berlin'deki harabe Kunsthaus Tacheles binasının, cephesinde HOW LONG IS NOW yazan bir fotoğrafının hâkim olduğu siyah-beyaz editoryal poster; büyük başlık yazısı da HOW LONG IS NOW der ve etrafında bir zaman çizelgesi, koordinatlar, bir barkod ve açıklayıcı alt yazılar yer alır.",
    },
  },
  {
    slug: "sketch-of-manhattan",
    title: "Sketch of Manhattan",
    description:
      "A dense pen-and-ink perspective study looking straight down a Manhattan canyon — West 34th Street, the Empire State Building rising dead centre at the vanishing point. Every cornice, fire escape and street sign is drawn in nervous, energetic linework, with a single taxi in the foreground; no colour, just the architecture and the pull of the receding street.",
    tileCaption: "Manhattan street study · pen & ink",
    digitalPixels: { width: 6144, height: 9216 },
    alt:
      "Detailed black-and-white pen-and-ink drawing looking down a Manhattan street (West 34th Street) lined with tall buildings, the Empire State Building at the centre vanishing point; a taxi sits in the foreground and street signs read W 34 ST.",
    tr: {
      title: "Sketch of Manhattan",
      description:
        "Bir Manhattan kanyonuna dosdoğru bakan yoğun bir mürekkep–kalem perspektif etüdü — West 34th Street, tam ortada kaçış noktasında yükselen Empire State Building. Her korniş, yangın merdiveni ve sokak tabelası gergin, enerjik çizgilerle çiziliyor; önde tek bir taksi var; renk yok, yalnızca mimari ve uzaklaşan caddenin çekimi.",
      tileCaption: "Manhattan sokak etüdü · mürekkep ve kalem",
      alt:
        "Yüksek binalarla çevrili bir Manhattan caddesine (West 34th Street) bakan ayrıntılı siyah-beyaz mürekkep–kalem çizimi; merkezdeki kaçış noktasında Empire State Building yer alır, önde bir taksi durur ve sokak tabelalarında W 34 ST yazar.",
    },
  },
  {
    slug: "tennis-match-by-the-sea",
    title: "Tennis Match by the Sea",
    description:
      "A stylised illustration of a clay-court final played in a stadium carved into the coast — terracotta court, packed green grandstands, and beyond them a headland of pastel villas, a lighthouse and the flat blue Mediterranean dotted with boats. Spectators in summer hats fill the foreground; two tiny players stand at the centre of all that attention.",
    tileCaption: "Seaside clay-court final · illustration",
    digitalPixels: { width: 8192, height: 12288 },
    alt:
      "Illustrated elevated view of a clay tennis court inside a packed stadium beside the sea; green grandstands full of spectators surround the terracotta court, with a coastline of pastel buildings, a lighthouse and a blue bay of boats in the background and a crowd in sun hats in the foreground.",
    tr: {
      title: "Tennis Match by the Sea",
      description:
        "Kıyıya oyulmuş bir stadyumda oynanan toprak kort finalinin stilize bir illüstrasyonu — kiremit rengi kort, tıklım tıklım yeşil tribünler ve ötelerinde pastel villalardan bir burun, bir deniz feneri ve teknelerle benekli, dümdüz mavi Akdeniz. Önü yazlık şapkalı seyirciler dolduruyor; tüm bu ilginin merkezinde iki minik oyuncu duruyor.",
      tileCaption: "Deniz kıyısında toprak kort finali · illüstrasyon",
      alt:
        "Deniz kenarındaki tıklım tıklım bir stadyumun içindeki bir toprak tenis kortunun yukarıdan illüstrasyonu; seyircilerle dolu yeşil tribünler kiremit rengi kortu çevreliyor, arka planda pastel binalardan bir kıyı şeridi, bir deniz feneri ve teknelerle dolu mavi bir koy, önde ise yazlık şapkalı bir kalabalık var.",
    },
  },
  {
    slug: "lure-of-the-underground",
    title: "The Lure of the Underground",
    description:
      "A vintage London Underground pictorial poster in the breezy 1920s style: a great drift of commuters in cloches, bowlers and overcoats streaming across the page toward an ornate UNDERGROUND station gate, while open-top General buses unload more of them at the kerb. The lettering — THE LURE OF THE UNDERGROUND — sits low at the left. All movement and gentle period comedy.",
    tileCaption: "1920s London Underground poster",
    digitalPixels: { width: 3165, height: 4212 },
    alt:
      "Vintage-style London Underground travel poster showing dozens of small 1920s figures in hats and coats walking across a pale ground toward an ornate ironwork station entrance marked UNDERGROUND, with crowded open-top red General buses at lower left; bold lettering reads THE LURE OF THE UNDERGROUND.",
    tr: {
      title: "The Lure of the Underground",
      description:
        "Hafif, 1920'ler üslubunda vintage bir Londra metrosu (Underground) resimli posteri: cloche şapkalı, melon şapkalı ve paltolu yolculardan oluşan büyük bir akın, sayfanın bir ucundan diğerine, süslü bir UNDERGROUND istasyon kapısına doğru akıyor; üstü açık General otobüsleri kaldırımda daha fazlasını boşaltıyor. THE LURE OF THE UNDERGROUND yazısı solda, aşağıda duruyor. Baştan sona hareket ve naif bir dönem komedisi.",
      tileCaption: "1920'ler Londra metrosu posteri",
      alt:
        "Şapkalı ve paltolu onlarca küçük 1920'ler figürünün, açık renk bir zeminde UNDERGROUND yazan süslü demir işçiliğinden bir istasyon girişine doğru yürüdüğü vintage tarzı bir Londra metrosu seyahat posteri; sol altta üstü açık kalabalık kırmızı General otobüsleri var, kalın harflerle THE LURE OF THE UNDERGROUND yazıyor.",
    },
  },
  {
    slug: "wait-in-the-tube",
    title: "Underground (Wait in the Tube)",
    description:
      "A crisp, geometric reimagining of a London Underground platform: a tiled tunnel curving away, a train with glowing red tail-lights pulling in for Elephant & Castle, and a row of commuters — coats, scarves, a folded newspaper — waiting along the platform edge. A next-train indicator counts down overhead; a single red panel below carries the word UNDERGROUND.",
    tileCaption: "London Tube platform · graphic poster",
    digitalPixels: { width: 6656, height: 8320 },
    alt:
      "Stylised, geometric illustration of a London Underground platform: a tiled tunnel curves to the right where a train with two red lights arrives, a digital indicator overhead shows trains to Elephant & Castle in 5 and 8 minutes, and a line of waiting passengers in coats stands at left; a red banner at the bottom reads UNDERGROUND.",
    tr: {
      title: "Underground (Wait in the Tube)",
      description:
        "Bir Londra metrosu peronunun keskin, geometrik bir yeniden yorumu: sağa kıvrılan fayanslı bir tünel, Elephant & Castle için yanaşan, arka lambaları kırmızı kırmızı yanan bir tren ve peron kenarı boyunca bekleyen bir sıra yolcu — paltolar, atkılar, katlanmış bir gazete. Tepedeki bir sefer göstergesi geri sayım yapıyor; aşağıdaki tek bir kırmızı panelde UNDERGROUND yazıyor.",
      tileCaption: "Londra metrosu peronu · grafik poster",
      alt:
        "Bir Londra metrosu peronunun stilize, geometrik illüstrasyonu: fayanslı bir tünel sağa kıvrılır ve oradan iki kırmızı ışıklı bir tren yaklaşır, tepedeki dijital gösterge Elephant & Castle'a 5 ve 8 dakikada trenler olduğunu gösterir, solda paltolu bir sıra yolcu bekler; altta kırmızı bir şeritte UNDERGROUND yazar.",
    },
  },
  {
    slug: "bauhaus-single-eye",
    title: "Bauhaus Single Eye",
    description:
      "A graphic poster in the Bauhaus manner, built from a few flat shapes: a row of navy stripes falls like lashes onto a single wide eye with a blue iris, set over a solid red ground on warm cream paper. A bold BAUHAUS headline and a short note on the Staatliches Bauhaus, the German art school that ran from 1919 to 1933, sit in the upper right.",
    tileCaption: "Geometric eye · navy, blue and red on cream",
    digitalPixels: { width: 5907, height: 8268 },
    alt:
      "Geometric poster on a cream ground: a row of vertical navy stripes curves down onto a large almond-shaped eye with a blue iris and navy pupil, above a solid red block; the word BAUHAUS in heavy navy capitals with a short caption sits at the upper right.",
    tr: {
      title: "Bauhaus Single Eye",
      description:
        "Birkaç düz biçimle kurulmuş, Bauhaus üslubunda grafik bir poster: lacivert çizgiler kirpik gibi iner, mavi irisli tek ve geniş bir gözün üzerine düşer; altında düz kırmızı bir alan, zeminde sıcak krem bir kâğıt. Sağ üstte kalın BAUHAUS başlığı ve 1919–1933 yılları arasında eğitim veren Alman sanat okulu Staatliches Bauhaus hakkında kısa bir not yer alıyor.",
      tileCaption: "Geometrik göz · krem üzerine lacivert, mavi ve kırmızı",
      alt:
        "Krem zemin üzerinde geometrik bir poster: dikey lacivert çizgiler, mavi irisli ve lacivert gözbebekli badem biçimli büyük bir gözün üzerine kıvrılarak iniyor; altında düz kırmızı bir blok var; sağ üstte kalın lacivert büyük harflerle BAUHAUS yazısı ve kısa bir açıklama yer alıyor.",
    },
  },
  {
    slug: "fun",
    title: "Fun",
    description:
      "A typographic poster on a warm cream ground: \"Welcome to the house of\" in small black letters above the word FUN in heavy black capitals, each letter trailing long stacked stripes of orange, red, pink, blue, green and yellow down to the foot of the page.",
    tileCaption: "Rainbow lettering · black and colour stripes on cream",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Cream poster with the line \"Welcome to the house of\" in small black type and the word FUN in large black capitals; below each letter, rainbow-coloured stripes stretch down to the bottom edge.",
    tr: {
      title: "Fun",
      description:
        "Sıcak krem zemin üzerine tipografik bir poster: küçük siyah harflerle \"Welcome to the house of\", altında kalın siyah büyük harflerle FUN; her harften sayfanın dibine kadar uzanan turuncu, kırmızı, pembe, mavi, yeşil ve sarı üst üste şeritler.",
      tileCaption: "Gökkuşağı harfler · krem üzerine siyah ve renkli şeritler",
      alt:
        "Krem zeminli poster: küçük siyah harflerle \"Welcome to the house of\" satırı ve büyük siyah harflerle FUN kelimesi; her harfin altından sayfanın alt kenarına kadar gökkuşağı renklerinde şeritler iniyor.",
    },
  },
  {
    slug: "happiness-belly-laughing",
    title: "Happiness Is Belly Laughing with Friends",
    description:
      "A hand-lettered typographic poster: the line \"Happiness is belly laughing with friends\" painted in tall pink brush capitals across a solid red ground, filling the sheet from edge to edge.",
    tileCaption: "Brush lettering · pink on red",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Red poster with the words HAPPINESS IS BELLY LAUGHING WITH FRIENDS hand-painted in tall pink brush capitals over four lines.",
    tr: {
      title: "Happiness Is Belly Laughing with Friends",
      description:
        "El yazısıyla hazırlanmış tipografik bir poster: \"Happiness is belly laughing with friends\" cümlesi, düz kırmızı bir zemin üzerine uzun pembe fırça harflerle yazılmış ve sayfayı kenardan kenara dolduruyor.",
      tileCaption: "Fırça yazı · kırmızı üzerine pembe",
      alt:
        "Kırmızı poster; HAPPINESS IS BELLY LAUGHING WITH FRIENDS sözcükleri dört satırda uzun pembe fırça harflerle yazılmış.",
    },
  },
  {
    slug: "oh-maria-maria",
    title: "Oh Maria Maria",
    description:
      "A typographic poster in two layers: a hand-written black line about living like a movie star runs over the words OH MARIA MARIA, set in heavy red capitals stacked across the lower half of a white sheet.",
    tileCaption: "Hand lettering over red capitals · black, red and white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with large black hand-written lettering over the words OH MARIA MARIA in heavy red capitals stacked in the lower half.",
    tr: {
      title: "Oh Maria Maria",
      description:
        "İki katmanlı tipografik bir poster: film yıldızı gibi yaşamaya dair siyah el yazısı bir satır, beyaz sayfanın alt yarısına üst üste dizilmiş kalın kırmızı OH MARIA MARIA harflerinin üzerinden geçiyor.",
      tileCaption: "Kırmızı harfler üzerine el yazısı · siyah, kırmızı ve beyaz",
      alt:
        "Beyaz poster; büyük siyah el yazısı harfler, alt yarıda üst üste dizilmiş kalın kırmızı OH MARIA MARIA yazısının üzerinde duruyor.",
    },
  },
  {
    slug: "temple-music-festival-1975",
    title: "Temple University Music Festival 1975",
    description:
      "A music festival poster in flat, outlined colour: a woman's profile in peach and olive green against an orange ground, a white swan curled on her dark hair like a hat, and TEMPLE UNIVERSITY MUSIC FESTIVAL in black capitals across a yellow band between two columns at the top.",
    tileCaption: "Swan and profile · orange, yellow and green",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster with a stylised woman's profile facing right on an orange ground, a white swan resting on her head and a blue-and-yellow wave earring; the words TEMPLE UNIVERSITY MUSIC FESTIVAL run along a yellow band at the top.",
    tr: {
      title: "Temple University Music Festival 1975",
      description:
        "Düz ve konturlu renklerle bir müzik festivali afişi: turuncu zemin üzerinde şeftali ve zeytin yeşili tonlarında bir kadın profili, koyu saçlarının üzerinde şapka gibi kıvrılmış beyaz bir kuğu; üstte iki sütunun arasındaki sarı bantta siyah büyük harflerle TEMPLE UNIVERSITY MUSIC FESTIVAL yazıyor.",
      tileCaption: "Kuğu ve profil · turuncu, sarı ve yeşil",
      alt:
        "Turuncu zemin üzerinde sağa bakan stilize bir kadın profili; başının üzerinde beyaz bir kuğu, kulağında mavi-sarı dalgalı bir küpe var; üstteki sarı bantta TEMPLE UNIVERSITY MUSIC FESTIVAL yazıyor.",
    },
  },
  {
    slug: "jour-de-fete",
    title: "Jour de Fête",
    description:
      "A wide French film poster for Jacques Tati's Jour de Fête: a village fair drawn in bright flat colour, with a carousel of white horses, a blonde rider, a postman in blue on his bicycle and a crowd of villagers, above the title in tall blue, orange and red letters and the cast and credits.",
    tileCaption: "Jacques Tati · village fair in bright colour",
    digitalPixels: { width: 5318, height: 3572 },
    alt:
      "Landscape poster crowded with brightly coloured village fair figures: a carousel with white horses, a postman in a blue uniform with a bicycle and many smiling faces; JOUR DE FÊTE in large blue, orange and red letters and the cast names run along the bottom.",
    tr: {
      title: "Jour de Fête",
      description:
        "Jacques Tati'nin Jour de Fête filmi için geniş bir Fransız sinema afişi: parlak, düz renklerle çizilmiş bir köy panayırı; beyaz atlı bir atlıkarınca, sarışın bir binici, bisikletiyle mavi üniformalı postacı ve köylülerden oluşan kalabalık; altta uzun mavi, turuncu ve kırmızı harflerle film adı, oyuncular ve künye.",
      tileCaption: "Jacques Tati · parlak renklerle köy panayırı",
      alt:
        "Parlak renkli köy panayırı figürleriyle dolu yatay afiş: beyaz atlı bir atlıkarınca, bisikletli ve mavi üniformalı bir postacı ve gülümseyen birçok yüz; altta büyük mavi, turuncu ve kırmızı harflerle JOUR DE FÊTE ve oyuncu adları yer alıyor.",
    },
  },
  {
    slug: "basquiat-brainstorming",
    title: "Brainstorming by Basquiat",
    description:
      "A black-ink poster on white built from Jean-Michel Basquiat's notebook marks: a long hand-lettered quote from the artist about painting, scattered words, arrows and crowns, a red scribbled crown, and JEAN-MICHEL BASQUIAT in heavy brush capitals near the foot of the page.",
    tileCaption: "Jean-Michel Basquiat · black ink and a red crown on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster covered in hand-drawn black lettering, crowns, arrows and scribbles in Basquiat's style, with a block of hand-lettered quotation in the middle, a small red crown and the name BASQUIAT in large black brush letters near the bottom.",
    tr: {
      title: "Brainstorming by Basquiat",
      description:
        "Jean-Michel Basquiat'ın defter işaretlerinden kurulmuş, beyaz üzerine siyah mürekkep bir poster: sanatçının resim üzerine elle yazılmış uzun bir sözü, dağınık kelimeler, oklar ve taçlar, kırmızı karalanmış bir taç ve sayfanın altına yakın kalın fırça harflerle JEAN-MICHEL BASQUIAT.",
      tileCaption: "Jean-Michel Basquiat · beyaz üzerine siyah mürekkep ve kırmızı taç",
      alt:
        "Basquiat üslubunda elle çizilmiş siyah yazılar, taçlar, oklar ve karalamalarla dolu beyaz poster; ortada elle yazılmış bir alıntı bloğu, küçük kırmızı bir taç ve altta büyük siyah fırça harflerle BASQUIAT adı yer alıyor.",
    },
  },
  {
    slug: "basquiat-drawing",
    title: "Drawing by Basquiat",
    description:
      "A poster of a Jean-Michel Basquiat drawing: a large black crown painted over a square of fine brown sketches, words, arrows and small crowns, set on a white sheet with JEAN-MICHEL BASQUIAT in black hand lettering below.",
    tileCaption: "Jean-Michel Basquiat · black crown over brown sketches",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a square drawing of thin brown lines, words and small crowns, overlaid by a large rough black crown; JEAN-MICHEL BASQUIAT is hand-lettered in black underneath.",
    tr: {
      title: "Drawing by Basquiat",
      description:
        "Jean-Michel Basquiat'ın bir çiziminden poster: ince kahverengi eskizler, kelimeler, oklar ve küçük taçlardan oluşan bir karenin üzerine boyanmış büyük siyah bir taç; beyaz sayfanın altında siyah el yazısıyla JEAN-MICHEL BASQUIAT.",
      tileCaption: "Jean-Michel Basquiat · kahverengi eskizler üzerine siyah taç",
      alt:
        "İnce kahverengi çizgiler, kelimeler ve küçük taçlardan oluşan kare bir çizimin üzerinde büyük, pürüzlü siyah bir taç bulunan beyaz poster; altında siyah el yazısıyla JEAN-MICHEL BASQUIAT yazıyor.",
    },
  },
  {
    slug: "less-talking-more-kissing",
    title: "Less Talking More Kissing",
    description:
      "A hand-lettered typographic poster: the words LESS TALKING MORE KISSING painted in tall red brush capitals over four lines on a white sheet, with a small signature in the lower right corner.",
    tileCaption: "Brush lettering · red on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with LESS TALKING MORE KISSING hand-painted in large red brush capitals over four lines and a small signature at the bottom right.",
    tr: {
      title: "Less Talking More Kissing",
      description:
        "El yazısıyla hazırlanmış tipografik bir poster: LESS TALKING MORE KISSING sözcükleri beyaz sayfa üzerine dört satırda uzun kırmızı fırça harflerle yazılmış; sağ alt köşede küçük bir imza var.",
      tileCaption: "Fırça yazı · beyaz üzerine kırmızı",
      alt:
        "Beyaz poster; LESS TALKING MORE KISSING sözcükleri dört satırda büyük kırmızı fırça harflerle yazılmış, sağ altta küçük bir imza var.",
    },
  },
];

// Dominant-colour tags per poster, keyed by slug — drives the /posters colour
// filter. Hand-judged from each sheet's palette (2–4 dominant colours, listed
// most prominent first). Keep an entry for every slug above; a missing slug
// resolves to an empty list and the poster only ever shows under "All".
const POSTER_COLORS: Record<string, PosterColor[]> = {
  "winter-people": ["neutral"],
  "summer-people": ["blue"],
  "vintage-pool-day": ["blue", "green"],
  "anatomy-of-a-fall": ["white", "blue"],
  "brubeck-and-basie": ["white", "black"],
  "chicago-jazz-festival": ["red", "yellow"],
  climax: ["red", "white"],
  "fukushima-mon-amour": ["red", "white"],
  gloria: ["black", "white"],
  "joan-miro-granollers": ["neutral", "red"],
  "jules-and-jim": ["green", "white"],
  lavventura: ["blue", "white"],
  londeners: ["white", "blue"],
  "london-olympics": ["orange", "white"],
  "madrid-1982": ["yellow", "black"],
  "max-bill": ["white", "yellow"],
  melancholia: ["green", "white"],
  "montreux-jazz-1983": ["yellow", "pink"],
  "montreux-jazz-festival-10th": ["yellow", "black"],
  "new-york-book-country": ["yellow", "white"],
  "now-is-now": ["yellow", "white"],
  parasite: ["green", "black"],
  "punch-drunk-love": ["blue", "purple"],
  "killing-of-a-sacred-deer": ["blue", "red"],
  "killing-of-a-sacred-deer-alt": ["black", "white"],
  "tragedy-of-macbeth": ["black", "white"],
  "tokyo-film-festival-26th": ["red", "white"],
  "womens-day-march-1975": ["red", "black"],
  "zorba-the-greek": ["black", "white"],
  "hot-dog-spot-london": ["white", "red"],
  "city-on-the-move": ["yellow"],
  "colorful-energy": ["orange", "black"],
  equality: ["red", "yellow"],
  "how-long-is-now": ["black", "white"],
  "sketch-of-manhattan": ["black", "white"],
  "tennis-match-by-the-sea": ["orange", "green"],
  "lure-of-the-underground": ["red", "white"],
  "wait-in-the-tube": ["red", "neutral"],
  "bauhaus-single-eye": ["neutral", "red", "blue"],
  fun: ["neutral", "black", "orange"],
  "happiness-belly-laughing": ["red", "pink"],
  "oh-maria-maria": ["white", "red", "black"],
  "temple-music-festival-1975": ["orange", "yellow", "green"],
  "jour-de-fete": ["blue", "red", "yellow"],
  "basquiat-brainstorming": ["white", "black"],
  "basquiat-drawing": ["white", "black", "neutral"],
  "less-talking-more-kissing": ["white", "red"],
};

// Primary category per poster, keyed by slug — drives /posters/c/[category]
// and the detail-page recommendations. Every slug above must appear here;
// a missing slug throws at module load (see the resolver below) so a new
// poster can't silently ship without a category.
const POSTER_CATEGORY: Record<string, PosterCategory> = {
  "winter-people": "illustration",
  "summer-people": "illustration",
  "vintage-pool-day": "cities-travel",
  "anatomy-of-a-fall": "film-posters",
  "brubeck-and-basie": "music",
  "chicago-jazz-festival": "music",
  climax: "film-posters",
  "fukushima-mon-amour": "film-posters",
  gloria: "film-posters",
  "joan-miro-granollers": "abstract-art",
  "jules-and-jim": "film-posters",
  lavventura: "film-posters",
  londeners: "culture",
  "london-olympics": "sports",
  "madrid-1982": "sports",
  "max-bill": "abstract-art",
  melancholia: "film-posters",
  "montreux-jazz-1983": "music",
  "montreux-jazz-festival-10th": "music",
  "new-york-book-country": "illustration",
  "now-is-now": "typography",
  parasite: "film-posters",
  "punch-drunk-love": "film-posters",
  "killing-of-a-sacred-deer": "film-posters",
  "killing-of-a-sacred-deer-alt": "film-posters",
  "tragedy-of-macbeth": "film-posters",
  "tokyo-film-festival-26th": "film-posters",
  "womens-day-march-1975": "culture",
  "zorba-the-greek": "film-posters",
  "hot-dog-spot-london": "cities-travel",
  "city-on-the-move": "cities-travel",
  "colorful-energy": "abstract-art",
  equality: "culture",
  "how-long-is-now": "culture",
  "sketch-of-manhattan": "cities-travel",
  "tennis-match-by-the-sea": "sports",
  "lure-of-the-underground": "cities-travel",
  "wait-in-the-tube": "cities-travel",
  "bauhaus-single-eye": "abstract-art",
  fun: "typography",
  "happiness-belly-laughing": "typography",
  "oh-maria-maria": "typography",
  "temple-music-festival-1975": "music",
  "jour-de-fete": "film-posters",
  "basquiat-brainstorming": "typography",
  "basquiat-drawing": "abstract-art",
  "less-talking-more-kissing": "typography",
};

// Resolved catalog — sizes derived per poster from its digitalPixels, colours
// merged from POSTER_COLORS, category from POSTER_CATEGORY. Computed at module
// load; callers see the same Poster shape they always did, just no longer
// typed by hand for each entry.
//
// Order: POSTER_DEFS is authored oldest → newest (new entries appended). The
// resolved catalog is REVERSED to newest-first, which is the canonical display
// order across every surface — the /posters hub, category pages, the home-page
// teaser, the editor sidebar, and same-category recommendations all inherit it,
// so the most recently listed posters always lead.
export const POSTERS: Poster[] = POSTER_DEFS.map((p) => {
  const category = POSTER_CATEGORY[p.slug];
  if (!category) {
    throw new Error(`posters.ts: no category set for "${p.slug}"`);
  }
  return {
    ...p,
    sizes: sizesForPixels(p.digitalPixels),
    colors: POSTER_COLORS[p.slug] ?? [],
    category,
  };
}).reverse();

// Colour-filter taxonomy for the listing page. POSTER_COLOR_ORDER fixes the
// chip order; POSTER_COLOR_SWATCH gives each bucket a CSS background value for
// the swatch dot (mono and neutral use gradients/tints rather than a flat hue).
export const POSTER_COLOR_ORDER: PosterColor[] = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "white",
  "neutral",
  "black",
];

export const POSTER_COLOR_SWATCH: Record<PosterColor, string> = {
  red: "#C0392B",
  orange: "#D97A34",
  yellow: "#E3B23C",
  green: "#4C8C5A",
  blue: "#2D5AA8",
  purple: "#8E55C7",
  pink: "#D98BB8",
  white: "#FFFFFF",
  neutral: "#E2D7C0",
  black: "#1F1F1F",
};

export function getPoster(slug: string): Poster | undefined {
  return POSTERS.find((p) => p.slug === slug);
}

// Category surface for the /posters/c/[category] pages. POSTER_CATEGORY_ORDER
// fixes the display order on the hub and in any category list; the helpers
// validate a URL slug and pull a category's posters (catalog order preserved).
export const POSTER_CATEGORY_ORDER: PosterCategory[] = [
  "film-posters",
  "music",
  "cities-travel",
  "sports",
  "abstract-art",
  "illustration",
  "culture",
  "typography",
];

export function isPosterCategory(value: string): value is PosterCategory {
  return (POSTER_CATEGORY_ORDER as string[]).includes(value);
}

export function postersInCategory(category: PosterCategory): Poster[] {
  return POSTERS.filter((p) => p.category === category);
}

// localizedPoster — resolve the four editorial fields for a locale. English
// reads the top-level fields; Turkish reads the `tr` block, falling back to
// the English value for any field a translation happens to omit. Proper nouns
// (film/festival/artist names, years, places) are kept as-is inside `tr`.
export function localizedPoster(poster: Poster, locale: Locale): PosterText {
  if (locale === "tr") {
    return {
      title: poster.tr.title || poster.title,
      description: poster.tr.description || poster.description,
      tileCaption: poster.tr.tileCaption || poster.tileCaption,
      alt: poster.tr.alt || poster.alt,
    };
  }
  return {
    title: poster.title,
    description: poster.description,
    tileCaption: poster.tileCaption,
    alt: poster.alt,
  };
}
