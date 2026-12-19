// Poster catalog — drives the /posters listing and /posters/[slug] detail
// pages. Each entry corresponds to a folder under public/posters/{slug}/
// containing these variants:
//   tile.jpg  ~600 × 900   ~150 KB  listing thumbnail
//   hero.jpg  1500 long side ~150–600 KB large image (footer band, wall
//                                    designer, structured data)
//   hero-<w>.avif / .webp            product-page poster, pre-built at
//                                    HERO_WIDTHS by `npm run image-variants`
//   og.jpg    1200 × 630   ~280 KB  social share card (Facebook /
//                                    Twitter / LinkedIn / Slack)
// The print masters (one folder per poster with its size files) live in
// the offline poster archive and never ship; /Poster/ at the repo root
// (gitignored) only holds a new master while add-poster.mjs ingests it.

import type { Locale } from "@/lib/i18n";
import { HERO_WIDTHS, TILE_WEBP_WIDTH, TILE_WIDTHS } from "@/lib/posterVariants";
import { PRINT_PRICES, framedPrice, printSizeCm, type PrintSizeCode } from "@/lib/printPrices";
import { POSTER_PRINT_SIZES } from "@/lib/posterPrintSizes";
import { POSTER_TR_NAME, describeWithName } from "@/lib/posterNames";

export type PosterSize = {
  code: PrintSizeCode;
  widthCm: number;
  heightCm: number;
  label: string;
  /** Print price (TL). */
  price: number;
  /** Print plus the frame of the same size (TL). */
  framedPrice: number;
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
  /** The name the work is known by in Turkish, when it has one (lib/posterNames). */
  knownAs?: string;
};

/** Card caption: the Turkish name, when there is one, ahead of the caption. */
export function posterCaption(text: PosterText): string {
  return text.knownAs ? `${text.knownAs} · ${text.tileCaption}` : text.tileCaption;
}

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

/** srcset of the pre-built card files (tile-<w>), topped by hero-640. */
export function posterTileSrcSet(slug: string, format: "avif" | "webp"): string {
  const v = POSTER_IMAGE_VERSION[slug];
  const widths = format === "avif" ? TILE_WIDTHS : [TILE_WEBP_WIDTH];
  return [
    ...widths.map((w) => `/posters/${slug}/tile-${w}.${format}${v ? `?v=${v}` : ""} ${w}w`),
    `${posterHeroFile(slug, 640, format)} 640w`,
  ].join(", ");
}

/** The poster whose file this path is, e.g. "/posters/<slug>/hero.jpg". */
export function posterSlugOfPath(file: string): string | undefined {
  return /^\/posters\/([^/]+)\//.exec(file)?.[1];
}

export type PosterCategory =
  | "film-posters"
  | "music"
  | "sports"
  | "cities-travel"
  | "abstract-art"
  | "typography"
  | "culture"
  | "illustration"
  | "pop-art"
  | "food-drink"
  | "vintage-ads"
  | "botanical-nature"
  | "famous-paintings";

export type Poster = {
  slug: string;
  title: string;
  // Short editorial blurb, used on the detail page intro and as the
  // shared description in metadata + JSON-LD.
  description: string;
  // One-sentence tile caption — shorter than `description`, surfaces
  // on the listing grid below the thumbnail.
  tileCaption: string;
  // Print sizes offered (posterPrintSizes.ts) with their prices. Largest
  // first.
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

// A poster's print sizes, largest first, from its list in
// posterPrintSizes.ts. Landscape posters get the sizes turned on their side.
function printSizes(slug: string, pixels: { width: number; height: number }): PosterSize[] {
  const codes = POSTER_PRINT_SIZES[slug];
  if (!codes?.length) throw new Error(`posters.ts: no print sizes for "${slug}"`);
  const landscape = pixels.width > pixels.height;
  return codes
    .map((code) => {
      const { short, long } = printSizeCm(code);
      const [widthCm, heightCm] = landscape ? [long, short] : [short, long];
      return { code, widthCm, heightCm, label: `${widthCm} × ${heightCm} cm`, price: PRINT_PRICES[code], framedPrice: framedPrice(code) };
    })
    .reverse();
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
    title: "Anatomie d'une chute",
    description:
      "A graphic-design poster for Justine Triet's Anatomie d'une chute (Anatomy of a Fall, 2023), winner of the Palme d'Or at Cannes and Best Original Screenplay at the Academy Awards. The film stars Sandra Hüller as a German writer put on trial in the French Alps after her husband is found dead in the snow below their isolated chalet — a forensic, patient courtroom drama about a marriage reconstructed from the witness stand.",
    tileCaption: "Justine Triet · 2023 · Palme d'Or",
    digitalPixels: { width: 3200, height: 4800 },
    alt:
      "Isometric pen-and-ink illustration of a wood-and-glass A-frame chalet cut open like an architectural section, set on a snowed clearing in a bare-tree forest; a small figure stands beside a red shape on the ground in front of the cabin.",
    tr: {
      title: "Anatomie d'une chute",
      description:
        "Justine Triet'in, Cannes'da Altın Palmiye ve Akademi Ödülleri'nde En İyi Özgün Senaryo ödüllerini kazanan Anatomie d'une chute (Anatomy of a Fall, 2023) filmi için bir grafik tasarım afişi. Filmde Sandra Hüller, ücra bir dağ evinin altındaki karda ölü bulunan kocasının ardından Fransız Alpleri'nde yargılanan Alman bir yazarı canlandırıyor — tanık kürsüsünden yeniden kurulan bir evliliğe dair sabırlı, adli bir mahkeme dramı.",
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
    digitalPixels: { width: 7087, height: 10630 },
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
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Festival poster of a golden saxophone in black outline floating across a collage of cobalt, green, red, mustard, and black cut-paper shapes; \"Chicago\" and \"Jazz Fest International 1998\" lettering frames the composition top and bottom.",
    tr: {
      title: "Chicago Jazz Fest",
      description:
        "Chicago'nun caz festivaline adanmış 1998 tarihli afiş: renkli kesme kâğıt şekillerinin üstünde altın sarısı bir saksofon. Üstte CHICAGO, altta JAZZ FEST yazıyor.",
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
    digitalPixels: { width: 7087, height: 10630 },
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
    title: "Jules et Jim",
    description:
      "Reissue poster for François Truffaut's Jules et Jim (1962), starring Jeanne Moreau as Catherine — the woman two friends, an Austrian and a Frenchman, love across thirty years and a world war. Adapted from Henri-Pierre Roché's autobiographical novel; a cornerstone of the French New Wave and the film that made Moreau's smile a generational image.",
    tileCaption: "François Truffaut · 1962 · French New Wave",
    digitalPixels: { width: 5632, height: 7886 },
    alt:
      "Film poster of a red-haired woman laughing with head thrown back against a textured teal-green background; loose white hand-lettered title sits at her shoulder, with a small farmhouse on the lower left and two tiny figures on the lower right.",
    tr: {
      title: "Jules et Jim",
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
    slug: "london-is-the-place-for-me",
    title: "London is the Place for Me",
    description:
      "Eliza Southwood's 2019 poster London is the Place for Me: the HMT Empire Windrush at Tilbury Docks in June 1948, with its Caribbean passengers stepping off the gangway. The Windrush generation takes its name from this ship.",
    tileCaption: "Eliza Southwood · 2019",
    digitalPixels: { width: 5500, height: 7701 },
    alt:
      "Flat-colour illustration of the Empire Windrush ship at dock with a Union Jack on the gangway; in the foreground, a crowd of newly arrived passengers in coats and hats walks toward the viewer, including a girl in a star-printed dress and a man in a red coat with a small dog.",
    tr: {
      title: "London is the Place for Me",
      description:
        "Eliza Southwood'un 2019 tarihli London is the Place for Me posteri: HMT Empire Windrush Haziran 1948'de Tilbury Limanı'nda, Karayipli yolcuları iskeleden iniyor. Windrush kuşağı adını bu gemiden alıyor.",
      tileCaption: "Eliza Southwood · 2019",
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
    digitalPixels: { width: 7087, height: 10630 },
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
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "World-cup poster with a figure in a wide black cape and flat cap seen from behind against a saturated yellow background, with \"Madrid 1982\" hand-brushed in red across the cape; a thin black footer runs along the bottom edge.",
    tr: {
      title: "España '82",
      description:
        "Eduardo Arroyo'nun 1982 FIFA Dünya Kupası için yaptığı Madrid afişi: sarı zeminde arkası dönük bir kaleci ve sırtında kırmızı fırçayla Madrid 1982 yazısı. Finalin oynandığı şehrin afişi.",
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
    digitalPixels: { width: 7087, height: 10630 },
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
    digitalPixels: { width: 7087, height: 10630 },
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
      "A contemporary typographic print built around a line from Ram Dass's book Be Here Now (1971) — \"Now is now. Are you going to be here or not?\" The question is stencilled in handwritten ink beneath a torn block of yellow-green; a sheet that does most of its work as a sentence on a wall.",
    tileCaption: "Ram Dass quote · contemporary typographic print",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Minimalist poster with a flat yellow-green block of paint filling the upper four-fifths of the page with a torn lower edge, sitting on a white ground; handwritten ink text reads \"Now is Now. Are you going to be here or not?\" below.",
    tr: {
      title: "Now is Now",
      description:
        "Ram Dass'ın Be Here Now (1971) kitabındaki bir cümle etrafında kurulmuş çağdaş bir tipografik baskı — \"Now is now. Are you going to be here or not?\" Soru, yırtık bir sarı-yeşil bloğun altına el yazısı mürekkebiyle yazılmış; işinin büyük kısmını bir duvardaki cümle olarak yapan bir afiş.",
      tileCaption: "Ram Dass sözü · çağdaş tipografik baskı",
      alt:
        "Sayfanın üst beşte dördünü dolduran, alt kenarı yırtık, düz sarı-yeşil bir boya bloğunun beyaz zemin üzerinde durduğu minimalist afiş; altında el yazısı mürekkebiyle \"Now is Now. Are you going to be here or not?\" yazıyor.",
    },
  },
  {
    slug: "parasite",
    title: "Gisaengchung",
    description:
      "Korean poster for Bong Joon-ho's Gisaengchung (Parasite, 2019), starring Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong and Choi Woo-shik — a dark social comedy about two families on opposite ends of Seoul that crashes into a single house. Palme d'Or at Cannes 2019 and the first non-English-language film to win the Academy Award for Best Picture.",
    tileCaption: "Bong Joon-ho · 2019 · Palme d'Or · Best Picture",
    digitalPixels: { width: 5892, height: 8250 },
    alt:
      "Film poster of a man in a black shirt with eyes blacked out standing at the centre of a manicured lawn beside a modern glass house, flanked by two other figures with eyes obscured; a small white teepee sits on the lawn at left and a single barefoot leg lies on the grass in the lower-left foreground.",
    tr: {
      title: "Gisaengchung",
      description:
        "Bong Joon-ho'nun Gisaengchung (Parasite, 2019) filminin Kore afişi; başrollerde Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong ve Choi Woo-shik var — Seul'ün iki ayrı ucundaki iki ailenin tek bir evde çarpıştığı kara bir sosyal komedi. 2019 Cannes'da Altın Palmiye'yi kazandı ve En İyi Film Akademi Ödülü'nü alan ilk İngilizce olmayan film oldu.",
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
    digitalPixels: { width: 7087, height: 10630 },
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
      title: "The Killing of a Sacred Deer — Alternative Version",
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
        "Farklı ten renginden, yaştan ve tarzdan onlarca insanın omuz omuza durduğu düz illüstrasyon; ortadaki şişe çizgisi kalabalığı çevreliyor, altta kalın harflerle EQUALITY yazıyor.",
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
        "Berlin-Mitte'deki Kunsthaus Tacheles'in cephesine yazılmış soruyu konu alan siyah beyaz editoryal poster: HOW LONG IS NOW. Fotoğraf, zaman çizelgesi ve küçük notlar bir müze etiketi düzeninde bir arada duruyor.",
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
        "Alfred Leete'nin 1927 tarihli Londra metrosu afişi: şapkalı, paltolu bir kalabalık her yönden UNDERGROUND istasyonunun kapısına koşuyor, üstü açık General otobüsleri kaldırıma yolcu indiriyor.",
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
        "Londra metrosunun Waterloo istasyonunda bir peron: kıvrılan tünel, Elephant & Castle'a giden kırmızı tren ve sarı çizginin gerisinde bekleyen yolcular. Düz renkler ve kalın konturlarla çizilmiş çağdaş bir grafik poster.",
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
        "Kırmızı zemin üzerine pembe fırça yazısıyla bir tipografi posteri: \"Happiness is belly laughing with friends\" cümlesi, düz kırmızı bir zemin üzerine uzun pembe fırça harflerle yazılmış ve sayfayı kenardan kenara dolduruyor.",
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
    title: "Brainstorming, after Basquiat",
    description:
      "A contemporary black-ink arrangement on white, built from Jean-Michel Basquiat's words and marks: a long hand-lettered quote from the artist about painting, scattered words, arrows and crowns, a red scribbled crown, and JEAN-MICHEL BASQUIAT in heavy brush capitals near the foot of the page.",
    tileCaption: "Basquiat-style collage · black ink and a red crown on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster covered in hand-drawn black lettering, crowns, arrows and scribbles in Basquiat's style, with a block of hand-lettered quotation in the middle, a small red crown and the name BASQUIAT in large black brush letters near the bottom.",
    tr: {
      title: "Brainstorming, after Basquiat",
      description:
        "Basquiat'ın sözlerinden ve işaretlerinden kurulmuş çağdaş bir düzenleme: beyaz üzerine siyah mürekkeple sanatçının resim üzerine elle yazılmış uzun bir sözü, dağınık kelimeler, oklar ve taçlar, kırmızı karalanmış bir taç ve sayfanın altına yakın kalın fırça harflerle JEAN-MICHEL BASQUIAT.",
      tileCaption: "Basquiat tarzı kolaj · beyaz üzerine siyah mürekkep ve kırmızı taç",
      alt:
        "Basquiat üslubunda elle çizilmiş siyah yazılar, taçlar, oklar ve karalamalarla dolu beyaz poster; ortada elle yazılmış bir alıntı bloğu, küçük kırmızı bir taç ve altta büyük siyah fırça harflerle BASQUIAT adı yer alıyor.",
    },
  },
  {
    slug: "basquiat-drawing",
    title: "Beat Bop, after Basquiat",
    description:
      "A contemporary adaptation of Jean-Michel Basquiat's 1983 Beat Bop record sleeve: a large black crown painted over a square of fine brown sketches, words, arrows and small crowns, set on a white sheet with JEAN-MICHEL BASQUIAT in black hand lettering below.",
    tileCaption: "After Basquiat's Beat Bop sleeve · black crown over brown sketches",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a square drawing of thin brown lines, words and small crowns, overlaid by a large rough black crown; JEAN-MICHEL BASQUIAT is hand-lettered in black underneath.",
    tr: {
      title: "Beat Bop, after Basquiat",
      description:
        "Basquiat'ın 1983 tarihli Beat Bop plak kapağından çağdaş bir uyarlama: ince kahverengi eskizler, kelimeler, oklar ve küçük taçlardan oluşan bir karenin üzerine boyanmış büyük siyah bir taç; beyaz sayfanın altında siyah el yazısıyla JEAN-MICHEL BASQUIAT.",
      tileCaption: "Basquiat'ın Beat Bop kapağından uyarlama · kahverengi eskizler üzerine siyah taç",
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
        "Beyaz sayfaya kırmızı fırça yazısıyla bir tipografi posteri: LESS TALKING MORE KISSING sözcükleri beyaz sayfa üzerine dört satırda uzun kırmızı fırça harflerle yazılmış; sağ alt köşede küçük bir imza var.",
      tileCaption: "Fırça yazı · beyaz üzerine kırmızı",
      alt:
        "Beyaz poster; LESS TALKING MORE KISSING sözcükleri dört satırda büyük kırmızı fırça harflerle yazılmış, sağ altta küçük bir imza var.",
    },
  },
  {
    slug: "bauhaus-alternative",
    title: "Bauhaus Alternative",
    description:
      "A Bauhaus tribute built from tall black letters that stack and fold into a frame, crossed by thin primary-colour lines, a blue square, a yellow triangle and a red circle, all printed over the creases of a pasted street poster.",
    tileCaption: "Bauhaus lettering · primary colours on creased paper",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster with BAUHAUS spelled in tall black letters forming a frame, thin red, blue and yellow lines, a blue square, a yellow triangle and a red stamp-like circle, on white paper with a wrinkled texture.",
    tr: {
      title: "Bauhaus Alternative",
      description:
        "Uzun siyah harflerin üst üste binip bir çerçeveye dönüştüğü bir Bauhaus saygı posteri: ince ana renk çizgileri, mavi bir kare, sarı bir üçgen ve kırmızı bir daire, sokağa yapıştırılmış bir afişin kırışıkları üzerine basılmış.",
      tileCaption: "Bauhaus yazısı · kırışık kâğıt üzerinde ana renkler",
      alt:
        "Uzun siyah harflerle yazılmış BAUHAUS sözcüğünün bir çerçeve oluşturduğu poster; ince kırmızı, mavi ve sarı çizgiler, mavi bir kare, sarı bir üçgen ve mühür gibi kırmızı bir daire, kırışık dokulu beyaz kâğıt üzerinde.",
    },
  },
  {
    slug: "amsterdam",
    title: "Amsterdam",
    description:
      "A printmaking-style travel poster of Amsterdam: a row of gabled canal houses in red and blue, a bicycle on the bridge railing, and a tour boat with a family of ducks on the water below, finished with the city's name in bold capitals.",
    tileCaption: "Canal houses and a tour boat · red and blue",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Illustrated poster of narrow gabled Amsterdam houses in blue and red above a pink brick quay with a bicycle, a red canal boat and ducks on blue water, and AMSTERDAM in white capitals on a blue band.",
    tr: {
      title: "Amsterdam",
      description:
        "Baskı resmi tadında bir Amsterdam seyahat posteri: kırmızı ve maviyle çizilmiş üçgen çatılı kanal evleri, köprü korkuluğuna dayanmış bir bisiklet, sudaki tur teknesi ve bir ördek ailesi; altta kalın harflerle şehrin adı.",
      tileCaption: "Kanal evleri ve tur teknesi · kırmızı ve mavi",
      alt:
        "Pembe tuğla rıhtımın üzerinde mavi ve kırmızı dar, üçgen çatılı Amsterdam evleri, bir bisiklet, mavi suda kırmızı bir kanal teknesi ve ördekler; mavi bir bantta beyaz büyük harflerle AMSTERDAM.",
    },
  },
  {
    slug: "aperol-spritz",
    title: "Aperol Spritz",
    description:
      "A playful cocktail illustration: an oversized stemmed glass of orange spritz with ice cubes and an orange slice, the drink's name cut out in chunky hand-drawn letters, set on soft pink inside a blue border.",
    tileCaption: "Cocktail illustration · orange on pink",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Pink poster with a blue border showing a large outlined cocktail glass filled with orange drink, ice cubes and an orange slice, with APEROL SPRITZ in chunky orange hand-drawn letters and small white sparkles.",
    tr: {
      title: "Aperol Spritz",
      description:
        "Neşeli bir kokteyl illüstrasyonu: buz küpleri ve portakal dilimiyle dolu, ayaklı büyük bir turuncu spritz kadehi; içkinin adı iri, elle çizilmiş harflerle yazılmış; mavi çerçeve içinde yumuşak pembe zemin.",
      tileCaption: "Kokteyl illüstrasyonu · pembe üzerine turuncu",
      alt:
        "Mavi çerçeveli pembe poster; buz küpleri ve portakal dilimiyle turuncu içkiyle dolu büyük bir kadeh, iri turuncu el yazısı harflerle APEROL SPRITZ ve küçük beyaz parıltılar.",
    },
  },
  {
    slug: "bauhaus-sketch",
    title: "Bauhaus Sketch",
    description:
      "A centenary poster for the Bauhaus, 1919–2019: a red and yellow sun, blue and black squares and slanted red planes, all built from rough crosshatched pencil strokes over warm paper, with the dates set in thin capitals.",
    tileCaption: "Bauhaus 1919–2019 · crosshatched red, blue and black",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Abstract poster with a large red and yellow circle, blue and dark red squares and angled black and red shapes drawn with scratchy crosshatching on off-white paper, and BAUHAUS 1919–2019 in thin grey capitals.",
    tr: {
      title: "Bauhaus Sketch",
      description:
        "Bauhaus'un 100. yılı için bir poster, 1919–2019: kırmızı-sarı bir güneş, mavi ve siyah kareler, eğik kırmızı düzlemler; hepsi sıcak tonlu kâğıt üzerine kaba, çapraz kurşun kalem taramalarıyla kurulmuş, tarihler ince büyük harflerle.",
      tileCaption: "Bauhaus 1919–2019 · taranmış kırmızı, mavi ve siyah",
      alt:
        "Kırık beyaz kâğıt üzerinde çapraz taramalarla çizilmiş büyük kırmızı-sarı bir daire, mavi ve koyu kırmızı kareler ve eğik siyah ve kırmızı biçimler; ince gri büyük harflerle BAUHAUS 1919–2019.",
    },
  },
  {
    slug: "cafe-terrace-at-night",
    title: "Terrasse du café le soir",
    description:
      "Vincent van Gogh's 1888 painting of a café terrace on a square in Arles: a yellow awning glowing under gaslight, tables spilling onto the cobblestones, and a deep blue sky scattered with stars. The original hangs in the Kröller-Müller Museum in the Netherlands.",
    tileCaption: "Vincent van Gogh · Arles, 1888",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Painting of a lamp-lit café terrace with a bright yellow awning and wall, small tables on an orange-brown cobbled street, dark blue buildings and a starry night sky.",
    tr: {
      title: "Terrasse du café le soir",
      description:
        "Vincent van Gogh'un 1888'de Arles'daki bir meydanda bulunan kafe terasını resmettiği tablo: gaz lambasının ışığında parlayan sarı tente, parke taşlarına taşan masalar ve yıldızlarla dolu koyu mavi bir gökyüzü. Orijinali Hollanda'daki Kröller-Müller Müzesi'nde.",
      tileCaption: "Vincent van Gogh · Arles, 1888",
      alt:
        "Parlak sarı tenteli ve duvarlı, lambayla aydınlanan bir kafe terası; turuncu-kahverengi parke taşlı sokakta küçük masalar, koyu mavi binalar ve yıldızlı gece gökyüzü.",
    },
  },
  {
    slug: "crack-is-wack",
    title: "Crack Is Wack",
    description:
      "Keith Haring's Crack Is Wack, the warning he painted in New York in 1986: bold black outlines of figures, a skull and money signs packed across a red-orange field, with the title in his hand-drawn bubble letters.",
    tileCaption: "Keith Haring · NYC, 1986",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Landscape poster in red-orange covered with Keith Haring's black-outlined figures, a skull, dollar signs and flames, with CRACK IS WACK and NYC 1986 in large hand-drawn outlined letters.",
    tr: {
      title: "Crack Is Wack",
      description:
        "Keith Haring'in 1986'da New York'ta yaptığı uyarı çalışması Crack Is Wack: kırmızı-turuncu bir zemine sıkıştırılmış kalın siyah konturlu figürler, bir kafatası ve para işaretleri; başlık, sanatçının elle çizdiği balon harflerle.",
      tileCaption: "Keith Haring · New York, 1986",
      alt:
        "Keith Haring'in siyah konturlu figürleri, bir kafatası, dolar işaretleri ve alevlerle dolu kırmızı-turuncu yatay poster; büyük, elle çizilmiş konturlu harflerle CRACK IS WACK ve NYC 1986.",
    },
  },
  {
    slug: "crack-is-wack-white",
    title: "Crack Is Wack (White)",
    description:
      "The white version of Keith Haring's Crack Is Wack: a red band with the slogan in black runs across the middle, with his outlined figures, a dragon and dancing bodies drawn in black line above and below.",
    tileCaption: "Keith Haring · black line and a red band on white",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Landscape white poster with CRACK IS WACK! in black letters on a red band across the centre, a black line drawing of a winged dragon above and a row of Haring's figures with crossed-out eyes below.",
    tr: {
      title: "Crack Is Wack (White)",
      description:
        "Keith Haring'in Crack Is Wack çalışmasının beyaz versiyonu: ortadan geçen kırmızı bantta siyah harflerle slogan; üstte ve altta siyah çizgiyle çizilmiş konturlu figürler, bir ejderha ve dans eden bedenler.",
      tileCaption: "Keith Haring · beyaz üzerine siyah çizgi ve kırmızı bant",
      alt:
        "Beyaz yatay poster; ortada kırmızı bir bant üzerinde siyah harflerle CRACK IS WACK!, üstte kanatlı bir ejderhanın siyah çizimi, altta gözleri çarpı işaretli Haring figürlerinden bir sıra.",
    },
  },
  {
    slug: "daily-problems",
    title: "Your Problems Are Definitely Over",
    description:
      "A tongue-in-cheek pharmacy shelf: bottles, blister packs and boxes promising perfect love, corporate happiness and stronger-than-ever results, drawn in flat outlined shapes beneath the deadpan headline that your problems are definitely over.",
    tileCaption: "Satirical illustration · flat pastels on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a bold black headline at top left and small lists of promises beside it; below, a pile of outlined medicine bottles, boxes and pill packs in pink, green, blue and orange with ironic product labels.",
    tr: {
      title: "Your Problems Are Definitely Over",
      description:
        "Esprili bir eczane rafı: kusursuz aşk, kurumsal mutluluk ve her zamankinden güçlü sonuçlar vaat eden şişeler, blister paketler ve kutular, düz ve konturlu biçimlerle çizilmiş; üstte sorunlarının kesinlikle bittiğini söyleyen ifadesiz bir başlık.",
      tileCaption: "Hiciv illüstrasyon · beyaz üzerine düz pastel tonlar",
      alt:
        "Beyaz poster; sol üstte kalın siyah bir başlık ve yanında küçük vaat listeleri; altta pembe, yeşil, mavi ve turuncu renkte, ironik etiketli konturlu ilaç şişeleri, kutular ve hap paketlerinden bir yığın.",
    },
  },
  {
    slug: "decadent-young-woman",
    title: "Jove decadent",
    description:
      "Ramon Casas's 1899 painting of a young woman after a dance, sprawled across a green sofa in a black dress with a small book in her hand. A key work of Catalan modernisme, now in the Museu de Montserrat.",
    tileCaption: "Ramon Casas · 1899",
    digitalPixels: { width: 8268, height: 5906 },
    alt:
      "Landscape painting of a woman in a long dark dress lying across a deep green sofa with green cushions, one arm over the back holding a small yellow book, her head tipped back.",
    tr: {
      title: "Jove decadent",
      description:
        "Ramon Casas'ın 1899 tarihli tablosu: dans sonrası yorgun düşmüş genç bir kadın, siyah elbisesiyle yeşil bir kanepeye uzanmış, elinde küçük bir kitap. Katalan modernizminin önemli eserlerinden; Museu de Montserrat'ta.",
      tileCaption: "Ramon Casas · 1899",
      alt:
        "Koyu yeşil kanepeye ve yeşil yastıklara uzanmış, uzun koyu elbiseli bir kadının yatay tablosu; bir kolu kanepenin arkasında, elinde küçük sarı bir kitap, başı geriye düşmüş.",
    },
  },
  {
    slug: "floresta-donut",
    title: "Floresta Donut",
    description:
      "A Japanese shop poster for Floresta, the Nara donut maker founded in 2002: photographed glazed and sugared doughnuts float across a white page around a small line-drawn deer, with a gentle Japanese line along the bottom.",
    tileCaption: "Doughnuts and a deer · Nara",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with photographs of pink-glazed, plain, chocolate-striped and sugared doughnuts scattered around a small line drawing of a deer, the floresta logo at top left and black Japanese text at the bottom.",
    tr: {
      title: "Floresta Donut",
      description:
        "Nara'da 2002'den beri donut yapan Floresta için Japon tarzı bir dükkân posteri: sırlı ve şekerli donut fotoğrafları, küçük çizgisel bir geyiğin çevresinde beyaz sayfaya dağılmış; altta yumuşak bir Japonca satır.",
      tileCaption: "Donutlar ve bir geyik · Nara",
      alt:
        "Pembe sırlı, sade, çikolata çizgili ve şekerli donut fotoğraflarının küçük çizgisel bir geyiğin çevresine dağıldığı beyaz poster; sol üstte floresta logosu, altta siyah Japonca yazı.",
    },
  },
  {
    slug: "food-and-wine",
    title: "Food & Wine",
    description:
      "A hand-lettered bistro menu as a poster: a blue wine bottle pouring a red ribbon into glasses, a hanging bulb and a sprig of leaves, with lists of antipasti, pasta, pizza and drinks written in loose black capitals.",
    tileCaption: "Bistro menu · blue and red on cream",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Cream poster with FOOD & WINE in brush lettering, a blue-outlined bottle pouring red wine into two glasses, a hanging light bulb, blue leaves and handwritten menu lists of dishes and drinks.",
    tr: {
      title: "Food & Wine",
      description:
        "Poster olarak tasarlanmış, elle yazılmış bir bistro menüsü: kadehlere kırmızı bir şerit döken mavi bir şarap şişesi, sarkan bir ampul ve bir dal yaprak; antipasti, makarna, pizza ve içecek listeleri gevşek siyah büyük harflerle.",
      tileCaption: "Bistro menüsü · krem üzerine mavi ve kırmızı",
      alt:
        "Krem renkli poster; fırça yazıyla FOOD & WINE, iki kadehe kırmızı şarap döken mavi konturlu bir şişe, sarkan bir ampul, mavi yapraklar ve elle yazılmış yemek ve içecek listeleri.",
    },
  },
  {
    slug: "girl-with-a-pearl-earring",
    title: "Meisje met de parel",
    description:
      "Johannes Vermeer's portrait from around 1665: a girl in a blue and yellow turban turns over her shoulder against a dark background, a single pearl catching the light at her ear. The original is in the Mauritshuis in The Hague.",
    tileCaption: "Johannes Vermeer · c. 1665",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Painting of a young woman looking over her shoulder towards the viewer, wearing a blue and yellow head wrap and a large pearl earring, against a deep black background.",
    tr: {
      title: "Meisje met de parel",
      description:
        "Johannes Vermeer'in 1665 civarında yaptığı portre: mavi-sarı türbanlı bir genç kız koyu bir fonun önünde omzunun üzerinden dönüyor; kulağındaki tek inci ışığı yakalıyor. Orijinali Lahey'deki Mauritshuis'te.",
      tileCaption: "Johannes Vermeer · yak. 1665",
      alt:
        "Mavi-sarı bir başörtüsü ve büyük bir inci küpe takmış, omzunun üzerinden izleyiciye bakan genç bir kadının koyu siyah fon önündeki tablosu.",
    },
  },
  {
    slug: "ground-swell",
    title: "Ground Swell",
    description:
      "Edward Hopper's 1939 painting of a sailboat crossing a turquoise swell under a sky of high white clouds, its crew watching a bell buoy rocking in the water. Printed with a wide white border, like a mounted print. The original is at the National Gallery of Art in Washington.",
    tileCaption: "Edward Hopper · 1939",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Landscape painting with a white border: a white sailboat with four people on deck heeling on light turquoise water beside a dark bell buoy, under a blue sky with streaks of white cloud.",
    tr: {
      title: "Ground Swell",
      description:
        "Edward Hopper'ın 1939 tarihli tablosu: yüksek beyaz bulutlu bir gökyüzü altında turkuaz dalgaları aşan bir yelkenli ve suda sallanan çanlı şamandırayı izleyen mürettebat. Paspartulu bir baskı gibi geniş beyaz kenarla basılır. Orijinali Washington'daki National Gallery of Art'ta.",
      tileCaption: "Edward Hopper · 1939",
      alt:
        "Beyaz kenarlı yatay tablo: açık turkuaz suda yan yatmış, güvertesinde dört kişi bulunan beyaz bir yelkenli ve yanında koyu renkli çanlı bir şamandıra; beyaz bulut şeritli mavi gökyüzü.",
    },
  },
  {
    slug: "portrait-of-a-chair",
    title: "Portrait of a Chair",
    description:
      "An office chair reduced to flat colour: the curve of a seat and backrest, the arm, the gas lift and the base drawn in red, yellow, blue and orange blocks, cropped close so it reads almost as an abstract composition.",
    tileCaption: "Office chair · red, yellow and blue",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster of a close-cropped side view of an office chair built from flat shapes: a red background, a yellow seat, blue and orange armrest lines, a yellow column and a blue base with white wheels.",
    tr: {
      title: "Portrait of a Chair",
      description:
        "Düz renklere indirgenmiş bir ofis sandalyesi: oturak ve sırtlığın kavisi, kolçak, amortisör ve ayak kırmızı, sarı, mavi ve turuncu bloklarla çizilmiş; o kadar yakından kırpılmış ki neredeyse soyut bir kompozisyon gibi okunuyor.",
      tileCaption: "Ofis sandalyesi · kırmızı, sarı ve mavi",
      alt:
        "Düz biçimlerle kurulmuş, yakından kırpılmış yandan bir ofis sandalyesi: kırmızı zemin, sarı oturak, mavi ve turuncu kolçak çizgileri, sarı bir kolon ve beyaz tekerlekli mavi bir ayak.",
    },
  },
  {
    slug: "basquiat-street-art",
    title: "Abstract Street Art",
    description:
      "A street-art print in the spirit of Jean-Michel Basquiat: two crude faces side by side, one pink with a gaping toothy mouth and striped chest, one black like a mask, over scratched lines, numbers and drips, with BASQUIAT and 1988 lettered above.",
    tileCaption: "Basquiat-style street art · pink and black",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster framing a raw painting of a pink figure with wide eyes and bared teeth beside a black mask-like figure, surrounded by scribbled lines and numbers; BASQUIAT is hand-lettered above with 1988 at top right.",
    tr: {
      title: "Abstract Street Art",
      description:
        "Jean-Michel Basquiat ruhunda bir sokak sanatı baskısı: yan yana iki kaba yüz, biri sırıtan dişli ağzı ve çizgili göğsüyle pembe, diğeri maske gibi siyah; çiziklerin, sayıların ve damlaların üzerinde; üstte BASQUIAT ve 1988 yazıyor.",
      tileCaption: "Basquiat tarzı sokak sanatı · pembe ve siyah",
      alt:
        "Beyaz zemine yerleştirilmiş ham bir resim: iri gözlü, dişlerini gösteren pembe bir figür ve yanında maske gibi siyah bir figür, çevrelerinde karalanmış çizgiler ve sayılar; üstte el yazısıyla BASQUIAT, sağ üstte 1988.",
    },
  },
  {
    slug: "white-rabbit",
    title: "White Rabbit",
    description:
      "A nod to Jefferson Airplane's White Rabbit: a pattern of leaping red-orange hares fills a soft pink panel on white paper, framed by two lines of lettering in the same warm red at top and bottom.",
    tileCaption: "Leaping hares · red on pink",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a large pink rectangle filled with a repeating pattern of red-orange leaping rabbits, a line of bold red-brown lettering above it and two smaller lines below.",
    tr: {
      title: "White Rabbit",
      description:
        "Jefferson Airplane'in White Rabbit şarkısına bir gönderme: beyaz kâğıt üzerindeki yumuşak pembe bir paneli sıçrayan kırmızı-turuncu tavşanlardan bir desen dolduruyor; üstte ve altta aynı sıcak kırmızıyla iki satır yazı.",
      tileCaption: "Sıçrayan tavşanlar · pembe üzerine kırmızı",
      alt:
        "Sıçrayan kırmızı-turuncu tavşanlardan oluşan tekrarlı bir desenle dolu büyük pembe bir dikdörtgen içeren beyaz poster; üstünde kalın kırmızı-kahverengi bir satır yazı, altında iki küçük satır.",
    },
  },
  {
    slug: "joan-miro-1949",
    title: "Miró, El Sol 1949",
    description:
      "An exhibition-style Miró poster built around his 1949 imagery of El Sol (The Sun): black biomorphic figures, stars and a floating orange sun on warm off-white, above MIRÓ in heavy serif capitals with dots in yellow, blue, red and green.",
    tileCaption: "Joan Miró · El Sol, 1949",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Off-white poster with Miró-style black shapes, thin lines, small stars, an orange oval and touches of blue, red, green and yellow; MIRÓ below in large black serif letters with coloured dots, and a small line of Danish exhibition text.",
    tr: {
      title: "Miró, El Sol 1949",
      description:
        "Miró'nun 1949 tarihli El Sol (Güneş) imgeleri etrafında kurulmuş, sergi afişi tarzında bir poster: sıcak kırık beyaz zemin üzerinde siyah biyomorfik figürler, yıldızlar ve havada duran turuncu bir güneş; altta sarı, mavi, kırmızı ve yeşil noktalarla ağır serifli MIRÓ yazısı.",
      tileCaption: "Joan Miró · El Sol, 1949",
      alt:
        "Miró üslubunda siyah biçimler, ince çizgiler, küçük yıldızlar, turuncu bir oval ve mavi, kırmızı, yeşil, sarı dokunuşlar içeren kırık beyaz poster; altta renkli noktalarla büyük siyah serif harflerle MIRÓ ve küçük bir satır Danca sergi yazısı.",
    },
  },
  {
    slug: "joan-miro-1966",
    title: "Miró, Lyngby 1966",
    description:
      "Poster for a June 1966 Joan Miró exhibition at Lyngby Rådhus in Denmark: a single bold red figure with a star-like burst beside it on a white sheet, over MIRÓ in black serif capitals and a red rule listing painting, lithography, woodcut, etching and gouache.",
    tileCaption: "Joan Miró · Lyngby Rådhus, 1966",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a large red brush-painted figure and a red star shape, MIRÓ in black serif capitals beneath, a red line and small black text with the exhibition dates, 11–30 June 1966.",
    tr: {
      title: "Miró, Lyngby 1966",
      description:
        "Joan Miró'nun Haziran 1966'da Danimarka'daki Lyngby Rådhus'ta açılan sergisinin afişi: beyaz sayfada tek bir kalın kırmızı figür ve yanında yıldız gibi bir patlama; altta siyah serif harflerle MIRÓ ve resim, litografi, ağaç baskı, gravür ve guaş tekniklerini sıralayan kırmızı bir çizgi.",
      tileCaption: "Joan Miró · Lyngby Rådhus, 1966",
      alt:
        "Büyük, fırçayla boyanmış kırmızı bir figür ve kırmızı bir yıldız biçimi içeren beyaz poster; altında siyah serif harflerle MIRÓ, kırmızı bir çizgi ve 11–30 Haziran 1966 sergi tarihlerinin yazdığı küçük siyah metin.",
    },
  },
  {
    slug: "keith-haring-tony-shafrazi",
    title: "Keith Haring at Tony Shafrazi",
    description:
      "Keith Haring's poster for his show at Tony Shafrazi Gallery, 163 Mercer Street, New York, running from December 1983 into January 1984: a striding red figure covered in white patterns stands against a black-and-white field of his signature glyphs.",
    tileCaption: "Keith Haring · Tony Shafrazi Gallery, 1983–84",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster of a dancing red human figure painted all over with white line patterns, set against a dense black-and-white background of Haring's drawn symbols, with the gallery's address and dates handwritten along the bottom.",
    tr: {
      title: "Keith Haring at Tony Shafrazi",
      description:
        "Keith Haring'in Aralık 1983'ten Ocak 1984'e uzanan, New York'ta 163 Mercer Street'teki Tony Shafrazi Gallery sergisinin afişi: üzeri beyaz desenlerle kaplı, adım atan kırmızı bir figür, sanatçının imza işaretlerinden oluşan siyah-beyaz bir zeminin önünde.",
      tileCaption: "Keith Haring · Tony Shafrazi Gallery, 1983–84",
      alt:
        "Üzeri beyaz çizgi desenleriyle boyanmış, dans eden kırmızı bir insan figürü; arkada Haring'in çizdiği işaretlerden oluşan yoğun siyah-beyaz bir zemin, altta el yazısıyla galeri adresi ve tarihler.",
    },
  },
  {
    slug: "lighthouse-hill",
    title: "Lighthouse Hill",
    description:
      "Edward Hopper's 1927 painting of a white lighthouse and keeper's house on a dark grassy rise in Maine, caught in low sunlight against a clear blue sky. Printed with a wide white border, like a mounted print. The original is at the Dallas Museum of Art.",
    tileCaption: "Edward Hopper · 1927",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Landscape painting with a white border: a white lighthouse and a pale house with a dark roof on top of a shadowed green hill, lit from the side under a deep blue sky.",
    tr: {
      title: "Lighthouse Hill",
      description:
        "Edward Hopper'ın 1927 tarihli tablosu: Maine'de koyu çimenli bir tepenin üzerinde beyaz bir deniz feneri ve bekçi evi, açık mavi gökyüzünün önünde alçak güneşin ışığında. Paspartulu bir baskı gibi geniş beyaz kenarla basılır. Orijinali Dallas Museum of Art'ta.",
      tileCaption: "Edward Hopper · 1927",
      alt:
        "Beyaz kenarlı yatay tablo: gölgeli yeşil bir tepenin üzerinde beyaz bir deniz feneri ve koyu çatılı açık renkli bir ev, koyu mavi gökyüzü altında yandan aydınlanmış.",
    },
  },
  {
    slug: "love-wins",
    title: "Stand for Love",
    description:
      "A typographic poster against prejudice: LOVE set in huge red capitals across a pale grey sheet, with two hands of different skin tones reaching in from either side and clasping in the middle of the word.",
    tileCaption: "Typography · red on grey",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Light grey poster with LOVE in very large red letters over two lines and a black-and-white photograph of two clasped hands, one lighter and one darker, reaching in from the top corners.",
    tr: {
      title: "Stand for Love",
      description:
        "Önyargıya karşı tipografik bir poster: açık gri sayfaya dev kırmızı büyük harflerle yazılmış LOVE sözcüğü; iki yandan uzanan farklı ten renginde iki el, sözcüğün ortasında birbirini tutuyor.",
      tileCaption: "Tipografi · gri üzerine kırmızı",
      alt:
        "İki satırda çok büyük kırmızı harflerle LOVE yazan açık gri poster; üst köşelerden uzanıp ortada birleşen, biri açık biri koyu tenli iki elin siyah-beyaz fotoğrafı.",
    },
  },
  {
    slug: "mad-men",
    title: "Mad Men",
    description:
      "Milton Glaser's 2012 poster for the television series Mad Men: a black silhouette of a man on a sofa, seen from behind, faces a swirling psychedelic panel of flowers, a woman's face, cocktails and lipstick in saturated colour.",
    tileCaption: "Milton Glaser · 2012",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster with MAD MEN in red and white capitals over a dense, colourful psychedelic illustration of flowers, a green-skinned woman's face, a cocktail glass and a lipstick, with a black silhouette of a seated man at the bottom left.",
    tr: {
      title: "Mad Men",
      description:
        "Milton Glaser'ın 2012'de Mad Men dizisi için yaptığı afiş: arkadan görülen, kanepede oturan bir adamın siyah silüeti; karşısında çiçekler, bir kadın yüzü, kokteyller ve rujlarla dolu, doygun renkli psikedelik bir pano.",
      tileCaption: "Milton Glaser · 2012",
      alt:
        "Kırmızı ve beyaz büyük harflerle MAD MEN; altında çiçekler, yeşil tenli bir kadın yüzü, bir kokteyl kadehi ve bir ruj içeren yoğun, renkli psikedelik bir illüstrasyon; sol altta oturan bir adamın siyah silüeti.",
    },
  },
  {
    slug: "montreal-1976",
    title: "Montréal 1976",
    description:
      "A poster for the 1976 Summer Olympics in Montréal: the Games' emblem, an M of rounded bars rising from the five rings, drawn large in green, blue, yellow, orange and purple on a solid red field, with bilingual French and English titles above.",
    tileCaption: "Summer Olympics · Montréal, 1976",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Red poster with Montréal 1976 in bold black type, small bilingual Olympic text and emblem at the top, and a large emblem of five rounded coloured bars over five interlinked circles outlined in black.",
    tr: {
      title: "Montréal 1976",
      description:
        "Montréal'deki 1976 Yaz Olimpiyatları için bir afiş: oyunların amblemi olan, beş halkadan yükselen yuvarlak çubuklardan bir M; düz kırmızı zemine yeşil, mavi, sarı, turuncu ve mor renklerle büyük çizilmiş, üstte Fransızca ve İngilizce başlıklar.",
      tileCaption: "Yaz Olimpiyatları · Montréal, 1976",
      alt:
        "Kalın siyah harflerle Montréal 1976 yazan kırmızı poster; üstte küçük iki dilli olimpiyat yazıları ve amblem, ortada siyah konturlu beş halkanın üzerinden yükselen beş renkli, yuvarlak çubuktan büyük bir amblem.",
    },
  },
  {
    slug: "negroni",
    title: "Negroni",
    description:
      "A cut-paper style cocktail poster: a red Negroni in a tumbler with an orange wheel and a white ice cube, black stars scattered around it, and the name broken into big cream letters above and below, all on turquoise green.",
    tileCaption: "Cocktail illustration · red and orange on turquoise",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Turquoise poster with a red drink in a dark-outlined glass, an orange slice on the rim, a white square ice cube and black four-pointed stars, with NEGRONI split into large cream cut-out letters above and below the glass.",
    tr: {
      title: "Negroni",
      description:
        "Kesik kâğıt tadında bir kokteyl posteri: portakal dilimi ve beyaz bir buz küpüyle kısa bardakta kırmızı bir Negroni, çevresine dağılmış siyah yıldızlar; adı üstte ve altta iri krem harflere bölünmüş, hepsi turkuaz yeşil zeminde.",
      tileCaption: "Kokteyl illüstrasyonu · turkuaz üzerine kırmızı ve turuncu",
      alt:
        "Turkuaz poster; koyu konturlu bir bardakta kırmızı bir içki, kenarında portakal dilimi, beyaz kare bir buz küpü ve siyah dört köşeli yıldızlar; NEGRONI sözcüğü bardağın üstüne ve altına bölünmüş iri krem renkli kesik harflerle.",
    },
  },
  {
    slug: "bauhaus-riot",
    title: "Bauhaus Riot",
    description:
      "A loud Bauhaus-inspired composition: a large staring eye, a lightning bolt, circles and checkerboard bands collide in orange, teal, blue and black, held together by a thin line that zigzags across the page.",
    tileCaption: "Bauhaus geometry · orange, teal and blue",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster with bold geometric shapes in orange, teal, dark blue, black and cream, including a large eye, a jagged black lightning shape, three coloured dots and black-and-white stripes, with BAUHAUS and a small caption at the bottom.",
    tr: {
      title: "Bauhaus Riot",
      description:
        "Bauhaus'tan esinlenen gürültülü bir kompozisyon: büyük, dik bakan bir göz, bir şimşek, daireler ve dama tahtası bantlar turuncu, petrol yeşili, mavi ve siyahla çarpışıyor; hepsini sayfada zikzak çizen ince bir çizgi bir arada tutuyor.",
      tileCaption: "Bauhaus geometrisi · turuncu, petrol yeşili ve mavi",
      alt:
        "Turuncu, petrol yeşili, lacivert, siyah ve krem renkli kalın geometrik biçimlerden oluşan poster: büyük bir göz, pürüzlü siyah bir şimşek, üç renkli nokta ve siyah-beyaz şeritler; altta BAUHAUS ve küçük bir açıklama.",
    },
  },
  {
    slug: "pan-am-london",
    title: "To London by Jet Clipper",
    description:
      "A vintage-style Pan Am travel poster: a uniformed bus conductor swings from the back of a red double-decker, reaching up to the tall letters of LONDON, with a whirl of city sights behind him and the airline's name across the foot.",
    tileCaption: "Vintage airline poster · London",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Blue poster with TO LONDON BY JET CLIPPER in tall cream and yellow letters, a conductor in a dark uniform leaning out from a red London bus, small colourful city landmarks in the middle, and PAN AM in yellow at the bottom.",
    tr: {
      title: "To London by Jet Clipper",
      description:
        "Vintage tarzda bir Pan Am seyahat afişi: üniformalı bir otobüs biletçisi kırmızı bir çift katlı otobüsün arkasından sarkıp LONDON yazısının uzun harflerine uzanıyor; arkasında şehrin simgelerinden bir girdap, altta havayolunun adı.",
      tileCaption: "Vintage havayolu afişi · Londra",
      alt:
        "Uzun krem ve sarı harflerle TO LONDON BY JET CLIPPER yazan mavi poster; kırmızı bir Londra otobüsünden sarkan koyu üniformalı bir biletçi, ortada küçük renkli şehir simgeleri, altta sarı harflerle PAN AM.",
    },
  },
  {
    slug: "sunlight-in-a-cafeteria",
    title: "Sunlight in a Cafeteria",
    description:
      "Edward Hopper's 1958 painting of a near-empty cafeteria: a woman sits by a large window in a slab of afternoon sunlight while a man at the next table looks out at the street. Printed with a wide white border, like a mounted print. The original is at the Yale University Art Gallery.",
    tileCaption: "Edward Hopper · 1958",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Landscape painting with a white border: a bright cafeteria interior with a large window onto a city street, a woman seated at a table in a patch of sunlight, a man at another table and a potted plant on the sill.",
    tr: {
      title: "Sunlight in a Cafeteria",
      description:
        "Edward Hopper'ın 1958 tarihli tablosu: neredeyse boş bir kafeterya; büyük bir pencerenin yanında, öğleden sonra güneşinin içinde oturan bir kadın, yan masada sokağa bakan bir adam. Paspartulu bir baskı gibi geniş beyaz kenarla basılır. Orijinali Yale University Art Gallery'de.",
      tileCaption: "Edward Hopper · 1958",
      alt:
        "Beyaz kenarlı yatay tablo: şehir sokağına açılan büyük bir pencereli aydınlık bir kafeterya; güneş lekesinin içinde masada oturan bir kadın, başka bir masada bir adam ve pervazda saksıda bir bitki.",
    },
  },
  {
    slug: "mew-yorker",
    title: "The Mew Yorker",
    description:
      "A playful magazine-cover parody: a black cat sits on a city windowsill in an Art Deco frame of red and coral, its tail curling over the ledge, under a masthead that swaps one letter to make it the Mew Yorker.",
    tileCaption: "Magazine-cover parody · black cat on coral",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Coral-red poster styled like a magazine cover, with THE MEW YORKER in a cream Art Deco masthead, a black cat sitting on a window ledge framed by dark architectural lines, and small antennae at the bottom.",
    tr: {
      title: "The Mew Yorker",
      description:
        "Esprili bir dergi kapağı parodisi: kırmızı ve mercan tonlarında Art Deco bir çerçevede, kuyruğunu pervazdan sarkıtmış şehir penceresinde oturan siyah bir kedi; üstte tek harfi değiştirilerek Mew Yorker'a dönüştürülmüş bir logo.",
      tileCaption: "Dergi kapağı parodisi · mercan üzerine siyah kedi",
      alt:
        "Dergi kapağı gibi tasarlanmış mercan kırmızısı poster; krem renkli Art Deco bir başlıkta THE MEW YORKER, koyu mimari çizgilerle çerçevelenmiş bir pencere pervazında oturan siyah bir kedi ve altta küçük antenler.",
    },
  },
  {
    slug: "military-philosophers",
    title: "The Military Philosophers",
    description:
      "A book jacket for Anthony Powell's The Military Philosophers, a novel in his Dance to the Music of Time series: a black bicorne-hatted profile fills the page, with a psychedelic plume of pink, yellow and cream rising from it on orange.",
    tileCaption: "Book cover · Anthony Powell",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Orange poster with the title and author in black serif type at the top, a large black profile silhouette wearing a bicorne hat, and swirling pink, yellow and cream shapes rising from the head, with a signature at bottom left.",
    tr: {
      title: "The Military Philosophers",
      description:
        "Anthony Powell'ın A Dance to the Music of Time serisindeki romanı The Military Philosophers için bir kitap kapağı: sayfayı dolduran, iki köşeli şapkalı siyah bir profil ve turuncu zemin üzerinde ondan yükselen pembe, sarı ve krem renkli psikedelik bir duman.",
      tileCaption: "Kitap kapağı · Anthony Powell",
      alt:
        "Üstte siyah serif harflerle başlık ve yazar adı bulunan turuncu poster; iki köşeli şapka takmış büyük siyah bir profil silüeti ve başından yükselen kıvrımlı pembe, sarı ve krem biçimler; sol altta bir imza.",
    },
  },
  {
    slug: "new-yorker-coffee-break",
    title: "The New Yorker, Coffee Break",
    description:
      "A New Yorker cover from 16 November 2015 as a poster: an enormous black-line contraption of pipes, dials, gauges and gadgets fills the page, all of it apparently working to make a single cup of coffee for the small figure in a lab coat at the bottom.",
    tileCaption: "Magazine cover · black line on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with THE NEW YORKER masthead and the date Nov. 16, 2015, below which a detailed black line drawing of a vast machine of pipes, valves, screens and gadgets leads down to a man in a white coat holding a cup.",
    tr: {
      title: "The New Yorker, Coffee Break",
      description:
        "16 Kasım 2015 tarihli bir New Yorker kapağı, poster olarak: borulardan, kadranlardan, göstergelerden ve aletlerden oluşan dev bir siyah çizgi düzeneği sayfayı dolduruyor; görünüşe göre hepsi, en alttaki laboratuvar önlüklü küçük figür için tek bir fincan kahve yapmaya çalışıyor.",
      tileCaption: "Dergi kapağı · beyaz üzerine siyah çizgi",
      alt:
        "Üstte THE NEW YORKER logosu ve Nov. 16, 2015 tarihi bulunan beyaz poster; altında borular, vanalar, ekranlar ve aletlerden oluşan devasa bir makinenin ayrıntılı siyah çizimi, elinde fincan tutan beyaz önlüklü bir adama iniyor.",
    },
  },
  {
    slug: "paris-review",
    title: "The Paris Review",
    description:
      "Keith Haring's design for The Paris Review: the literary magazine's name in black hand lettering on a red panel beside a white panel where a drawn figure clutches its head, crowned with black and teal lines and an orange nose, inside a yellow border.",
    tileCaption: "Keith Haring · The Paris Review",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Landscape poster with a yellow border, a red left panel with THE PARIS REVIEW hand-lettered in black, and a white right panel with a black line drawing of a head with wild hair, a teal band, a large eye and an orange nose.",
    tr: {
      title: "The Paris Review",
      description:
        "Keith Haring'in edebiyat dergisi The Paris Review için tasarımı: sarı bir çerçeve içinde, solda kırmızı bir panelde siyah el yazısıyla derginin adı; sağda beyaz panelde siyah ve petrol mavisi çizgilerle taçlanmış, turuncu burunlu, başını tutan çizilmiş bir figür.",
      tileCaption: "Keith Haring · The Paris Review",
      alt:
        "Sarı çerçeveli yatay poster; solda siyah el yazısıyla THE PARIS REVIEW yazan kırmızı bir panel, sağda dağınık saçlı, petrol mavisi bantlı, iri gözlü ve turuncu burunlu bir başın siyah çizimi bulunan beyaz bir panel.",
    },
  },
  {
    slug: "the-scream",
    title: "Skrik",
    description:
      "Edvard Munch's 1893 painting of a figure on a bridge clutching its face beneath a blood-orange sky, the fjord and hills swirling in dark blues behind. One of the best-known images in modern art; the painted version is in the National Museum in Oslo.",
    tileCaption: "Edvard Munch · 1893",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Painting of a pale figure with hands pressed to its face on a diagonal bridge railing, two figures further back, under a swirling orange and red sky above a blue fjord.",
    tr: {
      title: "Skrik",
      description:
        "Edvard Munch'un 1893 tarihli tablosu: kan turuncusu bir gökyüzünün altında, bir köprüde ellerini yüzüne bastırmış bir figür; arkada koyu mavilerle kıvrılan fiyort ve tepeler. Modern sanatın en tanınan imgelerinden biri; boyalı versiyonu Oslo'daki Ulusal Müze'de.",
      tileCaption: "Edvard Munch · 1893",
      alt:
        "Çapraz bir köprü korkuluğunda ellerini yüzüne bastırmış solgun bir figür, gerisinde iki figür; mavi bir fiyortun üzerinde kıvrılan turuncu ve kırmızı bir gökyüzü.",
    },
  },
  {
    slug: "tour-de-france-2023",
    title: "Tour de France 2023",
    description:
      "A poster for the 2023 Tour de France, raced from 1 to 23 July: a rider in the yellow jersey sprints through a collage of mountains, polka dots, waves and city landmarks in bright flat colour, under the race's script logo.",
    tileCaption: "Cycling · 1–23 July 2023",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Colourful illustrated poster of a cyclist in a yellow jersey and helmet riding through stylised mountains, red polka-dot shapes, blue waves and flowers, with the Tour de France logo and dates on a pale blue sky and #TDF2023 at the bottom.",
    tr: {
      title: "Tour de France 2023",
      description:
        "1–23 Temmuz 2023'te koşulan Tour de France için bir afiş: sarı mayolu bir bisikletçi; parlak düz renklerle dağlardan, puantiyelerden, dalgalardan ve şehir simgelerinden oluşan bir kolajın içinden hızla geçiyor; üstte yarışın el yazısı logosu.",
      tileCaption: "Bisiklet · 1–23 Temmuz 2023",
      alt:
        "Stilize dağlar, kırmızı puantiyeli biçimler, mavi dalgalar ve çiçekler arasından geçen sarı mayolu ve kasklı bir bisikletçinin renkli illüstrasyonu; açık mavi gökyüzünde Tour de France logosu ve tarihler, altta #TDF2023.",
    },
  },
  {
    slug: "vintage-paella",
    title: "Paella",
    description:
      "A retro food poster for paella: pans of saffron rice with prawns, mussels and peas seen from above on blue and white Spanish tiles, with a knife and fork and a dish of olives, framed by vintage lettering and a short note on the dish.",
    tileCaption: "Food illustration · Valencia",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Cream poster with PAELLA in black display type at the top, an overhead view of two paella pans with prawns and peas, a bowl of olives, a plate and cutlery on a blue patterned tile background, and MADE IN SPAIN with small text at the bottom.",
    tr: {
      title: "Paella",
      description:
        "Paella için retro bir yemek posteri: mavi-beyaz İspanyol çinileri üzerinde, yukarıdan görülen karides, midye ve bezelyeli safranlı pilav tavaları, bir bıçak-çatal ve bir kâse zeytin; çevresinde vintage yazılar ve yemeğe dair kısa bir not.",
      tileCaption: "Yemek illüstrasyonu · Valensiya",
      alt:
        "Üstte siyah başlık harfleriyle PAELLA yazan krem poster; mavi desenli çini zemin üzerinde karides ve bezelyeli iki paella tavasının kuş bakışı görünümü, bir kâse zeytin, bir tabak ve çatal-bıçak; altta MADE IN SPAIN ve küçük yazılar.",
    },
  },
  {
    slug: "whiplash",
    title: "Whiplash",
    description:
      "An alternative poster for Damien Chazelle's 2014 film Whiplash, laid out as a marked-up page: the title and credits in typewriter text on pink, scored through with red editing notes, arrows and circles, as if a demanding teacher had been at it.",
    tileCaption: "Damien Chazelle · 2014",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Pink poster with whiplash in black lowercase at the top, typewriter-style credits and synopsis in the middle, red hand-drawn arrows, brackets, crossings-out and circles, and damien chazelle in large black lowercase at the bottom.",
    tr: {
      title: "Whiplash",
      description:
        "Damien Chazelle'in 2014 tarihli filmi Whiplash için alternatif bir afiş; üzerinde düzeltme yapılmış bir sayfa gibi kurgulanmış: pembe zemin üzerinde daktilo yazısıyla başlık ve künye; üstü kırmızı düzeltme notları, oklar ve dairelerle çizilmiş, sanki talepkâr bir öğretmen elden geçirmiş gibi.",
      tileCaption: "Damien Chazelle · 2014",
      alt:
        "Üstte siyah küçük harflerle whiplash yazan pembe poster; ortada daktilo yazısıyla künye ve özet, kırmızı elle çizilmiş oklar, parantezler, üstü çizilmiş satırlar ve daireler; altta büyük siyah küçük harflerle damien chazelle.",
    },
  },
  {
    slug: "art-will-live-on",
    title: "Art Will Live On",
    description:
      "A hand-lettered poster: ART WILL LIVE ON written in loose black capitals over a playful layer of cornflower-blue doodles, dots, spirals, a rainbow arc and two line-drawn hands reaching in from the sides.",
    tileCaption: "Hand lettering · black and blue on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with ART WILL LIVE ON in uneven black hand-drawn capitals over blue brush shapes, dots, a spiral, squiggles and a small rainbow, with two outlined hands drawn at the left and right.",
    tr: {
      title: "Art Will Live On",
      description:
        "Elle yazılmış bir poster: ART WILL LIVE ON sözcükleri, peygamber çiçeği mavisi karalamalar, noktalar, spiraller, bir gökkuşağı yayı ve iki yandan uzanan çizgisel iki elden oluşan oyunbaz bir katmanın üzerine gevşek siyah büyük harflerle yazılmış.",
      tileCaption: "El yazısı · beyaz üzerine siyah ve mavi",
      alt:
        "Mavi fırça biçimleri, noktalar, bir spiral, kıvrımlar ve küçük bir gökkuşağının üzerine düzensiz siyah el yazısı büyük harflerle ART WILL LIVE ON yazan beyaz poster; solda ve sağda konturla çizilmiş iki el.",
    },
  },
  {
    slug: "coffee-addicts",
    title: "Coffee Addicts",
    description:
      "A dry joke for coffee lovers: two tiny people stand under the group heads of an espresso machine, waiting where the cups should be, drawn in loose black line on a plain white sheet.",
    tileCaption: "Espresso machine · black line on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a black line drawing of the front of an espresso machine with two spouts, and two small standing figures, a man and a woman, underneath them on the drip tray.",
    tr: {
      title: "Coffee Addicts",
      description:
        "Kahve sevenlere ince bir şaka: iki minik insan, fincanların durması gereken yerde, bir espresso makinesinin başlıklarının altında bekliyor; düz beyaz sayfaya gevşek siyah çizgilerle çizilmiş.",
      tileCaption: "Espresso makinesi · beyaz üzerine siyah çizgi",
      alt:
        "Beyaz poster; iki ağızlı bir espresso makinesinin önden siyah çizimi ve altında, damlama tablasında ayakta duran bir erkek ve bir kadından oluşan iki küçük figür.",
    },
  },
  {
    slug: "coffee-club",
    title: "Coffee Club",
    description:
      "A retro café poster: COFFEE CLUB in chunky blue letters on pink, a sleepy man in glasses and a striped shirt behind a steaming orange cup, with an 'Est. 1974' mark and San Francisco along the bottom.",
    tileCaption: "Retro café · blue and orange on pink",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Pink poster with PRIMA COSA above COFFEE CLUB in large blue rounded letters, a cartoon man with glasses, an orange beanie and a blue striped top beside an orange patterned coffee cup with steam, EST. 1974 and SAN FRANCISCO in small letters.",
    tr: {
      title: "Coffee Club",
      description:
        "Retro bir kafe posteri: pembe zemin üzerinde iri mavi harflerle COFFEE CLUB, buharı tüten turuncu bir fincanın arkasında gözlüklü, çizgili tişörtlü uykulu bir adam; köşede 'Est. 1974' ve altta San Francisco.",
      tileCaption: "Retro kafe · pembe üzerine mavi ve turuncu",
      alt:
        "Pembe poster; üstte PRIMA COSA, altında iri, yuvarlak mavi harflerle COFFEE CLUB; gözlüklü, turuncu bereli, mavi çizgili üstlü çizgi film tarzı bir adam ve yanında buharı tüten desenli turuncu bir fincan; küçük harflerle EST. 1974 ve SAN FRANCISCO.",
    },
  },
  {
    slug: "turkish-coffee",
    title: "Coffee Cup",
    description:
      "Two blue hands, one lifting a small coffee cup drawn like the Colosseum with three rows of arches and one holding its saucer below, painted on a soft cream panel set into a deep cobalt-blue frame.",
    tileCaption: "Colosseum-patterned cup · cobalt blue on cream",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster with a cream rounded panel inside a cobalt blue border; two blue hands reach in, one holding a small cup with a white patterned band and the other a saucer beneath it.",
    tr: {
      title: "Coffee Cup",
      description:
        "Biri üç sıra kemeriyle Kolezyum gibi çizilmiş küçük bir kahve fincanını kaldıran, diğeri altında tabağını tutan iki mavi el; koyu kobalt mavisi bir çerçevenin içindeki yumuşak krem bir panele boyanmış.",
      tileCaption: "Kolezyum desenli fincan · krem üzerine kobalt mavisi",
      alt:
        "Kobalt mavisi bir kenarın içinde krem renkli, köşeleri yuvarlak bir panel; uzanan iki mavi elden biri beyaz desenli bantlı küçük bir fincan, diğeri altında bir tabak tutuyor.",
    },
  },
  {
    slug: "feed-me-negroni",
    title: "Feed Me Negroni",
    description:
      "A bold typographic poster: FEED ME NEGRONI repeated three times in heavy black capitals, with a photograph of a Negroni on ice with an orange twist dropped over the middle lines.",
    tileCaption: "Cocktail typography · black type and a red drink",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with FEED ME NEGRONI repeated in large condensed black capitals filling the page, and a photographed red cocktail in a rocks glass with ice and orange peel overlapping the text near the top.",
    tr: {
      title: "Feed Me Negroni",
      description:
        "Güçlü tipografik bir poster: kalın siyah büyük harflerle üç kez tekrarlanan FEED ME NEGRONI ve ortadaki satırların üzerine bırakılmış, buzlu ve portakal kabuklu bir Negroni fotoğrafı.",
      tileCaption: "Kokteyl tipografisi · siyah yazı ve kırmızı bir içki",
      alt:
        "Sayfayı dolduran, büyük ve dar siyah harflerle tekrarlanan FEED ME NEGRONI yazılı beyaz poster; üst kısımda yazının üzerine binen, buzlu ve portakal kabuklu kısa bir bardakta kırmızı bir kokteyl fotoğrafı.",
    },
  },
  {
    slug: "home-is-where-the-heart-is",
    title: "Home Is Where the Heart Is",
    description:
      "A hand-lettered house-warming poster: the old saying written in bold blue brush capitals on white, with the word heart swapped for a mustard-yellow heart surrounded by little rays.",
    tileCaption: "Hand lettering · blue and mustard on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with HOME IS WHERE THE … IS in large blue hand-drawn capitals over four lines, a mustard heart with short radiating lines taking the place of the word heart.",
    tr: {
      title: "Home Is Where the Heart Is",
      description:
        "Yeni ev için elle yazılmış bir poster: bilinen söz, beyaz üzerine kalın mavi fırça harflerle yazılmış; kalp sözcüğünün yerinde, çevresi küçük ışınlarla çevrili hardal sarısı bir kalp.",
      tileCaption: "El yazısı · beyaz üzerine mavi ve hardal",
      alt:
        "Dört satırda büyük mavi el yazısı harflerle HOME IS WHERE THE … IS yazan beyaz poster; kalp sözcüğünün yerinde kısa ışınlarla çevrili hardal renkli bir kalp.",
    },
  },
  {
    slug: "hot-and-fresh-coffee",
    title: "Hot & Fresh Coffee",
    description:
      "A vintage diner-style coffee poster: a grinning cartoon cup and coffee pot splash side by side under HOT & FRESH COFFEE in cream lettering, with a checkerboard band and 'served here!' on deep navy.",
    tileCaption: "Retro diner · cream on navy",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Navy poster with Hot & Fresh above COFFEE in large cream outlined letters, two smiling cartoon characters, a coffee cup and a coffee pot with splashes, small sparkles, a black and white checkerboard band and SERVED here! at the bottom.",
    tr: {
      title: "Hot & Fresh Coffee",
      description:
        "Eski usul lokanta tarzında bir kahve posteri: krem harflerle HOT & FRESH COFFEE yazısının altında yan yana sıçrayan, sırıtan bir çizgi film fincanı ve cezvesi; koyu lacivert zemin üzerinde dama tahtası bir bant ve 'served here!'.",
      tileCaption: "Retro lokanta · lacivert üzerine krem",
      alt:
        "Lacivert poster; büyük krem konturlu harflerle Hot & Fresh ve COFFEE, sıçramalar arasında gülümseyen iki çizgi film karakteri, bir fincan ve bir kahve demliği, küçük parıltılar, siyah-beyaz dama tahtası bir bant ve altta SERVED here!.",
    },
  },
  {
    slug: "pizza-menu",
    title: "Pizza Menù",
    description:
      "A trattoria chalkboard turned poster: MENÙ, PIZZA and VINO in red brush lettering with loose sketches of a pizza slice and a wine glass, over handwritten lists of classic pizzas and Italian wines.",
    tileCaption: "Trattoria menu · red and black on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with MENÙ, PIZZA and VINO in red brush letters and red price circles, black line sketches of pizza slices and a wine glass, and lists such as Napoli, Margherita, Calzone and Chianti Classico handwritten in black capitals.",
    tr: {
      title: "Pizza Menù",
      description:
        "Posterleşmiş bir trattoria menüsü: kırmızı fırça harflerle MENÙ, PIZZA ve VINO, gevşek çizilmiş bir pizza dilimi ve şarap kadehi; altında klasik pizzalar ve İtalyan şaraplarının elle yazılmış listeleri.",
      tileCaption: "Trattoria menüsü · beyaz üzerine kırmızı ve siyah",
      alt:
        "Kırmızı fırça harflerle MENÙ, PIZZA ve VINO yazan, kırmızı fiyat daireleri bulunan beyaz poster; pizza dilimleri ve bir şarap kadehinin siyah çizgi eskizleri; siyah büyük harflerle elle yazılmış Napoli, Margherita, Calzone ve Chianti Classico gibi listeler.",
    },
  },
  {
    slug: "real-friends-bring-wine",
    title: "Real Friends Bring Wine",
    description:
      "A hand-lettered poster for the dinner-party wall: REAL FRIENDS BRING WINE in tall blue brush capitals over four lines, with the I in wine turned into a small glass of red.",
    tileCaption: "Hand lettering · blue on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with REAL FRIENDS BRING WINE in tall blue brush letters over four lines, the letter I in WINE drawn as a wine glass with red wine.",
    tr: {
      title: "Real Friends Bring Wine",
      description:
        "Sofra duvarı için elle yazılmış bir poster: dört satırda uzun mavi fırça harflerle REAL FRIENDS BRING WINE; wine sözcüğündeki I harfi küçük bir kadeh kırmızı şaraba dönüşmüş.",
      tileCaption: "El yazısı · beyaz üzerine mavi",
      alt:
        "Dört satırda uzun mavi fırça harflerle REAL FRIENDS BRING WINE yazan beyaz poster; WINE sözcüğündeki I harfi kırmızı şaraplı bir kadeh olarak çizilmiş.",
    },
  },
  {
    slug: "new-yorker-july-2019",
    title: "The New Yorker, July 2019",
    description:
      "The New Yorker's cover of 29 July 2019 as a poster: two hikers, one buried in a paper map and one in a phone, stride across the countryside, flattening a village under their boots without noticing.",
    tileCaption: "Magazine cover · 29 July 2019",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster of a magazine cover with THE NEW YORKER masthead and the date July 29, 2019, showing two large hikers with a backpack, a map and a phone walking over green hills and crushing small houses and figures underfoot under a pale blue sky.",
    tr: {
      title: "The New Yorker, July 2019",
      description:
        "The New Yorker'ın 29 Temmuz 2019 kapağı, poster olarak: biri kâğıt bir haritaya, diğeri telefonuna gömülmüş iki yürüyüşçü, kırların üzerinden geçerken farkında olmadan bir köyü ayaklarının altında ezip geçiyor.",
      tileCaption: "Dergi kapağı · 29 Temmuz 2019",
      alt:
        "THE NEW YORKER logosu ve July 29, 2019 tarihi bulunan bir dergi kapağı posteri; sırt çantası, harita ve telefonla yeşil tepelerin üzerinde yürüyen iki dev yürüyüşçü, açık mavi gökyüzü altında küçük evleri ve figürleri ayaklarının altında eziyor.",
    },
  },
  {
    slug: "wake-up-and-smell-the-coffee",
    title: "Wake Up and Smell the Coffee",
    description:
      "A cheerful morning poster: a stream of coffee pours into a white enamel mug drawn in thick black outline, with WAKE UP AND SMELL THE COFFEE lettered on the side in pink and blue.",
    tileCaption: "Enamel mug · pink and blue on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a stream of brown coffee pouring from the top into a white enamel mug with a black outline and rim, the mug lettered WAKE UP AND SMELL THE COFFEE in pink and blue, with a soft blue shadow below.",
    tr: {
      title: "Wake Up and Smell the Coffee",
      description:
        "Neşeli bir sabah posteri: kalın siyah konturla çizilmiş beyaz emaye bir kupaya dökülen bir kahve şeridi; kupanın üzerinde pembe ve mavi harflerle WAKE UP AND SMELL THE COFFEE.",
      tileCaption: "Emaye kupa · beyaz üzerine pembe ve mavi",
      alt:
        "Beyaz poster; yukarıdan siyah konturlu ve kenarlı beyaz emaye bir kupaya dökülen kahverengi bir kahve şeridi; kupanın üzerinde pembe ve mavi harflerle WAKE UP AND SMELL THE COFFEE, altında yumuşak mavi bir gölge.",
    },
  },
  {
    slug: "a-channel-is-born",
    title: "A Channel Is Born",
    description:
      "A playful station-launch poster: a white stork glides across a starry blue night over violet mountains, carrying a small television in a bundle from its beak, with A CHANNEL IS BORN across the top and Santa Barbara along the bottom.",
    tileCaption: "TV launch · stork on a night sky",
    digitalPixels: { width: 6040, height: 8456 },
    alt:
      "Poster of a white stork flying across a deep blue starry sky with a crescent moon, carrying a bundled television set over purple mountains; A CHANNEL IS BORN at the top and SANTA BARBARA at the bottom.",
    tr: {
      title: "A Channel Is Born",
      description:
        "Oyunbaz bir kanal açılış afişi: beyaz bir leylek, mor dağların üzerindeki yıldızlı mavi gecede süzülüyor ve gagasından sarkan bohçada küçük bir televizyon taşıyor; üstte A CHANNEL IS BORN, altta Santa Barbara yazıyor.",
      tileCaption: "Kanal açılışı · gece göğünde leylek",
      alt:
        "Hilal ayın olduğu koyu mavi yıldızlı gökte, mor dağların üzerinden bohça içinde bir televizyon taşıyarak uçan beyaz leylek; üstte A CHANNEL IS BORN, altta SANTA BARBARA yazısı.",
    },
  },
  {
    slug: "a-palm-beach",
    title: "A Palm Beach",
    description:
      "George Barbier's fashion plate A Palm Beach: a woman in a coral-pink coat and matching hat stands by the sea beside a small dog and a flowering agave, drawn in the crisp Art Deco line of 1920s Paris fashion magazines.",
    tileCaption: "George Barbier · Art Deco fashion plate",
    digitalPixels: { width: 3248, height: 4060 },
    alt:
      "Illustration of a woman in a long coral coat and hat standing on a shoreline under a blue sky, with a small dog at her feet and a tall flowering plant beside her; A PALM BEACH printed below.",
    tr: {
      title: "A Palm Beach",
      description:
        "George Barbier'nin moda çizimi A Palm Beach: mercan pembesi bir manto ve uyumlu şapka giymiş bir kadın, deniz kenarında küçük bir köpek ve çiçek açmış bir agavın yanında duruyor; 1920'lerin Paris moda dergilerinin net Art Deco çizgisiyle.",
      tileCaption: "George Barbier · Art Deco moda çizimi",
      alt:
        "Mavi gökyüzü altında kıyıda duran, uzun mercan rengi manto ve şapkalı bir kadın; ayaklarının dibinde küçük bir köpek, yanında uzun çiçekli bir bitki; altta A PALM BEACH yazısı.",
    },
  },
  {
    slug: "abigail-currier",
    title: "Abigail",
    description:
      "A hand-coloured 19th-century lithograph from the Currier studio: a young woman named Abigail with dark hair and a flower behind her ear, in a white lace dress with a pink sash, framed in a soft oval vignette.",
    tileCaption: "Nathaniel Currier · hand-coloured lithograph",
    digitalPixels: { width: 6016, height: 8424 },
    alt:
      "Portrait lithograph of a young woman with centre-parted dark hair and a flower in it, wearing an off-the-shoulder white dress with a pink bodice, set in a rounded frame with a green curtain behind her.",
    tr: {
      title: "Abigail",
      description:
        "Currier atölyesinden 19. yüzyıl, elle renklendirilmiş bir litografi: koyu saçlı, kulağının arkasında bir çiçek olan Abigail adında genç bir kadın; pembe kuşaklı beyaz dantel elbisesiyle yumuşak oval bir çerçeve içinde.",
      tileCaption: "Nathaniel Currier · elle renklendirilmiş litografi",
      alt:
        "Ortadan ayrılmış koyu saçında çiçek olan, omzu açık beyaz elbise ve pembe korsaj giymiş genç bir kadının portre litografisi; arkasında yeşil bir perde, köşeleri yuvarlatılmış bir çerçeve içinde.",
    },
  },
  {
    slug: "absolut-creative",
    title: "Absolut Creative",
    description:
      "A lush, colourful advertising illustration: the outline of a vodka bottle sits in the middle of a jungle of bright leaves, flowers, rainbows and tiny figures, with the ABSOLUT. wordmark at the bottom.",
    tileCaption: "Bottle outline · jungle of colour",
    digitalPixels: { width: 5872, height: 7340 },
    alt:
      "Poster with a white outline of a bottle on a dense, vivid background of green and yellow leaves, pink flowers, rainbows and small dancing figures, with ABSOLUT. written near the bottom.",
    tr: {
      title: "Absolut Creative",
      description:
        "Bol ve renkli bir reklam illüstrasyonu: bir votka şişesinin dış hattı, parlak yapraklar, çiçekler, gökkuşakları ve minik figürlerden oluşan bir ormanın ortasında duruyor; altta ABSOLUT. yazısı.",
      tileCaption: "Şişe silueti · renk ormanı",
      alt:
        "Yeşil ve sarı yapraklar, pembe çiçekler, gökkuşakları ve dans eden küçük figürlerden oluşan yoğun, canlı bir zemin üzerinde beyaz konturlu bir şişe; alta yakın ABSOLUT. yazısı.",
    },
  },
  {
    slug: "absolut-haring",
    title: "Absolut Haring",
    description:
      "Keith Haring's 1986 take on the vodka bottle: a hand-drawn bottle on a bright yellow ground, ringed with radiating lines and crowded at the base by his outlined figures with raised arms, above ABSOLUT HARING in black capitals.",
    tileCaption: "Keith Haring · 1986",
    digitalPixels: { width: 5600, height: 7000 },
    alt:
      "Yellow poster with a hand-drawn bottle labelled ABSOLUT VODKA in blue, short radiating lines around it and many orange outlined figures with raised arms at its base; ABSOLUT HARING in black below.",
    tr: {
      title: "Absolut Haring",
      description:
        "Keith Haring'in 1986 tarihli votka şişesi yorumu: parlak sarı zemin üzerinde elle çizilmiş bir şişe, çevresinde yayılan çizgiler ve dibinde kollarını kaldırmış konturlu figürleri; altta siyah büyük harflerle ABSOLUT HARING.",
      tileCaption: "Keith Haring · 1986",
      alt:
        "Sarı poster; mavi harflerle ABSOLUT VODKA etiketli elle çizilmiş bir şişe, çevresinde kısa ışınlar ve dibinde kollarını kaldırmış çok sayıda turuncu konturlu figür; altta siyah ABSOLUT HARING yazısı.",
    },
  },
  {
    slug: "the-age-of-innocence",
    title: "The Age of Innocence",
    description:
      "A poster for Martin Scorsese's 1993 film The Age of Innocence, built around a painterly garden party scene of Gilded Age New Yorkers on a lawn under tall trees, with the title in red capitals and the cast across the top.",
    tileCaption: "Martin Scorsese · 1993",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Film poster with a painting of an elegant crowd in white dresses gathered on a green lawn beneath trees, the cast names across the top and THE AGE OF INNOCENCE in red letters below the image.",
    tr: {
      title: "The Age of Innocence",
      description:
        "Martin Scorsese'nin 1993 yapımı The Age of Innocence filmi için bir afiş: uzun ağaçların altında, çimenlikte toplanmış yaldızlı çağ New Yorklularından oluşan resimsel bir bahçe partisi sahnesi; kırmızı büyük harflerle başlık ve üstte oyuncu adları.",
      tileCaption: "Martin Scorsese · 1993",
      alt:
        "Ağaçların altında yeşil bir çimenlikte toplanmış beyaz elbiseli zarif bir kalabalığın resmini taşıyan film afişi; üstte oyuncu adları, görselin altında kırmızı harflerle THE AGE OF INNOCENCE.",
    },
  },
  {
    slug: "alice-in-wonderland",
    title: "Alice in Wonderland",
    description:
      "A bold retro poster for Alice in Wonderland: a grinning jester, a playing-card king and a white knight's horse swirl in red, blue and yellow around the hand-lettered title, with little Alice in blue at the bottom.",
    tileCaption: "Retro storybook · red, blue and yellow",
    digitalPixels: { width: 4286, height: 6000 },
    alt:
      "Poster with ALICE IN WONDERLAND in black script on white, surrounded by a jester, a king of hearts card, a white chess knight and a small blonde girl in a blue dress, drawn in flat red, blue and yellow.",
    tr: {
      title: "Alice in Wonderland",
      description:
        "Alice Harikalar Diyarında için cesur, retro bir afiş: kırmızı, mavi ve sarı tonlarda sırıtan bir soytarı, oyun kâğıdı bir kral ve beyaz bir at, el yazısı başlığın çevresinde dönüyor; altta mavi elbisesiyle küçük Alice.",
      tileCaption: "Retro masal · kırmızı, mavi ve sarı",
      alt:
        "Beyaz zemin üzerinde siyah el yazısıyla ALICE IN WONDERLAND; çevresinde düz kırmızı, mavi ve sarıyla çizilmiş bir soytarı, kupa papazı kartı, beyaz bir satranç atı ve mavi elbiseli küçük sarışın bir kız.",
    },
  },
  {
    slug: "american-gothic",
    title: "American Gothic",
    description:
      "Grant Wood's American Gothic (1930) as an exhibition-style print: a stern farmer holding a pitchfork stands beside a woman in front of their white farmhouse with its Gothic window, above the Art Institute of Chicago credit.",
    tileCaption: "Grant Wood · 1930",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Print of the painting of a bald farmer in overalls and a dark jacket holding a pitchfork next to a woman in a brown dress, a white wooden house with a pointed Gothic window behind them; caption text beneath.",
    tr: {
      title: "American Gothic",
      description:
        "Grant Wood'un American Gothic (1930) tablosu, sergi afişi düzeninde: elinde dirgen tutan sert bakışlı bir çiftçi, Gotik pencereli beyaz çiftlik evinin önünde bir kadının yanında duruyor; altta Art Institute of Chicago ibaresi.",
      tileCaption: "Grant Wood · 1930",
      alt:
        "Tulum ve koyu ceket giymiş, elinde dirgen tutan kel bir çiftçi ile kahverengi elbiseli bir kadını gösteren tablo baskısı; arkalarında sivri Gotik pencereli beyaz ahşap bir ev; altta açıklama yazısı.",
    },
  },
  {
    slug: "william-morris-apple",
    title: "Apple Pattern",
    description:
      "William Morris's 1877 Apple pattern as a poster: scrolling acanthus leaves and small fruit in soft coral and salmon repeat across a pale ground, signed off with WILLIAM MORRIS in black capitals.",
    tileCaption: "William Morris · 1877",
    digitalPixels: { width: 5000, height: 7000 },
    alt:
      "Poster of a repeating pattern of curling leaves and small apples in coral and salmon tones on a pale pink background, with WILLIAM MORRIS in large black letters at the bottom.",
    tr: {
      title: "Apple Pattern",
      description:
        "William Morris'in 1877 tarihli Apple deseni, poster olarak: kıvrılan akantus yaprakları ve küçük meyveler, soluk bir zemin üzerinde yumuşak mercan ve somon tonlarında tekrar ediyor; altta siyah büyük harflerle WILLIAM MORRIS.",
      tileCaption: "William Morris · 1877",
      alt:
        "Soluk pembe zemin üzerinde mercan ve somon tonlarında kıvrılan yaprak ve küçük elmalardan oluşan tekrarlı bir desen; altta büyük siyah harflerle WILLIAM MORRIS.",
    },
  },
  {
    slug: "arctic-monkeys-istanbul-2022",
    title: "Arctic Monkeys, Istanbul 2022",
    description:
      "A gig poster for Arctic Monkeys' August 2022 shows in Istanbul: a huge orange sun rises over a faded vintage map, with the band name in condensed black capitals and the dates and venue stamped across the bottom.",
    tileCaption: "Concert poster · Istanbul, August 2022",
    digitalPixels: { width: 5774, height: 7698 },
    alt:
      "Poster with ARCTIC MONKEYS at the top, a large orange circle over a cream road map, and 9-10.08.2022 ISTANBUL, ZORLU PSM and TURKEY in black and red letters near the bottom.",
    tr: {
      title: "Arctic Monkeys, Istanbul 2022",
      description:
        "Arctic Monkeys'in Ağustos 2022 İstanbul konserleri için bir afiş: soluk, eski bir haritanın üzerinde yükselen dev turuncu bir güneş; dar siyah büyük harflerle grup adı, altta tarih ve mekân damgası.",
      tileCaption: "Konser afişi · İstanbul, Ağustos 2022",
      alt:
        "Üstte ARCTIC MONKEYS, krem bir yol haritası üzerinde büyük turuncu bir daire, alta yakın siyah ve kırmızı harflerle 9-10.08.2022 ISTANBUL, ZORLU PSM ve TURKEY yazan poster.",
    },
  },
  {
    slug: "arctic-monkeys-2022-tour",
    title: "Arctic Monkeys 2022 Tour",
    description:
      "A tour poster for Arctic Monkeys' 2022 European dates: black-and-white band photographs, a red sun and two playing-card spades set between faded map panels, under the band name in red and a column of tour dates.",
    tileCaption: "Tour poster · 2022",
    digitalPixels: { width: 6174, height: 8232 },
    alt:
      "White poster with ARCTIC MONKEYS in red at the top beside two horse heads, a list of dates, a red circle on a grey panel, two black-and-white group photos and grey map sections.",
    tr: {
      title: "Arctic Monkeys 2022 Tour",
      description:
        "Arctic Monkeys'in 2022 Avrupa turnesi için bir afiş: soluk harita panelleri arasında siyah-beyaz grup fotoğrafları, kırmızı bir güneş ve iki maça kartı; üstte kırmızı grup adı ve turne tarihleri.",
      tileCaption: "Turne afişi · 2022",
      alt:
        "Üstte iki at başının yanında kırmızı ARCTIC MONKEYS, bir tarih listesi, gri bir panel üzerinde kırmızı bir daire, iki siyah-beyaz grup fotoğrafı ve gri harita bölümleri olan beyaz poster.",
    },
  },
  {
    slug: "bauhaus-1919-circles",
    title: "Bauhaus 1919 Circles",
    description:
      "A minimal Bauhaus-style print: concentric rings of orange, tangerine and red form a bold target on off-white, with a row of four small dots below in the same colours and black.",
    tileCaption: "Bauhaus · concentric circles",
    digitalPixels: { width: 6168, height: 8224 },
    alt:
      "Off-white poster with Bauhaus and 1919 at the top, a large set of concentric orange and red circles in the centre, and four small dots in orange, red and black underneath.",
    tr: {
      title: "Bauhaus 1919 Circles",
      description:
        "Minimal, Bauhaus tarzı bir baskı: turuncu, mandalina ve kırmızı iç içe halkalar kırık beyaz üzerinde güçlü bir hedef oluşturuyor; altında aynı renklerde ve siyahta dört küçük nokta.",
      tileCaption: "Bauhaus · iç içe daireler",
      alt:
        "Üstte Bauhaus ve 1919 yazan kırık beyaz poster; ortada büyük, iç içe turuncu ve kırmızı daireler, altında turuncu, kırmızı ve siyah dört küçük nokta.",
    },
  },
  {
    slug: "bauhaus-1919-dots",
    title: "Bauhaus 1919 Dots",
    description:
      "A Bauhaus-style grid of black dots on warm off-white, broken by a few orange and teal circles placed off the beat, with Bauhaus and 1919 set small beneath a thin rule.",
    tileCaption: "Bauhaus · dot grid",
    digitalPixels: { width: 6160, height: 7700 },
    alt:
      "Poster of a six-by-seven grid of black circles on cream, with two orange and two teal circles among them, and the words Bauhaus and 1919 below a thin line at the bottom.",
    tr: {
      title: "Bauhaus 1919 Dots",
      description:
        "Bauhaus tarzında, sıcak kırık beyaz üzerinde siyah noktalardan bir ızgara; araya ritmi bozan birkaç turuncu ve turkuaz daire serpiştirilmiş; altta ince bir çizginin altında küçük harflerle Bauhaus ve 1919.",
      tileCaption: "Bauhaus · nokta ızgarası",
      alt:
        "Krem zemin üzerinde altıya yedi siyah dairelerden oluşan bir ızgara, aralarında iki turuncu ve iki turkuaz daire; altta ince bir çizginin altında Bauhaus ve 1919 yazısı.",
    },
  },
  {
    slug: "bauhaus-exhibition-1923-blocks",
    title: "Bauhaus Exhibition 1923",
    description:
      "A Bauhaus exhibition poster built from primary-colour blocks: black, red, yellow and blue rectangles stack into an abstract figure on white, above BAUHAUS EXHIBITION and the date July 23, 1923.",
    tileCaption: "Bauhaus · primary blocks",
    digitalPixels: { width: 8968, height: 11212 },
    alt:
      "White poster with an arrangement of black, red, yellow and blue rectangles in the centre and BAUHAUS EXHIBITION JULY 23, 1923 in black capitals at the bottom.",
    tr: {
      title: "Bauhaus Exhibition 1923",
      description:
        "Ana renk bloklarından kurulmuş bir Bauhaus sergi afişi: siyah, kırmızı, sarı ve mavi dikdörtgenler beyaz üzerinde soyut bir figür oluşturuyor; altta BAUHAUS EXHIBITION ve 23 Temmuz 1923 tarihi.",
      tileCaption: "Bauhaus · ana renk blokları",
      alt:
        "Ortasında siyah, kırmızı, sarı ve mavi dikdörtgenlerden bir düzenleme, altta siyah büyük harflerle BAUHAUS EXHIBITION JULY 23, 1923 yazan beyaz poster.",
    },
  },
  {
    slug: "bauhaus-archiv-vom-bauhaus",
    title: "Bauhaus-Archiv, vom Bauhaus",
    description:
      "A Bauhaus-Archiv exhibition poster in the school's lowercase typography: 'vom bauhaus' heads a black panel where translucent yellow, red and violet shapes overlap above a faint outlined triangle and circle.",
    tileCaption: "Bauhaus-Archiv · Berlin",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster with bauhaus-archiv and an address line at the top, 'Bestände in Auswahl' and 'vom bauhaus' in large lowercase type, and a black square with overlapping yellow, red and pink geometric shapes.",
    tr: {
      title: "Bauhaus-Archiv, vom Bauhaus",
      description:
        "Okulun küçük harfli tipografisiyle bir Bauhaus-Archiv sergi afişi: 'vom bauhaus' başlığının altındaki siyah panelde saydam sarı, kırmızı ve mor şekiller, soluk konturlu bir üçgen ve dairenin üzerinde üst üste biniyor.",
      tileCaption: "Bauhaus-Archiv · Berlin",
      alt:
        "Üstte bauhaus-archiv ve bir adres satırı, büyük küçük harflerle 'Bestände in Auswahl' ve 'vom bauhaus', altında üst üste binen sarı, kırmızı ve pembe geometrik şekillerin olduğu siyah bir kare.",
    },
  },
  {
    slug: "bauhaus-ausstellung-stripes",
    title: "Bauhaus Ausstellung, Stripes",
    description:
      "A tall, quiet Bauhaus print: vertical bands of orange, red, pale blue and black run down a cream sheet, with BAUHAUS AUSSTELLUNG and a Berlin street address set sideways along the edges and JULI-SEPT 1923 at the top.",
    tileCaption: "Bauhaus · vertical stripes",
    digitalPixels: { width: 6740, height: 8424 },
    alt:
      "Cream poster with narrow vertical stripes in yellow, orange, red, light blue, dark blue and black, the words BAUHAUS AUSSTELLUNG and SUTTERLIN BADENERSTRASSE II running vertically, and JULI-SEPT and 1923 at the top corners.",
    tr: {
      title: "Bauhaus Ausstellung, Stripes",
      description:
        "Uzun ve sakin bir Bauhaus baskısı: krem bir sayfa boyunca turuncu, kırmızı, açık mavi ve siyah dikey bantlar iniyor; kenarlarda yan yatmış BAUHAUS AUSSTELLUNG ve bir Berlin sokak adresi, üstte JULI-SEPT 1923.",
      tileCaption: "Bauhaus · dikey şeritler",
      alt:
        "Sarı, turuncu, kırmızı, açık mavi, lacivert ve siyah dar dikey şeritlerin olduğu krem poster; dikey olarak BAUHAUS AUSSTELLUNG ve SUTTERLIN BADENERSTRASSE II yazıları, üst köşelerde JULI-SEPT ve 1923.",
    },
  },
  {
    slug: "bauhaus-ausstellung-weimar-1923",
    title: "Bauhaus Ausstellung, Weimar 1923",
    description:
      "The black-and-white Bauhaus exhibition poster for Weimar, 1923: an abstract profile built from stepped white bars cuts through a solid black field, above BAUHAUS-AUSSTELLUNG and the July–September dates.",
    tileCaption: "Bauhaus · Weimar 1923",
    digitalPixels: { width: 9992, height: 12488 },
    alt:
      "Black poster with an abstract face in profile made of white rectangles and steps, and BAUHAUS-AUSSTELLUNG WEIMAR, JULI - SEPT. 1923 in black capitals on a white band at the bottom.",
    tr: {
      title: "Bauhaus Ausstellung, Weimar 1923",
      description:
        "Weimar 1923 için siyah-beyaz Bauhaus sergi afişi: basamaklı beyaz çubuklardan kurulmuş soyut bir profil düz siyah bir alanı kesiyor; altında BAUHAUS-AUSSTELLUNG ve Temmuz–Eylül tarihleri.",
      tileCaption: "Bauhaus · Weimar 1923",
      alt:
        "Beyaz dikdörtgen ve basamaklardan oluşan soyut bir yan profil bulunan siyah poster; alttaki beyaz bantta siyah büyük harflerle BAUHAUS-AUSSTELLUNG WEIMAR, JULI - SEPT. 1923.",
    },
  },
  {
    slug: "bauhaus-archiv-bestande",
    title: "Bauhaus-Archiv, Bestände des Museums",
    description:
      "A Bauhaus-Archiv poster on warm stone-grey: black, grey and cobalt-blue triangles interlock below a black header announcing the museum's collection in the school's rounded lowercase type.",
    tileCaption: "Bauhaus-Archiv · geometric triangles",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster with a black header reading bauhaus-archiv and das bauhaus Bestände des Museums, and below it a composition of black, grey and blue triangles on a light taupe ground, with opening hours in small type at the bottom.",
    tr: {
      title: "Bauhaus-Archiv, Bestände des Museums",
      description:
        "Sıcak taş grisi zemin üzerinde bir Bauhaus-Archiv afişi: okulun yuvarlak küçük harfleriyle müzenin koleksiyonunu duyuran siyah bir başlığın altında birbirine geçen siyah, gri ve kobalt mavisi üçgenler.",
      tileCaption: "Bauhaus-Archiv · geometrik üçgenler",
      alt:
        "Üstte bauhaus-archiv ve das bauhaus Bestände des Museums yazan siyah bir başlık, altında açık vizon zemin üzerinde siyah, gri ve mavi üçgenlerden bir kompozisyon ve en altta küçük harflerle açılış saatleri.",
    },
  },
  {
    slug: "bauhaus-double-eye",
    title: "Bauhaus Double Eye",
    description:
      "A graphic Bauhaus-style print on saturated yellow: two stylised eyes stacked one above the other, one with a blue iris and one with a red, each a flat almond shape around a black pupil.",
    tileCaption: "Bauhaus · two eyes on yellow",
    digitalPixels: { width: 6160, height: 7700 },
    alt:
      "Yellow poster with two large almond-shaped eyes in pale grey, the top one with a blue ring around a black pupil and the bottom one with a red ring; Bauhaus and 1919 in small type at the bottom.",
    tr: {
      title: "Bauhaus Double Eye",
      description:
        "Doygun sarı üzerinde grafik, Bauhaus tarzı bir baskı: üst üste yerleştirilmiş, biri mavi biri kırmızı irisli iki stilize göz; her biri siyah bir göz bebeğini saran düz badem biçiminde.",
      tileCaption: "Bauhaus · sarı üzerinde iki göz",
      alt:
        "İki büyük, açık gri badem biçimli gözün olduğu sarı poster; üstteki gözde siyah göz bebeğinin çevresinde mavi, alttakinde kırmızı bir halka; altta küçük harflerle Bauhaus ve 1919.",
    },
  },
  {
    slug: "bauhaus-1923-triangle",
    title: "Bauhaus 1923 Triangle",
    description:
      "A Bauhaus-style print split on the diagonal: a black triangle and a vermilion one meet under a soft pink half-circle on a pale ground, with BAUHAUS 1923 at the top and a Berlin street address along the bottom.",
    tileCaption: "Bauhaus · diagonal and half-circle",
    digitalPixels: { width: 6528, height: 8160 },
    alt:
      "Poster with BAUHAUS and 1923 in stencil type at the top, a square divided diagonally into black and orange-red triangles with a pink semicircle over the line, and SUTTERLIN BADENERSTRASSE 109 at the bottom.",
    tr: {
      title: "Bauhaus 1923 Triangle",
      description:
        "Köşegenden bölünmüş Bauhaus tarzı bir baskı: soluk bir zemin üzerinde siyah ve zinober rengi iki üçgen, yumuşak pembe bir yarım dairenin altında buluşuyor; üstte BAUHAUS 1923, altta bir Berlin sokak adresi.",
      tileCaption: "Bauhaus · köşegen ve yarım daire",
      alt:
        "Üstte şablon harflerle BAUHAUS ve 1923, ortada köşegenden siyah ve turuncu-kırmızı üçgenlere bölünmüş bir kare ve çizginin üzerinde pembe bir yarım daire; altta SUTTERLIN BADENERSTRASSE 109.",
    },
  },
  {
    slug: "bauhaus-geometric-orange",
    title: "Bauhaus Geometric",
    description:
      "A Bauhaus-style pattern print: half-circles and quarter-circles in a single warm orange lock together into a dense geometric block on cream, signed BAUHAUS at the foot.",
    tileCaption: "Bauhaus · orange half-circles",
    digitalPixels: { width: 6720, height: 8399 },
    alt:
      "Cream poster with a rectangular pattern of orange half-circles and quarter-circles arranged in rows, and BAUHAUS in small black capitals at the bottom.",
    tr: {
      title: "Bauhaus Geometric",
      description:
        "Bauhaus tarzı bir desen baskısı: tek bir sıcak turuncu tondaki yarım ve çeyrek daireler, krem zemin üzerinde birbirine kenetlenerek yoğun bir geometrik blok oluşturuyor; altta BAUHAUS imzası.",
      tileCaption: "Bauhaus · turuncu yarım daireler",
      alt:
        "Sıralar halinde dizilmiş turuncu yarım ve çeyrek dairelerden dikdörtgen bir desen bulunan krem poster; altta küçük siyah büyük harflerle BAUHAUS.",
    },
  },
  {
    slug: "bauhaus-juli-1923",
    title: "Bauhaus Juli 1923",
    description:
      "A two-panel Bauhaus-style poster: a deep navy half-circle and a blush-pink one face each other across a split of white and orange, with BAUHAUS and July 1923 set in the top corner.",
    tileCaption: "Bauhaus · navy and pink arcs",
    digitalPixels: { width: 6000, height: 9000 },
    alt:
      "Poster divided vertically into a white left half with a blue arc and navy half-circle, and an orange right half with a pale pink half-circle; BAUHAUS, JULI and 1923 in small black text at the top right.",
    tr: {
      title: "Bauhaus Juli 1923",
      description:
        "İki panelli Bauhaus tarzı bir afiş: beyaz ve turuncu bir bölünmenin iki yanında koyu lacivert ve pudra pembesi iki yarım daire karşı karşıya; üst köşede BAUHAUS ve Temmuz 1923.",
      tileCaption: "Bauhaus · lacivert ve pembe yaylar",
      alt:
        "Dikey olarak ikiye bölünmüş poster: solda mavi bir yay ve lacivert yarım daire olan beyaz bir yarı, sağda açık pembe bir yarım daire olan turuncu bir yarı; sağ üstte küçük siyah harflerle BAUHAUS, JULI ve 1923.",
    },
  },
  {
    slug: "bauhaus-1919-teal-orange",
    title: "Bauhaus 1919 Teal and Orange",
    description:
      "A Bauhaus-style tile grid in teal, orange, black and cream: circles, quarter-circles and triangles fill a three-by-four grid, each square a different combination of the same four colours.",
    tileCaption: "Bauhaus · tile grid",
    digitalPixels: { width: 5775, height: 7700 },
    alt:
      "Cream poster with a grid of square tiles containing teal, orange, black and cream circles, half-circles and triangles; Bauhaus and 1919 under a thin line at the bottom.",
    tr: {
      title: "Bauhaus 1919 Teal and Orange",
      description:
        "Turkuaz, turuncu, siyah ve kremde Bauhaus tarzı bir karo ızgarası: daireler, çeyrek daireler ve üçgenler üçe dört bir ızgarayı dolduruyor; her kare aynı dört rengin farklı bir birleşimi.",
      tileCaption: "Bauhaus · karo ızgarası",
      alt:
        "Turkuaz, turuncu, siyah ve krem daire, yarım daire ve üçgenler içeren kare karolardan bir ızgara bulunan krem poster; altta ince bir çizginin altında Bauhaus ve 1919.",
    },
  },
  {
    slug: "bauhaus-three-circles",
    title: "Bauhaus Three Circles",
    description:
      "A stacked Bauhaus-style composition on orange: a mustard half-circle at the top, a split cream-and-mustard circle in the middle and a small cream circle below, set inside a cream border above the word BAUHAUS.",
    tileCaption: "Bauhaus · stacked circles",
    digitalPixels: { width: 7000, height: 9799 },
    alt:
      "Poster with a cream border around an orange rectangle containing a yellow half-circle at the top, a circle split into cream and yellow halves, and a small cream circle at the bottom; BAUHAUS below.",
    tr: {
      title: "Bauhaus Three Circles",
      description:
        "Turuncu üzerinde üst üste dizilmiş Bauhaus tarzı bir kompozisyon: üstte hardal rengi bir yarım daire, ortada krem ve hardal olarak bölünmüş bir daire, altta küçük krem bir daire; krem bir kenarlık içinde, altında BAUHAUS.",
      tileCaption: "Bauhaus · üst üste daireler",
      alt:
        "Krem kenarlıklı turuncu bir dikdörtgen içinde üstte sarı bir yarım daire, krem ve sarıya bölünmüş bir daire ve altta küçük krem bir daire; altında BAUHAUS yazısı.",
    },
  },
  {
    slug: "beach-at-cabasson",
    title: "Beach at Cabasson",
    description:
      "Henri-Edmond Cross's Neo-Impressionist view of the beach at Cabasson on the Mediterranean: small figures bathe among sunlit rocks, painted in dabs of blue, ochre and rose that shimmer like a mosaic.",
    tileCaption: "Henri-Edmond Cross · Neo-Impressionism",
    digitalPixels: { width: 3304, height: 2643 },
    alt:
      "Landscape painting in small coloured dabs of a rocky beach with a few bathers, blue sea and distant headland, with a white border around it.",
    tr: {
      title: "Beach at Cabasson",
      description:
        "Henri-Edmond Cross'un Akdeniz kıyısındaki Cabasson plajını gösteren Neo-Empresyonist tablosu: güneşli kayalar arasında yıkanan küçük figürler, mozaik gibi parıldayan mavi, toprak sarısı ve gül rengi fırça vuruşlarıyla.",
      tileCaption: "Henri-Edmond Cross · Neo-Empresyonizm",
      alt:
        "Küçük renkli fırça noktalarıyla yapılmış, birkaç yüzücünün olduğu kayalık bir plaj, mavi deniz ve uzakta bir burun gösteren yatay tablo; çevresinde beyaz bir kenarlık.",
    },
  },
  {
    slug: "bicycle-road-maps",
    title: "Bicycle Road Maps",
    description:
      "Edward Penfield's 1895 poster for bicycle road maps: a party of cyclists in red and white rides out in black line beside a long road map traced in red, above BICYCLE ROAD MAPS in bold red serif capitals.",
    tileCaption: "Edward Penfield · 1895",
    digitalPixels: { width: 5370, height: 7519 },
    alt:
      "White poster with a narrow road map with a red route on the left, a drawing of cyclists in red coats and white on the right, and BICYCLE ROAD MAPS in large red serif letters.",
    tr: {
      title: "Bicycle Road Maps",
      description:
        "Edward Penfield'in 1895 tarihli bisiklet yol haritaları afişi: kırmızı ve beyazlar içinde bir grup bisikletli, kırmızıyla çizilmiş uzun bir yol haritasının yanında siyah çizgiyle yola çıkıyor; altta kalın kırmızı serif harflerle BICYCLE ROAD MAPS.",
      tileCaption: "Edward Penfield · 1895",
      alt:
        "Beyaz poster; solda kırmızı bir güzergâh çizilmiş dar bir yol haritası, sağda kırmızı ceketli ve beyazlı bisikletlilerin çizimi ve büyük kırmızı serif harflerle BICYCLE ROAD MAPS.",
    },
  },
  {
    slug: "bitter-campari",
    title: "Bitter Campari",
    description:
      "Leonetto Cappiello's 1921 poster for Bitter Campari: a red clown-like figure spins out of a long spiral of orange peel against a solid black ground, holding the bottle aloft, above the brand name in green.",
    tileCaption: "Leonetto Cappiello · 1921",
    digitalPixels: { width: 6314, height: 7892 },
    alt:
      "Black poster with a figure in red wrapped in a large spiral of orange peel, holding up a bottle, and BITTER CAMPARI in green capitals at the bottom.",
    tr: {
      title: "Bitter Campari",
      description:
        "Leonetto Cappiello'nun 1921 tarihli Bitter Campari afişi: düz siyah bir zemin üzerinde, uzun bir portakal kabuğu sarmalından dönerek çıkan kırmızı, palyaço benzeri bir figür şişeyi havaya kaldırıyor; altta yeşil harflerle marka adı.",
      tileCaption: "Leonetto Cappiello · 1921",
      alt:
        "Büyük bir portakal kabuğu sarmalına sarılmış, bir şişeyi havaya kaldıran kırmızılı bir figürün olduğu siyah poster; altta yeşil büyük harflerle BITTER CAMPARI.",
    },
  },
  {
    slug: "blackwells-island",
    title: "Blackwell's Island",
    description:
      "Edward Hopper's Blackwell's Island (1928): the long, low buildings of the New York island stretch across the horizon above a band of deep blue river, with a small boat cutting a white wake.",
    tileCaption: "Edward Hopper · 1928",
    digitalPixels: { width: 7700, height: 5500 },
    alt:
      "Landscape painting of a river in strong blue in the foreground, a long line of institutional buildings and trees on an island across it, a pale sky, and a small boat with a white wake; EDWARD HOPPER printed below.",
    tr: {
      title: "Blackwell's Island",
      description:
        "Edward Hopper'ın Blackwell's Island (1928) tablosu: New York'taki adanın uzun, alçak binaları koyu mavi bir nehir şeridinin üzerinde ufuk boyunca uzanıyor; küçük bir tekne beyaz bir iz bırakıyor.",
      tileCaption: "Edward Hopper · 1928",
      alt:
        "Önde güçlü mavi bir nehir, karşıdaki adada uzun bir sıra kurum binası ve ağaç, açık renk bir gökyüzü ve beyaz iz bırakan küçük bir tekne gösteren yatay tablo; altta EDWARD HOPPER yazısı.",
    },
  },
  {
    slug: "blue-nude-ii",
    title: "Nu bleu II",
    description:
      "Henri Matisse's Nu bleu II (Blue Nude II, 1952), one of his cut-paper works: a seated female figure built from a few bold shapes of ultramarine blue on white, one arm raised behind her head.",
    tileCaption: "Henri Matisse · 1952",
    digitalPixels: { width: 7522, height: 10028 },
    alt:
      "White poster with a seated female figure made of flat, cut-out ultramarine blue shapes, one arm bent over her head and legs crossed, and a small signature at the lower left.",
    tr: {
      title: "Nu bleu II",
      description:
        "Henri Matisse'in kâğıt kesme çalışmalarından Nu bleu II (Blue Nude II, 1952): beyaz üzerinde birkaç güçlü lacivert biçimden kurulmuş, bir kolunu başının arkasına kaldırmış oturan bir kadın figürü.",
      tileCaption: "Henri Matisse · 1952",
      alt:
        "Düz, kesilmiş ultramarin mavisi biçimlerden oluşan, bir kolu başının üzerinde bükülü ve bacak bacak üstüne atmış oturan bir kadın figürü bulunan beyaz poster; sol altta küçük bir imza.",
    },
  },
  {
    slug: "the-boating-party",
    title: "The Boating Party",
    description:
      "Mary Cassatt's The Boating Party (1893–94): a mother holding a child sits in a yellow-green boat facing a man at the oars, set against a high horizon of deep blue water and a sail.",
    tileCaption: "Mary Cassatt · 1893–94",
    digitalPixels: { width: 4504, height: 3603 },
    alt:
      "Landscape painting of a woman in a hat holding a small child in a boat with a yellow-green interior, a man in dark blue rowing in the foreground, and blue water with a sail behind; white border.",
    tr: {
      title: "The Boating Party",
      description:
        "Mary Cassatt'ın The Boating Party (1893–94) tablosu: kucağında çocuk tutan bir anne, sarı-yeşil bir teknede kürek çeken bir adamın karşısında oturuyor; arkada koyu mavi su ve bir yelkenle yüksek bir ufuk.",
      tileCaption: "Mary Cassatt · 1893–94",
      alt:
        "İçi sarı-yeşil bir teknede küçük bir çocuğu kucaklayan şapkalı bir kadın, önde kürek çeken lacivertli bir adam ve arkada mavi su ile bir yelken gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "boating-manet",
    title: "En bateau",
    description:
      "Édouard Manet's En bateau (Boating, 1874): a man in white with a straw hat sits at the tiller beside a woman in a blue-striped dress, the flat blue water of the Seine filling the whole background.",
    tileCaption: "Édouard Manet · 1874",
    digitalPixels: { width: 4315, height: 3453 },
    alt:
      "Landscape painting of a man in a white shirt and straw boater holding a rope at the stern of a boat, a woman in a veiled hat and blue dress beside him, and bright blue water behind; white border.",
    tr: {
      title: "En bateau",
      description:
        "Édouard Manet'nin En bateau (Boating, 1874) tablosu: beyazlar giymiş, hasır şapkalı bir adam dümende, mavi çizgili elbiseli bir kadının yanında oturuyor; Seine'in düz mavi suyu tüm arka planı dolduruyor.",
      tileCaption: "Édouard Manet · 1874",
      alt:
        "Bir teknenin kıç tarafında elinde halat tutan beyaz gömlekli, hasır şapkalı bir adam, yanında tüllü şapkalı ve mavi elbiseli bir kadın ve arkada parlak mavi su gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "bonjour-paris",
    title: "Bonjour!",
    description:
      "A breezy café illustration in a single shade of blue: croissants, coffee cups, a small vase of flowers and a Café de Flore saucer are sketched in loose line on a pale arch, under BONJOUR! and above Paris, France.",
    tileCaption: "Paris café · blue line drawing",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Pale poster with BONJOUR! hand-lettered in blue at the top, a rounded panel with blue line drawings of croissants, cups, a teapot, a vase of flowers and a plate reading Café de Flore, and PARIS, FRANCE at the bottom.",
    tr: {
      title: "Bonjour!",
      description:
        "Tek bir mavi tonda ferah bir kafe illüstrasyonu: kruvasanlar, kahve fincanları, küçük bir vazo çiçek ve Café de Flore tabağı, soluk bir kemerin üzerine gevşek çizgilerle çizilmiş; üstte BONJOUR!, altta Paris, France.",
      tileCaption: "Paris kafesi · mavi çizim",
      alt:
        "Üstte mavi el yazısıyla BONJOUR!, ortada kruvasan, fincan, çaydanlık, çiçekli vazo ve Café de Flore yazan bir tabağın mavi çizgi çizimlerinin olduğu yuvarlak bir panel, altta PARIS, FRANCE yazan soluk poster.",
    },
  },
  {
    slug: "brightest-london",
    title: "Brightest London and Home by Underground",
    description:
      "Horace Taylor's 1924 London Underground poster Brightest London and Home by Underground: an evening party under bright lanterns, with champagne on the tables, paper hats and two dancers in chequered costumes.",
    tileCaption: "Horace Taylor · London Underground, 1924",
    digitalPixels: { width: 6384, height: 7978 },
    alt:
      "Vintage poster crowded with figures in evening dress, dancers and lights in red, yellow, orange and blue, with BRIGHTEST LONDON in blue capitals at the bottom.",
    tr: {
      title: "Brightest London and Home by Underground",
      description:
        "Horace Taylor'ın 1924 tarihli Londra metrosu afişi: Brightest London and Home by Underground. Parlak fenerlerin altında bir akşam eğlencesi; masalarda şampanya, başlarda kâğıt külahlar, ortada kareli kostümlü iki dansçı.",
      tileCaption: "Horace Taylor · Londra Metrosu, 1924",
      alt:
        "Gece kıyafetli figürler, dansçılar ve ışıklarla kırmızı, sarı, turuncu ve mavi tonlarda dolu bir eski poster; altta mavi büyük harflerle BRIGHTEST LONDON.",
    },
  },
  {
    slug: "cabinet-of-dr-caligari",
    title: "Das Cabinet des Dr. Caligari",
    description:
      "A German revival poster for Das Cabinet des Dr. Caligari (The Cabinet of Dr. Caligari, 1920): the title stacked in heavy black grotesque type over the white sheet, with the film's three faces, two tinted green, rising from the bottom edge.",
    tileCaption: "German Expressionist film · 1920",
    digitalPixels: { width: 4000, height: 5600 },
    alt:
      "White poster with Das Kabinett des Dr. Caligari in large black letters on the left, a column of German credits on the right, and three faces at the bottom, a pale woman between two green-tinted men.",
    tr: {
      title: "Das Cabinet des Dr. Caligari",
      description:
        "Das Cabinet des Dr. Caligari (1920) için bir Alman yeniden gösterim afişi: beyaz sayfanın üzerine ağır siyah grotesk harflerle üst üste dizilmiş başlık; alt kenardan yükselen, ikisi yeşile boyanmış filmin üç yüzü.",
      tileCaption: "Alman Dışavurumcu sineması · 1920",
      alt:
        "Solda büyük siyah harflerle Das Kabinett des Dr. Caligari, sağda bir sütun Almanca künye ve altta, yeşile boyanmış iki adamın arasında solgun bir kadın yüzünün olduğu üç yüz bulunan beyaz poster.",
    },
  },
  {
    slug: "cannes-2017",
    title: "Cannes 2017",
    description:
      "The official poster of the 70th Cannes Film Festival in 2017: a photograph of a woman leaping in a swirling skirt, washed entirely in red, with a fine gold 70 drawn behind her and CANNES across the middle.",
    tileCaption: "Festival de Cannes · 70th edition",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Red poster with a woman in mid-leap and a flaring skirt tinted red, a thin gold numeral 70 behind her, and FESTIVAL DE CANNES and dates in small gold type.",
    tr: {
      title: "Cannes 2017",
      description:
        "2017'deki 70. Cannes Film Festivali'nin resmî afişi: tamamen kırmızıya boyanmış, dönen eteğiyle havaya sıçrayan bir kadının fotoğrafı; arkasında ince altın bir 70 ve ortadan geçen CANNES yazısı.",
      tileCaption: "Cannes Film Festivali · 70. edisyon",
      alt:
        "Havada sıçrayan, eteği açılmış ve kırmızıya boyanmış bir kadının olduğu kırmızı poster; arkasında ince altın 70 rakamı, küçük altın harflerle FESTIVAL DE CANNES ve tarihler.",
    },
  },
  {
    slug: "cannes-2021",
    title: "Cannes 2021",
    description:
      "The poster of the 74th Cannes Film Festival in July 2021: tall black palm silhouettes frame a pale sky, with the top of a man's head in sunglasses and a festival cap rising from the bottom edge.",
    tileCaption: "Festival de Cannes · 74th edition",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Pale grey poster with 74e FESTIVAL INTERNATIONAL DU FILM CANNES in thin capitals, two black palm tree silhouettes, small birds, and a man's face in black glasses and a cap at the bottom.",
    tr: {
      title: "Cannes 2021",
      description:
        "Temmuz 2021'deki 74. Cannes Film Festivali'nin afişi: uzun siyah palmiye silüetleri soluk bir gökyüzünü çerçeveliyor; alt kenardan güneş gözlüklü ve festival şapkalı bir adamın başının üstü yükseliyor.",
      tileCaption: "Cannes Film Festivali · 74. edisyon",
      alt:
        "İnce büyük harflerle 74e FESTIVAL INTERNATIONAL DU FILM CANNES yazan, iki siyah palmiye silüeti, küçük kuşlar ve altta siyah gözlüklü ve şapkalı bir adam yüzü olan soluk gri poster.",
    },
  },
  {
    slug: "cannes-2022",
    title: "Cannes 2022",
    description:
      "The poster for the 75th Cannes Film Festival in 2022: a man in black climbs a staircase into a sky of white clouds, the steps curving up into a giant thin 75.",
    tileCaption: "Festival de Cannes · 75th edition",
    digitalPixels: { width: 4104, height: 5131 },
    alt:
      "Sky-blue poster with white clouds, a man in dark clothes stepping onto blue stairs at the bottom right, and the stairs rising into a large outlined number 75; festival logo at the top right.",
    tr: {
      title: "Cannes 2022",
      description:
        "2022'deki 75. Cannes Film Festivali'nin afişi: siyahlar giymiş bir adam beyaz bulutlarla dolu bir gökyüzüne merdiven tırmanıyor; basamaklar dev, ince bir 75 rakamına dönüşerek kıvrılıyor.",
      tileCaption: "Cannes Film Festivali · 75. edisyon",
      alt:
        "Beyaz bulutlu gök mavisi poster; sağ altta mavi merdivenlere adım atan koyu giysili bir adam ve yükselerek büyük, konturlu bir 75 rakamına dönüşen basamaklar; sağ üstte festival logosu.",
    },
  },
  {
    slug: "cannes-2023",
    title: "Cannes 2023",
    description:
      "The official poster of the 76th Cannes Film Festival in 2023: a black-and-white beach photograph of Catherine Deneuve with her hand in her windswept hair, the festival name running down the dark lower half in thin vertical type.",
    tileCaption: "Festival de Cannes · 76th edition",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Black-and-white poster of a blonde woman in a dark coat raising a hand to her hair against a pale sea, with festival text set vertically in thin white letters and the palm logo on the black lower area.",
    tr: {
      title: "Cannes 2023",
      description:
        "2023'teki 76. Cannes Film Festivali'nin resmî afişi: rüzgârda savrulan saçlarına elini götüren Catherine Deneuve'ün siyah-beyaz bir sahil fotoğrafı; karanlık alt yarıda ince dikey harflerle festival adı.",
      tileCaption: "Cannes Film Festivali · 76. edisyon",
      alt:
        "Soluk bir denizin önünde koyu paltolu, elini saçlarına götüren sarışın bir kadının siyah-beyaz posteri; siyah alt alanda ince beyaz harflerle dikey festival yazısı ve palmiye logosu.",
    },
  },
  {
    slug: "carnation-lily-lily-rose",
    title: "Carnation, Lily, Lily, Rose",
    description:
      "John Singer Sargent's Carnation, Lily, Lily, Rose (1885–86): two small girls in white dresses light paper lanterns at dusk in a garden thick with tall lilies and roses.",
    tileCaption: "John Singer Sargent · 1885–86",
    digitalPixels: { width: 3532, height: 5046 },
    alt:
      "Painting of two young girls in white dresses holding glowing paper lanterns among white lilies, pink roses and dark green foliage, with JOHN SINGER SARGENT printed below.",
    tr: {
      title: "Carnation, Lily, Lily, Rose",
      description:
        "John Singer Sargent'ın Carnation, Lily, Lily, Rose (1885–86) tablosu: beyaz elbiseli iki küçük kız, uzun zambaklar ve güllerle dolu bir bahçede alacakaranlıkta kâğıt fenerler yakıyor.",
      tileCaption: "John Singer Sargent · 1885–86",
      alt:
        "Beyaz zambaklar, pembe güller ve koyu yeşil yapraklar arasında parlayan kâğıt fenerler tutan beyaz elbiseli iki küçük kızı gösteren tablo; altta JOHN SINGER SARGENT yazısı.",
    },
  },
  {
    slug: "carol-2015",
    title: "Carol",
    description:
      "A poster for Todd Haynes's Carol (2015): two women glimpsed through a blur of 1950s Manhattan crowds, one near the top and one below, with the title in red capitals between them.",
    tileCaption: "Todd Haynes · 2015",
    digitalPixels: { width: 2216, height: 3100 },
    alt:
      "Film poster in muted greens and browns showing a dark-haired woman at the top and a blonde woman in a fur at the bottom among blurred passers-by, with CAROL in red letters across the middle.",
    tr: {
      title: "Carol",
      description:
        "Todd Haynes'in Carol (2015) filmi için bir afiş: 1950'lerin Manhattan kalabalığının bulanıklığı arasından görünen, biri üstte biri altta iki kadın; aralarında kırmızı büyük harflerle başlık.",
      tileCaption: "Todd Haynes · 2015",
      alt:
        "Bulanık yoldan geçenler arasında üstte koyu saçlı bir kadın, altta kürklü sarışın bir kadın görünen soluk yeşil ve kahverengi tonlarda film afişi; ortada kırmızı harflerle CAROL.",
    },
  },
  {
    slug: "casablanca",
    title: "Casablanca",
    description:
      "A vintage-style poster for Casablanca (1942) in hot yellow, red and orange: Bogart, Bergman and the supporting cast drawn in bold profile beneath a hanging lantern, with the title in red brush capitals.",
    tileCaption: "Michael Curtiz · 1942",
    digitalPixels: { width: 4564, height: 6390 },
    alt:
      "Poster with HUMPHREY BOGART, INGRID BERGMAN and PAUL HENREID at the top, drawn faces of men in hats and a woman's profile in yellow and red, and CASABLANCA in large red letters with credits below.",
    tr: {
      title: "Casablanca",
      description:
        "Casablanca (1942) için sıcak sarı, kırmızı ve turuncuda eski tarz bir afiş: asılı bir fenerin altında güçlü profillerle çizilmiş Bogart, Bergman ve yan oyuncular; kırmızı fırça harflerle başlık.",
      tileCaption: "Michael Curtiz · 1942",
      alt:
        "Üstte HUMPHREY BOGART, INGRID BERGMAN ve PAUL HENREID, sarı ve kırmızı tonlarda şapkalı erkek yüzleri ve bir kadın profili çizimi, altta büyük kırmızı harflerle CASABLANCA ve künye.",
    },
  },
  {
    slug: "examples-of-chinese-ornament",
    title: "Examples of Chinese Ornament",
    description:
      "A plate from Owen Jones's Examples of Chinese Ornament (1867): a dense frame of peonies, scrolling vines and lattice in turquoise, red, green and gold surrounds the title lettered in the centre.",
    tileCaption: "Owen Jones · 1867",
    digitalPixels: { width: 7215, height: 9620 },
    alt:
      "Ornamental plate with a rounded rectangular border of colourful Chinese floral and lattice patterns in blue, red, green and gold, framing EXAMPLES OF CHINESE ORNAMENT in red letters at the centre.",
    tr: {
      title: "Examples of Chinese Ornament",
      description:
        "Owen Jones'un Examples of Chinese Ornament (1867) kitabından bir levha: turkuaz, kırmızı, yeşil ve altın tonlarında şakayıklar, kıvrılan sarmaşıklar ve kafes motiflerinden oluşan yoğun bir çerçeve, ortadaki başlığı sarıyor.",
      tileCaption: "Owen Jones · 1867",
      alt:
        "Mavi, kırmızı, yeşil ve altın renklerinde Çin çiçek ve kafes desenlerinden köşeleri yuvarlatılmış bir kenarlık, ortada kırmızı harflerle EXAMPLES OF CHINESE ORNAMENT yazısını çevreleyen süsleme levhası.",
    },
  },
  {
    slug: "chop-suey-hopper",
    title: "Chop Suey",
    description:
      "Edward Hopper's Chop Suey (1929): two women in hats sit at a table in an upstairs restaurant, lit by a bright window, with the red sign of the café outside and another couple in the background.",
    tileCaption: "Edward Hopper · 1929",
    digitalPixels: { width: 7000, height: 5000 },
    alt:
      "Landscape painting of two women facing each other at a small restaurant table by a sunny window, one in a green dress, with a red-lettered sign outside and a man and woman seated behind them; white border.",
    tr: {
      title: "Chop Suey",
      description:
        "Edward Hopper'ın Chop Suey (1929) tablosu: üst kattaki bir restoranda, parlak bir pencerenin ışığında şapkalı iki kadın bir masada oturuyor; dışarıda kafenin kırmızı tabelası, arkada başka bir çift.",
      tileCaption: "Edward Hopper · 1929",
      alt:
        "Güneşli bir pencerenin yanında küçük bir restoran masasında karşılıklı oturan, biri yeşil elbiseli iki kadın, dışarıda kırmızı harfli bir tabela ve arkalarında oturan bir kadın ve adam gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "cin-cin",
    title: "Cin Cin",
    description:
      "A dinner-table toast in poster form: CIN CIN in heavy wine-red capitals above and below a loose black line drawing of candles, wine glasses and a bottle on a soft grey ground.",
    tileCaption: "Italian toast · wine red on grey",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Light grey poster with CIN at the top and CIN at the bottom in large dark red letters, and between them a black sketch of tall candles, wine glasses and a bottle.",
    tr: {
      title: "Cin Cin",
      description:
        "Poster haline gelmiş bir sofra kadehi: yumuşak gri zemin üzerinde mumlar, şarap kadehleri ve bir şişenin gevşek siyah çizgi çiziminin üstünde ve altında kalın şarap kırmızısı büyük harflerle CIN CIN.",
      tileCaption: "İtalyan kadeh sözü · gri üzerinde şarap kırmızısı",
      alt:
        "Üstte ve altta büyük koyu kırmızı harflerle CIN yazan, aralarında uzun mumlar, şarap kadehleri ve bir şişenin siyah eskizi bulunan açık gri poster.",
    },
  },
  {
    slug: "city-and-suburban-architecture",
    title: "City and Suburban Architecture",
    description:
      "A plate from Samuel Sloan's City and Suburban Architecture (1859): the front elevation of an ornate four-storey Italianate building, tinted in warm sandstone tones under a soft cloudy sky.",
    tileCaption: "Samuel Sloan · 1859",
    digitalPixels: { width: 6226, height: 8718 },
    alt:
      "Architectural print of the facade of a multi-storey building with rows of arched windows and a cornice, coloured in pale orange and cream, with small caption text beneath on off-white paper.",
    tr: {
      title: "City and Suburban Architecture",
      description:
        "Samuel Sloan'ın City and Suburban Architecture (1859) kitabından bir levha: süslü, dört katlı İtalyan tarzı bir binanın ön cephesi, yumuşak bulutlu bir göğün altında sıcak kum taşı tonlarında renklendirilmiş.",
      tileCaption: "Samuel Sloan · 1859",
      alt:
        "Sıra sıra kemerli pencereleri ve bir saçak silmesi olan çok katlı bir binanın cephesini gösteren, açık turuncu ve krem tonlarda renklendirilmiş mimari baskı; altında kırık beyaz kâğıt üzerinde küçük açıklama yazısı.",
    },
  },
  {
    slug: "cafe-pour-le-petit-dejeuner",
    title: "Café pour le petit déjeuner",
    description:
      "A breakfast-table poster: a moka pot drawn in a single fine grey line sits between two lines of hand-lettered French in vivid cobalt blue.",
    tileCaption: "Moka pot · cobalt lettering",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Off-white poster with 'Café pour' at the top and 'le petit déjeuner' at the bottom in blue handwriting, and a thin grey line drawing of a stovetop coffee maker in the middle.",
    tr: {
      title: "Café pour le petit déjeuner",
      description:
        "Kahvaltı masası için bir poster: canlı kobalt mavisi el yazısıyla iki satır Fransızcanın arasında, tek bir ince gri çizgiyle çizilmiş bir moka pot.",
      tileCaption: "Moka pot · kobalt mavisi yazı",
      alt:
        "Üstte 'Café pour', altta 'le petit déjeuner' mavi el yazısıyla yazılmış, ortasında ocak üstü bir kahve makinesinin ince gri çizgi çizimi olan kırık beyaz poster.",
    },
  },
  {
    slug: "coffee-oclock",
    title: "Coffee O'Clock",
    description:
      "A simple black-line coffee poster: COFFEE? in chunky hand-drawn capitals above a striped cup and saucer, with a handwritten note at the bottom about drinking it several times a day.",
    tileCaption: "Coffee cup · black line on white",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with COFFEE? in bold black hand-lettering, a line drawing of a striped mug filled with black coffee on a saucer, and a short handwritten line of text underneath.",
    tr: {
      title: "Coffee O'Clock",
      description:
        "Sade, siyah çizgili bir kahve posteri: çizgili bir fincan ve tabağın üzerinde iri, elle çizilmiş büyük harflerle COFFEE?; altta günde birkaç kez içmekten söz eden el yazısı bir not.",
      tileCaption: "Kahve fincanı · beyaz üzerine siyah çizgi",
      alt:
        "Kalın siyah el yazısıyla COFFEE?, tabak üzerinde siyah kahveyle dolu çizgili bir kupanın çizimi ve altında kısa bir el yazısı satırı olan beyaz poster.",
    },
  },
  {
    slug: "crack-down-haring",
    title: "Crack Down!",
    description:
      "Keith Haring's Crack Down! poster from 1986: a giant orange foot stamps on a creature holding a crack pipe, with radiating lines, a checkerboard border and the title in bold outlined letters.",
    tileCaption: "Keith Haring · 1986",
    digitalPixels: { width: 5710, height: 8156 },
    alt:
      "Poster with CRACK in blue letters at the top and DOWN! in orange at the bottom, a large orange foot stepping on a yellow figure with an X for a face inside a yellow square, and a black-and-orange checkered band.",
    tr: {
      title: "Crack Down!",
      description:
        "Keith Haring'in 1986 tarihli Crack Down! afişi: dev turuncu bir ayak, elinde crack piposu tutan bir yaratığı eziyor; yayılan çizgiler, dama desenli bir kenar ve kalın konturlu harflerle başlık.",
      tileCaption: "Keith Haring · 1986",
      alt:
        "Üstte mavi harflerle CRACK, altta turuncu DOWN!, sarı bir kare içinde yüzü X olan sarı bir figüre basan büyük turuncu bir ayak ve siyah-turuncu damalı bir bant olan poster.",
    },
  },
  {
    slug: "croissant-sil-vous-plait-blue",
    title: "Croissant S'il Vous Plaît, Blue",
    description:
      "A café-counter poster: a plump cobalt-blue croissant sits between 'Croissant' and 's'il vous plaît' brushed in loose black lettering on a warm greige ground.",
    tileCaption: "Blue croissant · brush lettering",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Light greige poster with 'Croissant' in black brush script at the top, a large solid blue croissant in the middle and 's'il vous plaît' in black brush script below.",
    tr: {
      title: "Croissant S'il Vous Plaît, Blue",
      description:
        "Bir kafe tezgâhı posteri: sıcak gri-bej bir zemin üzerinde, gevşek siyah fırça harflerle yazılmış 'Croissant' ve 's'il vous plaît' arasında dolgun, kobalt mavisi bir kruvasan.",
      tileCaption: "Mavi kruvasan · fırça yazı",
      alt:
        "Üstte siyah fırça yazısıyla 'Croissant', ortada büyük düz mavi bir kruvasan ve altta siyah fırça yazısıyla 's'il vous plaît' bulunan açık gri-bej poster.",
    },
  },
  {
    slug: "un-croissant-sil-vous-plait-orange",
    title: "Un Croissant S'il Vous Plaît, Orange",
    description:
      "A light, airy café poster: UN CROISSANT S'IL VOUS PLAÎT written down the page in thin blue hand-drawn capitals, with a single golden-orange croissant in the lower corner.",
    tileCaption: "Café order · blue lettering",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Off-white poster with UN CROISSANT S'IL VOUS PLAIT on five lines in thin blue capitals on the left, and a small orange croissant drawing at the lower right.",
    tr: {
      title: "Un Croissant S'il Vous Plaît, Orange",
      description:
        "Hafif, ferah bir kafe posteri: sayfa boyunca ince mavi el çizimi büyük harflerle yazılmış UN CROISSANT S'IL VOUS PLAÎT ve alt köşede tek bir altın-turuncu kruvasan.",
      tileCaption: "Kafe siparişi · mavi yazı",
      alt:
        "Solda beş satıra ince mavi büyük harflerle UN CROISSANT S'IL VOUS PLAIT yazan, sağ altta küçük turuncu bir kruvasan çizimi olan kırık beyaz poster.",
    },
  },
  {
    slug: "diego-maradona-2019",
    title: "Diego Maradona",
    description:
      "A poster for Asif Kapadia's 2019 documentary Diego Maradona: a young Maradona in a blue shirt stares out of a black background lit by a soft gold halo, under the title and its tagline.",
    tileCaption: "Asif Kapadia · 2019",
    digitalPixels: { width: 4386, height: 6142 },
    alt:
      "Black poster with a close-up of a young curly-haired man in a blue shirt, a faint golden glow around his head, and DIEGO MARADONA in white and blue letters with a short tagline at the top.",
    tr: {
      title: "Diego Maradona",
      description:
        "Asif Kapadia'nın 2019 yapımı Diego Maradona belgeseli için bir afiş: mavi formalı genç Maradona, yumuşak altın bir haleyle aydınlanan siyah bir zeminden bakıyor; üstte başlık ve slogan.",
      tileCaption: "Asif Kapadia · 2019",
      alt:
        "Mavi formalı, kıvırcık saçlı genç bir adamın yakın planı, başının çevresinde hafif altın bir ışık ve üstte beyaz ve mavi harflerle DIEGO MARADONA ile kısa bir slogan bulunan siyah poster.",
    },
  },
  {
    slug: "dish-of-iced-summer-fruit",
    title: "Dish of Iced Summer Fruit",
    description:
      "Ding Fuzhi's Dish of Iced Summer Fruit: a melon, peaches, lychees and a few small fish are brushed in soft ink and watercolour across a blush-toned sheet, with a column of calligraphy and a red seal at the side.",
    tileCaption: "Ding Fuzhi · Chinese ink painting",
    digitalPixels: { width: 4652, height: 3722 },
    alt:
      "Landscape Chinese painting on pale pink paper of a green melon, red and yellow fruit, berries and orange fish arranged loosely, with vertical calligraphy and a red seal at the left; white border.",
    tr: {
      title: "Dish of Iced Summer Fruit",
      description:
        "Ding Fuzhi'nin Dish of Iced Summer Fruit eseri: kavun, şeftaliler, liçiler ve birkaç küçük balık, pembe tonlu bir kâğıt üzerine yumuşak mürekkep ve suluboyayla fırçalanmış; yanda bir sütun hat yazısı ve kırmızı bir mühür.",
      tileCaption: "Ding Fuzhi · Çin mürekkep resmi",
      alt:
        "Soluk pembe kâğıt üzerinde gevşekçe dizilmiş yeşil bir kavun, kırmızı ve sarı meyveler, böğürtlenler ve turuncu balıkları gösteren yatay Çin resmi; solda dikey hat yazısı ve kırmızı bir mühür; beyaz kenarlık.",
    },
  },
  {
    slug: "one-sutton-place-1921",
    title: "One Sutton Place, 1921",
    description:
      "An architect's 1921 rendering of One Sutton Place in New York: two red-brick town-house facades side by side, drawn in fine line and soft watercolour with trees between them on a wide cream sheet.",
    tileCaption: "Architectural rendering · New York, 1921",
    digitalPixels: { width: 8068, height: 6454 },
    alt:
      "Landscape architectural drawing of two brick building fronts with many windows and green trees between and beside them, with small handwritten captions underneath on cream paper; white border.",
    tr: {
      title: "One Sutton Place, 1921",
      description:
        "New York'taki One Sutton Place için 1921 tarihli bir mimari çizim: yan yana iki kırmızı tuğla konak cephesi, geniş krem bir sayfa üzerine ince çizgi ve yumuşak suluboyayla, aralarında ağaçlarla çizilmiş.",
      tileCaption: "Mimari çizim · New York, 1921",
      alt:
        "Çok pencereli iki tuğla bina cephesini, aralarında ve yanlarında yeşil ağaçlarla gösteren, altında krem kâğıt üzerinde küçük el yazısı açıklamalar olan yatay mimari çizim; beyaz kenarlık.",
    },
  },
  {
    slug: "early-sunday-morning",
    title: "Early Sunday Morning",
    description:
      "Edward Hopper's Early Sunday Morning (1930): a row of shuttered shopfronts and red-brick upper windows along an empty New York street, with a barber's pole and a fire hydrant casting long morning shadows.",
    tileCaption: "Edward Hopper · 1930",
    digitalPixels: { width: 7700, height: 5500 },
    alt:
      "Landscape painting of a long two-storey brick building with green and red shopfronts, a row of upper windows, a barber pole and a hydrant on an empty pavement, under a pale blue sky; EDWARD HOPPER printed below.",
    tr: {
      title: "Early Sunday Morning",
      description:
        "Edward Hopper'ın Early Sunday Morning (1930) tablosu: boş bir New York sokağı boyunca kepenkleri kapalı dükkânlar ve kırmızı tuğla üst kat pencereleri; bir berber direği ve yangın musluğu uzun sabah gölgeleri düşürüyor.",
      tileCaption: "Edward Hopper · 1930",
      alt:
        "Yeşil ve kırmızı dükkân cepheleri, bir sıra üst kat penceresi, boş bir kaldırımda berber direği ve yangın musluğu olan uzun, iki katlı tuğla bir binayı açık mavi gökyüzü altında gösteren yatay tablo; altta EDWARD HOPPER.",
    },
  },
  {
    slug: "enjoy-summer-more-read-books",
    title: "Enjoy Summer More, Read Books",
    description:
      "A cheerful 1966 reading poster: a lanky Shakespeare in doublet and hose reads a red book while songbirds perch on his arm and shoulder, beside the slogan in red serif type on a soft peach ground.",
    tileCaption: "Reading poster · 1966",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Peach poster with an illustrated Shakespeare in a blue and black striped outfit holding a red book and raising one hand, with small orange birds on him, and 'Enjoy summer more read books' in red letters on the right.",
    tr: {
      title: "Enjoy Summer More, Read Books",
      description:
        "1966 tarihli neşeli bir okuma afişi: yakalı ceket ve dar pantolonlu uzun boylu bir Shakespeare, koluna ve omzuna konmuş ötücü kuşlarla kırmızı bir kitap okuyor; yanında yumuşak şeftali zemin üzerinde kırmızı serif harflerle slogan.",
      tileCaption: "Okuma afişi · 1966",
      alt:
        "Mavi ve siyah çizgili kıyafetiyle kırmızı bir kitap tutan ve bir elini kaldıran Shakespeare çizimi, üzerinde küçük turuncu kuşlar ve sağda kırmızı harflerle 'Enjoy summer more read books' yazan şeftali rengi poster.",
    },
  },
  {
    slug: "enlevo-de-miss-europa",
    title: "O Enlevo de Miss Europa",
    description:
      "A 1973 Pop take on the myth of Europa: a nude woman with long auburn hair rides a large white bull with a pink nose across a deep teal ground, drawn in flat, smooth colour.",
    tileCaption: "Pop illustration · 1973",
    digitalPixels: { width: 7302, height: 10222 },
    alt:
      "Teal poster with a large white bull walking to the right and a nude woman with long reddish hair sitting on its back, painted in flat colours.",
    tr: {
      title: "O Enlevo de Miss Europa",
      description:
        "Europa mitine 1973 tarihli Pop bir yorum: uzun kızıl saçlı çıplak bir kadın, koyu turkuaz bir zemin üzerinde pembe burunlu büyük beyaz bir boğaya biniyor; düz ve pürüzsüz renklerle çizilmiş.",
      tileCaption: "Pop illüstrasyon · 1973",
      alt:
        "Sağa doğru yürüyen büyük beyaz bir boğa ve sırtında oturan uzun kızılımsı saçlı çıplak bir kadının düz renklerle boyandığı turkuaz poster.",
    },
  },
  {
    slug: "entrance-of-the-river-signac",
    title: "Morlaix, Entrance of the River",
    description:
      "Paul Signac's late watercolour of the river mouth at Morlaix in Brittany (1927): a rocky islet and a few boats sit in water made of quick, broken strokes of blue, green and coral on white paper.",
    tileCaption: "Paul Signac · 1927",
    digitalPixels: { width: 4189, height: 3350 },
    alt:
      "Landscape watercolour in loose coloured strokes of a rocky island with buildings and sailboats on wavy blue and green water, with a small signature; white border.",
    tr: {
      title: "Morlaix, Entrance of the River",
      description:
        "Paul Signac'ın 1927 tarihli Morlaix suluboyası: Bretanya'da nehir ağzında kayalık bir adacık ve birkaç tekne, beyaz kâğıt üzerinde hızlı, kırık mavi, yeşil ve mercan fırça darbelerinden oluşan suyun içinde.",
      tileCaption: "Paul Signac · 1927",
      alt:
        "Dalgalı mavi ve yeşil suyun üzerinde yapıları olan kayalık bir adayı ve yelkenlileri gevşek renkli fırça darbeleriyle gösteren yatay suluboya; küçük bir imza; beyaz kenarlık.",
    },
  },
  {
    slug: "european-architecture-1894",
    title: "Eisenbau II",
    description:
      "An 1894 German encyclopedia plate titled Eisenbau II (iron construction): engravings of a railway hall, the Eiffel Tower, domed and Gothic facades and iron columns arranged in a neat grid on warm paper.",
    tileCaption: "Encyclopedia plate · 1894",
    digitalPixels: { width: 8466, height: 6048 },
    alt:
      "Landscape sheet of black-and-white engravings including a train station interior, the Eiffel Tower, a domed building, ornate facades and columns, with small captions, on cream paper.",
    tr: {
      title: "Eisenbau II",
      description:
        "1894 tarihli Almanca bir ansiklopedi levhası, Eisenbau II (Demir Yapılar): bir tren garı salonu, Eyfel Kulesi, kubbeli ve Gotik cepheler ile demir sütunların gravürleri, sıcak tonlu kâğıt üzerinde düzenli bir ızgaraya yerleştirilmiş.",
      tileCaption: "Ansiklopedi levhası · 1894",
      alt:
        "Krem kâğıt üzerinde bir tren garı içi, Eyfel Kulesi, kubbeli bir bina, süslü cepheler ve sütunlardan oluşan siyah-beyaz gravürler ve küçük açıklamalar içeren yatay levha.",
    },
  },
  {
    slug: "farmhouse-in-provence",
    title: "Farmhouse in Provence",
    description:
      "Vincent van Gogh's Farmhouse in Provence (1888): a path leads past tall golden grass and red flowers to a farmhouse behind a low stone wall, under a deep turquoise sky.",
    tileCaption: "Vincent van Gogh · 1888",
    digitalPixels: { width: 5620, height: 4014 },
    alt:
      "Landscape painting with thick brushstrokes of a sunny field of yellow and green grass with red flowers, a small figure on a path, a stone wall and orange-roofed farm buildings under a blue sky.",
    tr: {
      title: "Farmhouse in Provence",
      description:
        "Vincent van Gogh'un Farmhouse in Provence (1888) tablosu: uzun altın sarısı otlar ve kırmızı çiçekler arasından geçen bir patika, alçak bir taş duvarın arkasındaki çiftlik evine çıkıyor; koyu turkuaz bir gökyüzü altında.",
      tileCaption: "Vincent van Gogh · 1888",
      alt:
        "Kalın fırça darbeleriyle sarı ve yeşil otlarla kırmızı çiçekli güneşli bir tarlayı, patikada küçük bir figürü, bir taş duvarı ve mavi gökyüzü altında turuncu çatılı çiftlik yapılarını gösteren yatay tablo.",
    },
  },
  {
    slug: "fine-wind-clear-morning",
    title: "Gaifū kaisei",
    description:
      "Katsushika Hokusai's Gaifū kaisei, the 'Red Fuji' from Thirty-six Views of Mount Fuji (c. 1830): the mountain glows deep red under a sky of rippling white clouds, its lower slopes dark green.",
    tileCaption: "Katsushika Hokusai · c. 1830",
    digitalPixels: { width: 7938, height: 5954 },
    alt:
      "Landscape woodblock print of a red mountain peak with white streaks of snow, dark green forest at its base and a blue sky with rows of white clouds; white border.",
    tr: {
      title: "Gaifū kaisei",
      description:
        "Katsushika Hokusai'nin Fuji Dağı'nın Otuz Altı Görünümü serisinden Gaifū kaisei, yani 'Kırmızı Fuji' (y. 1830): dağ, dalgalanan beyaz bulutlu bir göğün altında koyu kırmızı parlıyor, etekleri koyu yeşil.",
      tileCaption: "Katsushika Hokusai · y. 1830",
      alt:
        "Beyaz kar çizgileri olan kırmızı bir dağ zirvesi, eteğinde koyu yeşil bir orman ve sıra sıra beyaz bulutlu mavi bir gökyüzü gösteren yatay ağaç baskı; beyaz kenarlık.",
    },
  },
  {
    slug: "fleabag-blue",
    title: "Fleabag, Blue",
    description:
      "A graphic poster for Phoebe Waller-Bridge's series Fleabag: a black head-and-shoulders silhouette with a sweep of rainbow-striped hair on pale sky blue, the cast across the top and FLEABAG in pink stencil letters.",
    tileCaption: "TV series · 2016–2019",
    digitalPixels: { width: 5658, height: 7544 },
    alt:
      "Light blue poster with cast names at the top, a black silhouette of a woman whose hair is drawn in curving stripes of pink, green, blue and yellow, and PHOEBE WALLER-BRIDGE is FLEABAG in white and pink on black.",
    tr: {
      title: "Fleabag, Blue",
      description:
        "Phoebe Waller-Bridge'in Fleabag dizisi için grafik bir afiş: açık gök mavisi zemin üzerinde gökkuşağı çizgili saçları olan siyah bir baş-omuz silüeti; üstte oyuncular, pembe şablon harflerle FLEABAG.",
      tileCaption: "Dizi · 2016–2019",
      alt:
        "Üstte oyuncu adları, saçları kıvrımlı pembe, yeşil, mavi ve sarı çizgilerle çizilmiş bir kadının siyah silüeti ve siyah zemin üzerinde beyaz ve pembe harflerle PHOEBE WALLER-BRIDGE is FLEABAG yazan açık mavi poster.",
    },
  },
  {
    slug: "fleabag-pink",
    title: "Fleabag, Pink",
    description:
      "The pink version of the Fleabag series poster: the same black silhouette with rainbow-striped hair, cast names at the top and FLEABAG in hot pink stencil letters, now on a soft candy-pink ground.",
    tileCaption: "TV series · 2016–2019",
    digitalPixels: { width: 5774, height: 7700 },
    alt:
      "Pink poster with cast names at the top, a black silhouette of a woman with hair in curving pastel stripes, and PHOEBE WALLER-BRIDGE is FLEABAG in white and pink letters on the black area.",
    tr: {
      title: "Fleabag, Pink",
      description:
        "Fleabag dizisi afişinin pembe versiyonu: gökkuşağı çizgili saçlarıyla aynı siyah silüet, üstte oyuncu adları ve canlı pembe şablon harflerle FLEABAG; bu kez yumuşak şeker pembesi bir zemin üzerinde.",
      tileCaption: "Dizi · 2016–2019",
      alt:
        "Üstte oyuncu adları, saçları kıvrımlı pastel çizgilerle çizilmiş bir kadının siyah silüeti ve siyah alanda beyaz ve pembe harflerle PHOEBE WALLER-BRIDGE is FLEABAG yazan pembe poster.",
    },
  },
  {
    slug: "fruit-ding-fuzhi",
    title: "Fruit",
    description:
      "Ding Fuzhi's Fruit (1945): melons, persimmons, pomegranates, cherries and a Buddha's-hand citron are laid out in a soft row across pale paper beside a long column of calligraphy and red seals.",
    tileCaption: "Ding Fuzhi · 1945",
    digitalPixels: { width: 4340, height: 3472 },
    alt:
      "Landscape Chinese painting on cream paper of assorted fruit in yellow, green, orange and red arranged in a line, with vertical calligraphy and red seals on the left; white border.",
    tr: {
      title: "Fruit",
      description:
        "Ding Fuzhi'nin Fruit (1945) eseri: kavunlar, cennet hurmaları, narlar, kirazlar ve bir Buda eli ağacı meyvesi, uzun bir hat yazısı sütunu ve kırmızı mühürlerin yanında soluk kâğıt üzerine yumuşak bir sıra halinde dizilmiş.",
      tileCaption: "Ding Fuzhi · 1945",
      alt:
        "Krem kâğıt üzerinde bir sıra halinde dizilmiş sarı, yeşil, turuncu ve kırmızı karışık meyveleri, solda dikey hat yazısı ve kırmızı mühürlerle gösteren yatay Çin resmi; beyaz kenarlık.",
    },
  },
  {
    slug: "william-morris-fruit",
    title: "Fruit, or Pomegranate",
    description:
      "William Morris's Fruit (or Pomegranate) pattern of 1866: pomegranates, lemons and oranges hang among dark green leaves on a pale ground, finished with WILLIAM MORRIS in black capitals.",
    tileCaption: "William Morris · 1866",
    digitalPixels: { width: 5000, height: 7000 },
    alt:
      "Poster of a repeating pattern of branches with green leaves, orange pomegranates, yellow lemons and small fruit on a cream background, with WILLIAM MORRIS in large black letters at the bottom.",
    tr: {
      title: "Fruit, or Pomegranate",
      description:
        "William Morris'in 1866 tarihli Fruit (ya da Pomegranate) deseni: soluk bir zemin üzerinde koyu yeşil yapraklar arasında sarkan narlar, limonlar ve portakallar; altta siyah büyük harflerle WILLIAM MORRIS.",
      tileCaption: "William Morris · 1866",
      alt:
        "Krem zemin üzerinde yeşil yapraklı dallar, turuncu narlar, sarı limonlar ve küçük meyvelerden oluşan tekrarlı bir desen; altta büyük siyah harflerle WILLIAM MORRIS.",
    },
  },
  {
    slug: "job-cigarette-papers",
    title: "Job Cigarette Papers",
    description:
      "Jules Chéret's 1895 poster for Job cigarette papers: a red-haired woman in a billowing yellow-and-white striped gown leans back with a cigarette, the brand name in big red letters behind her and the Spanish slogan below.",
    tileCaption: "Jules Chéret · 1895",
    digitalPixels: { width: 6257, height: 8760 },
    alt:
      "Vintage poster of a woman with flame-red hair in a voluminous yellow and white striped dress holding a cigarette, with JOB in large red letters, FUMAR EL PAPEL at the top and Ó DEJAR DE FUMAR at the bottom.",
    tr: {
      title: "Job Cigarette Papers",
      description:
        "Jules Chéret'nin Job sigara kâğıtları için 1895 tarihli afişi: kabarık sarı-beyaz çizgili elbisesiyle kızıl saçlı bir kadın elinde sigarayla geriye yaslanıyor; arkasında büyük kırmızı harflerle marka, altta İspanyolca slogan.",
      tileCaption: "Jules Chéret · 1895",
      alt:
        "Elinde sigara tutan, hacimli sarı-beyaz çizgili elbiseli, alev kızılı saçlı bir kadının eski posteri; büyük kırmızı harflerle JOB, üstte FUMAR EL PAPEL, altta Ó DEJAR DE FUMAR.",
    },
  },
  {
    slug: "goten-yama-hill",
    title: "Tōkaidō Shinagawa Goten'yama no Fuji",
    description:
      "Hokusai's Tōkaidō Shinagawa Goten'yama no Fuji on the Tōkaidō, from Thirty-six Views of Mount Fuji: crowds picnic under pink cherry blossoms on a hill above the bay, with the white peak of Fuji in the distance.",
    tileCaption: "Katsushika Hokusai · c. 1830",
    digitalPixels: { width: 7628, height: 6102 },
    alt:
      "Landscape woodblock print of blossoming cherry trees on a green hill with small figures and rooftops below, a blue bay and a small white Mount Fuji on the horizon; white border.",
    tr: {
      title: "Tōkaidō Shinagawa Goten'yama no Fuji",
      description:
        "Hokusai'nin Fuji Dağı'nın Otuz Altı Görünümü serisinden Tōkaidō üzerindeki Shinagawa'da Goten-yama Tepesi: körfeze bakan bir tepede pembe kiraz çiçekleri altında piknik yapan kalabalıklar; uzakta Fuji'nin beyaz zirvesi.",
      tileCaption: "Katsushika Hokusai · y. 1830",
      alt:
        "Yeşil bir tepede çiçek açmış kiraz ağaçları, aşağıda küçük figürler ve çatılar, mavi bir körfez ve ufukta küçük beyaz Fuji Dağı gösteren yatay ağaç baskı; beyaz kenarlık.",
    },
  },
  {
    slug: "grace-kelly-warhol",
    title: "Grace Kelly by Andy Warhol",
    description:
      "Andy Warhol's 1984 screenprint Grace Kelly repeated four times in an exhibition-poster layout: golden hair and pale blue backgrounds on a bright yellow sheet.",
    tileCaption: "Andy Warhol · 1984 screenprint",
    digitalPixels: { width: 6332, height: 7916 },
    alt:
      "Yellow poster with a two-by-two grid of the same woman's portrait with blonde hair and black outlines on light blue, and ANDY WARHOL, exhibition dates and KUNSTHALLE DÜSSELDORF at the bottom.",
    tr: {
      title: "Grace Kelly by Andy Warhol",
      description:
        "Andy Warhol'un 1984 tarihli Grace Kelly serigrafisinden bir poster: sergi afişi düzeninde, parlak sarı bir sayfa üzerinde altın saçlı ve açık mavi arka planlı, dört kez tekrarlanan portre.",
      tileCaption: "Andy Warhol · 1984 serigrafisi",
      alt:
        "Açık mavi üzerinde sarı saçlı ve siyah konturlu aynı kadın portresinin ikiye iki ızgarada tekrarlandığı sarı poster; altta ANDY WARHOL, sergi tarihleri ve KUNSTHALLE DÜSSELDORF.",
    },
  },
  {
    slug: "great-wave-off-kanagawa",
    title: "Kanagawa-oki nami ura",
    description:
      "Hokusai's Kanagawa-oki nami ura (The Great Wave off Kanagawa, c. 1831): a towering Prussian-blue wave curls into claw-like foam over three fishing boats, with a small Mount Fuji framed in the trough.",
    tileCaption: "Katsushika Hokusai · c. 1831",
    digitalPixels: { width: 7568, height: 6054 },
    alt:
      "Landscape woodblock print of a huge blue and white wave with foaming tips about to break over long boats with rowers, and a small snow-capped mountain in the distance under a pale sky; white border.",
    tr: {
      title: "Kanagawa-oki nami ura",
      description:
        "Hokusai'nin Kanagawa-oki nami ura (The Great Wave off Kanagawa, y. 1831) baskısı: yükselen Prusya mavisi bir dalga, pençe gibi köpüklerle üç balıkçı teknesinin üzerine kıvrılıyor; dalganın çukurunda küçük bir Fuji Dağı.",
      tileCaption: "Katsushika Hokusai · y. 1831",
      alt:
        "Kürekçilerin olduğu uzun teknelerin üzerine kırılmak üzere olan, köpüklü uçlarıyla dev bir mavi-beyaz dalga ve soluk gökyüzü altında uzakta karlı küçük bir dağ gösteren yatay ağaç baskı; beyaz kenarlık.",
    },
  },
  {
    slug: "grey-gardens",
    title: "Grey Gardens",
    description:
      "A restoration poster for the Maysles brothers' 1975 documentary Grey Gardens: Little Edie Beale stands in a fur coat and headscarf among tall dry grass in front of the overgrown East Hampton house.",
    tileCaption: "Maysles brothers · 1975",
    digitalPixels: { width: 5000, height: 7000 },
    alt:
      "Poster with a photograph of a woman in a long fur coat and dark headscarf standing in dry grass before a weathered grey shingled house, and GREY GARDENS in large brown serif letters with credits below.",
    tr: {
      title: "Grey Gardens",
      description:
        "Maysles kardeşlerin 1975 yapımı Grey Gardens belgeseli için bir restorasyon afişi: kürk mantolu ve başörtülü Little Edie Beale, East Hampton'daki bakımsız evin önünde uzun kuru otların arasında duruyor.",
      tileCaption: "Maysles kardeşler · 1975",
      alt:
        "Yıpranmış gri ahşap kaplamalı bir evin önünde kuru otların arasında duran, uzun kürk mantolu ve koyu başörtülü bir kadının fotoğrafı; altta büyük kahverengi serif harflerle GREY GARDENS ve künye.",
    },
  },
  {
    slug: "gustav-klimt-basel-1926",
    title: "Gustav Klimt, Baby (Cradle)",
    description:
      "A poster in exhibition-poster layout built around Gustav Klimt's late painting Baby (Cradle), 1917–18: a child bundled in a tower of patterned, jewel-coloured blankets above red lettering. The lettering names Kunsthalle Basel and 1926; no such exhibition is on record.",
    tileCaption: "Gustav Klimt · Baby (Cradle), 1917–18",
    digitalPixels: { width: 4722, height: 6294 },
    alt:
      "Poster with a painting of a baby's face peeking from a pile of colourful patterned blankets, and GUSTAV KLIMT, 150 WERKE DER SAMMLUNG KRÖLLER, KUNSTHALLE BASEL, JUNI - AUGUST 1926 in red letters below.",
    tr: {
      title: "Gustav Klimt, Baby (Cradle)",
      description:
        "Gustav Klimt'in 1917–18 tarihli Baby (Cradle) tablosundan bir poster: sergi afişi düzeninde, desenli, mücevher renkli battaniyelerden bir kulenin içine sarılmış bir çocuk; altında kırmızı yazılar. Yazılar Kunsthalle Basel'i ve 1926 yılını anıyor; böyle bir serginin kaydı yok.",
      tileCaption: "Gustav Klimt · Baby (Cradle), 1917–18",
      alt:
        "Renkli desenli battaniye yığınından görünen bir bebek yüzü tablosu ve altında kırmızı harflerle GUSTAV KLIMT, 150 WERKE DER SAMMLUNG KRÖLLER, KUNSTHALLE BASEL, JUNI - AUGUST 1926 yazan poster.",
    },
  },
  {
    slug: "view-of-the-golden-horn-preziosi",
    title: "View of the Golden Horn",
    description:
      "Amadeo Preziosi's 1850 watercolour of the Golden Horn in Istanbul: terracotta rooftops tumble down toward the water, with domes, minarets and the far shore fading into a pale blue sky.",
    tileCaption: "Amadeo Preziosi · 1850",
    digitalPixels: { width: 4318, height: 3238 },
    alt:
      "Landscape watercolour with a rounded top of Istanbul rooftops in the foreground, the Golden Horn waterway, distant domes and hills under a light blue sky, with a small caption below; white border.",
    tr: {
      title: "View of the Golden Horn",
      description:
        "Amadeo Preziosi'nin 1850 tarihli Haliç suluboyası: kiremit çatılar suya doğru iniyor; kubbeler, minareler ve karşı kıyı soluk mavi bir göğün içinde kayboluyor.",
      tileCaption: "Amadeo Preziosi · 1850",
      alt:
        "Üst kısmı yuvarlatılmış, önde İstanbul çatılarını, Haliç'i, uzakta kubbeleri ve tepeleri açık mavi gökyüzü altında gösteren yatay suluboya; altında küçük bir açıklama; beyaz kenarlık.",
    },
  },
  {
    slug: "matisse-nu-se-reposant",
    title: "Matisse, Vingt dessins",
    description:
      "A Matisse line drawing of a woman leaning on patterned cushions, set in the layout of a Berggruen & Cie exhibition poster: printed in fine black line on a beige panel inside a vivid orange frame with MATISSE at the top.",
    tileCaption: "Henri Matisse · drawing in an exhibition-poster layout",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Orange poster with MATISSE in serif letters at the top, a beige rectangle with a black line drawing of a reclining woman against patterned cushions, and Berggruen & Cie with a Paris address at the bottom.",
    tr: {
      title: "Matisse, Vingt dessins",
      description:
        "Matisse'in desenli yastıklara yaslanmış bir kadını gösteren çizgi deseni, Berggruen & Cie sergi afişlerinin düzeninde: canlı turuncu bir çerçevenin içindeki bej bir panel üzerinde ince siyah çizgiyle basılmış; üstte MATISSE.",
      tileCaption: "Henri Matisse · sergi afişi düzeninde desen",
      alt:
        "Üstte serif harflerle MATISSE, ortada desenli yastıklara uzanmış bir kadının siyah çizgi çizimi olan bej bir dikdörtgen ve altta Berggruen & Cie ile bir Paris adresi bulunan turuncu poster.",
    },
  },
  {
    slug: "hunters-in-the-snow",
    title: "The Hunters in the Snow",
    description:
      "Pieter Bruegel the Elder's The Hunters in the Snow (1565): weary hunters and their dogs come down a snowy hill past bare trees, above a valley of frozen ponds full of skaters under a green-grey sky.",
    tileCaption: "Pieter Bruegel the Elder · 1565",
    digitalPixels: { width: 7408, height: 5292 },
    alt:
      "Landscape painting of hunters with dogs walking through snow past dark trees on a hillside, a village and frozen ponds with tiny skaters below, and jagged mountains in the distance; white border.",
    tr: {
      title: "The Hunters in the Snow",
      description:
        "Yaşlı Pieter Bruegel'in The Hunters in the Snow (1565) tablosu: yorgun avcılar ve köpekleri, çıplak ağaçların yanından karlı bir tepeden iniyor; aşağıda yeşil-gri bir göğün altında patenci dolu donmuş göletlerin olduğu bir vadi.",
      tileCaption: "Yaşlı Pieter Bruegel · 1565",
      alt:
        "Bir yamaçta koyu ağaçların yanından karda yürüyen köpekli avcıları, aşağıda bir köyü ve minik patencilerin olduğu donmuş göletleri, uzakta sivri dağları gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "in-a-roman-osteria",
    title: "Fra et romersk osteria",
    description:
      "Carl Bloch's Fra et romersk osteria (In a Roman Osteria, 1866): two young women and a young man share a table in a Roman tavern, one woman glancing sharply at the viewer while an older man watches from the corner.",
    tileCaption: "Carl Bloch · 1866",
    digitalPixels: { width: 7700, height: 5500 },
    alt:
      "Painting of a tavern interior with a young man in a white shirt, a woman in a headscarf and another woman looking out at the viewer, a cat and a hanging hat on the wall, and an older man in the background, in warm brown tones.",
    tr: {
      title: "Fra et romersk osteria",
      description:
        "Carl Bloch'un Fra et romersk osteria (In a Roman Osteria, 1866) tablosu: iki genç kadın ve genç bir adam Roma'da bir meyhanede aynı masayı paylaşıyor; kadınlardan biri izleyiciye keskin bir bakış atarken köşede yaşlı bir adam onları izliyor.",
      tileCaption: "Carl Bloch · 1866",
      alt:
        "Sıcak kahverengi tonlarda bir meyhane içi: beyaz gömlekli genç bir adam, başörtülü bir kadın ve izleyiciye bakan başka bir kadın, bir kedi, duvarda asılı bir şapka ve arka planda yaşlı bir adam.",
    },
  },
  {
    slug: "in-the-garden-homer",
    title: "In the Garden",
    description:
      "Winslow Homer's In the Garden (1874): a man in a straw hat and red shirt stands in a sunny garden of tall flowers, talking to a woman at the window of a red-and-white farmhouse.",
    tileCaption: "Winslow Homer · 1874",
    digitalPixels: { width: 4411, height: 3528 },
    alt:
      "Landscape painting of a man seen from behind in a red shirt and straw hat standing on grass among sunflowers and plants, facing a red and white house where a woman looks out of an upper window; white border.",
    tr: {
      title: "In the Garden",
      description:
        "Winslow Homer'ın In the Garden (1874) tablosu: hasır şapkalı, kırmızı gömlekli bir adam, uzun çiçeklerle dolu güneşli bir bahçede, kırmızı-beyaz bir çiftlik evinin penceresindeki bir kadınla konuşuyor.",
      tileCaption: "Winslow Homer · 1874",
      alt:
        "Kırmızı gömlekli ve hasır şapkalı, ayçiçekleri ve bitkiler arasında çimende duran bir adamı arkadan, üst penceresinden bir kadının baktığı kırmızı-beyaz bir evi gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "ingrid-bergman-the-nun-warhol",
    title: "Ingrid Bergman, The Nun",
    description:
      "Andy Warhol's 1983 screenprint of Ingrid Bergman as the nun from The Bells of St. Mary's, set in an exhibition-poster layout: her face framed by a black habit and cut across with blocks of yellow, pink and pale blue.",
    tileCaption: "Andy Warhol · 1983 screenprint",
    digitalPixels: { width: 6160, height: 7700 },
    alt:
      "White poster with a screen-printed portrait of a woman in a nun's habit with overlapping yellow, pink and light blue colour blocks, and ANDY WARHOL in orange letters with exhibition dates below.",
    tr: {
      title: "Ingrid Bergman, The Nun",
      description:
        "Andy Warhol'un 1983 tarihli Ingrid Bergman (The Nun) serigrafisi: sergi afişi düzeninde, The Bells of St. Mary's'deki rahibe rolüyle oyuncu; siyah bir rahibe başlığıyla çevrili, sarı, pembe ve açık mavi bloklarla kesilmiş yüz.",
      tileCaption: "Andy Warhol · 1983 serigrafisi",
      alt:
        "Üst üste binen sarı, pembe ve açık mavi renk blokları olan, rahibe kıyafetli bir kadının serigrafi portresi ve altında turuncu harflerle ANDY WARHOL ve sergi tarihleri bulunan beyaz poster.",
    },
  },
  {
    slug: "ingrid-bergman-herself-warhol",
    title: "Ingrid Bergman, Herself",
    description:
      "Andy Warhol's 1983 screenprint Ingrid Bergman (Herself), set in an exhibition-poster layout: the actress in profile with a cloud of dark hair, drawn over blocks of turquoise, lilac and orange.",
    tileCaption: "Andy Warhol · 1983 screenprint",
    digitalPixels: { width: 6368, height: 7960 },
    alt:
      "White poster with a profile portrait of a woman with dark curly hair over turquoise, lavender and orange colour blocks, and ANDY WARHOL in orange letters with exhibition dates below.",
    tr: {
      title: "Ingrid Bergman, Herself",
      description:
        "Andy Warhol'un 1983 tarihli Ingrid Bergman (Herself) serigrafisi: sergi afişi düzeninde, turkuaz, leylak ve turuncu blokların üzerine çizilmiş, koyu saçlarıyla profilden oyuncu.",
      tileCaption: "Andy Warhol · 1983 serigrafisi",
      alt:
        "Turkuaz, lavanta ve turuncu renk bloklarının üzerinde koyu kıvırcık saçlı bir kadının profil portresi ve altında turuncu harflerle ANDY WARHOL ve sergi tarihleri bulunan beyaz poster.",
    },
  },
  {
    slug: "ingrid-bergman-with-hat-warhol",
    title: "Ingrid Bergman, With Hat",
    description:
      "Andy Warhol's 1983 screenprint Ingrid Bergman (With Hat), set in an exhibition-poster layout: the Casablanca-era star in a wide pink hat and red lips against a strong cobalt-blue background.",
    tileCaption: "Andy Warhol · 1983 screenprint",
    digitalPixels: { width: 6160, height: 7700 },
    alt:
      "White poster with a pop-art portrait of a blonde woman in a pink wide-brimmed hat with red lipstick on a blue background, and ANDY WARHOL in blue letters with exhibition dates below.",
    tr: {
      title: "Ingrid Bergman, With Hat",
      description:
        "Andy Warhol'un 1983 tarihli Ingrid Bergman (With Hat) serigrafisi: sergi afişi düzeninde, güçlü kobalt mavisi bir arka planın önünde geniş pembe şapkası ve kırmızı dudaklarıyla Casablanca dönemi yıldızı.",
      tileCaption: "Andy Warhol · 1983 serigrafisi",
      alt:
        "Mavi arka plan üzerinde pembe geniş kenarlı şapkalı, kırmızı rujlu sarışın bir kadının pop-art portresi ve altında mavi harflerle ANDY WARHOL ve sergi tarihleri bulunan beyaz poster.",
    },
  },
  {
    slug: "interior-with-etruscan-vase",
    title: "Intérieur au vase étrusque",
    description:
      "Henri Matisse's Intérieur au vase étrusque (Interior with Etruscan Vase, 1940): a woman reads at a table laden with fruit and plants beside a large orange vase, in flat greens, black and warm red.",
    tileCaption: "Henri Matisse · 1940",
    digitalPixels: { width: 6160, height: 4400 },
    alt:
      "Landscape painting of a woman seated behind a table covered with fruit, leafy plants and an orange vase, against a dark patterned background; MATISSE printed below; white border.",
    tr: {
      title: "Intérieur au vase étrusque",
      description:
        "Henri Matisse'in Intérieur au vase étrusque (Interior with Etruscan Vase, 1940) tablosu: bir kadın, büyük turuncu bir vazonun yanında meyve ve bitkilerle dolu bir masada okuyor; düz yeşiller, siyah ve sıcak kırmızıyla.",
      tileCaption: "Henri Matisse · 1940",
      alt:
        "Meyve, yapraklı bitkiler ve turuncu bir vazoyla kaplı bir masanın arkasında oturan bir kadını koyu desenli bir arka planla gösteren yatay tablo; altta MATISSE; beyaz kenarlık.",
    },
  },
  {
    slug: "jazz-jamboree-1972",
    title: "Jazz Jamboree 1972",
    description:
      "Rosław Szaybo's poster for the 1972 Jazz Jamboree festival in Warsaw: a black trumpet sprouts a huge bouquet of rounded, overlapping shapes in magenta, yellow, green, red and violet on white.",
    tileCaption: "Polish jazz poster · Warsaw 1972",
    digitalPixels: { width: 4884, height: 6836 },
    alt:
      "White poster with a black trumpet pointing up and a large cloud of colourful petal-like shapes bursting from it, and Jazz Jamboree 72 with small festival text at the bottom.",
    tr: {
      title: "Jazz Jamboree 1972",
      description:
        "Rosław Szaybo'nun Varşova'daki 1972 Jazz Jamboree festivali için afişi: siyah bir trompetten, beyaz üzerinde macenta, sarı, yeşil, kırmızı ve mor tonlarda üst üste binen yuvarlak şekillerden dev bir buket fışkırıyor.",
      tileCaption: "Polonya caz afişi · Varşova 1972",
      alt:
        "Yukarı bakan siyah bir trompet ve ondan fışkıran büyük, renkli yaprak benzeri şekillerden bir bulut; altta Jazz Jamboree 72 ve küçük festival yazıları olan beyaz poster.",
    },
  },
  {
    slug: "miro-galerie-maeght-colour",
    title: "Miró, Galerie Maeght",
    description:
      "A joyful Joan Miró poster for the Galerie Maeght: his name in big black brush letters, a red creature and a blue-headed figure, stars and a border of coloured dots on white.",
    tileCaption: "Joan Miró · Galerie Maeght",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with Joan Miró written in black brush script, red and blue abstract figures, yellow and blue stars, a border of red, blue, yellow and green dots, and GALERIE Maeght at the bottom.",
    tr: {
      title: "Miró, Galerie Maeght",
      description:
        "Galerie Maeght için neşeli bir Joan Miró afişi: büyük siyah fırça harflerle adı, kırmızı bir yaratık ve mavi başlı bir figür, yıldızlar ve beyaz üzerinde renkli noktalardan bir kenarlık.",
      tileCaption: "Joan Miró · Galerie Maeght",
      alt:
        "Siyah fırça yazısıyla Joan Miró, kırmızı ve mavi soyut figürler, sarı ve mavi yıldızlar, kırmızı, mavi, sarı ve yeşil noktalardan bir kenarlık ve altta GALERIE Maeght yazan beyaz poster.",
    },
  },
  {
    slug: "kajikazawa-in-kai-province",
    title: "Kōshū Kajikazawa",
    description:
      "Hokusai's Kōshū Kajikazawa from Thirty-six Views of Mount Fuji: a lone fisherman and a boy lean out from a rock over crashing white surf, their lines taut, beneath a pale Fuji.",
    tileCaption: "Katsushika Hokusai · c. 1830",
    digitalPixels: { width: 7852, height: 6282 },
    alt:
      "Landscape woodblock print of a fisherman on a green rocky outcrop above blue and white waves, fishing lines stretched out, and a faint mountain shape in the misty background; white border.",
    tr: {
      title: "Kōshū Kajikazawa",
      description:
        "Hokusai'nin Fuji Dağı'nın Otuz Altı Görünümü serisinden Kai Eyaleti'nde Kajikazawa: yalnız bir balıkçı ve bir çocuk, gergin oltalarıyla bir kayadan çarpan beyaz dalgaların üzerine eğiliyor; arkada soluk bir Fuji.",
      tileCaption: "Katsushika Hokusai · y. 1830",
      alt:
        "Mavi-beyaz dalgaların üzerindeki yeşil kayalık bir çıkıntıda duran, oltaları gerilmiş bir balıkçıyı ve sisli arka planda soluk bir dağ siluetini gösteren yatay ağaç baskı; beyaz kenarlık.",
    },
  },
  {
    slug: "keith-haring-83-tokyo",
    title: "Keith Haring 83, Tokyo",
    description:
      "Keith Haring's poster for his 1983 show at Galerie Watari in Tokyo: a flying saucer zaps a radiant figure in red as it rises from the waves, in thick black line on white with the details in English and Japanese.",
    tileCaption: "Keith Haring · Tokyo 1983",
    digitalPixels: { width: 5402, height: 7204 },
    alt:
      "White poster with a black-outlined flying saucer firing red rays at a figure with raised arms emerging from waves, and KEITH HARING 83, GALERIE WATARI - TOKYO-JAPAN and Japanese text at the bottom.",
    tr: {
      title: "Keith Haring 83, Tokyo",
      description:
        "Keith Haring'in Tokyo'daki Galerie Watari'de 1983 sergisi için afişi: bir uçan daire, dalgalardan yükselen ışıl ışıl bir figürü kırmızı ışınlarla vuruyor; beyaz üzerinde kalın siyah çizgilerle, bilgiler İngilizce ve Japonca.",
      tileCaption: "Keith Haring · Tokyo 1983",
      alt:
        "Kolları havada dalgalardan çıkan bir figüre kırmızı ışınlar gönderen siyah konturlu bir uçan daire ve altta KEITH HARING 83, GALERIE WATARI - TOKYO-JAPAN ve Japonca yazı olan beyaz poster.",
    },
  },
  {
    slug: "killing-of-a-chinese-bookie",
    title: "The Killing of a Chinese Bookie",
    description:
      "A minimal poster for John Cassavetes's The Killing of a Chinese Bookie (1976): a single sweeping black brushstroke like a figure in motion, with the title in vertical Chinese characters and a red seal bearing the director's name.",
    tileCaption: "John Cassavetes · 1976",
    digitalPixels: { width: 4000, height: 5600 },
    alt:
      "White poster with a large black ink brush shape in the centre, a vertical column of Chinese characters on the left, and a small red stamp reading JOHN CASSAVETES below it.",
    tr: {
      title: "The Killing of a Chinese Bookie",
      description:
        "John Cassavetes'in The Killing of a Chinese Bookie (1976) filmi için minimal bir afiş: hareket halindeki bir figür gibi tek bir geniş siyah fırça darbesi, dikey Çince karakterlerle başlık ve yönetmenin adını taşıyan kırmızı bir mühür.",
      tileCaption: "John Cassavetes · 1976",
      alt:
        "Ortada büyük siyah bir mürekkep fırça biçimi, solda dikey bir sütun Çince karakter ve altında JOHN CASSAVETES yazan küçük kırmızı bir mühür olan beyaz poster.",
    },
  },
  {
    slug: "the-kiss-hayez",
    title: "Il bacio",
    description:
      "Francesco Hayez's Il bacio (The Kiss, 1859): a young man in a brown cloak and red stockings kisses a woman in a shimmering pale-blue silk gown at the foot of a stone staircase.",
    tileCaption: "Francesco Hayez · 1859",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Painting of a couple kissing in a dim stone hallway, the man in a hat and brown cloak with one foot on a step, the woman in a long light blue satin dress; FRANCESCO HAYEZ printed below.",
    tr: {
      title: "Il bacio",
      description:
        "Francesco Hayez'in Il bacio (The Kiss, 1859) tablosu: kahverengi pelerinli ve kırmızı çoraplı genç bir adam, taş bir merdivenin dibinde, parıldayan açık mavi ipek elbiseli bir kadını öpüyor.",
      tileCaption: "Francesco Hayez · 1859",
      alt:
        "Loş bir taş koridorda öpüşen bir çifti gösteren tablo; adam şapkalı ve kahverengi pelerinli, bir ayağı basamakta, kadın uzun açık mavi saten elbiseli; altta FRANCESCO HAYEZ yazısı.",
    },
  },
  {
    slug: "kleine-welten-v",
    title: "Kleine Welten V",
    description:
      "Wassily Kandinsky's Kleine Welten V (Small Worlds V), a 1922 colour lithograph: grids, circles, hatched lines and checkered squares in red, yellow, teal and black float in a lively cluster on warm cream.",
    tileCaption: "Wassily Kandinsky · 1922",
    digitalPixels: { width: 4400, height: 5500 },
    alt:
      "Print of an abstract cluster of black lines, red and yellow squares, a teal circle, grids and small geometric shapes on a cream background, with a narrow border.",
    tr: {
      title: "Kleine Welten V",
      description:
        "Wassily Kandinsky'nin 1922 tarihli renkli litografisi Kleine Welten V (Küçük Dünyalar V): sıcak krem üzerinde kırmızı, sarı, turkuaz ve siyah ızgaralar, daireler, taramalar ve damalı kareler canlı bir küme halinde süzülüyor.",
      tileCaption: "Wassily Kandinsky · 1922",
      alt:
        "Krem zemin üzerinde siyah çizgiler, kırmızı ve sarı kareler, turkuaz bir daire, ızgaralar ve küçük geometrik şekillerden oluşan soyut bir küme; dar bir kenarlık.",
    },
  },
  {
    slug: "lady-with-an-ermine",
    title: "Dama con l'ermellino",
    description:
      "Leonardo da Vinci's Dama con l'ermellino (Lady with an Ermine, c. 1489–91): a young woman in a blue and red dress turns her head to the side, holding a white ermine in her arms against a dark background.",
    tileCaption: "Leonardo da Vinci · c. 1490",
    digitalPixels: { width: 2276, height: 3036 },
    alt:
      "Portrait painting of a young woman with smooth hair, a thin band across her forehead and a black bead necklace, holding a white ermine, in a dark background with a pale border.",
    tr: {
      title: "Dama con l'ermellino",
      description:
        "Leonardo da Vinci'nin Dama con l'ermellino (Lady with an Ermine, y. 1489–91) tablosu: mavi ve kırmızı elbiseli genç bir kadın başını yana çevirmiş, koyu bir arka planın önünde kollarında beyaz bir as tutuyor.",
      tileCaption: "Leonardo da Vinci · y. 1490",
      alt:
        "Düz saçlı, alnında ince bir bant ve siyah boncuklu bir kolye olan, beyaz bir as tutan genç bir kadının koyu arka planlı portre tablosu; açık renk kenarlık.",
    },
  },
  {
    slug: "langlois-bridge-at-arles",
    title: "Langlois Bridge at Arles",
    description:
      "Vincent van Gogh's Langlois Bridge at Arles (1888): a wooden drawbridge crosses a canal under a bright turquoise sky, with tall cypresses, a figure with a parasol and ochre banks reflected in the water.",
    tileCaption: "Vincent van Gogh · 1888",
    digitalPixels: { width: 5350, height: 4012 },
    alt:
      "Landscape painting of a pale drawbridge over a blue canal, ochre and green banks, two cypress trees, a small figure on the bridge, and a light blue sky; white border.",
    tr: {
      title: "Langlois Bridge at Arles",
      description:
        "Vincent van Gogh'un Langlois Bridge at Arles (1888) tablosu: ahşap bir açılır köprü parlak turkuaz bir göğün altında bir kanalın üzerinden geçiyor; uzun serviler, şemsiyeli bir figür ve suya yansıyan toprak sarısı kıyılar.",
      tileCaption: "Vincent van Gogh · 1888",
      alt:
        "Mavi bir kanalın üzerinde açık renkli bir açılır köprü, toprak sarısı ve yeşil kıyılar, iki servi ağacı, köprüde küçük bir figür ve açık mavi gökyüzü gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "the-lantern-bearers",
    title: "The Lantern Bearers",
    description:
      "Maxfield Parrish's The Lantern Bearers (1908): figures in pale costumes sit on a stone ledge at twilight holding glowing yellow paper lanterns against a deep blue evening sky.",
    tileCaption: "Maxfield Parrish · 1908",
    digitalPixels: { width: 5500, height: 7699 },
    alt:
      "Painting of a group of costumed figures holding many round glowing yellow lanterns, set against a dark blue sky, in warm ochre and brown tones.",
    tr: {
      title: "The Lantern Bearers",
      description:
        "Maxfield Parrish'in The Lantern Bearers (1908) tablosu: soluk kostümlü figürler alacakaranlıkta taş bir çıkıntıda oturuyor, koyu mavi bir akşam göğüne karşı parlayan sarı kâğıt fenerler tutuyor.",
      tileCaption: "Maxfield Parrish · 1908",
      alt:
        "Koyu mavi bir gökyüzü önünde çok sayıda yuvarlak, parlayan sarı fener tutan kostümlü bir figür grubunu sıcak toprak sarısı ve kahverengi tonlarda gösteren tablo.",
    },
  },
  {
    slug: "less-is-more",
    title: "Less Is More",
    description:
      "A Bauhaus-flavoured typographic poster: LESS IS MORE stacked in heavy black capitals on pale grey, with a yellow triangle, a blue circle and a red square standing in for letters.",
    tileCaption: "Bauhaus typography · primary shapes",
    digitalPixels: { width: 9516, height: 11894 },
    alt:
      "Light grey poster with LESS IS MORE in bold black letters on four lines, a yellow triangle after IS, a blue circle replacing the O in MORE and a red square beside the final E.",
    tr: {
      title: "Less Is More",
      description:
        "Bauhaus esintili tipografik bir poster: soluk gri üzerinde kalın siyah büyük harflerle üst üste dizilmiş LESS IS MORE; bazı harflerin yerini sarı bir üçgen, mavi bir daire ve kırmızı bir kare alıyor.",
      tileCaption: "Bauhaus tipografisi · temel şekiller",
      alt:
        "Dört satıra kalın siyah harflerle LESS IS MORE yazan açık gri poster; IS'ten sonra sarı bir üçgen, MORE'daki O'nun yerinde mavi bir daire ve son E'nin yanında kırmızı bir kare.",
    },
  },
  {
    slug: "cocos-weddelliana",
    title: "Cocos Weddelliana",
    description:
      "A 19th-century botanical lithograph of Cocos weddelliana, a small feathery palm: delicate arching green fronds rise from a terracotta pot on a clean cream sheet with a fine caption below.",
    tileCaption: "Botanical lithograph · 19th century",
    digitalPixels: { width: 5861, height: 8206 },
    alt:
      "Botanical print of a potted palm with thin arching green leaves in a brown clay pot on a cream background, with small printed text beneath.",
    tr: {
      title: "Cocos Weddelliana",
      description:
        "Küçük, tüy gibi bir palmiye olan Cocos weddelliana'nın 19. yüzyıl botanik litografisi: temiz krem bir sayfa üzerinde terakota bir saksıdan yükselen narin, kavisli yeşil yapraklar; altında ince bir açıklama.",
      tileCaption: "Botanik litografi · 19. yüzyıl",
      alt:
        "Krem zemin üzerinde kahverengi kil bir saksıda ince, kavisli yeşil yapraklı bir palmiyeyi gösteren botanik baskı; altında küçük basılı yazı.",
    },
  },
  {
    slug: "the-little-street-vermeer",
    title: "Het straatje",
    description:
      "Johannes Vermeer's Het straatje (The Little Street, c. 1658): the brick facade of a Delft house with whitewashed doorways, a woman sewing in one and children playing on the pavement, under a soft cloudy sky.",
    tileCaption: "Johannes Vermeer · c. 1658",
    digitalPixels: { width: 4202, height: 6002 },
    alt:
      "Painting of an old red brick house front with windows and white-framed doors, a passage beside it with a woman at work, children on the pavement and a grey-blue sky; caption printed below.",
    tr: {
      title: "Het straatje",
      description:
        "Johannes Vermeer'in Het straatje (The Little Street, y. 1658) tablosu: Delft'te beyaz badanalı kapıları olan tuğla bir evin cephesi; kapılardan birinde dikiş diken bir kadın, kaldırımda oynayan çocuklar ve yumuşak bulutlu bir gökyüzü.",
      tileCaption: "Johannes Vermeer · y. 1658",
      alt:
        "Pencereli ve beyaz çerçeveli kapıları olan eski kırmızı tuğla bir ev cephesi, yanında çalışan bir kadının olduğu bir geçit, kaldırımda çocuklar ve gri-mavi bir gökyüzü gösteren tablo; altta açıklama.",
    },
  },
  {
    slug: "the-lobster",
    title: "The Lobster",
    description:
      "A spare poster for Yorgos Lanthimos's The Lobster (2015): cut-out black-and-white photographs of faces and reaching hands float apart on an off-white sheet, with the title in heavy black capitals and the cast in two neat columns.",
    tileCaption: "Yorgos Lanthimos · 2015",
    digitalPixels: { width: 4526, height: 6336 },
    alt:
      "Off-white poster with THE LOBSTER in bold black letters at the top, two small black-and-white heads and several disembodied hands scattered across the page, and cast names in black capitals.",
    tr: {
      title: "The Lobster",
      description:
        "Yorgos Lanthimos'un The Lobster (2015) filmi için sade bir afiş: kırık beyaz bir sayfada birbirinden ayrı süzülen kesik siyah-beyaz yüz ve uzanan el fotoğrafları; ağır siyah büyük harflerle başlık ve iki düzgün sütunda oyuncular.",
      tileCaption: "Yorgos Lanthimos · 2015",
      alt:
        "Üstte kalın siyah harflerle THE LOBSTER, sayfaya dağılmış iki küçük siyah-beyaz baş ve birkaç kopuk el, siyah büyük harflerle oyuncu adları olan kırık beyaz poster.",
    },
  },
  {
    slug: "long-tailed-african-roller",
    title: "Long-tailed African Roller",
    description:
      "An 1806 natural-history engraving of a long-tailed African roller: a turquoise and rust bird perched on a mossy branch, its two thin tail streamers curving far down the white page.",
    tileCaption: "Natural-history engraving · 1806",
    digitalPixels: { width: 4070, height: 5086 },
    alt:
      "Print of a bird with turquoise, blue and brown plumage sitting on a short gnarled branch, two long thin tail feathers trailing downward, on a white background with a script caption below.",
    tr: {
      title: "Long-tailed African Roller",
      description:
        "Uzun kuyruklu Afrika gök kuzgununun 1806 tarihli bir doğa tarihi gravürü: yosunlu bir dalda tünemiş turkuaz ve pas rengi bir kuş; iki ince kuyruk teli beyaz sayfa boyunca aşağı kıvrılıyor.",
      tileCaption: "Doğa tarihi gravürü · 1806",
      alt:
        "Kısa, boğumlu bir dalda oturan turkuaz, mavi ve kahverengi tüylü bir kuş, aşağı doğru uzanan iki uzun ince kuyruk tüyü, beyaz zemin ve altında el yazısı bir açıklama gösteren baskı.",
    },
  },
  {
    slug: "love-of-winter-bellows",
    title: "Love of Winter",
    description:
      "George Bellows's Love of Winter (1914): skaters in bright coats and hats crowd a frozen pond in a snowy park, painted in quick, vigorous strokes under dark wooded hills.",
    tileCaption: "George Bellows · 1914",
    digitalPixels: { width: 3526, height: 2645 },
    alt:
      "Landscape painting of many people in colourful winter clothes skating and standing on a white frozen pond, with snowy banks and dark green hills behind; white border.",
    tr: {
      title: "Love of Winter",
      description:
        "George Bellows'un Love of Winter (1914) tablosu: parlak mont ve şapkalı patenciler, karlı bir parkta donmuş bir göleti dolduruyor; koyu ormanlık tepelerin altında hızlı, güçlü fırça darbeleriyle boyanmış.",
      tileCaption: "George Bellows · 1914",
      alt:
        "Beyaz donmuş bir gölette renkli kış kıyafetleriyle paten kayan ve duran çok sayıda insanı, arkada karlı kıyılar ve koyu yeşil tepelerle gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "lovemaking-schiele",
    title: "Liebesakt",
    description:
      "Egon Schiele's Liebesakt (1915): two figures wrapped tightly around each other, drawn in his nervous, angular line and washed in rust, olive and pale green on a bare paper ground.",
    tileCaption: "Egon Schiele · 1915",
    digitalPixels: { width: 7266, height: 10174 },
    alt:
      "Drawing of an embracing couple, a woman with red hair and a man with dark hair, their limbs intertwined, rendered in thin lines with orange, brown and green washes on cream paper.",
    tr: {
      title: "Liebesakt",
      description:
        "Egon Schiele'nin 1915 tarihli Liebesakt çizimi: birbirine sıkıca sarılmış iki figür, onun gergin, köşeli çizgisiyle çizilmiş ve çıplak bir kâğıt zemin üzerinde pas, zeytin ve soluk yeşil tonlarla boyanmış.",
      tileCaption: "Egon Schiele · 1915",
      alt:
        "Kızıl saçlı bir kadın ile koyu saçlı bir adamın kolları birbirine dolanmış şekilde sarıldığı, krem kâğıt üzerinde ince çizgiler ve turuncu, kahverengi ve yeşil sulu boyalarla yapılmış çizim.",
    },
  },
  {
    slug: "lychees-ding-fuzhi",
    title: "Lychees",
    description:
      "Ding Fuzhi's Lychees (1941), painted on a fan: a cluster of ripe red lychees on a leafy stem across the curved paper, balanced by columns of calligraphy and small red seals.",
    tileCaption: "Ding Fuzhi · 1941",
    digitalPixels: { width: 8806, height: 6290 },
    alt:
      "Landscape image of a fan-shaped painting on pale paper with a bunch of red lychees and green leaves on the left and vertical lines of calligraphy with red seals on the right; white border.",
    tr: {
      title: "Lychees",
      description:
        "Ding Fuzhi'nin bir yelpaze üzerine resmettiği Lychees (1941): kavisli kâğıt boyunca yapraklı bir sap üzerinde olgun kırmızı liçi salkımı; hat yazısı sütunları ve küçük kırmızı mühürlerle dengelenmiş.",
      tileCaption: "Ding Fuzhi · 1941",
      alt:
        "Soluk kâğıt üzerine yelpaze biçimli bir resmi gösteren yatay görsel; solda yeşil yapraklı bir salkım kırmızı liçi, sağda dikey hat yazısı satırları ve kırmızı mühürler; beyaz kenarlık.",
    },
  },
  {
    slug: "madame-de-pompadour-matisse",
    title: "Madame de Pompadour",
    description:
      "A Matisse cut-paper poster from 1951 announcing an evening at the Pavillon de Marsan: a woman's face drawn in black line on coral, surrounded by pink bows, a red sun and blue, yellow and green star shapes.",
    tileCaption: "Henri Matisse · 1951",
    digitalPixels: { width: 6000, height: 8401 },
    alt:
      "Poster made of colourful paper cut-outs: a woman's face outlined in black with a red, white and blue headband, pink triangles, a white flower on red, blue and yellow stars, and handwritten text in a white box at the bottom.",
    tr: {
      title: "Madame de Pompadour",
      description:
        "Pavillon de Marsan'daki bir geceyi duyuran 1951 tarihli bir Matisse kâğıt kesme afişi: mercan zemin üzerinde siyah çizgiyle çizilmiş bir kadın yüzü; çevresinde pembe fiyonklar, kırmızı bir güneş ve mavi, sarı ve yeşil yıldız şekilleri.",
      tileCaption: "Henri Matisse · 1951",
      alt:
        "Renkli kâğıt kesmelerden yapılmış poster: kırmızı-beyaz-mavi saç bantlı, siyah konturlu bir kadın yüzü, pembe üçgenler, kırmızı üzerinde beyaz bir çiçek, mavi ve sarı yıldızlar ve altta beyaz bir kutuda el yazısı metin.",
    },
  },
  {
    slug: "man-and-woman-sending-letter",
    title: "Harper's February",
    description:
      "Edward Penfield's poster for the February 1895 issue of Harper's, a couple at a postbox: a man in a yellow coat and bowler hat posts a letter beside a woman in a dark cape and a green bonnet, on a deep blue ground.",
    tileCaption: "Edward Penfield · 1895",
    digitalPixels: { width: 6089, height: 8118 },
    alt:
      "Illustration of a man in a mustard-yellow overcoat and brown hat holding a letter at an orange mailbox, a woman in a dark blue cape and hat beside him, against a strong blue background.",
    tr: {
      title: "Harper's February",
      description:
        "Edward Penfield'in Harper's dergisinin Şubat 1895 sayısı için yaptığı afiş: sarı paltolu ve melon şapkalı bir adam, koyu pelerinli ve yeşil başlıklı bir kadının yanında koyu mavi bir zemin üzerinde mektup atıyor.",
      tileCaption: "Edward Penfield · 1895",
      alt:
        "Güçlü mavi bir arka plan önünde, turuncu bir posta kutusunda elinde mektup tutan hardal sarısı paltolu ve kahverengi şapkalı bir adam ile yanında koyu mavi pelerinli ve şapkalı bir kadının illüstrasyonu.",
    },
  },
  {
    slug: "man-riding-bicycle-penfield",
    title: "Harper's October",
    description:
      "Edward Penfield's poster for the October 1894 issue of Harper's: a man in a long yellow coat and cap pedals along a country road under an autumn tree in orange leaf.",
    tileCaption: "Edward Penfield · 1894",
    digitalPixels: { width: 5478, height: 7825 },
    alt:
      "Illustration of a man in a yellow overcoat riding a black bicycle on a grey-green road, with an orange-leaved tree and dark trunks at the right and a pale sky.",
    tr: {
      title: "Harper's October",
      description:
        "Edward Penfield'in Harper's dergisinin Ekim 1894 sayısı için yaptığı afiş: uzun sarı paltolu ve kasketli bir adam, turuncu yapraklı bir sonbahar ağacının altında kır yolunda pedal çeviriyor.",
      tileCaption: "Edward Penfield · 1894",
      alt:
        "Gri-yeşil bir yolda siyah bir bisiklet süren sarı paltolu bir adamın, sağda turuncu yapraklı bir ağaç ve koyu gövdeler ile soluk bir gökyüzü olan illüstrasyonu.",
    },
  },
  {
    slug: "matisse-the-heart",
    title: "Matisse, Le Cœur",
    description:
      "A Berggruen & Cie exhibition poster after Matisse's cut-out Le Cœur (The Heart) from his Jazz series: a single lopsided red heart on a soft sand-beige sheet, with MATISSE in serif capitals above.",
    tileCaption: "Henri Matisse · Berggruen & Cie",
    digitalPixels: { width: 3000, height: 4200 },
    alt:
      "Beige poster with MATISSE and The Heart at the top, a large irregular red heart shape in the centre, and BERGGRUEN & CIE with an address and dates in small type at the bottom.",
    tr: {
      title: "Matisse, Le Cœur",
      description:
        "Matisse'in Jazz serisindeki kâğıt kesme Le Cœur (The Heart) çalışmasına dayanan bir Berggruen & Cie sergi afişi: yumuşak kum bejinde bir sayfa üzerinde tek, yamuk kırmızı bir kalp; üstte serif büyük harflerle MATISSE.",
      tileCaption: "Henri Matisse · Berggruen & Cie",
      alt:
        "Üstte MATISSE ve The Heart, ortada büyük, düzensiz kırmızı bir kalp ve altta küçük harflerle BERGGRUEN & CIE ile adres ve tarihler bulunan bej poster.",
    },
  },
  {
    slug: "matisse-berggruen-1953",
    title: "Matisse, Berggruen 1953",
    description:
      "A 1953 Berggruen & Cie exhibition poster for Matisse's cut-paper works: a seated nude in solid black cut-out shapes on a pale blush panel, under MATISSE spaced wide in fine serif capitals.",
    tileCaption: "Henri Matisse · Paris 1953",
    digitalPixels: { width: 8000, height: 10000 },
    alt:
      "White poster with MATISSE in widely spaced serif letters, a pale pink rectangle holding a black cut-out seated female figure with a small signature, and BERGGRUEN & CIE with address and dates below.",
    tr: {
      title: "Matisse, Berggruen 1953",
      description:
        "Matisse'in kâğıt kesme çalışmaları için 1953 tarihli bir Berggruen & Cie sergi afişi: soluk pembe bir panel üzerinde düz siyah kesme şekillerden oturan bir nü; üstte ince serif harflerle aralıklı yazılmış MATISSE.",
      tileCaption: "Henri Matisse · Paris 1953",
      alt:
        "Aralıklı serif harflerle MATISSE, siyah kesme oturan bir kadın figürü ve küçük bir imza içeren açık pembe bir dikdörtgen, altında BERGGRUEN & CIE ile adres ve tarihler olan beyaz poster.",
    },
  },
  {
    slug: "matisse-jazz-1947",
    title: "Matisse, Jazz 1947",
    description:
      "The poster for Matisse's Jazz exhibition at Pierre Berès in Paris, December 1947: white cut-out birds or leaves fly across a band of deep cobalt blue above JAZZ in widely spaced black capitals.",
    tileCaption: "Henri Matisse · Paris 1947",
    digitalPixels: { width: 4389, height: 6144 },
    alt:
      "White poster with a blue rectangle at the top containing white cut-out bird-like shapes, JAZZ in large spaced black letters, and TERIADE EDITEUR, EXPOSITION, PIERRE BERÈS and dates in small type below.",
    tr: {
      title: "Matisse, Jazz 1947",
      description:
        "Matisse'in Aralık 1947'de Paris'te Pierre Berès'teki Jazz sergisinin afişi: koyu kobalt mavisi bir bandın üzerinden uçan beyaz kesme kuşlar ya da yapraklar; altında aralıklı siyah büyük harflerle JAZZ.",
      tileCaption: "Henri Matisse · Paris 1947",
      alt:
        "Üstte beyaz kesme kuş benzeri şekiller içeren mavi bir dikdörtgen, büyük aralıklı siyah harflerle JAZZ ve altında küçük harflerle TERIADE EDITEUR, EXPOSITION, PIERRE BERÈS ve tarihler bulunan beyaz poster.",
    },
  },
  {
    slug: "metropolitan-for-july",
    title: "Metropolitan for July",
    description:
      "Edward Penfield's cover poster for the July issue of the Metropolitan magazine: a woman in a dark riding habit sits beside a horse and carriage at a racecourse rail, above a list of the issue's stories in red and black.",
    tileCaption: "Edward Penfield · magazine poster",
    digitalPixels: { width: 7864, height: 9832 },
    alt:
      "Vintage poster with METROPOLITAN FOR JULY in blue and red serif letters, an illustration of a woman in a dark coat and hat seated near horses at a fence, and lines of contents text in black and red beneath.",
    tr: {
      title: "Metropolitan for July",
      description:
        "Edward Penfield'in Metropolitan dergisinin Temmuz sayısı için kapak afişi: koyu binicilik kıyafetli bir kadın, bir hipodrom korkuluğunda at ve arabanın yanında oturuyor; altında kırmızı ve siyahla sayının yazıları listeleniyor.",
      tileCaption: "Edward Penfield · dergi afişi",
      alt:
        "Mavi ve kırmızı serif harflerle METROPOLITAN FOR JULY, bir çitin yanında atların yakınında oturan koyu paltolu ve şapkalı bir kadın çizimi ve altında siyah ve kırmızı içindekiler satırları olan eski poster.",
    },
  },
  {
    slug: "miles-davis-quintet-1967",
    title: "Miles Davis Quintet, 1967",
    description:
      "Günther Kieser's 1967 poster for an SWF Jazz Session with the Miles Davis Quintet: a keyhole-shaped form packed with swirling red and blue lines on black, above the band name in heavy black type.",
    tileCaption: "Günther Kieser · Karlsruhe 1967",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with SWF Jazz Session at the top, a large round shape filled with interlocking red and blue spirals on black narrowing into a keyhole, and Miles Davis Quintet with small German concert text below.",
    tr: {
      title: "Miles Davis Quintet, 1967",
      description:
        "Günther Kieser'in Miles Davis Quintet'in yer aldığı bir SWF Jazz Session için 1967 tarihli afişi: siyah üzerinde dönen kırmızı ve mavi çizgilerle dolu anahtar deliği biçiminde bir form; altında ağır siyah harflerle grup adı.",
      tileCaption: "Günther Kieser · Karlsruhe 1967",
      alt:
        "Üstte SWF Jazz Session, siyah üzerinde iç içe kırmızı ve mavi spirallerle dolu, anahtar deliğine doğru daralan büyük yuvarlak bir şekil ve altında küçük Almanca konser yazılarıyla Miles Davis Quintet olan beyaz poster.",
    },
  },
  {
    slug: "miles-davis-master-of-jazz",
    title: "Miles Davis, Master of Jazz",
    description:
      "A loud, vibrating music poster: a close-up portrait of Miles Davis in deep red sits under MASTER OF JAZZ and MILES DAVIS in pixel-edged lettering, on a ground of electric green and yellow bands.",
    tileCaption: "Jazz portrait · neon green and red",
    digitalPixels: { width: 5776, height: 7700 },
    alt:
      "Poster with MASTER OF JAZZ in teal on yellow and MILES DAVIS in red letters, a dark red close-up of a man's face, and a background of bright green and orange outline bands.",
    tr: {
      title: "Miles Davis, Master of Jazz",
      description:
        "Gürültülü, titreşen bir müzik afişi: piksel kenarlı harflerle yazılmış MASTER OF JAZZ ve MILES DAVIS'in altında koyu kırmızı bir Miles Davis yakın portresi; elektrik yeşili ve sarı bantlardan bir zemin üzerinde.",
      tileCaption: "Caz portresi · neon yeşil ve kırmızı",
      alt:
        "Sarı üzerinde turkuaz MASTER OF JAZZ ve kırmızı harflerle MILES DAVIS, koyu kırmızı bir erkek yüzü yakın planı ve parlak yeşil ve turuncu kontur bantlarından bir arka plan olan poster.",
    },
  },
  {
    slug: "miro-paris-1958",
    title: "Miró, À toute épreuve",
    description:
      "A contemporary design that refers to Joan Miró's illustrated book À toute épreuve, published in 1958: concentric rings of red, blue, black and white swirl like a target or an eye, above MIRÓ in wide-spaced black serif capitals.",
    tileCaption: "Contemporary design · after Miró's 1958 book",
    digitalPixels: { width: 3360, height: 4200 },
    alt:
      "White poster with a large abstract shape of concentric red, blue, black and white rings with pointed edges, and MIRÓ in spaced black letters with ATELIER LA COURRIÈRE ET FRELAUT and PARIS, 1958 below.",
    tr: {
      title: "Miró, À toute épreuve",
      description:
        "Miró'nun 1958 tarihli kitabı À toute épreuve'e gönderme yapan bir tasarım: kırmızı, mavi, siyah ve beyaz iç içe halkalar bir hedef ya da göz gibi dönüyor; altında aralıklı siyah serif büyük harflerle MIRÓ.",
      tileCaption: "Çağdaş tasarım · Miró'nun 1958 kitabına gönderme",
      alt:
        "Sivri kenarlı, iç içe kırmızı, mavi, siyah ve beyaz halkalardan büyük soyut bir şekil ve altında aralıklı siyah harflerle MIRÓ, ATELIER LA COURRIÈRE ET FRELAUT ve PARIS, 1958 olan beyaz poster.",
    },
  },
  {
    slug: "miro-tokyo-1966",
    title: "Miró, Tokyo 1966",
    description:
      "A contemporary design dedicated to the 1966 Joan Miró exhibition at the National Museum of Modern Art in Tokyo: a red starburst, a pink loop, an orange crescent and blue dots on soft beige, under MIRÓ in black and Japanese text in red.",
    tileCaption: "Contemporary design · Miró in Tokyo, 1966",
    digitalPixels: { width: 3360, height: 4200 },
    alt:
      "Beige poster with MIRÓ in large black serif letters, an abstract red star shape, a pink curving line, an orange crescent and blue dotted lines, red Japanese characters at the right, and the exhibition dates and venue at the bottom.",
    tr: {
      title: "Miró, Tokyo 1966",
      description:
        "Joan Miró'nun 1966 Tokyo sergisine adanmış çağdaş bir tasarım: yumuşak bej üzerinde kırmızı bir yıldız patlaması, pembe bir halka, turuncu bir hilal ve mavi noktalar; üstte siyah MIRÓ ve kırmızı Japonca yazı.",
      tileCaption: "Çağdaş tasarım · Tokyo 1966 sergisinin anısına",
      alt:
        "Büyük siyah serif harflerle MIRÓ, soyut kırmızı bir yıldız şekli, pembe kıvrımlı bir çizgi, turuncu bir hilal ve mavi noktalı çizgiler, sağda kırmızı Japonca karakterler ve altta sergi tarihleri ile mekân olan bej poster.",
    },
  },
  {
    slug: "montreux-jazz-festival-2022",
    title: "Montreux Jazz Festival 2022",
    description:
      "A geometric poster for the 56th Montreux Jazz Festival in 2022: blocks, half-circles and black-and-white stripes in red, lilac, teal, mustard and cobalt stack up into a lively abstract cityscape.",
    tileCaption: "Festival poster · Montreux 2022",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Poster made of flat geometric shapes, red circles, lilac rectangles, teal and yellow blocks, blue half-circles and black and white striped areas, with 56 MONTREUX JAZZ FESTIVAL in black on teal near the bottom.",
    tr: {
      title: "Montreux Jazz Festival 2022",
      description:
        "2022'deki 56. Montreux Caz Festivali için geometrik bir afiş: kırmızı, leylak, turkuaz, hardal ve kobalt tonlarda bloklar, yarım daireler ve siyah-beyaz şeritler üst üste binerek canlı, soyut bir şehir manzarası kuruyor.",
      tileCaption: "Festival afişi · Montreux 2022",
      alt:
        "Kırmızı daireler, leylak dikdörtgenler, turkuaz ve sarı bloklar, mavi yarım daireler ve siyah-beyaz çizgili alanlardan oluşan düz geometrik şekillerle yapılmış, alta yakın turkuaz üzerinde siyah 56 MONTREUX JAZZ FESTIVAL yazan poster.",
    },
  },
  {
    slug: "new-york-fly-twa",
    title: "New York, Fly TWA",
    description:
      "David Klein's TWA travel poster for New York: the face of the Statue of Liberty rises behind a jumble of Manhattan landmarks and a Gothic church in bold orange, violet and blue, with NEW YORK in blackletter.",
    tileCaption: "David Klein · TWA travel poster",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "Vintage travel poster with NEW YORK in black gothic lettering and FLY TWA in red, a large orange Statue of Liberty face with its crown, purple and blue church spires and buildings, and a small plane.",
    tr: {
      title: "New York, Fly TWA",
      description:
        "David Klein'ın New York için TWA seyahat afişi: Özgürlük Heykeli'nin yüzü, cesur turuncu, mor ve mavide Manhattan simgeleri ve Gotik bir kilise yığınının arkasından yükseliyor; Gotik harflerle NEW YORK.",
      tileCaption: "David Klein · TWA seyahat afişi",
      alt:
        "Siyah Gotik harflerle NEW YORK ve kırmızı FLY TWA, taçlı büyük turuncu bir Özgürlük Heykeli yüzü, mor ve mavi kilise kuleleri ve binalar ile küçük bir uçak olan eski seyahat posteri.",
    },
  },
  {
    slug: "nighthawks",
    title: "Nighthawks",
    description:
      "Edward Hopper's Nighthawks (1942): late-night customers sit at the counter of a brightly lit corner diner, seen through a long curving window from the dark, empty street.",
    tileCaption: "Edward Hopper · 1942",
    digitalPixels: { width: 8970, height: 5980 },
    alt:
      "Landscape painting of a glass-fronted diner at night with a man in white serving three customers at a counter under yellow light, and dark green and brown buildings across a deserted street; EDWARD HOPPER printed below.",
    tr: {
      title: "Nighthawks",
      description:
        "Edward Hopper'ın Nighthawks (1942) tablosu: gece yarısı müşterileri, karanlık ve boş sokaktan uzun, kavisli bir camın ardından görünen, parlak ışıklı bir köşe lokantasının tezgâhında oturuyor.",
      tileCaption: "Edward Hopper · 1942",
      alt:
        "Gece vakti sarı ışık altında tezgâhta üç müşteriye hizmet eden beyazlı bir adamın olduğu cam cepheli bir lokantayı, ıssız bir sokağın karşısında koyu yeşil ve kahverengi binalarla gösteren yatay tablo; altta EDWARD HOPPER.",
    },
  },
  {
    slug: "nina-simone-apollo-theatre",
    title: "Nina Simone, Apollo Theatre",
    description:
      "A portrait poster for a June 1961 Nina Simone concert at the Apollo Theatre: her face drawn in fine line with red lips on a peach-to-yellow gradient, above her name and the Harlem address in bold type.",
    tileCaption: "Concert poster · Harlem, 1961",
    digitalPixels: { width: 5492, height: 7689 },
    alt:
      "Poster with June 19th 1961 at the top, a detailed drawing of a woman's face with curly hair and red lips on a pink to yellow gradient, and NINA SIMONE, APOLLO THEATRE and 125th St. 8th AVE. NEW YORK below.",
    tr: {
      title: "Nina Simone, Apollo Theatre",
      description:
        "Haziran 1961'de Apollo Theatre'daki bir Nina Simone konseri için portre afişi: şeftaliden sarıya geçen bir zemin üzerinde kırmızı dudaklarıyla ince çizgiyle çizilmiş yüzü; altında kalın harflerle adı ve Harlem adresi.",
      tileCaption: "Konser afişi · Harlem, 1961",
      alt:
        "Üstte June 19th 1961, pembeden sarıya geçen bir zemin üzerinde kıvırcık saçlı ve kırmızı dudaklı detaylı bir kadın yüzü çizimi ve altında NINA SIMONE, APOLLO THEATRE ve 125th St. 8th AVE. NEW YORK yazan poster.",
    },
  },
  {
    slug: "a-nymph-surprised",
    title: "A Nymph Surprised",
    description:
      "A 19th-century steel engraving of Edgar George Papworth's marble statue A Nymph Surprised: a seated nude turns away on a rocky base, rendered in fine silvery tones on cream paper.",
    tileCaption: "Engraving after E. G. Papworth",
    digitalPixels: { width: 4275, height: 5344 },
    alt:
      "Engraving of a white marble statue of a seated nude woman turning her shoulders and looking down, on a carved rock base, against a pale background with a small caption below.",
    tr: {
      title: "A Nymph Surprised",
      description:
        "Edgar George Papworth'ün mermer heykeli A Nymph Surprised'ın 19. yüzyıl çelik gravürü: kayalık bir kaide üzerinde dönen oturan bir nü, krem kâğıt üzerinde ince gümüşi tonlarla.",
      tileCaption: "E. G. Papworth'ten gravür",
      alt:
        "Oyma kayalık bir kaide üzerinde omuzlarını çevirip aşağı bakan, oturan çıplak bir kadının beyaz mermer heykelinin gravürü; soluk bir arka plan ve altında küçük bir açıklama.",
    },
  },
  {
    slug: "the-harvesters-bruegel",
    title: "The Harvesters",
    description:
      "Pieter Bruegel the Elder's The Harvesters (1565): peasants cut and stack golden wheat on a hot summer afternoon while others rest and eat under a pear tree, the landscape opening onto a distant bay.",
    tileCaption: "Pieter Bruegel the Elder · 1565",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Landscape painting of a golden wheat field with workers cutting grain, a group eating in the shade of a tree in the foreground, and green countryside, a village and water in the distance.",
    tr: {
      title: "The Harvesters",
      description:
        "Yaşlı Pieter Bruegel'in The Harvesters (1565) tablosu: sıcak bir yaz öğleden sonrasında köylüler altın rengi buğdayı biçip yığıyor, diğerleri bir armut ağacının altında dinlenip yemek yiyor; manzara uzaktaki bir körfeze açılıyor.",
      tileCaption: "Yaşlı Pieter Bruegel · 1565",
      alt:
        "Ekin biçen işçilerin olduğu altın rengi bir buğday tarlası, önde bir ağacın gölgesinde yemek yiyen bir grup ve uzakta yeşil kırlar, bir köy ve su gösteren yatay tablo.",
    },
  },
  {
    slug: "pink-flamingo-audubon",
    title: "American Flamingo",
    description:
      "John James Audubon's American Flamingo from The Birds of America (1838): a vivid pink flamingo bends its long neck down to the shore, with tiny flamingos wading in the distance.",
    tileCaption: "John James Audubon · The Birds of America",
    digitalPixels: { width: 6188, height: 7736 },
    alt:
      "Natural-history print of a tall bright pink flamingo with its neck curved down toward a brown rocky shore, small flamingos in the background, on a white sheet with small captions below.",
    tr: {
      title: "American Flamingo",
      description:
        "John James Audubon'un The Birds of America'dan (1838) American Flamingo levhası: canlı pembe bir flamingo uzun boynunu kıyıya doğru eğiyor; uzakta sığ suda yürüyen minik flamingolar.",
      tileCaption: "John James Audubon · The Birds of America",
      alt:
        "Boynunu kahverengi kayalık bir kıyıya doğru eğmiş uzun, parlak pembe bir flamingonun, arka planda küçük flamingolarla, beyaz bir sayfa üzerinde altında küçük açıklamalarla doğa tarihi baskısı.",
    },
  },
  {
    slug: "playtime-tati",
    title: "Playtime",
    description:
      "A crisp poster for Jacques Tati's Playtime (1967): a modernist office lobby in fine black line with aqua window bands, a row of empty chairs and Monsieur Hulot in his raincoat, above the title in aqua letters.",
    tileCaption: "Jacques Tati · 1967",
    digitalPixels: { width: 4526, height: 6336 },
    alt:
      "White poster with a line drawing of a modern building interior, turquoise horizontal stripes, black chairs, a tall thin man in a hat and coat, and PLAYTIME in turquoise letters with 'A film by Jacques Tati'.",
    tr: {
      title: "Playtime",
      description:
        "Jacques Tati'nin Playtime (1967) filmi için net bir afiş: ince siyah çizgiyle modernist bir ofis lobisi, su yeşili pencere bantları, bir sıra boş sandalye ve yağmurluğuyla Monsieur Hulot; altında su yeşili harflerle başlık.",
      tileCaption: "Jacques Tati · 1967",
      alt:
        "Modern bir bina içinin çizgi çizimi, turkuaz yatay şeritler, siyah sandalyeler, şapkalı ve paltolu uzun ince bir adam ve turkuaz harflerle PLAYTIME ile 'A film by Jacques Tati' yazan beyaz poster.",
    },
  },
  {
    slug: "point-breeze-bonaparte",
    title: "Point Breeze",
    description:
      "A 19th-century American landscape of Point Breeze, the New Jersey estate of Joseph Bonaparte: a quiet lake and wooded banks glow under a warm amber sunset sky.",
    tileCaption: "American landscape · 19th century",
    digitalPixels: { width: 8268, height: 5906 },
    alt:
      "Landscape painting of a calm lake surrounded by green and dark trees, with a small house on the far bank and a golden orange evening sky; white border.",
    tr: {
      title: "Point Breeze",
      description:
        "Joseph Bonaparte'ın New Jersey'deki malikânesi Point Breeze'in 19. yüzyıl Amerikan manzarası: sakin bir göl ve ağaçlık kıyılar sıcak kehribar rengi bir gün batımı göğü altında parlıyor.",
      tileCaption: "Amerikan manzarası · 19. yüzyıl",
      alt:
        "Yeşil ve koyu ağaçlarla çevrili sakin bir gölü, karşı kıyıda küçük bir evi ve altın-turuncu bir akşam göğünü gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "portrait-of-a-young-woman-botticelli",
    title: "Ritratto di giovane donna",
    description:
      "Sandro Botticelli's Portrait of a Young Woman (c. 1480–85): an idealised woman in profile with long braided golden hair threaded with pearls and a feather, against a dark background.",
    tileCaption: "Sandro Botticelli · c. 1480",
    digitalPixels: { width: 5546, height: 6932 },
    alt:
      "Portrait painting of a young woman in profile facing right, with elaborately braided and curled golden hair decorated with pearls and a feather, a white blouse and a pendant necklace, on a black background.",
    tr: {
      title: "Ritratto di giovane donna",
      description:
        "Sandro Botticelli'nin Portrait of a Young Woman (y. 1480–85) tablosu: inci ve bir tüyle süslenmiş uzun örgülü altın saçlarıyla profilden idealize edilmiş bir kadın, koyu bir arka plan önünde.",
      tileCaption: "Sandro Botticelli · y. 1480",
      alt:
        "Siyah bir arka plan üzerinde, inci ve tüyle süslenmiş özenle örülmüş ve kıvrılmış altın saçlı, beyaz bluzlu ve kolyeli, sağa bakan genç bir kadının profil portresi.",
    },
  },
  {
    slug: "portrait-of-a-young-woman-rembrandt",
    title: "Portrait of a Young Woman (Rembrandt)",
    description:
      "Rembrandt's 1632 Portrait of a Young Woman: a red-haired sitter in a black dress and a wide white lace collar looks out from a dark oval, set on a warm sand-coloured sheet.",
    tileCaption: "Rembrandt · 1632",
    digitalPixels: { width: 11362, height: 14201 },
    alt:
      "Portrait painting in a black oval of a young woman with auburn hair, a large white lace collar and a dark dress with a ribbon, on a beige background.",
    tr: {
      title: "Portrait of a Young Woman (Rembrandt)",
      description:
        "Rembrandt'ın 1632 tarihli Portrait of a Young Woman tablosu: siyah elbiseli ve geniş beyaz dantel yakalı kızıl saçlı bir model, sıcak kum rengi bir sayfa üzerindeki koyu bir ovalin içinden bakıyor.",
      tileCaption: "Rembrandt · 1632",
      alt:
        "Bej bir zemin üzerinde siyah bir oval içinde kumral saçlı, büyük beyaz dantel yakalı ve kurdeleli koyu elbiseli genç bir kadının portre tablosu.",
    },
  },
  {
    slug: "portrait-of-johanna-staude",
    title: "Johanna Staude",
    description:
      "Gustav Klimt's Johanna Staude (Portrait of Johanna Staude, 1917–18): a woman with cropped dark hair in a turquoise patterned blouse and a black fur collar, set against a flat vermilion background.",
    tileCaption: "Gustav Klimt · 1917–18",
    digitalPixels: { width: 6019, height: 7524 },
    alt:
      "Portrait painting of a woman with short dark hair, a black feathery collar and a bright blue and purple patterned jacket in front of an orange-red background; GUSTAV KLIMT printed below.",
    tr: {
      title: "Johanna Staude",
      description:
        "Gustav Klimt'in Johanna Staude (Portrait of Johanna Staude, 1917–18) tablosu: kısa koyu saçlı, turkuaz desenli bluzlu ve siyah kürk yakalı bir kadın, düz zinober rengi bir arka planın önünde.",
      tileCaption: "Gustav Klimt · 1917–18",
      alt:
        "Turuncu-kırmızı bir arka plan önünde kısa koyu saçlı, siyah tüylü yakalı ve parlak mavi-mor desenli ceketli bir kadının portre tablosu; altta GUSTAV KLIMT.",
    },
  },
  {
    slug: "portrait-of-joseph-roulin",
    title: "Portrait de Joseph Roulin",
    description:
      "Vincent van Gogh's 1889 Portrait de Joseph Roulin: the bearded Arles postman in his blue uniform and POSTES cap, set against a lively green wallpaper of swirling flowers.",
    tileCaption: "Vincent van Gogh · 1889",
    digitalPixels: { width: 4867, height: 6953 },
    alt:
      "Portrait painting of a man with a large forked beard wearing a dark blue uniform and a cap labelled POSTES, in front of a green background with pink and orange flowers.",
    tr: {
      title: "Portrait de Joseph Roulin",
      description:
        "Vincent van Gogh'un 1889 tarihli Portrait de Joseph Roulin tablosu: mavi üniforması ve POSTES şapkasıyla sakallı Arles postacısı, dönen çiçeklerle dolu canlı yeşil bir duvar kâğıdının önünde.",
      tileCaption: "Vincent van Gogh · 1889",
      alt:
        "Pembe ve turuncu çiçekli yeşil bir arka planın önünde, lacivert üniformalı ve POSTES yazılı şapkalı, büyük çatal sakallı bir adamın portre tablosu.",
    },
  },
  {
    slug: "portrait-of-auguste-rodin",
    title: "Portrait of the Sculptor Auguste Rodin",
    description:
      "A portrait of Auguste Rodin at work in his studio: the bearded sculptor in a long white smock stands beside a tall modelling stand with a clay figure, sketched in soft browns and cream.",
    tileCaption: "Portrait sketch · Rodin in the studio",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Painting in muted beige and brown of a bearded man in a long white coat standing next to a tall wooden stand holding a small sculpture, in a studio setting.",
    tr: {
      title: "Portrait of the Sculptor Auguste Rodin",
      description:
        "Auguste Rodin'i atölyesinde çalışırken gösteren bir portre: uzun beyaz önlüklü sakallı heykeltıraş, üzerinde kil bir figür olan uzun bir modelaj sehpasının yanında duruyor; yumuşak kahverengi ve kremle eskizlenmiş.",
      tileCaption: "Portre eskizi · atölyede Rodin",
      alt:
        "Bir atölyede, küçük bir heykel taşıyan uzun ahşap bir sehpanın yanında duran, uzun beyaz paltolu sakallı bir adamı soluk bej ve kahverengi tonlarda gösteren resim.",
    },
  },
  {
    slug: "radiohead-kid-a-mnesia-volcano",
    title: "Radiohead, Kid A Mnesia, Volcano",
    description:
      "A woodcut-style poster for Radiohead's Kid A Mnesia release in November 2021: an engraved erupting volcano and a stone bridge fill the lower half under the band name, two black swans and a block of cryptic text.",
    tileCaption: "Radiohead · November 2021",
    digitalPixels: { width: 5775, height: 7700 },
    alt:
      "Black and white poster with RADIOHEAD and KID A MNESIA at the top between two swan emblems, a paragraph of capital text, a band of black patterns and a detailed engraving of a smoking volcano over a landscape and bridge.",
    tr: {
      title: "Radiohead, Kid A Mnesia, Volcano",
      description:
        "Radiohead'in Kasım 2021'de çıkan Kid A Mnesia albümü için ahşap baskı tarzında bir afiş: grup adı, iki siyah kuğu ve gizemli bir metin bloğunun altında, alt yarıyı dolduran gravür bir patlayan yanardağ ve taş bir köprü.",
      tileCaption: "Radiohead · Kasım 2021",
      alt:
        "Üstte iki kuğu ambleminin arasında RADIOHEAD ve KID A MNESIA, büyük harflerle bir paragraf metin, siyah desenlerden bir bant ve bir manzara ile köprünün üzerinde tüten bir yanardağın detaylı gravürü olan siyah-beyaz poster.",
    },
  },
  {
    slug: "radiohead-kid-a-mnesia-bunker",
    title: "Radiohead, Kid A Mnesia, Bunker",
    description:
      "A second woodcut-style Kid A Mnesia poster from 2021: the same engraved volcano landscape and black swans, now under bold black and red headlines in the style of an alarmist news bill.",
    tileCaption: "Radiohead · November 2021",
    digitalPixels: { width: 6160, height: 7700 },
    alt:
      "Black, white and red poster with RADIOHEAD and KID A MNESIA between swan emblems, large black and red capital headlines, a band of black patterns and an engraving of a volcano over a landscape.",
    tr: {
      title: "Radiohead, Kid A Mnesia, Bunker",
      description:
        "2021 tarihli ikinci bir ahşap baskı tarzı Kid A Mnesia afişi: aynı gravür yanardağ manzarası ve siyah kuğular, bu kez telaşlı bir gazete ilanı tarzında kalın siyah ve kırmızı manşetlerin altında.",
      tileCaption: "Radiohead · Kasım 2021",
      alt:
        "Kuğu amblemleri arasında RADIOHEAD ve KID A MNESIA, büyük siyah ve kırmızı manşet yazıları, siyah desenli bir bant ve bir manzaranın üzerinde yanardağ gravürü olan siyah, beyaz ve kırmızı poster.",
    },
  },
  {
    slug: "radiohead-kid-a-mnesia-portraits",
    title: "Radiohead, Kid A Mnesia, Portraits",
    description:
      "A Kid A Mnesia poster laid out like an old broadsheet: five red-tinted band portraits in a row, jester figures in the corners, a mountain range and a long track listing set in small red and black type.",
    tileCaption: "Radiohead · 2021",
    digitalPixels: { width: 6504, height: 8672 },
    alt:
      "White poster with RADIOHEAD and KID A MNESIA in boxes, two jester illustrations at the top corners, grey mountains, a red panel with five drawn faces, small symbols and dense columns of small text.",
    tr: {
      title: "Radiohead, Kid A Mnesia, Portraits",
      description:
        "Eski bir gazete sayfası gibi düzenlenmiş bir Kid A Mnesia afişi: yan yana kırmızıya boyanmış beş grup portresi, köşelerde soytarı figürleri, bir dağ silsilesi ve küçük kırmızı ve siyah harflerle uzun bir şarkı listesi.",
      tileCaption: "Radiohead · 2021",
      alt:
        "Kutular içinde RADIOHEAD ve KID A MNESIA, üst köşelerde iki soytarı çizimi, gri dağlar, beş çizilmiş yüz içeren kırmızı bir panel, küçük semboller ve yoğun küçük yazı sütunları olan beyaz poster.",
    },
  },
  {
    slug: "raging-bull",
    title: "Raging Bull",
    description:
      "A poster for Martin Scorsese's Raging Bull (1980) built on George Bellows's boxing painting Dempsey and Firpo: a fighter tumbles through the ropes in black and white, under ROBERT DE NIRO and the title in red.",
    tileCaption: "Martin Scorsese · 1980",
    digitalPixels: { width: 5500, height: 7700 },
    alt:
      "White poster with ROBERT DE NIRO in large red letters, a black-and-white painting of a boxer falling backwards out of the ring as another stands over him and a crowd watches, and RAGING BULL in red with credits below.",
    tr: {
      title: "Raging Bull",
      description:
        "Martin Scorsese'nin Raging Bull (1980) filmi için George Bellows'un Dempsey and Firpo boks tablosu üzerine kurulu bir afiş: siyah-beyaz bir dövüşçü iplerin arasından düşüyor; üstte ROBERT DE NIRO, kırmızıyla başlık.",
      tileCaption: "Martin Scorsese · 1980",
      alt:
        "Büyük kırmızı harflerle ROBERT DE NIRO, bir boksörün ringden geriye düştüğü, diğerinin ayakta durduğu ve kalabalığın izlediği siyah-beyaz bir tablo ve altında kırmızı RAGING BULL ile künye olan beyaz poster.",
    },
  },
  {
    slug: "the-railway-manet",
    title: "Le Chemin de fer",
    description:
      "Édouard Manet's Le Chemin de fer (The Railway, 1873): a woman in dark blue with a puppy and a book in her lap sits by an iron railing, while a little girl in white and blue gazes through it at the steam of the Gare Saint-Lazare.",
    tileCaption: "Édouard Manet · 1873",
    digitalPixels: { width: 6160, height: 7700 },
    alt:
      "Painting of a seated woman in a dark blue dress and hat holding a book and a small dog, and a girl in a white dress with a blue bow standing with her back turned at a black iron fence; Manet, The Railway, 1873 and National Gallery of Art printed below.",
    tr: {
      title: "Le Chemin de fer",
      description:
        "Édouard Manet'nin Le Chemin de fer (The Railway, 1873) tablosu: kucağında bir köpek yavrusu ve kitapla lacivertler içindeki bir kadın demir bir parmaklığın yanında oturuyor; beyaz-mavi elbiseli küçük bir kız parmaklığın ardından Gare Saint-Lazare'ın buharına bakıyor.",
      tileCaption: "Édouard Manet · 1873",
      alt:
        "Elinde bir kitap ve küçük bir köpek tutan, lacivert elbiseli ve şapkalı oturan bir kadın ile siyah demir bir çitin önünde sırtı dönük duran mavi fiyonklu beyaz elbiseli bir kızın tablosu; altta Manet, The Railway, 1873 ve National Gallery of Art.",
    },
  },
  {
    slug: "reclining-nude-lichtenstein",
    title: "Reclining Nude",
    description:
      "Roy Lichtenstein's Reclining Nude (1980), an Expressionist-style woodcut: a woman's face and body broken into angular planes of mustard yellow, cream and navy with heavy black outlines.",
    tileCaption: "Roy Lichtenstein · 1980",
    digitalPixels: { width: 11628, height: 8720 },
    alt:
      "Landscape print of a reclining figure made of sharp angular shapes with thick black lines, a yellow hair shape, beige skin areas and navy blue and white blocks.",
    tr: {
      title: "Reclining Nude",
      description:
        "Roy Lichtenstein'ın Dışavurumcu tarzdaki ahşap baskısı Reclining Nude (1980): bir kadının yüzü ve bedeni, kalın siyah konturlarla hardal sarısı, krem ve lacivert köşeli düzlemlere bölünmüş.",
      tileCaption: "Roy Lichtenstein · 1980",
      alt:
        "Kalın siyah çizgili keskin köşeli şekillerden oluşan uzanmış bir figür, sarı bir saç şekli, bej ten alanları ve lacivert-beyaz bloklardan oluşan yatay baskı.",
    },
  },
  {
    slug: "roses-van-gogh",
    title: "Roses",
    description:
      "A colour variant of Vincent van Gogh's Roses (1890): a dense bouquet of white roses and green leaves bursts out of a cobalt-blue vase against a warm orange background.",
    tileCaption: "Vincent van Gogh · 1890",
    digitalPixels: { width: 4606, height: 6580 },
    alt:
      "Painting of a large bunch of white and pale flowers with green and blue leaves in a blue vase, on a bright orange background with a white tabletop.",
    tr: {
      title: "Roses",
      description:
        "Vincent van Gogh'un Roses (1890) tablosunun bir renk varyasyonu: yoğun bir beyaz gül ve yeşil yaprak buketi, sıcak turuncu bir arka planın önünde kobalt mavisi bir vazodan taşıyor.",
      tileCaption: "Vincent van Gogh · 1890",
      alt:
        "Parlak turuncu bir arka plan ve beyaz bir masa yüzeyi üzerinde, mavi bir vazoda yeşil ve mavi yapraklı büyük bir beyaz ve soluk renkli çiçek demetini gösteren tablo.",
    },
  },
  {
    slug: "round-yellow-fruit",
    title: "Lansium domesticum",
    description:
      "A botanical illustration of a fruiting langsat branch (Lansium domesticum), painted around 1824: long clusters of round yellow fruit hang beneath glossy green leaves, painted in fine detail on a pale grey-green ground.",
    tileCaption: "Raffles album · c. 1824",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Botanical illustration of a brown branch with large green leaves and two long bunches of small round yellow fruit, on a light sage background.",
    tr: {
      title: "Lansium domesticum",
      description:
        "Meyve veren bir langsat dalının 1824 dolaylarında yapılmış botanik illüstrasyonu: parlak yeşil yaprakların altında uzun salkımlar halinde sarkan yuvarlak sarı meyveler, soluk gri-yeşil bir zemin üzerine ince ayrıntılarla boyanmış.",
      tileCaption: "Raffles albümü · y. 1824",
      alt:
        "Açık adaçayı rengi zemin üzerinde büyük yeşil yapraklı kahverengi bir dal ve küçük yuvarlak sarı meyvelerden iki uzun salkımı gösteren botanik illüstrasyon.",
    },
  },
  {
    slug: "rustem-pasha-mosque-gerome",
    title: "Rüstem Pasha Mosque",
    description:
      "Jean-Léon Gérôme's painting of prayer in the Rüstem Pasha Mosque in Istanbul: worshippers kneel on carpets before the minbar, surrounded by walls of blue İznik tiles.",
    tileCaption: "Jean-Léon Gérôme · Istanbul",
    digitalPixels: { width: 5687, height: 4265 },
    alt:
      "Landscape painting of a mosque interior with walls covered in blue and white tiles, a tall carved minbar, and several men in robes and turbans kneeling and standing on red carpets; caption below; white border.",
    tr: {
      title: "Rüstem Pasha Mosque",
      description:
        "Jean-Léon Gérôme'un İstanbul'daki Rüstem Paşa Camii'nde namazı gösteren tablosu: cemaat, mavi İznik çinileriyle kaplı duvarlarla çevrili minberin önünde halılar üzerinde diz çökmüş.",
      tileCaption: "Jean-Léon Gérôme · İstanbul",
      alt:
        "Mavi-beyaz çinilerle kaplı duvarları, uzun oymalı bir minberi ve kırmızı halılar üzerinde diz çöken ve ayakta duran cübbeli, sarıklı birkaç adamı gösteren yatay cami içi tablosu; altta açıklama; beyaz kenarlık.",
    },
  },
  {
    slug: "schieles-wife-with-nephew",
    title: "Schiele's Wife with Her Little Nephew",
    description:
      "Egon Schiele's 1915 drawing of his wife Edith hugging her small nephew: her striped yellow-and-black dress wraps around the boy, drawn in his taut line with ochre and grey washes.",
    tileCaption: "Egon Schiele · 1915",
    digitalPixels: { width: 6160, height: 7700 },
    alt:
      "Drawing of a woman with brown hair in a yellow and black striped dress embracing a small child, in loose lines with ochre, brown and grey colour, with EGON SCHIELE in large letters below.",
    tr: {
      title: "Schiele's Wife with Her Little Nephew",
      description:
        "Egon Schiele'nin 1915 tarihli, eşi Edith'in küçük yeğenine sarıldığı çizimi: sarı-siyah çizgili elbisesi çocuğu sarıyor; onun gergin çizgisi, toprak sarısı ve gri sulu boyalarla.",
      tileCaption: "Egon Schiele · 1915",
      alt:
        "Sarı-siyah çizgili elbiseli kahverengi saçlı bir kadının küçük bir çocuğa sarıldığı, toprak sarısı, kahverengi ve gri renklerle gevşek çizgilerle yapılmış çizim; altta büyük harflerle EGON SCHIELE.",
    },
  },
  {
    slug: "seated-couple-schiele",
    title: "Sitzendes Paar",
    description:
      "Egon Schiele's Sitzendes Paar (Seated Couple, 1915): the artist and his wife Edith huddle together, limbs folded around each other, drawn in angular line with yellow and grey-green washes on pale paper.",
    tileCaption: "Egon Schiele · 1915",
    digitalPixels: { width: 5922, height: 7404 },
    alt:
      "Drawing of a man and woman sitting closely intertwined, with jagged lines and patches of yellow, grey and brown colour on cream paper, and EGON SCHIELE in large letters below.",
    tr: {
      title: "Sitzendes Paar",
      description:
        "Egon Schiele'nin Sitzendes Paar (Seated Couple, 1915) eseri: sanatçı ve eşi Edith, kolları ve bacakları birbirine dolanmış şekilde iç içe oturuyor; soluk kâğıt üzerinde köşeli çizgi ve sarı, gri-yeşil sulu boyalarla.",
      tileCaption: "Egon Schiele · 1915",
      alt:
        "Krem kâğıt üzerinde tırtıklı çizgiler ve sarı, gri ve kahverengi renk lekeleriyle iç içe yakın oturan bir adam ve kadının çizimi; altta büyük harflerle EGON SCHIELE.",
    },
  },
  {
    slug: "sehzade-mosque-laleli",
    title: "Şehzade Mosque",
    description:
      "Ludwig Hans Fischer's 1915 watercolour of the Şehzade Mosque in Istanbul: domes and slender minarets rise above a busy square with a fountain, people and horses, in soft, pale light.",
    tileCaption: "Ludwig Hans Fischer · 1915",
    digitalPixels: { width: 4390, height: 3293 },
    alt:
      "Landscape watercolour of a large domed mosque with minarets behind a small domed fountain, with crowds and horses in a dusty square under a pale sky; caption below; white border.",
    tr: {
      title: "Şehzade Mosque",
      description:
        "Ludwig Hans Fischer'ın İstanbul'daki Şehzade Camii'ni gösteren 1915 tarihli suluboyası: kubbeler ve ince minareler, çeşmesi, insanları ve atlarıyla kalabalık bir meydanın üzerinde yumuşak, soluk bir ışıkta yükseliyor.",
      tileCaption: "Ludwig Hans Fischer · 1915",
      alt:
        "Küçük kubbeli bir çeşmenin arkasında minareli büyük kubbeli bir camiyi, soluk bir göğün altında tozlu bir meydanda kalabalıklar ve atlarla gösteren yatay suluboya; altta açıklama; beyaz kenarlık.",
    },
  },
  {
    slug: "van-gogh-self-portrait-1887",
    title: "Van Gogh, Zelfportret 1887",
    description:
      "A Rijksmuseum-style poster of Vincent van Gogh's Self-Portrait (1887): the painter in a grey felt hat and blue jacket, his red beard in dashes of colour, framed by bold black type on warm apricot.",
    tileCaption: "Vincent van Gogh · 1887",
    digitalPixels: { width: 6134, height: 8588 },
    alt:
      "Apricot poster with VINCENT VAN GOGH at the top, the painted portrait of a red-bearded man in a grey hat and blue coat, RIJKSMUSEUM AMSTERDAM running down the right, and SELF-PORTRAIT (1887) in large black type below.",
    tr: {
      title: "Van Gogh, Zelfportret 1887",
      description:
        "Vincent van Gogh'un Self-Portrait (1887) tablosunun Rijksmuseum tarzı afişi: gri keçe şapkalı ve mavi ceketli ressam, renk vuruşlarıyla kızıl sakalı; sıcak kayısı rengi üzerinde kalın siyah yazılarla çerçevelenmiş.",
      tileCaption: "Vincent van Gogh · 1887",
      alt:
        "Üstte VINCENT VAN GOGH, gri şapkalı ve mavi paltolu kızıl sakallı bir adamın boyalı portresi, sağda aşağı doğru RIJKSMUSEUM AMSTERDAM ve altta büyük siyah harflerle SELF-PORTRAIT (1887) olan kayısı rengi poster.",
    },
  },
  {
    slug: "hantai-fondation-maeght",
    title: "Hantaï, Fondation Maeght",
    description:
      "Simon Hantaï's poster for his 1968–69 exhibition at the Fondation Maeght in Saint-Paul: a single bold form of folded-and-painted red, cracked with white, floats on a white sheet above HANTAÏ in black.",
    tileCaption: "Simon Hantaï · Fondation Maeght 1968",
    digitalPixels: { width: 10080, height: 12599 },
    alt:
      "White poster with FONDATION MAEGHT at the top, a large irregular red shape with white creases in the middle, and the exhibition dates and HANTAÏ PEINTURES 1958 - 1968 in black at the bottom.",
    tr: {
      title: "Hantaï, Fondation Maeght",
      description:
        "Simon Hantaï'nin Saint-Paul'deki Fondation Maeght'ta 1968–69 sergisi için afişi: katlanıp boyanmış kırmızıdan, beyazla çatlamış tek ve güçlü bir biçim beyaz bir sayfada süzülüyor; altında siyah harflerle HANTAÏ.",
      tileCaption: "Simon Hantaï · Fondation Maeght 1968",
      alt:
        "Üstte FONDATION MAEGHT, ortada beyaz kırışıkları olan büyük, düzensiz kırmızı bir şekil ve altta siyah harflerle sergi tarihleri ve HANTAÏ PEINTURES 1958 - 1968 yazan beyaz poster.",
    },
  },
  {
    slug: "la-chaine-simpson",
    title: "La Chaîne Simpson",
    description:
      "Henri de Toulouse-Lautrec's 1896 poster for La Chaîne Simpson bicycle chains: a racing cyclist in navy bends over his bike on a yellow track, with a pacing tandem behind and the brand name in red script.",
    tileCaption: "Henri de Toulouse-Lautrec · 1896",
    digitalPixels: { width: 5989, height: 4791 },
    alt:
      "Landscape poster with La Chaîne Simpson in red lettering across the top, a cyclist in dark blue on a bicycle in the foreground, a tandem team and spectators on a yellow track behind, and L.B. SPOKE text at the lower left.",
    tr: {
      title: "La Chaîne Simpson",
      description:
        "Henri de Toulouse-Lautrec'in La Chaîne Simpson bisiklet zincirleri için 1896 tarihli afişi: lacivertli bir yarış bisikletçisi sarı bir pistte bisikletinin üzerine eğiliyor; arkada tempo veren bir tandem, kırmızı el yazısıyla marka adı.",
      tileCaption: "Henri de Toulouse-Lautrec · 1896",
      alt:
        "Üstte kırmızı harflerle La Chaîne Simpson, önde bisiklet süren lacivertli bir bisikletçi, arkada sarı bir pistte bir tandem ekibi ve seyirciler, sol altta L.B. SPOKE yazısı olan yatay poster.",
    },
  },
  {
    slug: "southend-on-sea",
    title: "Southend-on-Sea",
    description:
      "Frank Newbould's railway poster for Southend-on-Sea: holidaymakers in deckchairs and summer clothes relax on a clifftop lawn by a bandstand, under dark green trees and a pale sea.",
    tileCaption: "Frank Newbould · railway poster",
    digitalPixels: { width: 6159, height: 7700 },
    alt:
      "Vintage travel poster with large dark green trees, a white bandstand, people sitting and walking on green grass in colourful clothes, a light sea and sky, and SOUTHEND ON-SEA in blue capitals at the bottom.",
    tr: {
      title: "Southend-on-Sea",
      description:
        "Frank Newbould'un Southend-on-Sea için demiryolu afişi: şezlonglarda ve yazlık giysilerle tatilciler, koyu yeşil ağaçların ve soluk bir denizin altında, bir müzik köşkünün yanındaki uçurum çimenliğinde dinleniyor.",
      tileCaption: "Frank Newbould · demiryolu afişi",
      alt:
        "Büyük koyu yeşil ağaçlar, beyaz bir müzik köşkü, yeşil çimende renkli giysilerle oturan ve yürüyen insanlar, açık renkli deniz ve gökyüzü ve altta mavi büyük harflerle SOUTHEND ON-SEA olan eski seyahat posteri.",
    },
  },
  {
    slug: "olympus-mons-mars",
    title: "Olympus Mons, Mars",
    description:
      "A retro-futurist travel poster for the summit of Olympus Mons, the solar system's highest peak: two explorers in a glass pod look out from red Martian cliffs as cable cars glide across a pale teal sky.",
    tileCaption: "Retro space travel · Mars",
    digitalPixels: { width: 7200, height: 10800 },
    alt:
      "Travel-style poster with OLYMPUS MONS in tall white letters and a script tagline, red rocky cliffs on the left, a round dark cable car with two figures inside, and small pods on a cable against a light blue sky.",
    tr: {
      title: "Olympus Mons, Mars",
      description:
        "Güneş sisteminin en yüksek zirvesi Olympus Mons için retro-fütürist bir seyahat afişi: cam bir kabindeki iki kâşif kırmızı Mars kayalıklarından dışarı bakarken, teleferikler soluk turkuaz bir gökyüzünde süzülüyor.",
      tileCaption: "Retro uzay seyahati · Mars",
      alt:
        "Uzun beyaz harflerle OLYMPUS MONS ve el yazısı bir slogan, solda kırmızı kayalık uçurumlar, içinde iki figür olan yuvarlak koyu bir teleferik kabini ve açık mavi gökyüzüne karşı bir halat üzerinde küçük kabinler olan seyahat tarzı poster.",
    },
  },
  {
    slug: "sporting-watch",
    title: "Sporting Watch",
    description:
      "A watercolour from the Index of American Design by Harry G. Aberdeen: a gold 19th-century sporting pocket watch by Appleton, Tracy & Co., its white enamel dial with Roman numerals and a small seconds dial, on a clean white sheet.",
    tileCaption: "Harry G. Aberdeen · Index of American Design",
    digitalPixels: { width: 3219, height: 4024 },
    alt:
      "Illustration of a large gold pocket watch with a ring at the top and a white dial with black Roman numerals, hands and a small sub-dial, centred on an off-white background with a small name below.",
    tr: {
      title: "Sporting Watch",
      description:
        "Index of American Design'dan Harry G. Aberdeen imzalı bir suluboya: Appleton, Tracy & Co. yapımı altın bir 19. yüzyıl spor cep saati; Romen rakamlı beyaz emaye kadranı ve küçük saniye kadranıyla, temiz beyaz bir sayfa üzerinde.",
      tileCaption: "Harry G. Aberdeen · Index of American Design",
      alt:
        "Kırık beyaz bir arka planın ortasında, tepesinde halka ve siyah Romen rakamları, akrepler ve küçük bir alt kadran olan beyaz kadranlı büyük altın bir cep saati illüstrasyonu; altında küçük bir isim.",
    },
  },
  {
    slug: "stag-at-sharkeys",
    title: "Stag at Sharkey's",
    description:
      "George Bellows's Stag at Sharkey's (1909): two boxers lunge at each other in a smoky back-room ring, their bodies lit against the dark, while a crowd of spectators watches from below.",
    tileCaption: "George Bellows · 1909",
    digitalPixels: { width: 7275, height: 5820 },
    alt:
      "Landscape painting of two boxers grappling in the middle of a lit ring, a referee behind them and dark rows of spectators in the foreground, in dark brown, black and flesh tones; white border.",
    tr: {
      title: "Stag at Sharkey's",
      description:
        "George Bellows'un Stag at Sharkey's (1909) tablosu: dumanlı bir arka oda ringinde iki boksör birbirine atılıyor; bedenleri karanlığın içinde aydınlanırken aşağıdan bir seyirci kalabalığı izliyor.",
      tileCaption: "George Bellows · 1909",
      alt:
        "Aydınlık bir ringin ortasında boğuşan iki boksörü, arkalarında bir hakemi ve önde koyu seyirci sıralarını koyu kahverengi, siyah ve ten tonlarında gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "the-starry-night",
    title: "De sterrennacht",
    description:
      "Vincent van Gogh's De sterrennacht (The Starry Night, 1889): a dark flame-like cypress rises over a sleeping village while the night sky churns with swirling wind, glowing stars and a bright crescent moon.",
    tileCaption: "Vincent van Gogh · 1889",
    digitalPixels: { width: 8000, height: 5714 },
    alt:
      "Landscape painting of a deep blue night sky full of swirls and yellow stars with a crescent moon, a tall dark cypress on the left and a small village with a church spire below; white border.",
    tr: {
      title: "De sterrennacht",
      description:
        "Vincent van Gogh'un De sterrennacht (The Starry Night, 1889) tablosu: uyuyan bir köyün üzerinde alev gibi koyu bir servi yükselirken gece göğü dönen rüzgâr, parlayan yıldızlar ve parlak bir hilalle çalkalanıyor.",
      tileCaption: "Vincent van Gogh · 1889",
      alt:
        "Girdaplar ve sarı yıldızlarla dolu, hilal aylı koyu mavi bir gece göğünü, solda uzun koyu bir serviyi ve aşağıda kilise kuleli küçük bir köyü gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "still-life-with-flowers-bosschaert",
    title: "Stilleven met bloemen in een Wan-li vaas",
    description:
      "Ambrosius Bosschaert the Elder's still life of flowers in a Wan-Li porcelain vase (c. 1609–10): tulips, roses, irises and daffodils glow against a dark ground, with a few small insects at the foot.",
    tileCaption: "Ambrosius Bosschaert the Elder · c. 1610",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Painting of a lush bouquet of tulips, roses and other flowers in orange, yellow, red and white in a blue and white porcelain vase against a very dark background; white border.",
    tr: {
      title: "Stilleven met bloemen in een Wan-li vaas",
      description:
        "Yaşlı Ambrosius Bosschaert'in Wan-Li porselen vazoda çiçekler natürmortu (y. 1609–10): laleler, güller, süsenler ve nergisler koyu bir zeminin önünde parlıyor; dibinde birkaç küçük böcek.",
      tileCaption: "Yaşlı Ambrosius Bosschaert · y. 1610",
      alt:
        "Çok koyu bir arka plan önünde, mavi-beyaz porselen bir vazoda turuncu, sarı, kırmızı ve beyaz lale, gül ve başka çiçeklerden oluşan gür bir buketi gösteren tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "street-in-roros-in-winter",
    title: "Gate i Røros",
    description:
      "Harald Sohlberg's Gate i Røros (Street in Røros in Winter, 1903): deep snow lines a street of red and yellow wooden houses in the Norwegian mining town, leading to a white church tower under a heavy grey sky.",
    tileCaption: "Harald Sohlberg · 1903",
    digitalPixels: { width: 7314, height: 5852 },
    alt:
      "Landscape painting of snow-covered wooden houses in red and ochre along a street, a white church with a clock tower behind and a grey sky; Harald Sohlberg printed below; white border.",
    tr: {
      title: "Gate i Røros",
      description:
        "Harald Sohlberg'in Gate i Røros (Street in Røros in Winter, 1903) tablosu: Norveç'in maden kasabasında kırmızı ve sarı ahşap evlerin sıralandığı bir sokak derin karla kaplı; sokak, ağır gri bir göğün altında beyaz bir kilise kulesine uzanıyor.",
      tileCaption: "Harald Sohlberg · 1903",
      alt:
        "Bir sokak boyunca karla kaplı kırmızı ve toprak sarısı ahşap evleri, arkada saat kuleli beyaz bir kiliseyi ve gri bir göğü gösteren yatay tablo; altta Harald Sohlberg; beyaz kenarlık.",
    },
  },
  {
    slug: "the-cannon-shot",
    title: "Het kanonschot",
    description:
      "Willem van de Velde the Younger's Het kanonschot (The Cannon Shot, c. 1680): a Dutch warship fires a salute on a still sea, a cloud of white smoke drifting past its billowing sails under a soft grey sky.",
    tileCaption: "Willem van de Velde the Younger · c. 1680",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Painting of a large sailing warship with cream sails on calm water, white cannon smoke on its side, smaller ships in the distance and a hazy blue-grey sky; white border.",
    tr: {
      title: "Het kanonschot",
      description:
        "Genç Willem van de Velde'nin Het kanonschot (The Cannon Shot, y. 1680) tablosu: bir Hollanda savaş gemisi durgun bir denizde selam atışı yapıyor; beyaz bir duman bulutu, yumuşak gri bir göğün altında şişkin yelkenlerinin yanından süzülüyor.",
      tileCaption: "Genç Willem van de Velde · y. 1680",
      alt:
        "Sakin suda krem yelkenli büyük bir yelkenli savaş gemisini, yanında beyaz top dumanını, uzakta daha küçük gemileri ve puslu mavi-gri bir gökyüzünü gösteren tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "the-french-dispatch",
    title: "The French Dispatch",
    description:
      "A poster for Wes Anderson's The French Dispatch (2021): the ensemble cast drawn as caricatures, seated in rows of red cinema seats on black, under the title in golden-yellow display letters.",
    tileCaption: "Wes Anderson · 2021",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Black poster with THE FRENCH DISPATCH in large yellow letters, a small framed portrait below it, and many illustrated characters in costumes seated in rows of red theatre seats filling the lower part.",
    tr: {
      title: "The French Dispatch",
      description:
        "Wes Anderson'ın The French Dispatch (2021) filmi için bir afiş: siyah üzerinde sıra sıra kırmızı sinema koltuklarında oturan karikatürize oyuncu kadrosu; üstte altın sarısı gösterişli harflerle başlık.",
      tileCaption: "Wes Anderson · 2021",
      alt:
        "Büyük sarı harflerle THE FRENCH DISPATCH, altında küçük çerçeveli bir portre ve alt kısmı dolduran, kırmızı tiyatro koltuklarında sıra sıra oturan kostümlü çok sayıda çizilmiş karakter olan siyah poster.",
    },
  },
  {
    slug: "new-yorker-january-2020",
    title: "The New Yorker, January 2020",
    description:
      "The New Yorker cover of 27 January 2020: on a pale blue subway car, a man hangs upside down from the handrail between two commuters reading on the bench, drawn in clean flat colour.",
    tileCaption: "Magazine cover · January 2020",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Magazine cover with THE NEW YORKER at the top over a light blue subway car interior, a man in a suit hanging upside down from a bar, a man in a black jacket and a woman in a red hat reading on the seat, and a red 2 sign.",
    tr: {
      title: "The New Yorker, January 2020",
      description:
        "The New Yorker'ın 27 Ocak 2020 kapağı: soluk mavi bir metro vagonunda, bankta okuyan iki yolcunun arasında bir adam tutunma borusundan baş aşağı sarkıyor; temiz, düz renklerle çizilmiş.",
      tileCaption: "Dergi kapağı · Ocak 2020",
      alt:
        "Üstte THE NEW YORKER, altında açık mavi bir metro vagonu içi, bir bardan baş aşağı sarkan takım elbiseli bir adam, koltukta okuyan siyah ceketli bir adam ve kırmızı şapkalı bir kadın ve kırmızı 2 işareti olan dergi kapağı.",
    },
  },
  {
    slug: "new-yorker-june-2014",
    title: "The New Yorker, June 2014",
    description:
      "The New Yorker cover of 9 and 16 June 2014: a couple embrace across the gap between two tall, teetering stacks of books, magazines and boxes, drawn in fine line with soft colour.",
    tileCaption: "Magazine cover · June 2014",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Magazine cover with THE NEW YORKER in light blue letters, a man and a woman in a yellow dress leaning across to hug at the top of two tall piles of stacked books and papers drawn in detailed line.",
    tr: {
      title: "The New Yorker, June 2014",
      description:
        "The New Yorker'ın 9 ve 16 Haziran 2014 kapağı: bir çift, kitap, dergi ve kutulardan oluşan iki uzun, sallantılı yığının arasındaki boşluğun üzerinden sarılıyor; ince çizgi ve yumuşak renklerle çizilmiş.",
      tileCaption: "Dergi kapağı · Haziran 2014",
      alt:
        "Açık mavi harflerle THE NEW YORKER, detaylı çizgiyle çizilmiş iki uzun kitap ve kâğıt yığınının tepesinde birbirine sarılmak için eğilen bir adam ve sarı elbiseli bir kadın olan dergi kapağı.",
    },
  },
  {
    slug: "new-yorker-november-2015",
    title: "The New Yorker, November 2015",
    description:
      "The New Yorker cover of 2 November 2015: a cross-section of a bustling apartment kitchen packed with appliances, pots, jars and shelves, where a small figure cooks at the counter, drawn in muted blues and warm wood tones.",
    tileCaption: "Magazine cover · November 2015",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Magazine cover with THE NEW YORKER at the top over a detailed cutaway drawing of a kitchen with cabinets, a stove, hanging pans, a fridge and many small objects, and a person at the counter in the middle.",
    tr: {
      title: "The New Yorker, November 2015",
      description:
        "The New Yorker'ın 2 Kasım 2015 kapağı: ev aletleri, tencereler, kavanozlar ve raflarla dolu hareketli bir apartman mutfağının kesiti; küçük bir figür tezgâhta yemek pişiriyor; soluk maviler ve sıcak ahşap tonlarıyla çizilmiş.",
      tileCaption: "Dergi kapağı · Kasım 2015",
      alt:
        "Üstte THE NEW YORKER, altında dolaplar, ocak, asılı tavalar, buzdolabı ve birçok küçük nesneyle bir mutfağın detaylı kesit çizimi ve ortada tezgâhta bir kişi olan dergi kapağı.",
    },
  },
  {
    slug: "thirty-hour-clock",
    title: "Thirty Hour Clock",
    description:
      "A watercolour from the Index of American Design: a 19th-century thirty-hour shelf clock in a mahogany case, its painted dial above a glass panel showing a small town square.",
    tileCaption: "Index of American Design",
    digitalPixels: { width: 3556, height: 4446 },
    alt:
      "Illustration of a rectangular wooden clock with a reddish-brown frame, a white dial with Roman numerals and floral corners, and a lower painted panel of a town scene with a church spire, on cream paper with a faint outline drawing.",
    tr: {
      title: "Thirty Hour Clock",
      description:
        "Index of American Design'dan bir suluboya: maun gövdeli, 19. yüzyıldan otuz saatlik bir raf saati; boyalı kadranının altında küçük bir kasaba meydanını gösteren cam bir pano.",
      tileCaption: "Index of American Design",
      alt:
        "Krem kâğıt üzerinde soluk bir kontur çizimiyle, kırmızımsı kahverengi çerçeveli, Romen rakamlı ve köşeleri çiçekli beyaz kadranlı ve alt kısmında kilise kuleli bir kasaba manzarası boyanmış dikdörtgen ahşap bir saat illüstrasyonu.",
    },
  },
  {
    slug: "thunderstorm-beneath-the-summit",
    title: "Sanka hakuu",
    description:
      "Hokusai's Sanka hakuu from Thirty-six Views of Mount Fuji: the dark red flank of Fuji rises clear above the clouds while a bolt of lightning cracks across its lower slopes.",
    tileCaption: "Katsushika Hokusai · c. 1830",
    digitalPixels: { width: 7454, height: 5963 },
    alt:
      "Landscape woodblock print of a red-brown Mount Fuji with a snowy peak against a blue sky with white clouds, dark lower slopes and a jagged red lightning bolt at the bottom right; white border.",
    tr: {
      title: "Sanka hakuu",
      description:
        "Hokusai'nin Fuji Dağı'nın Otuz Altı Görünümü serisinden Sanka hakuu: Fuji'nin koyu kırmızı yamacı bulutların üzerinde açıkça yükselirken alt yamaçlarında bir şimşek çakıyor.",
      tileCaption: "Katsushika Hokusai · y. 1830",
      alt:
        "Beyaz bulutlu mavi bir göğe karşı karlı zirvesiyle kırmızı-kahverengi bir Fuji Dağı'nı, koyu alt yamaçları ve sağ altta zikzaklı kırmızı bir şimşeği gösteren yatay ağaç baskı; beyaz kenarlık.",
    },
  },
  {
    slug: "to-new-orleans-braniff",
    title: "To New Orleans, Braniff",
    description:
      "A 1960s airline poster for flights to New Orleans: a black equestrian statue, wrought-iron balconies and a cathedral spire sit between bright blue shutters and a splash of pink sky, with a small plane overhead.",
    tileCaption: "Airline travel poster · 1960s",
    digitalPixels: { width: 6000, height: 8401 },
    alt:
      "Vintage travel poster with to NEW ORLEANS in black western-style letters, a small plane, blue painted shutters framing a pink sky, a black horse-and-rider statue and iron balconies, and BRANIFF AIRWAYS in red at the bottom.",
    tr: {
      title: "To New Orleans, Braniff",
      description:
        "New Orleans uçuşları için 1960'lardan bir havayolu afişi: parlak mavi panjurlar ve pembe bir gökyüzü lekesi arasında siyah bir atlı heykel, ferforje balkonlar ve bir katedral kulesi; tepede küçük bir uçak.",
      tileCaption: "Havayolu seyahat afişi · 1960'lar",
      alt:
        "Siyah western tarzı harflerle to NEW ORLEANS, küçük bir uçak, pembe bir göğü çerçeveleyen mavi boyalı panjurlar, siyah atlı bir heykel ve demir balkonlar, altta kırmızı BRANIFF AIRWAYS yazan eski seyahat posteri.",
    },
  },
  {
    slug: "tokyo-1964-kamekura",
    title: "Tokyo 1964",
    description:
      "Yusaku Kamekura's official poster for the 1964 Tokyo Olympic Games: a large red rising sun over the Olympic rings in gold and TOKYO 1964 in heavy condensed letters on white.",
    tileCaption: "Yusaku Kamekura · 1964",
    digitalPixels: { width: 8396, height: 10494 },
    alt:
      "White poster with a large red circle at the top, five interlocking rings in golden brown below it, and TOKYO 1964 in bold brown letters.",
    tr: {
      title: "Tokyo 1964",
      description:
        "Yusaku Kamekura'nın 1964 Tokyo Olimpiyat Oyunları için resmî afişi: beyaz üzerinde altın renkli Olimpiyat halkalarının üstünde büyük kırmızı bir doğan güneş ve ağır, dar harflerle TOKYO 1964.",
      tileCaption: "Yusaku Kamekura · 1964",
      alt:
        "Üstte büyük kırmızı bir daire, altında altın-kahverengi beş iç içe halka ve kalın kahverengi harflerle TOKYO 1964 yazan beyaz poster.",
    },
  },
  {
    slug: "tour-de-france-london-2014",
    title: "Tour de France in London, 2014",
    description:
      "A Transport for London poster for the Tour de France stage through London on Monday 7 July 2014: a peloton of riders in bright jerseys seen from above fills the sheet in a mosaic of red, green, yellow, pink and blue.",
    tileCaption: "Tour de France · London 2014",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "White poster with a dense top-down crowd of cyclists in multicoloured jerseys and helmets, one rider in yellow below them, and ATTENTION! LE TOUR DE FRANCE MONDAY 7 JULY in red and green text at the bottom left.",
    tr: {
      title: "Tour de France in London, 2014",
      description:
        "Tour de France'ın 7 Temmuz 2014 Pazartesi günkü Londra etabı için bir Transport for London afişi: yukarıdan görülen parlak formalı bir peloton, sayfayı kırmızı, yeşil, sarı, pembe ve mavi bir mozaikle dolduruyor.",
      tileCaption: "Tour de France · Londra 2014",
      alt:
        "Yukarıdan görülen çok renkli formalı ve kasklı yoğun bir bisikletçi kalabalığı, altlarında sarılı bir sürücü ve sol altta kırmızı ve yeşil harflerle ATTENTION! LE TOUR DE FRANCE MONDAY 7 JULY yazan beyaz poster.",
    },
  },
  {
    slug: "tour-de-france-2022",
    title: "Tour de France 2022",
    description:
      "A bold graphic poster for the 2022 Tour de France: a giant bicycle wheel arcs over a mustard-yellow sky and a teal arch, with a tiny rider in the tricolour and the Tour's script logo on deep aubergine.",
    tileCaption: "Tour de France · July 2022",
    digitalPixels: { width: 5712, height: 7998 },
    alt:
      "Poster with a large black bicycle wheel and spokes over a yellow background, a teal arch shape, a small figure in blue, white and red, and the Le Tour de France logo with 1er-24 JUILLET 2022 on a dark purple band at the bottom.",
    tr: {
      title: "Tour de France 2022",
      description:
        "2022 Tour de France için cesur bir grafik afiş: dev bir bisiklet tekerleği hardal sarısı bir gökyüzü ve turkuaz bir kemerin üzerinden kavis çiziyor; üç renkli formalı minik bir sürücü ve koyu patlıcan rengi üzerinde yarışın el yazısı logosu.",
      tileCaption: "Tour de France · Temmuz 2022",
      alt:
        "Sarı bir arka plan üzerinde jantlarıyla büyük siyah bir bisiklet tekerleği, turkuaz bir kemer şekli, mavi-beyaz-kırmızılı küçük bir figür ve altta koyu mor bir bantta Le Tour de France logosu ile 1er-24 JUILLET 2022 olan poster.",
    },
  },
  {
    slug: "trappist-1e-travel",
    title: "Trappist-1e",
    description:
      "A retro space-tourism poster for Trappist-1e, a planet about 40 light years from Earth: a traveller's silhouette looks out over a glowing red sea at several moons and planets in a deep blue starry sky.",
    tileCaption: "Retro space travel · exoplanet",
    digitalPixels: { width: 7840, height: 11760 },
    alt:
      "Dark blue poster with a starry sky, red and pink planets and crescents, a red glowing sea and shoreline, a dark silhouette of a person at the right edge, and PLANET HOP FROM TRAPPIST-1e in red retro letters at the bottom.",
    tr: {
      title: "Trappist-1e",
      description:
        "Dünya'dan yaklaşık 40 ışık yılı uzaktaki Trappist-1e gezegeni için retro bir uzay turizmi afişi: bir yolcunun silüeti, koyu mavi yıldızlı bir gökyüzünde birkaç ay ve gezegene, parlayan kırmızı bir denizin üzerinden bakıyor.",
      tileCaption: "Retro uzay seyahati · ötegezegen",
      alt:
        "Yıldızlı bir gökyüzü, kırmızı ve pembe gezegenler ve hilaller, parlayan kırmızı bir deniz ve kıyı, sağ kenarda koyu bir insan silüeti ve altta kırmızı retro harflerle PLANET HOP FROM TRAPPIST-1e yazan koyu mavi poster.",
    },
  },
  {
    slug: "the-tricolor-balloon",
    title: "The Tricolor Balloon",
    description:
      "An 1874 French print of Le Tricolore, a hot-air balloon striped in red, white and blue under a golden net, with a small basket of passengers hanging beneath it on a cream sheet.",
    tileCaption: "French print · 1874",
    digitalPixels: { width: 6954, height: 9273 },
    alt:
      "Vintage print of a large hot-air balloon with a yellow netted top and red, white and blue vertical stripes, ropes leading down to a small basket with people and an anchor, on a cream background with small French captions.",
    tr: {
      title: "The Tricolor Balloon",
      description:
        "1874 tarihli bir Fransız baskısı: altın renkli bir ağın altında kırmızı, beyaz ve mavi çizgili bir sıcak hava balonu olan Le Tricolore; altında krem bir sayfa üzerinde yolcularla dolu küçük bir sepet sarkıyor.",
      tileCaption: "Fransız baskısı · 1874",
      alt:
        "Krem zemin üzerinde sarı fileli tepesi ve kırmızı, beyaz ve mavi dikey çizgileriyle büyük bir sıcak hava balonu, insanların olduğu küçük bir sepete ve bir çapaya inen halatlar ve küçük Fransızca açıklamalar olan eski baskı.",
    },
  },
  {
    slug: "two-girls-on-a-lawn",
    title: "Two Girls on a Lawn",
    description:
      "John Singer Sargent's Two Girls on a Lawn (c. 1889): two young women in white summer dresses lie in deep green grass, one in a wide black hat, painted in loose, sunlit strokes.",
    tileCaption: "John Singer Sargent · c. 1889",
    digitalPixels: { width: 5118, height: 3583 },
    alt:
      "Landscape painting of two women in white dresses, one wearing a dark hat and the other a white hat, lying on bright green grass, in quick brushstrokes; white border.",
    tr: {
      title: "Two Girls on a Lawn",
      description:
        "John Singer Sargent'ın Two Girls on a Lawn (y. 1889) tablosu: beyaz yazlık elbiseli iki genç kadın koyu yeşil çimlerde uzanıyor, biri geniş siyah bir şapkayla; gevşek, güneşli fırça darbeleriyle boyanmış.",
      tileCaption: "John Singer Sargent · y. 1889",
      alt:
        "Biri koyu, diğeri beyaz şapkalı, beyaz elbiseli iki kadının parlak yeşil çimenlerde uzandığını hızlı fırça darbeleriyle gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "two-women-embracing-schiele",
    title: "Two Women Embracing",
    description:
      "Egon Schiele's Two Women Embracing (1915), held by the Museum of Fine Arts in Budapest: two women, one with dark curls and one in a ruffled orange dress, hold each other close, drawn in his sharp line with warm washes.",
    tileCaption: "Egon Schiele · 1915",
    digitalPixels: { width: 5922, height: 7402 },
    alt:
      "Drawing of two women in a close embrace, one with dark curly hair and one in a ruffled red-orange garment and green stockings, on cream paper, with EGON SCHIELE in large letters below.",
    tr: {
      title: "Two Women Embracing",
      description:
        "Egon Schiele'nin Budapeşte'deki Güzel Sanatlar Müzesi'nde bulunan Two Women Embracing (1915) eseri: biri koyu bukleli, diğeri fırfırlı turuncu elbiseli iki kadın birbirine sıkıca sarılıyor; keskin çizgisi ve sıcak sulu boyalarla.",
      tileCaption: "Egon Schiele · 1915",
      alt:
        "Krem kâğıt üzerinde, biri koyu kıvırcık saçlı, diğeri fırfırlı kırmızı-turuncu giysili ve yeşil çoraplı iki kadının sıkıca sarıldığı çizim; altta büyük harflerle EGON SCHIELE.",
    },
  },
  {
    slug: "valley-with-fir-cross",
    title: "Valley with Fir (Shade on the Mountain)",
    description:
      "Henri-Edmond Cross's Valley with Fir (Shade on the Mountain), 1909: a tall pine stands over a sunlit valley painted in mosaic dabs of yellow, violet, blue and green.",
    tileCaption: "Henri-Edmond Cross · 1909",
    digitalPixels: { width: 4686, height: 3750 },
    alt:
      "Landscape Neo-Impressionist painting in small square strokes of a tall tree with a dark trunk on the left, a bright yellow and blue valley, purple hills and a sea-like blue band; white border.",
    tr: {
      title: "Valley with Fir (Shade on the Mountain)",
      description:
        "Henri-Edmond Cross'un Valley with Fir (Shade on the Mountain) tablosu (1909): güneşli bir vadinin üzerinde yükselen uzun bir çam; sarı, mor, mavi ve yeşil mozaik vuruşlarla boyanmış.",
      tileCaption: "Henri-Edmond Cross · 1909",
      alt:
        "Küçük kare fırça vuruşlarıyla solda koyu gövdeli uzun bir ağacı, parlak sarı-mavi bir vadiyi, mor tepeleri ve deniz gibi mavi bir bandı gösteren yatay Yeni-Empresyonist tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "vase-of-flowers-de-heem",
    title: "Vaas met bloemen",
    description:
      "Jan Davidsz. de Heem's Vaas met bloemen (Vase of Flowers, c. 1660): lilies, roses, tulips, poppies and peonies spill from a glass vase on a stone ledge against a dark background, with butterflies and insects among the petals.",
    tileCaption: "Jan Davidsz. de Heem · c. 1660",
    digitalPixels: { width: 5906, height: 8268 },
    alt:
      "Painting of a large dense bouquet of white, pink, red, orange and blue flowers in a glass vase on a stone ledge, with a butterfly and fruit at the base, against a black background.",
    tr: {
      title: "Vaas met bloemen",
      description:
        "Jan Davidsz. de Heem'in Vaas met bloemen (Vase of Flowers, y. 1660) tablosu: zambaklar, güller, laleler, gelincikler ve şakayıklar koyu bir arka planın önünde taş bir çıkıntıdaki cam vazodan taşıyor; yaprakların arasında kelebekler ve böcekler.",
      tileCaption: "Jan Davidsz. de Heem · y. 1660",
      alt:
        "Siyah bir arka plan önünde taş bir çıkıntıdaki cam vazoda beyaz, pembe, kırmızı, turuncu ve mavi çiçeklerden oluşan büyük, yoğun bir buket; dibinde bir kelebek ve meyveler olan tablo.",
    },
  },
  {
    slug: "vase-with-pink-roses",
    title: "Vase with Pink Roses",
    description:
      "Vincent van Gogh's Vase with Pink Roses (1890): a generous bouquet of pale pink and white roses with green leaves in a vase, set against a soft mint-green wall.",
    tileCaption: "Vincent van Gogh · 1890",
    digitalPixels: { width: 4926, height: 3518 },
    alt:
      "Landscape painting of a large bunch of pale pink and white roses and leaves in a vase, with flowers scattered on the table, against a light green background in thick brushstrokes; white border.",
    tr: {
      title: "Vase with Pink Roses",
      description:
        "Vincent van Gogh'un Vase with Pink Roses (1890) tablosu: yumuşak nane yeşili bir duvarın önünde, bir vazoda yeşil yapraklı bol bir soluk pembe ve beyaz gül buketi.",
      tileCaption: "Vincent van Gogh · 1890",
      alt:
        "Açık yeşil bir arka plan önünde kalın fırça darbeleriyle bir vazoda büyük bir soluk pembe ve beyaz gül ve yaprak demetini, masaya dağılmış çiçeklerle gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "vase-with-twelve-sunflowers",
    title: "Vase with Twelve Sunflowers",
    description:
      "Vincent van Gogh's Vase with Twelve Sunflowers (1889): golden sunflowers in every stage of bloom crowd a yellow earthenware vase against a turquoise background.",
    tileCaption: "Vincent van Gogh · 1889",
    digitalPixels: { width: 4800, height: 6720 },
    alt:
      "Painting of a yellow vase filled with large sunflowers in yellow, orange and brown, on an ochre table against a turquoise blue background.",
    tr: {
      title: "Vase with Twelve Sunflowers",
      description:
        "Vincent van Gogh'un Vase with Twelve Sunflowers (1889) tablosu: açmanın her evresindeki altın sarısı ayçiçekleri, turkuaz bir arka planın önünde sarı bir toprak vazoyu dolduruyor.",
      tileCaption: "Vincent van Gogh · 1889",
      alt:
        "Turkuaz mavi bir arka plan önünde toprak sarısı bir masada sarı, turuncu ve kahverengi büyük ayçiçekleriyle dolu sarı bir vazoyu gösteren tablo.",
    },
  },
  {
    slug: "venice-cross-1903",
    title: "Venice",
    description:
      "Henri-Edmond Cross's 1903 watercolour of Venice: a lagoon of rippling turquoise water leads to a campanile, domes and moored boats under a sky of piled pink and lilac clouds.",
    tileCaption: "Henri-Edmond Cross · 1903",
    digitalPixels: { width: 4595, height: 3676 },
    alt:
      "Landscape watercolour of blue-green water with small boats, a bell tower and domed buildings across the lagoon and a quay in the lower right, under pale purple and white clouds; white border.",
    tr: {
      title: "Venice",
      description:
        "Henri-Edmond Cross'un 1903 tarihli Venedik suluboyası: dalgalanan turkuaz sulu bir lagün, üst üste yığılmış pembe ve leylak bulutlu bir göğün altında bir çan kulesine, kubbelere ve demirli teknelere uzanıyor.",
      tileCaption: "Henri-Edmond Cross · 1903",
      alt:
        "Küçük tekneli mavi-yeşil suyu, lagünün karşısında bir çan kulesi ve kubbeli binaları, sağ altta bir rıhtımı soluk mor ve beyaz bulutların altında gösteren yatay suluboya; beyaz kenarlık.",
    },
  },
  {
    slug: "view-from-the-artists-window",
    title: "Udsigt fra kunstnerens vindue",
    description:
      "Martinus Rørbye's Udsigt fra kunstnerens vindue (View from the Artist's Window, c. 1825): pots of pink geraniums and other plants on a sunny windowsill look out over the masts and rooftops of Copenhagen's harbour.",
    tileCaption: "Martinus Rørbye · c. 1825",
    digitalPixels: { width: 5954, height: 7939 },
    alt:
      "Painting of an open window with pink flowers in clay pots on the sill, a birdcage hanging above, and a view of ship masts and buildings outside, with RØRBYE printed in large letters below.",
    tr: {
      title: "Udsigt fra kunstnerens vindue",
      description:
        "Martinus Rørbye'nin Udsigt fra kunstnerens vindue (View from the Artist's Window, y. 1825) tablosu: güneşli bir pencere pervazındaki pembe sardunya ve başka bitki saksıları, Kopenhag limanının direklerine ve çatılarına bakıyor.",
      tileCaption: "Martinus Rørbye · y. 1825",
      alt:
        "Pervazında kil saksılarda pembe çiçekler, üstünde asılı bir kuş kafesi ve dışarıda gemi direkleri ve binalar görünen açık bir pencereyi gösteren tablo; altta büyük harflerle RØRBYE.",
    },
  },
  {
    slug: "vintage-tapas",
    title: "Vintage Tapas",
    description:
      "A retro food poster for Spanish tapas: terracotta dishes of patatas bravas, gambas and olives seen from above on a red-and-white patterned tablecloth, under TAPAS in tall black letters.",
    tileCaption: "Food poster · Valencia",
    digitalPixels: { width: 7087, height: 10630 },
    alt:
      "Beige poster with TAPAS and Delicious! at the top, a red and white checked tablecloth with round terracotta dishes of food and a small bowl of green olives, and MADE IN SPAIN with an address at the bottom.",
    tr: {
      title: "Vintage Tapas",
      description:
        "İspanyol tapas için retro bir yemek afişi: kırmızı-beyaz desenli bir masa örtüsü üzerinde yukarıdan görülen patatas bravas, gambas ve zeytinli terakota tabaklar; üstte uzun siyah harflerle TAPAS.",
      tileCaption: "Yemek afişi · Valensiya",
      alt:
        "Üstte TAPAS ve Delicious!, kırmızı-beyaz kareli bir masa örtüsü üzerinde yuvarlak terakota yemek tabakları ve küçük bir kase yeşil zeytin, altta MADE IN SPAIN ve bir adres olan bej poster.",
    },
  },
  {
    slug: "women-with-a-dog-bonnard",
    title: "Women with a Dog",
    description:
      "Pierre Bonnard's Women with a Dog (1891): two young women, one in a blue-and-white checked dress, bend to stroke a golden dog among yellow flowers, painted in flat, patterned Nabi colour.",
    tileCaption: "Pierre Bonnard · 1891",
    digitalPixels: { width: 5126, height: 7322 },
    alt:
      "Painting of a woman with brown hair in a blue and white checked dress and a red-haired woman in dark blue petting a fluffy orange dog, with yellow flowers, leaves and faces of other people at the top left; signed Bonnard 1891.",
    tr: {
      title: "Women with a Dog",
      description:
        "Pierre Bonnard'ın Women with a Dog (1891) tablosu: biri mavi-beyaz kareli elbiseli iki genç kadın, sarı çiçeklerin arasında altın rengi bir köpeği okşamak için eğiliyor; düz, desenli Nabi renkleriyle boyanmış.",
      tileCaption: "Pierre Bonnard · 1891",
      alt:
        "Mavi-beyaz kareli elbiseli kahverengi saçlı bir kadın ve lacivertler içinde kızıl saçlı bir kadının tüylü turuncu bir köpeği okşadığı, sarı çiçekler, yapraklar ve sol üstte başka insanların yüzleri olan tablo; Bonnard 1891 imzalı.",
    },
  },
  {
    slug: "yatsuo-no-tsubaki",
    title: "Yatsuo no Tsubaki",
    description:
      "A page from the Japanese design book Yatsuo no Tsubaki: two striped tigers chase each other in a circle, red mouths open, above a diamond-shaped wreath of leaves around a black flower crest, with columns of kanji on white.",
    tileCaption: "Japanese design book · Meiji era",
    digitalPixels: { width: 5974, height: 7468 },
    alt:
      "White poster with two black and white striped tigers curled in a circle with red mouths, a diamond-shaped leafy wreath with a dark flower emblem below, and vertical lines of black Japanese characters on the right.",
    tr: {
      title: "Yatsuo no Tsubaki",
      description:
        "Japon tasarım kitabı Yatsuo no Tsubaki'den bir sayfa: iki çizgili kaplan, kırmızı ağızları açık, bir daire içinde birbirini kovalıyor; altında siyah bir çiçek armasını çevreleyen baklava biçimli bir yaprak çelengi ve beyaz üzerinde kanji sütunları.",
      tileCaption: "Japon tasarım kitabı · Meiji dönemi",
      alt:
        "Kırmızı ağızlarıyla bir daire içinde kıvrılmış iki siyah-beyaz çizgili kaplan, altında koyu bir çiçek amblemli baklava biçimli yapraklı bir çelenk ve sağda dikey satırlar halinde siyah Japonca karakterler olan beyaz poster.",
    },
  },
  {
    slug: "yeni-cami-and-port-of-istanbul",
    title: "Yeni Cami and the Port of Istanbul",
    description:
      "Jean-Baptiste Hilaire's late 18th-century view of the Yeni Cami and the port of Istanbul: tall sailing ships and caïques fill the Golden Horn before a skyline of domes and minarets, with figures on the quay.",
    tileCaption: "Jean-Baptiste Hilaire · 18th century",
    digitalPixels: { width: 5453, height: 4362 },
    alt:
      "Landscape painting of a harbour with large sailing ships and small boats, people on a stone quay in the foreground, and a city of mosques with domes and minarets across the water under a pale sky; caption below; white border.",
    tr: {
      title: "Yeni Cami and the Port of Istanbul",
      description:
        "Jean-Baptiste Hilaire'in 18. yüzyıl sonundan Yeni Cami ve İstanbul limanı manzarası: uzun yelkenliler ve kayıklar, kubbe ve minarelerden oluşan bir siluetin önünde Haliç'i dolduruyor; rıhtımda figürler.",
      tileCaption: "Jean-Baptiste Hilaire · 18. yüzyıl",
      alt:
        "Büyük yelkenli gemiler ve küçük teknelerle bir limanı, önde taş bir rıhtımda insanları ve suyun karşısında soluk bir göğün altında kubbeli ve minareli camilerle bir şehri gösteren yatay tablo; altta açıklama; beyaz kenarlık.",
    },
  },
  {
    slug: "bleachery-at-scheveningen",
    title: "Blanchisserie à Scheveningen",
    description:
      "Blanchisserie à Scheveningen (Bleachery at Scheveningen) is a watercolour Vincent van Gogh painted on the spot near The Hague in the summer of 1882, in a single sitting. He had been working around The Hague for only six months; a drawing of a Scheveningen woman on the back of the coarse sheet was probably made first. The women at work and the white laundry blowing from the fence bring movement to a still landscape, and the bright colour hints at the palette of his later years.",
    tileCaption: "Vincent van Gogh · 1882",
    digitalPixels: { width: 5303, height: 3712 },
    alt:
      "Landscape watercolour of a broad pale green field scattered with white laundry, a wooden fence on the left, a row of buildings and a church spire on the horizon under a grey-blue cloudy sky; white border.",
    tr: {
      title: "Blanchisserie à Scheveningen",
      description:
        "Blanchisserie à Scheveningen (Bleachery at Scheveningen), Vincent van Gogh'un 1882 yazında Lahey yakınlarında yerinde ve tek oturuşta yaptığı bir suluboya. Lahey'de çalışmaya başlamasının üzerinden yalnızca altı ay geçmişti; kaba dokulu kâğıdın arka yüzünde bir Scheveningen kadını çizimi var ve büyük olasılıkla önce o yapıldı. Tarlada çalışan kadınlar ve çitten savrulan beyaz çamaşırlar durgun manzaraya hareket katıyor; parlak renkler, ressamın sonraki yıllarda bulacağı renkli dilin ilk işaretlerini taşıyor.",
      tileCaption: "Vincent van Gogh · 1882",
      alt:
        "Solda ahşap bir çit, ufukta bir sıra bina ve kilise kulesi, gri mavi bulutlu bir gökyüzü altında beyaz çamaşırların serildiği geniş, açık yeşil bir çayırı gösteren yatay suluboya; beyaz kenarlık.",
    },
  },
  {
    slug: "landscape-with-a-nymph-and-satyr",
    title: "Heuvellandschap met nimf en sater",
    description:
      "Heuvellandschap met nimf en sater (Landscape with a Nymph and a Satyr) is a pastoral scene Nicolaes Berchem painted around 1647, set on an imaginary Italian hillside. A satyr sleeps in a nymph's lap while a child tugs at her arm, with cows and sheep resting around them. Berchem livens the upright format with the diagonals of the slope and the leaning trees, and the standing cow turning its head draws the eye more than the family does.",
    tileCaption: "Nicolaes Berchem · c. 1647",
    digitalPixels: { width: 4504, height: 5630 },
    alt:
      "Vertical painting of a rocky wooded hillside with a reclining nymph, a sleeping satyr and a child among resting cows and sheep, a standing brown cow above them and a pale blue sky with clouds on the left; white border.",
    tr: {
      title: "Heuvellandschap met nimf en sater",
      description:
        "Heuvellandschap met nimf en sater (Landscape with a Nymph and a Satyr), Nicolaes Berchem'in 1647 dolaylarında yaptığı, hayali bir İtalyan yamacında geçen pastoral bir sahne. Bir satir perinin kucağında uyuyor, küçük bir çocuk perinin koluna asılıyor; çevrelerinde inekler ve koyunlar dinleniyor. Berchem dikey formatı yamacın ve eğik ağaçların çaprazlarıyla hareketlendiriyor; sahnede bakışı asıl çeken ise başını çevirip gruba bakan ayaktaki inek.",
      tileCaption: "Nicolaes Berchem · y. 1647",
      alt:
        "Kayalık, ağaçlı bir yamaçta dinlenen inek ve koyunların arasında uzanmış bir peri, uyuyan bir satir ve bir çocuğu, üstlerinde ayakta duran kahverengi bir ineği ve solda bulutlu açık mavi bir gökyüzünü gösteren dikey tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "musical-group-on-a-balcony",
    title: "Musical Group on a Balcony",
    description:
      "Musical Group on a Balcony is a ceiling painting Gerrit van Honthorst made in 1622, the earliest of its kind in the Netherlands. He had come back from Italy, where he saw such ceilings, two years before, and calculated the perspective so the singing, playing figures seem to lean out over the viewer below. A parrot and a dog join the group; the panel was probably once larger and part of an allegory of Harmony.",
    tileCaption: "Gerrit van Honthorst · 1622",
    digitalPixels: { width: 7441, height: 10630 },
    alt:
      "Vertical painting seen from below of musicians with a lute, violin and song book leaning over a wooden balcony rail against a blue sky with clouds, in red, yellow and white clothes, a parrot on the rail; white border.",
    tr: {
      title: "Musical Group on a Balcony",
      description:
        "Musical Group on a Balcony, Gerrit van Honthorst'un 1622'de yaptığı ve Hollanda'da türünün bilinen en eski örneği olan bir tavan resmi. Ressam benzer tavanları gördüğü İtalya'dan iki yıl önce dönmüştü; perspektifi öyle hesapladı ki şarkı söyleyen, enstrüman çalan figürler balkondan aşağıdaki izleyene doğru eğiliyor gibi. Bir papağan ve bir köpek de kalabalığa katılıyor; eser büyük olasılıkla bir zamanlar daha büyüktü ve bir Uyum alegorisinin parçasıydı.",
      tileCaption: "Gerrit van Honthorst · 1622",
      alt:
        "Mavi, bulutlu bir gökyüzünün önünde ahşap bir balkon korkuluğundan sarkan, kırmızı, sarı ve beyaz giysili, ellerinde ut, keman ve şarkı kitabı olan müzisyenleri aşağıdan gösteren dikey tablo; korkulukta bir papağan; beyaz kenarlık.",
    },
  },
  {
    slug: "still-life-with-assorted-fruit",
    title: "Still Life with Assorted Fruit",
    description:
      "Still Life with Assorted Fruit, painted by Pieter Claesz around 1622, is one of the earliest still lifes given over mainly to fruit. Instead of the usual high viewpoint, Claesz sets the viewer straight in front of the table: strawberries and cherries in Chinese porcelain, grapes and apples on pewter, medlars and hazelnuts, and a glass of white wine. A knife balanced on the table's edge and an upturned silver spoon lead the eye in, while light from the left catches the window in the green glass.",
    tileCaption: "Pieter Claesz. · c. 1622",
    digitalPixels: { width: 10630, height: 7972 },
    alt:
      "Landscape still life of green grapes, peaches, a bowl of red cherries, a bowl of strawberries, hazelnuts, medlars and a wine glass on a white tablecloth against a dark background; white border.",
    tr: {
      title: "Still Life with Assorted Fruit",
      description:
        "Still Life with Assorted Fruit, Pieter Claesz'in 1622 dolaylarında yaptığı ve ağırlıkla meyvelere ayrılmış natürmortların bilinen en erken örneklerinden biri. Claesz alışılmış yukarıdan bakış yerine izleyeni masanın tam karşısına koyuyor: Çin porseleni kâselerde çilek ve kiraz, kalay tabakta üzüm ve elmalar, önde muşmula ve fındıklar, ortada bir kadeh beyaz şarap. Masanın kenarından taşan bıçak ve ters duran gümüş kaşık bakışı resmin içine çekiyor; soldan gelen ışık yeşilimsi kadehte odanın penceresini yansıtıyor.",
      tileCaption: "Pieter Claesz. · y. 1622",
      alt:
        "Koyu bir arka plan önünde beyaz bir masa örtüsü üstünde yeşil üzümler, şeftaliler, bir kâse kırmızı kiraz, bir kâse çilek, fındıklar, muşmulalar ve bir şarap kadehini gösteren yatay natürmort; beyaz kenarlık.",
    },
  },
  {
    slug: "wooded-landscape-hobbema",
    title: "A Wooded Landscape",
    description:
      "A Wooded Landscape is a forest scene Meindert Hobbema painted in 1667. A dog drinks from a pool while a duck dives, a horseman and three walkers climb to the road, and a lone man fishes in water that leads back to a sunlit village. Hobbema catches both the calm and the passing moment of nature through light filtering between the trees, still water and quickly brushed clouds.",
    tileCaption: "Meindert Hobbema · 1667",
    digitalPixels: { width: 9232, height: 6594 },
    alt:
      "Landscape painting of dark green trees around a still pond reflecting the sky, small figures on a sandy bank and large white and grey clouds in a blue sky; white border.",
    tr: {
      title: "A Wooded Landscape",
      description:
        "A Wooded Landscape, Meindert Hobbema'nın 1667'de yaptığı bir orman manzarası. Ön planda bir köpek gölden su içiyor, bir ördek dalıyor; solda bir atlı ve üç yaya yola tırmanıyor, ortada yalnız bir adam güneşte parlayan köye uzanan sığ suda balık tutuyor. Hobbema ağaçların arasından süzülen ışıkla, durgun suyla ve hızlı fırçayla boyanmış bulutlarla doğanın hem sakinliğini hem geçiciliğini yakalıyor.",
      tileCaption: "Meindert Hobbema · 1667",
      alt:
        "Gökyüzünü yansıtan durgun bir göletin çevresinde koyu yeşil ağaçları, kumlu bir kıyıda küçük figürleri ve mavi gökyüzünde büyük beyaz ve gri bulutları gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "moses-and-aaron-breenbergh",
    title: "Moses and Aaron Changing the Rivers of Egypt to Blood",
    description:
      "Moses and Aaron Changing the Rivers of Egypt to Blood is a painting of 1631 by Bartholomeus Breenbergh that sets the first plague of Egypt in a wide, luminous Italian countryside. At the centre Moses points to Aaron, who stretches out his rod and turns the waters to blood, while the pharaoh looks on in astonishment. Breenbergh raises classical ruins he had studied in Rome against the sky and gives the landscape as much weight as the story; Dutch painters rarely chose this episode.",
    tileCaption: "Bartholomeus Breenbergh · 1631",
    digitalPixels: { width: 5016, height: 3583 },
    alt:
      "Landscape painting of ancient arched ruins on a hill above a river, a crowd of small figures in the foreground, a distant town and a cloudy blue-grey sky; white border.",
    tr: {
      title: "Moses and Aaron Changing the Rivers of Egypt to Blood",
      description:
        "Bartholomeus Breenbergh'in 1631 tarihli tablosu: Moses and Aaron Changing the Rivers of Egypt to Blood, Mısır'a gönderilen ilk belayı geniş, ışıklı bir İtalyan kırında anlatıyor. Ortada Musa, asasını uzatıp Mısır'ın sularını kana çeviren Harun'u gösteriyor; Roma tuniği, Doğu sarığı ve kakım kürklü bir pelerin giymiş firavun mucizeyi şaşkınlıkla izliyor. Breenbergh Roma'da incelediği antik kalıntıları gökyüzüne karşı yükseltiyor ve manzarayı hikâye kadar önemli kılıyor; Hollandalı ressamlar bu sahneyi nadiren resmederdi.",
      tileCaption: "Bartholomeus Breenbergh · 1631",
      alt:
        "Bir nehrin üstündeki tepede kemerli antik yıkıntıları, ön planda küçük figürlerden oluşan bir kalabalığı, uzakta bir kasabayı ve bulutlu mavi gri bir gökyüzünü gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "holy-family-gerard-david",
    title: "The Holy Family",
    description:
      "The Holy Family is a painting Gerard David made around 1520, showing the Virgin, the Christ Child and Joseph in a Netherlandish room of his own day. Christ holds a flawless apple, a sign of his role as the new Adam, while two rotting apples on Joseph's lidded bowl point to the Passion to come. David answered the Antwerp market's taste for everyday subjects by placing the family in an ordinary home with a view of green hills and a castle.",
    tileCaption: "Gerard David · c. 1520",
    digitalPixels: { width: 8504, height: 10630 },
    alt:
      "Vertical painting of the Virgin in a white headscarf and blue robe embracing the Christ Child, with bearded Joseph in red holding a bowl behind them and a window with a landscape at the top; white border.",
    tr: {
      title: "The Holy Family",
      description:
        "The Holy Family, Gerard David'in 1520 dolaylarında yaptığı ve Meryem'i, çocuk İsa'yı ve Yusuf'u dönemin bir Felemenk odasında gösteren tablo. Meryem oğluna sıkıca sarılıyor; İsa'nın elindeki kusursuz elma onun “yeni Âdem” rolünü simgeliyor, Yusuf'un tuttuğu kapaklı ahşap kâsenin üstündeki iki çürük elma ise ileride yaşanacak acılara işaret ediyor. David, Anvers sanat pazarındaki gündelik konulara ilgiye yanıt verir gibi kutsal aileyi penceresinden şatolu yeşil tepelerin göründüğü sıradan bir eve yerleştiriyor.",
      tileCaption: "Gerard David · y. 1520",
      alt:
        "Beyaz başörtülü, mavi giysili Meryem'in çocuk İsa'yı kucakladığını, arkalarında kırmızılar içinde elinde kâse tutan sakallı Yusuf'u ve üstte manzaralı bir pencereyi gösteren dikey tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "irises-van-gogh",
    title: "Irises",
    description:
      "Irises is the painting Vincent van Gogh began in his first week at the asylum in Saint-Rémy in May 1889, working from nature in its garden. The cropped composition of broad colour areas, with irises spilling over its edges, was probably shaped by Japanese woodblock prints; Van Gogh himself thought of it as a study. His brother Theo sent it to the Salon des Indépendants that September, and each iris is drawn with its own curve.",
    tileCaption: "Vincent van Gogh · 1889",
    digitalPixels: { width: 10118, height: 8094 },
    alt:
      "Landscape painting of tightly packed blue and violet irises with long green leaves, one white iris on the left, orange flowers and green grass at the top and reddish soil at the bottom, in thick outlined brushwork; white border.",
    tr: {
      title: "Irises",
      description:
        "Irises, Vincent van Gogh'un Mayıs 1889'da Saint-Rémy'deki akıl hastanesine girdiği ilk hafta, hastanenin bahçesinde doğadan çalışarak başladığı tablo. Kenarlardan taşan iri süsenler ve geniş renk alanlarıyla kurulan kırpılmış kompozisyon büyük olasılıkla Japon ağaç baskılarından etkilendi; Van Gogh resmi yalnızca bir etüt olarak görüyordu. Kardeşi Theo eseri aynı yılın eylülünde Salon des Indépendants'a gönderdi; ressamın ölümünden önceki son yılında yaptığı 130'a yakın resimden biri olan tabloda her süsen ayrı bir kıvrımla çizilmiş.",
      tileCaption: "Vincent van Gogh · 1889",
      alt:
        "Uzun yeşil yapraklı, sık dizilmiş mavi ve mor süsenleri, solda tek bir beyaz süseni, üstte turuncu çiçekleri ve yeşil çimenleri, altta kırmızımsı toprağı kalın konturlu fırça darbeleriyle gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "view-of-paris-from-the-pont-neuf",
    title: "Vue de Paris du Pont Neuf",
    description:
      "Vue de Paris du Pont Neuf (A View of Paris from the Pont Neuf) is a city view Jean-Baptiste Raguenet painted in 1763 of one of the oldest bridges in Paris. Carriages and strolling couples cross the bridge, boats line both banks of the Seine, the equestrian statue of Henri IV stands behind its railing, the Louvre rises on the right and the dome of the Invalides shows in the distance. Raguenet specialised in views of Paris and sold them from a small shop on the Île de la Cité; this picture and its pair were probably made for an English patron.",
    tileCaption: "Jean-Baptiste Raguenet · 1763",
    digitalPixels: { width: 9780, height: 6520 },
    alt:
      "Wide landscape painting of the Seine in Paris under a large blue sky with clouds, an equestrian statue and horse-drawn carriages on the bridge in the foreground and long rows of stone buildings along both banks; white border.",
    tr: {
      title: "Vue de Paris du Pont Neuf",
      description:
        "Vue de Paris du Pont Neuf (A View of Paris from the Pont Neuf), Jean-Baptiste Raguenet'nin 1763'te yaptığı ve Paris'in en eski köprülerinden Pont Neuf'ü gösteren bir şehir manzarası. Atlı arabalar ve yürüyen çiftler köprüden geçiyor, Seine'in iki yakasında tekneler bağlı; ortada demir parmaklığın ardında IV. Henri'nin atlı heykeli, sağ kıyıda Louvre, uzakta sol kıyıda Invalides'in kubbesi görünüyor. Paris manzaralarında uzmanlaşan Raguenet bu resimleri Île de la Cité'deki küçük dükkânında satardı; bu tablo ve eşi büyük olasılıkla bir İngiliz koleksiyoncu için yapıldı.",
      tileCaption: "Jean-Baptiste Raguenet · 1763",
      alt:
        "Bulutlu, geniş mavi bir gökyüzü altında Paris'te Seine'i, ön planda köprüdeki atlı heykeli ve atlı arabaları, iki kıyı boyunca uzun taş bina sıralarını gösteren geniş yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "the-country-dance",
    title: "The Country Dance",
    description:
      "The Country Dance is an ambitious scene of some fifty figures Gabriel de Saint-Aubin painted around 1760–1762. Country dances on the edge of Paris were a popular summer pastime for Parisian society in the 1700s, and Saint-Aubin, a tireless chronicler of his time, most likely watched them himself. Drawing on Watteau's garden scenes and the sharp observation of older Dutch peasant pictures, he gives every figure, from the dancers to a mother with her child, a French Rococo lightness.",
    tileCaption: "Gabriel de Saint-Aubin · c. 1760–1762",
    digitalPixels: { width: 4898, height: 3673 },
    alt:
      "Landscape painting of a crowd of small figures dancing and gathering on a village green beneath large dark trees, with a Gothic church spire and a cloudy blue sky in the background; white border.",
    tr: {
      title: "The Country Dance",
      description:
        "The Country Dance, Gabriel de Saint-Aubin'in 1760–1762 dolaylarında yaptığı, elli kadar figürün yer aldığı iddialı bir kır eğlencesi sahnesi. 1700'lerde Paris'in kenarındaki kır dansları şehrin seçkinleri için sevilen bir yaz eğlencesiydi; dönemini yorulmadan kaydeden Saint-Aubin bu eğlenceleri büyük olasılıkla kendi gözüyle izledi. Watteau'nun zarif bahçe sahnelerinden ve eski Hollanda köylü resimlerinin keskin gözleminden yararlanan ressam, dans edenlerden çocuğunu okşayan bir anneye kadar her figürü Fransız Rokokosunun inceliğiyle işliyor.",
      tileCaption: "Gabriel de Saint-Aubin · y. 1760–1762",
      alt:
        "Büyük, koyu ağaçların altında bir köy meydanında dans eden ve toplanan küçük figürlerden oluşan bir kalabalığı, arka planda Gotik bir kilise kulesini ve bulutlu mavi bir gökyüzünü gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "christ-in-glory-batoni",
    title: "Christ in Glory with Saints",
    description:
      "Christ in Glory with Saints is the oil sketch Pompeo Batoni made in 1736–1737, aged twenty-eight, for his first important commission in Rome. Christ appears in glory among angels above, and four martyr saints look up to him: Celsus, Julian, Marcionilla and Basilissa. The life-size altarpiece based on it still hangs in the church of Santi Celso e Giuliano in Rome.",
    tileCaption: "Pompeo Batoni · 1736–1737",
    digitalPixels: { width: 6567, height: 9850 },
    alt:
      "Tall vertical painting with an arched top of Christ with raised arms among angels in golden clouds, above four saints in red, blue and gold robes; white border.",
    tr: {
      title: "Christ in Glory with Saints",
      description:
        "Christ in Glory with Saints, Pompeo Batoni'nin 1736–1737'de, henüz yirmi sekiz yaşındayken Roma'daki ilk önemli siparişi için hazırladığı yağlıboya bir eskiz. Üst yarıda melekler arasında görkemi içinde İsa, altta ona bakan dört şehit aziz var: Celsus, Julian, Marcionilla ve Basilissa. Bu eskize dayanan gerçek boyutlu sunak resmi bugün hâlâ Roma'daki Santi Celso e Giuliano kilisesinde asılı.",
      tileCaption: "Pompeo Batoni · 1736–1737",
      alt:
        "Kemerli üst kısmında altın renkli bulutlar içinde melekler arasında kollarını kaldırmış İsa'yı, altında kırmızı, mavi ve altın rengi giysili dört azizi gösteren uzun dikey tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "landscape-with-a-calm",
    title: "Un temps calme et serein",
    description:
      "Un temps calme et serein (Landscape with a Calm) is a painting Nicolas Poussin made in 1650–1651, at the height of his career, when he turned from history painting to landscape. It tells no story but sets a mood: an ordered composition and clear golden light give it deep stillness, while gem-like colour and fluid brushwork keep it alive. Poussin painted it with a stormy pair, now in Rouen, for the Paris collector Jean Pointel.",
    tileCaption: "Nicolas Poussin · 1650–1651",
    digitalPixels: { width: 10630, height: 7972 },
    alt:
      "Landscape painting of a calm lake reflecting a pale castle and buildings, dark trees framing both sides, a shepherd with goats in the foreground and blue mountains and clouds in the distance; white border.",
    tr: {
      title: "Un temps calme et serein",
      description:
        "Un temps calme et serein (Landscape with a Calm), Nicolas Poussin'in 1650–1651'de, sanatının en olgun döneminde tarih konularından manzaraya yöneldiği yıllarda yaptığı tablo. Resim bir hikâye anlatmıyor, bir ruh hâli kuruyor: düzenli kompozisyon ve berrak altın ışık sahneye derin bir dinginlik veriyor, mücevher gibi renkler ve akıcı fırça darbeleri ise doğayı canlı tutuyor. Poussin bu tabloyu, bugün Rouen'da bulunan fırtınalı eşiyle birlikte Parisli koleksiyoncu Jean Pointel için yaptı; ikisi yan yana doğanın değişken yüzünü anlatıyor.",
      tileCaption: "Nicolas Poussin · 1650–1651",
      alt:
        "Soluk bir şatoyu ve binaları yansıtan sakin bir gölü, iki yanı çerçeveleyen koyu ağaçları, ön planda keçileriyle bir çobanı ve uzakta mavi dağları ve bulutları gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "demolition-of-the-chateau-of-meudon",
    title: "Demolition of the Château of Meudon",
    description:
      "Demolition of the Château of Meudon is a painting Hubert Robert made in 1806 of the tearing down of a château near Versailles that had once been among France's finest buildings. Neglected in the 1700s, it was ransacked in the Revolution, damaged by fire in 1795 and demolished in 1803. Robert fills the sunlit ruin with workmen, onlookers and playing children, but mixes fact and invention, keeping parts that had already gone.",
    tileCaption: "Hubert Robert · 1806",
    digitalPixels: { width: 4961, height: 3720 },
    alt:
      "Landscape painting of a large partly demolished stone château with tall arches on the right, rubble and small figures in the courtyard, trees on the left and a blue sky with soft clouds; white border.",
    tr: {
      title: "Demolition of the Château of Meudon",
      description:
        "Demolition of the Château of Meudon, Hubert Robert'in 1806'da yaptığı ve Versailles yakınlarında bir zamanlar Fransa'nın en güzel yapılarından biri olan şatonun yıkımını gösteren tablo. 1700'lerde bakımsız kalan şato Fransız Devrimi sırasında yağmalandı, 1795'teki yangında daha da zarar gördü ve 1803'te tamamen yıkıldı. Robert ışığa boğulmuş yarı yıkık yapının çevresine çalışan işçileri, kalıntıları seyreden ziyaretçileri ve oynayan çocukları yerleştiriyor; ama sahneyi belgelemek yerine gerçekle hayali birleştiriyor ve o tarihte çoktan yok olmuş bölümleri de resme katıyor.",
      tileCaption: "Hubert Robert · 1806",
      alt:
        "Sağda yüksek kemerli, kısmen yıkılmış büyük bir taş şatoyu, avluda molozları ve küçük figürleri, solda ağaçları ve yumuşak bulutlu mavi bir gökyüzünü gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "dido-and-aeneas-verkolye",
    title: "Dido and Aeneas",
    description:
      "Dido and Aeneas is a scene from Virgil's Aeneid that Nicolas Verkolye painted in the early eighteenth century. The shipwrecked Trojan prince Aeneas arrives at the court of Dido, queen of Carthage, and her court reacts in surprise while some point to Venus and Cupid in the upper corner. Verkolye sets the crowded scene in stage-like classical architecture and tells it through light, shadow and gesture; in the epic it ends with Dido's death after Aeneas leaves.",
    tileCaption: "Nicolas Verkolye · early 18th century",
    digitalPixels: { width: 9307, height: 6980 },
    alt:
      "Landscape painting of a crowded classical hall with a queen in blue and white seated on steps, courtiers raising their hands, a warrior in red and armour on the right and Venus and Cupid on a cloud in the upper corner; white border.",
    tr: {
      title: "Dido and Aeneas",
      description:
        "Dido and Aeneas, Nicolas Verkolye'nin on sekizinci yüzyılın başında Vergilius'un Aeneis destanından resmettiği bir sahne. Gemisi batan Truvalı prens Aeneas, Kartaca kraliçesi Dido'nun sarayına geliyor; Dido ve saray halkı parlak üniformalı savaşçıyı şaşkınlıkla karşılarken bazıları üst köşedeki Venüs'ü ve Cupid'i gösteriyor. Verkolye kalabalık sahneyi klasik mimarili, sahneyi andıran bir mekâna diziyor ve hikâyeyi ışık, gölge ve jestlerle anlatıyor; destanda bu karşılaşma, Aeneas'ın ayrılışının ardından Dido'nun ölümüyle biter.",
      tileCaption: "Nicolas Verkolye · 18. yüzyıl başı",
      alt:
        "Basamaklarda oturan mavi beyaz giysili bir kraliçeyi, ellerini kaldıran saray mensuplarını, sağda kırmızılar ve zırh içinde bir savaşçıyı ve üst köşede bir bulutun üstünde Venüs ile Cupid'i gösteren kalabalık klasik bir salonun yatay tablosu; beyaz kenarlık.",
    },
  },
  {
    slug: "the-deposition",
    title: "The Deposition",
    description:
      "The Deposition is a painting made around 1490 by a follower of Rogier van der Weyden, based on his altarpiece now in the Prado in Madrid. Joseph of Arimathea and Nicodemus carry Christ's body to the tomb; the Virgin draws her son's face to hers one last time, and Mary Magdalene kneels in tears at his feet. Like Weyden, the painter renders faces, fabrics and objects in fine detail, lines the figures up like a frieze and closes the space with a gold-stippled ground.",
    tileCaption: "Follower of Rogier van der Weyden · c. 1490",
    digitalPixels: { width: 10630, height: 7087 },
    alt:
      "Wide landscape painting of mourners in red, blue and white robes holding the pale body of Christ in front of a ladder and cross against a gold background, with angels in the upper corners; white border.",
    tr: {
      title: "The Deposition",
      description:
        "The Deposition, Rogier van der Weyden'in bir takipçisinin 1490 dolaylarında, ustanın bugün Madrid'deki Prado Müzesi'nde bulunan sunak resmine dayanarak yaptığı tablo. Arimatealı Yusuf ve Nikodim İsa'nın bedenini çarmıhtan mezara taşıyor; Meryem son bir kez oğlunun yüzünü kendi yüzüne yaklaştırıyor, işlemeli giysileri içindeki Mecdelli Meryem ise ağlayarak ayaklarının dibinde diz çöküyor. Ressam, Weyden gibi yüzleri, kumaşları ve nesneleri en ince ayrıntısına kadar işliyor; figürleri bir friz gibi diziyor ve altın noktalı arka planla mekânı daraltıyor.",
      tileCaption: "Rogier van der Weyden'in takipçisi · y. 1490",
      alt:
        "Altın bir arka plan önünde bir merdiven ve haçın önünde İsa'nın solgun bedenini tutan kırmızı, mavi ve beyaz giysili yas tutanları, üst köşelerde melekleri gösteren geniş yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "la-surprise-watteau",
    title: "La Surprise",
    description:
      "La Surprise is a small scene Jean-Antoine Watteau painted around 1718–1719, set in a green park at sunset. Beside an embracing couple sits Mezzetin, a stock character of the commedia dell'arte, withdrawn and melancholy as he tunes his guitar. His rose jacket and lace ruff recall Van Dyck's portraits, and the little dog at lower right is borrowed from Rubens.",
    tileCaption: "Jean-Antoine Watteau · c. 1718–1719",
    digitalPixels: { width: 5669, height: 7559 },
    alt:
      "Vertical painting of a couple embracing on a rock in a park, a seated man in a pink and yellow costume playing a guitar, a small dog in the foreground and feathery trees against a golden sky; white border.",
    tr: {
      title: "La Surprise",
      description:
        "La Surprise, Jean-Antoine Watteau'nun 1718–1719 dolaylarında yaptığı ve gün batımında yeşil bir parkta geçen küçük bir sahne. Birbirine sarılmış bir çiftin hemen yanında, aynı kayanın üstünde commedia dell'arte'nin tanıdık karakteri Mezzetin oturuyor; içine kapanık ve hüzünlü, gitarını akort ediyor. Gül rengi ceketi ve dantel yakasıyla giysisi Van Dyck'in portrelerini hatırlatıyor; sağ alttaki küçük köpek ise Rubens'ten bir alıntı.",
      tileCaption: "Jean-Antoine Watteau · y. 1718–1719",
      alt:
        "Bir parkta bir kayanın üstünde sarılan bir çifti, pembe ve sarı kostümlü, oturmuş gitar çalan bir adamı, ön planda küçük bir köpeği ve altın renkli bir gökyüzünün önünde tüy gibi ağaçları gösteren dikey tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "battle-scene-lingelbach",
    title: "Battle Scene",
    description:
      "Battle Scene, attributed to Johannes Lingelbach and dated around 1651–1652, is one of only three land battles he is known to have painted. He probably studied the battle pictures of the Dutch painter Pieter van Laer closely; the rider on the white horse at right, with feathered hat, boots and breastplate, is close to Van Laer's work. The light ochres and bright white horses are typical of Lingelbach in the early 1650s.",
    tileCaption: "Attributed to Johannes Lingelbach · c. 1651–1652",
    digitalPixels: { width: 5043, height: 3602 },
    alt:
      "Landscape painting of cavalry fighting on white and brown horses on an ochre plain, a bare tree on the left and a large pale blue sky with white clouds; white border.",
    tr: {
      title: "Battle Scene",
      description:
        "Battle Scene, Johannes Lingelbach'a atfedilen, 1651–1652 dolaylarında yapılmış ve ressamın bilinen yalnızca üç kara savaşı resminden biri olan tablo. Lingelbach büyük olasılıkla İtalyan sokak hayatını resmeden Hollandalı Pieter van Laer'in savaş resimlerini yakından incelemişti; sağdaki beyaz atlı askerin duruşu, tüylü şapkası, çizmeleri ve göğüs zırhı Van Laer'in işleriyle akraba. Açık toprak tonları ve atların parlak beyazı 1650'lerin başındaki Lingelbach resimlerine özgü; atların canlı hatları ve yerdeki şapka gibi ayrıntılar ressamın desen gücünü gösteriyor.",
      tileCaption: "Johannes Lingelbach'a atfedilir · y. 1651–1652",
      alt:
        "Toprak sarısı bir ovada beyaz ve kahverengi atlar üstünde çarpışan süvarileri, solda yapraksız bir ağacı ve beyaz bulutlu geniş, açık mavi bir gökyüzünü gösteren yatay tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "fruit-piece-van-huysum",
    title: "Fruit Piece",
    description:
      "Fruit Piece is a still life of fruit and flowers Jan van Huysum painted in 1722, probably as a pair to his Vase of Flowers. He joins the gleaming realism of seventeenth-century Dutch painting with the bright colour of the eighteenth: overripe fruit spills over the ledge, some of it taken by insects, and heavy blooms droop under their own weight. Van Huysum built his surfaces from many thin glazes and guarded the method so closely that he let no visitors into his studio.",
    tileCaption: "Jan van Huysum · 1722",
    digitalPixels: { width: 7972, height: 10630 },
    alt:
      "Vertical still life of pink and red flowers above a heap of purple and green grapes, peaches and a melon on a stone ledge, with a terracotta urn against a soft green-brown background; white border.",
    tr: {
      title: "Fruit Piece",
      description:
        "Fruit Piece, Jan van Huysum'un 1722'de yaptığı ve büyük olasılıkla Vase of Flowers'ın eşi olan bir meyve ve çiçek natürmortu. Van Huysum on yedinci yüzyıl Hollanda resminin parlak gerçekçiliğini on sekizinci yüzyılın canlı renkleriyle birleştiriyor: fazla olgunlaşmış meyveler taş çıkıntıdan taşıyor, bazıları böceklere yem oluyor, ağır çiçekler kendi ağırlıklarıyla eğiliyor. Üzümlerin yarı saydamlığını ve yaprakların gevrekliğini kat kat ince sırlarla işleyen ressam, tekniğini o kadar kıskançlıkla korurdu ki atölyesine kimseyi almazdı.",
      tileCaption: "Jan van Huysum · 1722",
      alt:
        "Yumuşak yeşil kahverengi bir arka plan önünde taş bir çıkıntıda mor ve yeşil üzüm yığını, şeftaliler ve bir kavunun üstünde pembe ve kırmızı çiçekleri ve pişmiş topraktan bir vazoyu gösteren dikey natürmort; beyaz kenarlık.",
    },
  },
  {
    slug: "vase-of-flowers-van-huysum",
    title: "Vase of Flowers",
    description:
      "Vase of Flowers is a lavish flower piece Jan van Huysum painted in 1722, a showcase of the Dutch fascination with nature. Roses, anemones, hyacinths, tulips and flowers from every season burst from a terracotta vase with an antique relief, painted from life, with butterflies, insects and drops of water among them. Since each flower could be painted only in its season, a single picture sometimes took him several years.",
    tileCaption: "Jan van Huysum · 1722",
    digitalPixels: { width: 7866, height: 10488 },
    alt:
      "Vertical painting of a tall bouquet of pink, white, red, yellow and blue flowers in a terracotta vase on a stone ledge, with a bird's nest and flowers at the base, against a soft brown background; white border.",
    tr: {
      title: "Vase of Flowers",
      description:
        "Vase of Flowers, Jan van Huysum'un 1722'de yaptığı ve Hollandalıların doğaya duyduğu merakı gösteren gösterişli bir çiçek natürmortu. Antik kabartmalı pişmiş toprak bir vazoda yılın her mevsiminden çiçekler bir arada: güller, anemonlar, sümbüller, laleler; hepsi doğadan resmedilmiş, aralarında kelebekler ve böcekler dolaşıyor, yapraklarda su damlaları parlıyor. Her çiçek ancak kendi mevsiminde resmedilebildiği için Van Huysum'un tek bir tabloyu bitirmesi bazen birkaç yıl sürerdi.",
      tileCaption: "Jan van Huysum · 1722",
      alt:
        "Yumuşak kahverengi bir arka plan önünde taş bir çıkıntıdaki pişmiş toprak bir vazoda pembe, beyaz, kırmızı, sarı ve mavi çiçeklerden oluşan uzun bir buketi, dibinde bir kuş yuvası ve çiçekleri gösteren dikey tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "flower-still-life-bosschaert",
    title: "Bloemstilleven",
    description:
      "Bloemstilleven (Flower Still Life) is a still life on copper painted in 1614 by Ambrosius Bosschaert the Elder, the first great Dutch specialist in fruit and flower painting. Flowers that never bloom in the same season share one basket, with a carnation, a white rose and a striped tulip laid in front. Bosschaert renders silky petals, rose thorns and a dragonfly's clear wings with care; the short-lived insects, like the flowers, recall how brief beauty is.",
    tileCaption: "Ambrosius Bosschaert the Elder · 1614",
    digitalPixels: { width: 8366, height: 6693 },
    alt:
      "Landscape still life of a wicker basket full of pink, white, yellow and blue flowers on a grey ledge against a dark background, with a pink carnation, a white rose, a red and yellow tulip and a butterfly in front; white border.",
    tr: {
      title: "Bloemstilleven",
      description:
        "Bloemstilleven (Flower Still Life), Hollanda'nın ilk büyük meyve ve çiçek ressamı Ambrosius Bosschaert'in 1614'te bakır üzerine yaptığı bir natürmort. Örgü bir sepette aynı mevsimde açmayan çiçekler bir arada: güller, unutmabeniler, inci çiçekleri, siklamen, menekşe, sümbül ve laleler; önde pembe bir karanfil, beyaz bir gül ve kırmızı çizgili sarı bir lale duruyor. Bosschaert yaprakların ipeksi dokusunu, gül dikenlerini ve yusufçuğun saydam kanatlarını titizlikle işliyor; çiçekler gibi kısa ömürlü böcekler güzelliğin geçiciliğini hatırlatıyor.",
      tileCaption: "Ambrosius Bosschaert · 1614",
      alt:
        "Koyu bir arka plan önünde gri bir çıkıntıda pembe, beyaz, sarı ve mavi çiçeklerle dolu hasır bir sepeti, önünde pembe bir karanfil, bir beyaz gül, kırmızı sarı bir lale ve bir kelebeği gösteren yatay natürmort; beyaz kenarlık.",
    },
  },
  {
    slug: "astronomer-by-candlelight",
    title: "Astronomer by Candlelight",
    description:
      "Astronomer by Candlelight is a small painting Gerrit Dou made in the late 1650s of an astronomer working late at night. In an arched opening he reads a treatise and measures between two points on a celestial globe, his candle the only light on his face, the book, the globe and an hourglass. Dou's chiaroscuro and his minute detail, down to the handwriting in the book, made such pictures treasured by collectors for close looking.",
    tileCaption: "Gerrit Dou · late 1650s",
    digitalPixels: { width: 5315, height: 7972 },
    alt:
      "Vertical painting of a man lit by a candle in a dark arched window, reading a large open book beside a globe, an hourglass and a glass flask, with the rest of the room in deep shadow; white border.",
    tr: {
      title: "Astronomer by Candlelight",
      description:
        "Astronomer by Candlelight, Gerrit Dou'nun 1650'lerin sonunda yaptığı ve gece geç saatte çalışan bir astronomu gösteren küçük bir tablo. Kemerli, pencereye benzer bir açıklıkta astronom bir gökbilim kitabını okuyor ve bir gök küresi üzerinde iki nokta arasını ölçüyor; elindeki mum yüzünü, kitabı, küreyi, su dolu kabı ve kum saatini aydınlatan tek ışık. Barok dönemin sevilen ışık-gölge tekniği chiaroscuroyu ustalıkla kullanan Dou kitaptaki el yazısına kadar her ayrıntıyı işler; koleksiyoncular bu küçük resimleri yakından incelemek için özel odalarında saklardı.",
      tileCaption: "Gerrit Dou · 1650'lerin sonu",
      alt:
        "Karanlık, kemerli bir pencerede bir mumun ışığıyla aydınlanan, bir küre, bir kum saati ve cam bir şişenin yanında büyük, açık bir kitap okuyan bir adamı, odanın geri kalanı koyu gölgede gösteren dikey tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "the-fountain-of-love-fragonard",
    title: "The Fountain of Love",
    description:
      "The Fountain of Love is a painting Jean-Honoré Fragonard made around 1785 of the fountain at the heart of the Garden of Love, an allegory reaching back to classical and medieval poetry. In a green forest a young man and woman rush to the edge of the basin, where putti play in the spray and one offers them a cup of its water. Where the 1700s had turned the subject into couples in modern dress in a garden, Fragonard took it back to its classical roots and wrapped the figures in a soft, misty air.",
    tileCaption: "Jean-Honoré Fragonard · c. 1785",
    digitalPixels: { width: 7244, height: 9055 },
    alt:
      "Vertical painting of a young woman in a pale flowing dress and a young man leaning towards a misty fountain where small winged children hold out a cup, set in a dark green wood; white border.",
    tr: {
      title: "The Fountain of Love",
      description:
        "The Fountain of Love, Jean-Honoré Fragonard'ın 1785 dolaylarında yaptığı ve Antik Çağ ile Orta Çağ şiirine uzanan Aşk Bahçesi alegorisinin merkezindeki çeşmeyi konu alan tablo. Yemyeşil bir ormanda genç bir kadın ve erkek havuzun kenarına koşuyor; suda ve köpüklerde oynayan meleklerden biri onlara çeşmenin suyundan dolu bir kâse uzatıyor. 1700'lerde bu konu çoğu zaman bahçede çağdaş giysili çiftlerle bir tür sahnesine dönüşmüştü; Fragonard ise alegoriyi klasik kökenine döndürüyor ve figürleri buğulu, yumuşak bir atmosferle sarıyor.",
      tileCaption: "Jean-Honoré Fragonard · y. 1785",
      alt:
        "Koyu yeşil bir koruda, küçük kanatlı çocukların bir kupa uzattığı sisli bir çeşmeye doğru eğilen, uçuşan açık renk elbiseli genç bir kadını ve genç bir erkeği gösteren dikey tablo; beyaz kenarlık.",
    },
  },
  {
    slug: "street-scene-vrel",
    title: "Street Scene",
    description:
      "Street Scene is a painting Jacobus Vrel made around 1654–1662 of everyday life on a town street. Tall brick houses with shops crowd out the sky while people stop to talk on the cobbles. Untrained in the manner of his day, Vrel used no perspective and his figures cast no shadows, which gives his scenes a plain, quiet intimacy; the critic Thoré-Bürger, who rediscovered Vermeer, once owned this panel and believed it was by Vermeer.",
    tileCaption: "Jacobus Vrel · c. 1654–1662",
    digitalPixels: { width: 8504, height: 10630 },
    alt:
      "Vertical painting of a narrow cobbled street between tall brown brick houses with shuttered windows and awnings, a few small figures talking in the middle and a strip of blue sky at the top; white border.",
    tr: {
      title: "Street Scene",
      description:
        "Street Scene, Jacobus Vrel'in 1654–1662 dolaylarında yaptığı ve bir kasaba sokağındaki gündelik hayatı gösteren tablo. Dükkânlı yüksek tuğla evler göğü daraltıyor, arnavut kaldırımlı sokakta insanlar sohbete vakit buluyor. Dönemin yaygın üslubunda eğitim almamış Vrel perspektif kullanmaz, figürleri gölge düşürmez; bu yalın üslup sahneye içten bir yakınlık katıyor. Tablo bir zamanlar Vermeer'i 1800'lerde yeniden keşfeden eleştirmen Thoré-Bürger'e aitti; o da resmin Vermeer'in elinden çıktığına inanıyordu.",
      tileCaption: "Jacobus Vrel · y. 1654–1662",
      alt:
        "Kepenkli pencereleri ve tenteleri olan yüksek, kahverengi tuğla evlerin arasında dar, arnavut kaldırımlı bir sokağı, ortada sohbet eden birkaç küçük figürü ve üstte bir şerit mavi gökyüzünü gösteren dikey tablo; beyaz kenarlık.",
    },
  },
];

// Dominant-colour tags per poster, keyed by slug — drives the /posters colour
// filter. Hand-judged from each sheet's palette (2–4 dominant colours, listed
// most prominent first). Keep an entry for every slug above; a missing slug
// resolves to an empty list and the poster only ever shows under "All".
const POSTER_COLORS: Record<string, PosterColor[]> = {
  "winter-people": ["white", "neutral"],
  "summer-people": ["blue"],
  "vintage-pool-day": ["blue", "green"],
  "anatomy-of-a-fall": ["white", "blue"],
  "brubeck-and-basie": ["white", "black"],
  "chicago-jazz-festival": ["red", "blue", "orange", "black"],
  climax: ["black", "red", "orange"],
  "fukushima-mon-amour": ["red", "white"],
  gloria: ["black", "white"],
  "joan-miro-granollers": ["neutral", "red"],
  "jules-and-jim": ["green", "black", "orange"],
  lavventura: ["blue", "white"],
  "london-is-the-place-for-me": ["white", "blue"],
  "london-olympics": ["orange", "white"],
  "madrid-1982": ["yellow", "black"],
  "max-bill": ["white", "yellow"],
  melancholia: ["green", "white"],
  "montreux-jazz-1983": ["yellow", "pink", "green"],
  "montreux-jazz-festival-10th": ["yellow", "black"],
  "new-york-book-country": ["yellow", "white"],
  "now-is-now": ["yellow", "white"],
  parasite: ["green", "black"],
  "punch-drunk-love": ["blue", "pink", "red"],
  "killing-of-a-sacred-deer": ["blue", "red"],
  "killing-of-a-sacred-deer-alt": ["black", "white"],
  "tragedy-of-macbeth": ["black", "white"],
  "tokyo-film-festival-26th": ["red", "white"],
  "womens-day-march-1975": ["red", "black"],
  "zorba-the-greek": ["black", "white"],
  "hot-dog-spot-london": ["white", "red"],
  "city-on-the-move": ["neutral", "orange", "yellow"],
  "colorful-energy": ["black", "red", "blue", "yellow"],
  equality: ["white", "red", "blue", "yellow"],
  "how-long-is-now": ["black", "white"],
  "sketch-of-manhattan": ["black", "white"],
  "tennis-match-by-the-sea": ["orange", "green"],
  "lure-of-the-underground": ["red", "white"],
  "wait-in-the-tube": ["neutral", "black", "red"],
  "bauhaus-single-eye": ["neutral", "red", "blue"],
  fun: ["neutral", "black", "orange"],
  "happiness-belly-laughing": ["red", "pink"],
  "oh-maria-maria": ["white", "red", "black"],
  "temple-music-festival-1975": ["orange", "yellow", "green"],
  "jour-de-fete": ["blue", "red", "yellow"],
  "basquiat-brainstorming": ["white", "black"],
  "basquiat-drawing": ["white", "black", "neutral"],
  "less-talking-more-kissing": ["white", "red"],
  "bauhaus-alternative": ["black", "white", "red", "blue", "yellow"],
  "amsterdam": ["blue", "red", "pink", "white"],
  "aperol-spritz": ["orange", "pink", "blue"],
  "bauhaus-sketch": ["red", "black", "yellow", "neutral"],
  "cafe-terrace-at-night": ["blue", "yellow", "orange"],
  "crack-is-wack": ["red", "orange", "black"],
  "crack-is-wack-white": ["white", "red", "black"],
  "daily-problems": ["white", "pink", "black"],
  "decadent-young-woman": ["green", "black"],
  "floresta-donut": ["white", "pink", "orange"],
  "food-and-wine": ["neutral", "blue", "red"],
  "girl-with-a-pearl-earring": ["black", "blue", "yellow"],
  "ground-swell": ["blue", "white"],
  "portrait-of-a-chair": ["red", "yellow", "blue"],
  "basquiat-street-art": ["pink", "black", "neutral"],
  "white-rabbit": ["pink", "red", "white"],
  "joan-miro-1949": ["neutral", "black", "orange", "yellow"],
  "joan-miro-1966": ["red", "white", "black"],
  "keith-haring-tony-shafrazi": ["red", "black", "white"],
  "lighthouse-hill": ["blue", "green", "white"],
  "love-wins": ["red", "white", "black"],
  "mad-men": ["purple", "green", "yellow", "red"],
  "montreal-1976": ["red", "green", "blue", "yellow"],
  "negroni": ["green", "red", "orange"],
  "bauhaus-riot": ["orange", "green", "blue", "black"],
  "pan-am-london": ["blue", "red", "yellow"],
  "sunlight-in-a-cafeteria": ["neutral", "green", "blue"],
  "mew-yorker": ["orange", "red", "black"],
  "military-philosophers": ["orange", "pink", "yellow", "black"],
  "new-yorker-coffee-break": ["white", "black"],
  "paris-review": ["red", "white", "yellow", "black"],
  "the-scream": ["orange", "blue", "red"],
  "tour-de-france-2023": ["yellow", "blue", "green", "purple"],
  "vintage-paella": ["blue", "neutral", "orange"],
  "whiplash": ["pink", "black", "red"],
  "art-will-live-on": ["white", "blue", "black"],
  "coffee-addicts": ["white", "black"],
  "coffee-club": ["pink", "blue", "orange"],
  "turkish-coffee": ["blue", "white"],
  "feed-me-negroni": ["white", "black", "red"],
  "home-is-where-the-heart-is": ["white", "blue", "yellow"],
  "hot-and-fresh-coffee": ["blue", "white", "black"],
  "pizza-menu": ["white", "red", "black"],
  "real-friends-bring-wine": ["white", "blue", "red"],
  "new-yorker-july-2019": ["blue", "green", "orange"],
  "wake-up-and-smell-the-coffee": ["white", "pink", "blue"],
  "a-channel-is-born": ["blue", "purple", "white"],
  "a-palm-beach": ["blue", "pink", "white"],
  "abigail-currier": ["white", "pink", "green"],
  "absolut-creative": ["green", "yellow", "pink"],
  "absolut-haring": ["yellow", "orange", "white"],
  "the-age-of-innocence": ["green", "white", "red"],
  "alice-in-wonderland": ["red", "blue", "yellow"],
  "american-gothic": ["blue", "neutral"],
  "william-morris-apple": ["orange", "pink", "white"],
  "arctic-monkeys-istanbul-2022": ["orange", "neutral", "black"],
  "arctic-monkeys-2022-tour": ["white", "black", "red"],
  "bauhaus-1919-circles": ["orange", "red", "white"],
  "bauhaus-1919-dots": ["black", "neutral", "orange"],
  "bauhaus-exhibition-1923-blocks": ["red", "yellow", "blue", "black"],
  "bauhaus-archiv-vom-bauhaus": ["black", "yellow", "pink"],
  "bauhaus-ausstellung-stripes": ["orange", "blue", "white"],
  "bauhaus-ausstellung-weimar-1923": ["black", "white"],
  "bauhaus-archiv-bestande": ["neutral", "black", "blue"],
  "bauhaus-double-eye": ["yellow", "blue", "red"],
  "bauhaus-1923-triangle": ["orange", "pink", "black"],
  "bauhaus-geometric-orange": ["orange", "neutral"],
  "bauhaus-juli-1923": ["orange", "blue", "pink"],
  "bauhaus-1919-teal-orange": ["blue", "orange", "black"],
  "bauhaus-three-circles": ["orange", "yellow", "neutral"],
  "beach-at-cabasson": ["blue", "orange", "white"],
  "bicycle-road-maps": ["red", "white", "black"],
  "bitter-campari": ["black", "orange", "red"],
  "blackwells-island": ["blue", "white", "neutral"],
  "blue-nude-ii": ["blue", "white"],
  "the-boating-party": ["blue", "yellow", "green"],
  "boating-manet": ["blue", "white", "neutral"],
  "bonjour-paris": ["white", "blue"],
  "brightest-london": ["orange", "blue", "yellow", "black"],
  "cabinet-of-dr-caligari": ["white", "black", "green"],
  "cannes-2017": ["red", "orange", "black"],
  "cannes-2021": ["white", "black", "neutral"],
  "cannes-2022": ["blue", "white"],
  "cannes-2023": ["black", "white"],
  "carnation-lily-lily-rose": ["green", "white", "orange"],
  "carol-2015": ["black", "red"],
  "casablanca": ["yellow", "red", "orange"],
  "examples-of-chinese-ornament": ["blue", "red", "green"],
  "chop-suey-hopper": ["blue", "green", "orange"],
  "cin-cin": ["red", "white", "black"],
  "city-and-suburban-architecture": ["orange", "white", "neutral"],
  "cafe-pour-le-petit-dejeuner": ["white", "blue", "black"],
  "coffee-oclock": ["white", "black"],
  "crack-down-haring": ["yellow", "orange", "blue"],
  "croissant-sil-vous-plait-blue": ["blue", "black", "neutral"],
  "un-croissant-sil-vous-plait-orange": ["white", "blue", "orange"],
  "diego-maradona-2019": ["black", "blue", "yellow"],
  "dish-of-iced-summer-fruit": ["neutral", "green", "orange"],
  "one-sutton-place-1921": ["white", "orange", "green"],
  "early-sunday-morning": ["red", "green", "blue"],
  "enjoy-summer-more-read-books": ["neutral", "orange", "blue"],
  "enlevo-de-miss-europa": ["green", "white", "pink"],
  "entrance-of-the-river-signac": ["blue", "orange", "green"],
  "european-architecture-1894": ["neutral", "black", "white"],
  "farmhouse-in-provence": ["yellow", "green", "blue"],
  "fine-wind-clear-morning": ["red", "blue", "green"],
  "fleabag-blue": ["blue", "black", "pink"],
  "fleabag-pink": ["pink", "black", "green"],
  "fruit-ding-fuzhi": ["yellow", "orange", "white"],
  "william-morris-fruit": ["green", "orange", "yellow"],
  "job-cigarette-papers": ["yellow", "red", "white"],
  "goten-yama-hill": ["blue", "pink", "green"],
  "grace-kelly-warhol": ["yellow", "black", "blue"],
  "great-wave-off-kanagawa": ["blue", "white", "neutral"],
  "grey-gardens": ["neutral", "orange", "white"],
  "gustav-klimt-basel-1926": ["white", "blue", "red", "green"],
  "view-of-the-golden-horn-preziosi": ["blue", "orange", "white"],
  "matisse-nu-se-reposant": ["orange", "neutral", "black"],
  "hunters-in-the-snow": ["white", "green"],
  "in-a-roman-osteria": ["black", "white", "red"],
  "in-the-garden-homer": ["red", "green", "white"],
  "ingrid-bergman-the-nun-warhol": ["black", "yellow", "orange"],
  "ingrid-bergman-herself-warhol": ["blue", "orange", "white"],
  "ingrid-bergman-with-hat-warhol": ["blue", "pink", "red"],
  "interior-with-etruscan-vase": ["green", "orange", "black"],
  "jazz-jamboree-1972": ["white", "red", "yellow", "purple"],
  "miro-galerie-maeght-colour": ["red", "blue", "yellow"],
  "kajikazawa-in-kai-province": ["blue", "white", "green"],
  "keith-haring-83-tokyo": ["white", "black", "red"],
  "killing-of-a-chinese-bookie": ["white", "black", "red"],
  "the-kiss-hayez": ["blue", "red"],
  "kleine-welten-v": ["neutral", "red", "yellow", "black"],
  "lady-with-an-ermine": ["black", "blue"],
  "langlois-bridge-at-arles": ["blue", "yellow", "green"],
  "the-lantern-bearers": ["yellow", "blue"],
  "less-is-more": ["white", "black", "red"],
  "cocos-weddelliana": ["green", "white"],
  "the-little-street-vermeer": ["red", "white", "blue"],
  "the-lobster": ["white", "black"],
  "long-tailed-african-roller": ["blue", "white"],
  "love-of-winter-bellows": ["white", "blue", "green"],
  "lovemaking-schiele": ["neutral", "orange", "green"],
  "lychees-ding-fuzhi": ["red", "white", "neutral"],
  "madame-de-pompadour-matisse": ["red", "pink", "blue"],
  "man-and-woman-sending-letter": ["blue", "yellow", "orange"],
  "man-riding-bicycle-penfield": ["yellow", "orange", "green"],
  "matisse-the-heart": ["red", "neutral"],
  "matisse-berggruen-1953": ["white", "black", "pink"],
  "matisse-jazz-1947": ["blue", "white", "black"],
  "metropolitan-for-july": ["white", "red"],
  "miles-davis-quintet-1967": ["blue", "red", "black"],
  "miles-davis-master-of-jazz": ["yellow", "red", "black", "green"],
  "miro-paris-1958": ["red", "blue", "white"],
  "miro-tokyo-1966": ["neutral", "orange", "red", "pink"],
  "montreux-jazz-festival-2022": ["blue", "red", "purple"],
  "new-york-fly-twa": ["orange", "purple", "blue"],
  "nighthawks": ["green", "blue", "yellow"],
  "nina-simone-apollo-theatre": ["yellow", "pink", "black"],
  "a-nymph-surprised": ["white", "neutral", "black"],
  "the-harvesters-bruegel": ["yellow", "green"],
  "pink-flamingo-audubon": ["pink", "white"],
  "playtime-tati": ["white", "green", "black"],
  "point-breeze-bonaparte": ["orange", "green"],
  "portrait-of-a-young-woman-botticelli": ["black", "orange", "white"],
  "portrait-of-a-young-woman-rembrandt": ["black", "white", "neutral"],
  "portrait-of-johanna-staude": ["orange", "blue", "black"],
  "portrait-of-joseph-roulin": ["green", "blue", "orange"],
  "portrait-of-auguste-rodin": ["neutral", "white"],
  "radiohead-kid-a-mnesia-volcano": ["white", "black", "red"],
  "radiohead-kid-a-mnesia-bunker": ["white", "black", "red"],
  "radiohead-kid-a-mnesia-portraits": ["white", "red", "black"],
  "raging-bull": ["white", "black", "red"],
  "the-railway-manet": ["blue", "white", "black"],
  "reclining-nude-lichtenstein": ["yellow", "black", "neutral"],
  "roses-van-gogh": ["orange", "white", "blue"],
  "round-yellow-fruit": ["green", "yellow", "white"],
  "rustem-pasha-mosque-gerome": ["blue", "white", "orange"],
  "schieles-wife-with-nephew": ["yellow", "white"],
  "seated-couple-schiele": ["neutral", "yellow", "white"],
  "sehzade-mosque-laleli": ["white", "blue", "neutral"],
  "van-gogh-self-portrait-1887": ["neutral", "blue", "orange", "black"],
  "hantai-fondation-maeght": ["red", "white", "black"],
  "la-chaine-simpson": ["yellow", "blue", "red"],
  "southend-on-sea": ["green", "blue", "white"],
  "olympus-mons-mars": ["red", "blue", "orange"],
  "sporting-watch": ["white", "yellow", "black"],
  "stag-at-sharkeys": ["black", "white"],
  "the-starry-night": ["blue", "yellow", "black"],
  "still-life-with-flowers-bosschaert": ["black", "orange", "yellow"],
  "street-in-roros-in-winter": ["white", "red", "yellow"],
  "the-cannon-shot": ["neutral", "blue"],
  "the-french-dispatch": ["red", "black", "yellow"],
  "new-yorker-january-2020": ["blue", "red", "black"],
  "new-yorker-june-2014": ["white", "yellow", "blue"],
  "new-yorker-november-2015": ["blue", "neutral", "red"],
  "thirty-hour-clock": ["white", "orange"],
  "thunderstorm-beneath-the-summit": ["red", "blue", "white"],
  "to-new-orleans-braniff": ["neutral", "pink", "blue", "red"],
  "tokyo-1964-kamekura": ["white", "red"],
  "tour-de-france-london-2014": ["white", "red", "green"],
  "tour-de-france-2022": ["yellow", "blue", "black"],
  "trappist-1e-travel": ["blue", "red", "purple"],
  "the-tricolor-balloon": ["neutral", "red", "blue"],
  "two-girls-on-a-lawn": ["green", "white", "black"],
  "two-women-embracing-schiele": ["neutral", "orange", "green"],
  "valley-with-fir-cross": ["yellow", "blue", "green"],
  "vase-of-flowers-de-heem": ["black", "pink", "white"],
  "vase-with-pink-roses": ["green", "white", "pink"],
  "vase-with-twelve-sunflowers": ["yellow", "blue", "orange"],
  "venice-cross-1903": ["blue", "white", "pink"],
  "view-from-the-artists-window": ["black", "white", "pink"],
  "vintage-tapas": ["neutral", "red", "orange"],
  "women-with-a-dog-bonnard": ["blue", "yellow", "orange"],
  "yatsuo-no-tsubaki": ["white", "black", "red"],
  "yeni-cami-and-port-of-istanbul": ["neutral", "orange"],
  "bleachery-at-scheveningen": ["green", "neutral", "white"],
  "landscape-with-a-nymph-and-satyr": ["green", "blue", "neutral"],
  "musical-group-on-a-balcony": ["blue", "red", "yellow"],
  "still-life-with-assorted-fruit": ["white", "red", "green"],
  "wooded-landscape-hobbema": ["green", "blue", "neutral"],
  "moses-and-aaron-breenbergh": ["neutral", "blue", "orange"],
  "holy-family-gerard-david": ["blue", "red", "neutral"],
  "irises-van-gogh": ["blue", "green", "purple"],
  "view-of-paris-from-the-pont-neuf": ["blue", "neutral", "white"],
  "the-country-dance": ["green", "neutral", "blue"],
  "christ-in-glory-batoni": ["orange", "red", "neutral"],
  "landscape-with-a-calm": ["green", "blue", "neutral"],
  "demolition-of-the-chateau-of-meudon": ["blue", "neutral", "orange"],
  "dido-and-aeneas-verkolye": ["black", "blue", "red"],
  "the-deposition": ["red", "blue", "orange"],
  "la-surprise-watteau": ["green", "orange", "neutral"],
  "battle-scene-lingelbach": ["blue", "orange", "white"],
  "fruit-piece-van-huysum": ["pink", "red", "green"],
  "vase-of-flowers-van-huysum": ["pink", "red", "neutral"],
  "flower-still-life-bosschaert": ["black", "pink", "yellow"],
  "astronomer-by-candlelight": ["black", "orange", "neutral"],
  "the-fountain-of-love-fragonard": ["green", "neutral", "black"],
  "street-scene-vrel": ["orange", "neutral", "blue"],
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
  "london-is-the-place-for-me": "culture",
  "london-olympics": "sports",
  "madrid-1982": "sports",
  "max-bill": "abstract-art",
  melancholia: "film-posters",
  "montreux-jazz-1983": "music",
  "montreux-jazz-festival-10th": "music",
  "new-york-book-country": "pop-art",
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
  "basquiat-brainstorming": "pop-art",
  "basquiat-drawing": "pop-art",
  "less-talking-more-kissing": "typography",
  "bauhaus-alternative": "abstract-art",
  "amsterdam": "cities-travel",
  "aperol-spritz": "food-drink",
  "bauhaus-sketch": "abstract-art",
  "cafe-terrace-at-night": "famous-paintings",
  "crack-is-wack": "pop-art",
  "crack-is-wack-white": "pop-art",
  "daily-problems": "illustration",
  "decadent-young-woman": "famous-paintings",
  "floresta-donut": "food-drink",
  "food-and-wine": "food-drink",
  "girl-with-a-pearl-earring": "famous-paintings",
  "ground-swell": "famous-paintings",
  "portrait-of-a-chair": "abstract-art",
  "basquiat-street-art": "pop-art",
  "white-rabbit": "illustration",
  "joan-miro-1949": "abstract-art",
  "joan-miro-1966": "abstract-art",
  "keith-haring-tony-shafrazi": "pop-art",
  "lighthouse-hill": "famous-paintings",
  "love-wins": "typography",
  "mad-men": "film-posters",
  "montreal-1976": "sports",
  "negroni": "food-drink",
  "bauhaus-riot": "abstract-art",
  "pan-am-london": "cities-travel",
  "sunlight-in-a-cafeteria": "famous-paintings",
  "mew-yorker": "illustration",
  "military-philosophers": "illustration",
  "new-yorker-coffee-break": "illustration",
  "paris-review": "pop-art",
  "the-scream": "famous-paintings",
  "tour-de-france-2023": "sports",
  "vintage-paella": "food-drink",
  "whiplash": "film-posters",
  "art-will-live-on": "typography",
  "coffee-addicts": "food-drink",
  "coffee-club": "food-drink",
  "turkish-coffee": "food-drink",
  "feed-me-negroni": "food-drink",
  "home-is-where-the-heart-is": "typography",
  "hot-and-fresh-coffee": "food-drink",
  "pizza-menu": "food-drink",
  "real-friends-bring-wine": "food-drink",
  "new-yorker-july-2019": "illustration",
  "wake-up-and-smell-the-coffee": "food-drink",
  "a-channel-is-born": "vintage-ads",
  "a-palm-beach": "illustration",
  "abigail-currier": "famous-paintings",
  "absolut-creative": "food-drink",
  "absolut-haring": "pop-art",
  "the-age-of-innocence": "film-posters",
  "alice-in-wonderland": "film-posters",
  "american-gothic": "famous-paintings",
  "william-morris-apple": "botanical-nature",
  "arctic-monkeys-istanbul-2022": "music",
  "arctic-monkeys-2022-tour": "music",
  "bauhaus-1919-circles": "abstract-art",
  "bauhaus-1919-dots": "abstract-art",
  "bauhaus-exhibition-1923-blocks": "abstract-art",
  "bauhaus-archiv-vom-bauhaus": "abstract-art",
  "bauhaus-ausstellung-stripes": "abstract-art",
  "bauhaus-ausstellung-weimar-1923": "abstract-art",
  "bauhaus-archiv-bestande": "abstract-art",
  "bauhaus-double-eye": "abstract-art",
  "bauhaus-1923-triangle": "abstract-art",
  "bauhaus-geometric-orange": "abstract-art",
  "bauhaus-juli-1923": "abstract-art",
  "bauhaus-1919-teal-orange": "abstract-art",
  "bauhaus-three-circles": "abstract-art",
  "beach-at-cabasson": "famous-paintings",
  "bicycle-road-maps": "vintage-ads",
  "bitter-campari": "vintage-ads",
  "blackwells-island": "famous-paintings",
  "blue-nude-ii": "famous-paintings",
  "the-boating-party": "famous-paintings",
  "boating-manet": "famous-paintings",
  "bonjour-paris": "food-drink",
  "brightest-london": "cities-travel",
  "cabinet-of-dr-caligari": "film-posters",
  "cannes-2017": "film-posters",
  "cannes-2021": "film-posters",
  "cannes-2022": "film-posters",
  "cannes-2023": "film-posters",
  "carnation-lily-lily-rose": "famous-paintings",
  "carol-2015": "film-posters",
  "casablanca": "film-posters",
  "examples-of-chinese-ornament": "abstract-art",
  "chop-suey-hopper": "famous-paintings",
  "cin-cin": "food-drink",
  "city-and-suburban-architecture": "cities-travel",
  "cafe-pour-le-petit-dejeuner": "food-drink",
  "coffee-oclock": "food-drink",
  "crack-down-haring": "pop-art",
  "croissant-sil-vous-plait-blue": "food-drink",
  "un-croissant-sil-vous-plait-orange": "food-drink",
  "diego-maradona-2019": "film-posters",
  "dish-of-iced-summer-fruit": "famous-paintings",
  "one-sutton-place-1921": "cities-travel",
  "early-sunday-morning": "famous-paintings",
  "enjoy-summer-more-read-books": "vintage-ads",
  "enlevo-de-miss-europa": "illustration",
  "entrance-of-the-river-signac": "famous-paintings",
  "european-architecture-1894": "cities-travel",
  "farmhouse-in-provence": "famous-paintings",
  "fine-wind-clear-morning": "famous-paintings",
  "fleabag-blue": "film-posters",
  "fleabag-pink": "film-posters",
  "fruit-ding-fuzhi": "famous-paintings",
  "william-morris-fruit": "botanical-nature",
  "job-cigarette-papers": "vintage-ads",
  "goten-yama-hill": "famous-paintings",
  "grace-kelly-warhol": "pop-art",
  "great-wave-off-kanagawa": "famous-paintings",
  "grey-gardens": "film-posters",
  "gustav-klimt-basel-1926": "famous-paintings",
  "view-of-the-golden-horn-preziosi": "famous-paintings",
  "matisse-nu-se-reposant": "famous-paintings",
  "hunters-in-the-snow": "famous-paintings",
  "in-a-roman-osteria": "famous-paintings",
  "in-the-garden-homer": "famous-paintings",
  "ingrid-bergman-the-nun-warhol": "pop-art",
  "ingrid-bergman-herself-warhol": "pop-art",
  "ingrid-bergman-with-hat-warhol": "pop-art",
  "interior-with-etruscan-vase": "famous-paintings",
  "jazz-jamboree-1972": "music",
  "miro-galerie-maeght-colour": "abstract-art",
  "kajikazawa-in-kai-province": "famous-paintings",
  "keith-haring-83-tokyo": "pop-art",
  "killing-of-a-chinese-bookie": "film-posters",
  "the-kiss-hayez": "famous-paintings",
  "kleine-welten-v": "abstract-art",
  "lady-with-an-ermine": "famous-paintings",
  "langlois-bridge-at-arles": "famous-paintings",
  "the-lantern-bearers": "famous-paintings",
  "less-is-more": "typography",
  "cocos-weddelliana": "botanical-nature",
  "the-little-street-vermeer": "famous-paintings",
  "the-lobster": "film-posters",
  "long-tailed-african-roller": "botanical-nature",
  "love-of-winter-bellows": "famous-paintings",
  "lovemaking-schiele": "famous-paintings",
  "lychees-ding-fuzhi": "famous-paintings",
  "madame-de-pompadour-matisse": "famous-paintings",
  "man-and-woman-sending-letter": "vintage-ads",
  "man-riding-bicycle-penfield": "vintage-ads",
  "matisse-the-heart": "famous-paintings",
  "matisse-berggruen-1953": "famous-paintings",
  "matisse-jazz-1947": "famous-paintings",
  "metropolitan-for-july": "vintage-ads",
  "miles-davis-quintet-1967": "music",
  "miles-davis-master-of-jazz": "music",
  "miro-paris-1958": "abstract-art",
  "miro-tokyo-1966": "abstract-art",
  "montreux-jazz-festival-2022": "music",
  "new-york-fly-twa": "cities-travel",
  "nighthawks": "famous-paintings",
  "nina-simone-apollo-theatre": "music",
  "a-nymph-surprised": "illustration",
  "the-harvesters-bruegel": "famous-paintings",
  "pink-flamingo-audubon": "botanical-nature",
  "playtime-tati": "film-posters",
  "point-breeze-bonaparte": "famous-paintings",
  "portrait-of-a-young-woman-botticelli": "famous-paintings",
  "portrait-of-a-young-woman-rembrandt": "famous-paintings",
  "portrait-of-johanna-staude": "famous-paintings",
  "portrait-of-joseph-roulin": "famous-paintings",
  "portrait-of-auguste-rodin": "famous-paintings",
  "radiohead-kid-a-mnesia-volcano": "music",
  "radiohead-kid-a-mnesia-bunker": "music",
  "radiohead-kid-a-mnesia-portraits": "music",
  "raging-bull": "film-posters",
  "the-railway-manet": "famous-paintings",
  "reclining-nude-lichtenstein": "pop-art",
  "roses-van-gogh": "famous-paintings",
  "round-yellow-fruit": "botanical-nature",
  "rustem-pasha-mosque-gerome": "famous-paintings",
  "schieles-wife-with-nephew": "famous-paintings",
  "seated-couple-schiele": "famous-paintings",
  "sehzade-mosque-laleli": "famous-paintings",
  "van-gogh-self-portrait-1887": "famous-paintings",
  "hantai-fondation-maeght": "abstract-art",
  "la-chaine-simpson": "vintage-ads",
  "southend-on-sea": "cities-travel",
  "olympus-mons-mars": "cities-travel",
  "sporting-watch": "illustration",
  "stag-at-sharkeys": "famous-paintings",
  "the-starry-night": "famous-paintings",
  "still-life-with-flowers-bosschaert": "famous-paintings",
  "street-in-roros-in-winter": "famous-paintings",
  "the-cannon-shot": "famous-paintings",
  "the-french-dispatch": "film-posters",
  "new-yorker-january-2020": "illustration",
  "new-yorker-june-2014": "illustration",
  "new-yorker-november-2015": "illustration",
  "thirty-hour-clock": "illustration",
  "thunderstorm-beneath-the-summit": "famous-paintings",
  "to-new-orleans-braniff": "cities-travel",
  "tokyo-1964-kamekura": "sports",
  "tour-de-france-london-2014": "sports",
  "tour-de-france-2022": "sports",
  "trappist-1e-travel": "cities-travel",
  "the-tricolor-balloon": "illustration",
  "two-girls-on-a-lawn": "famous-paintings",
  "two-women-embracing-schiele": "famous-paintings",
  "valley-with-fir-cross": "famous-paintings",
  "vase-of-flowers-de-heem": "famous-paintings",
  "vase-with-pink-roses": "famous-paintings",
  "vase-with-twelve-sunflowers": "famous-paintings",
  "venice-cross-1903": "famous-paintings",
  "view-from-the-artists-window": "famous-paintings",
  "vintage-tapas": "food-drink",
  "women-with-a-dog-bonnard": "famous-paintings",
  "yatsuo-no-tsubaki": "botanical-nature",
  "yeni-cami-and-port-of-istanbul": "famous-paintings",
  "bleachery-at-scheveningen": "famous-paintings",
  "landscape-with-a-nymph-and-satyr": "famous-paintings",
  "musical-group-on-a-balcony": "famous-paintings",
  "still-life-with-assorted-fruit": "famous-paintings",
  "wooded-landscape-hobbema": "famous-paintings",
  "moses-and-aaron-breenbergh": "famous-paintings",
  "holy-family-gerard-david": "famous-paintings",
  "irises-van-gogh": "famous-paintings",
  "view-of-paris-from-the-pont-neuf": "famous-paintings",
  "the-country-dance": "famous-paintings",
  "christ-in-glory-batoni": "famous-paintings",
  "landscape-with-a-calm": "famous-paintings",
  "demolition-of-the-chateau-of-meudon": "famous-paintings",
  "dido-and-aeneas-verkolye": "famous-paintings",
  "the-deposition": "famous-paintings",
  "la-surprise-watteau": "famous-paintings",
  "battle-scene-lingelbach": "famous-paintings",
  "fruit-piece-van-huysum": "famous-paintings",
  "vase-of-flowers-van-huysum": "famous-paintings",
  "flower-still-life-bosschaert": "famous-paintings",
  "astronomer-by-candlelight": "famous-paintings",
  "the-fountain-of-love-fragonard": "famous-paintings",
  "street-scene-vrel": "famous-paintings",
};

// Resolved catalog — print sizes from posterPrintSizes.ts, colours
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
    sizes: printSizes(p.slug, p.digitalPixels),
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
  red: "#E8302A",
  orange: "#F5801E",
  yellow: "#FFD21F",
  green: "#1F9D45",
  blue: "#1F3BE6",
  purple: "#7A1FBF",
  pink: "#FF9EC4",
  white: "#FFFFFF",
  neutral: "#F1E6CC",
  black: "#111111",
};

// Turkish URL value per colour bucket: /posters?renk=kirmizi opens the listing
// filtered to that colour (several values comma-separated).
export const POSTER_COLOR_SLUG: Record<PosterColor, string> = {
  red: "kirmizi",
  orange: "turuncu",
  yellow: "sari",
  green: "yesil",
  blue: "mavi",
  purple: "mor",
  pink: "pembe",
  white: "beyaz",
  neutral: "krem",
  black: "siyah",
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
  "pop-art",
  "illustration",
  "food-drink",
  "vintage-ads",
  "famous-paintings",
  "botanical-nature",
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
/** Alt text of a poster's image by slug (Turkish); "" for an unknown slug. */
export function posterAlt(slug: string): string {
  const poster = getPoster(slug);
  return poster ? localizedPoster(poster, "tr").alt : "";
}

/** Alt text for a poster image path (/posters/{slug}/hero.jpg …); "" for any other file. */
export function posterAltOfPath(file: string): string {
  const slug = posterSlugOfPath(file);
  return slug ? posterAlt(slug) : "";
}

export function localizedPoster(poster: Poster, locale: Locale): PosterText {
  if (locale === "tr") {
    const title = poster.tr.title || poster.title;
    const description = poster.tr.description || poster.description;
    const alt = poster.tr.alt || poster.alt;
    const knownAs = POSTER_TR_NAME[poster.slug];
    return {
      title,
      description: knownAs ? describeWithName(description, title, knownAs) : description,
      tileCaption: poster.tr.tileCaption || poster.tileCaption,
      // "Yıldızlı Gece (De sterrennacht). …" so image search has both names.
      alt: knownAs ? `${knownAs} (${title}). ${alt}` : alt,
      knownAs,
    };
  }
  return {
    title: poster.title,
    description: poster.description,
    tileCaption: poster.tileCaption,
    alt: poster.alt,
  };
}
