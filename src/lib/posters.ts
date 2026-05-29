// Poster catalog — drives the /posters listing and /posters/[slug] detail
// pages. Each entry corresponds to a folder under public/posters/{slug}/
// containing exactly three optimized variants:
//   tile.jpg  ~600 × 900   ~150 KB  listing thumbnail
//   hero.jpg  ~1600 × 2400 ~1.4 MB  detail-page hero (next/image picks
//                                    a per-viewport variant at serve time)
//   og.jpg    1200 × 630   ~280 KB  social share card (Facebook /
//                                    Twitter / LinkedIn / Slack)
// The master print-resolution PNG lives in /Poster/ at the repo root
// (gitignored) and never ships.

export type PosterSize = {
  widthCm: number;
  heightCm: number;
  label: string;
};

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
  // length at MIN_PRINT_DPI. Use height since the size sets are all
  // portrait and listed as width × height (height is longer).
  const maxHeightCm = (pixels.height * CM_PER_INCH) / MIN_PRINT_DPI;
  return closest.sizes.filter((s) => s.heightCm <= maxHeightCm);
}

type PosterDef = Omit<Poster, "sizes">;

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
  },
];

// Resolved catalog — sizes derived per poster from its digitalPixels.
// Computed at module load; callers see the same Poster shape they always
// did, just no longer typed by hand for each entry.
export const POSTERS: Poster[] = POSTER_DEFS.map((p) => ({
  ...p,
  sizes: sizesForPixels(p.digitalPixels),
}));

export function getPoster(slug: string): Poster | undefined {
  return POSTERS.find((p) => p.slug === slug);
}

// ---------------------------------------------------------------------------
// Editor preset surface — referenced by Sidebar's library section. Stays an
// empty array for now since the catalog is small; once the gallery designer
// gains a "Drop a poster onto your wall" flow, expose the entries here.

export type PosterPreset = {
  id: string;
  src: string;
  label: string;
};

export const POSTER_PRESETS: PosterPreset[] = [];
