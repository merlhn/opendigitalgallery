import type { PosterCategory, PosterColor } from "@/lib/posters";
import type { TranslationKey } from "@/lib/i18n";

// Shared per-category presentation data: display name + one-line description
// (translation keys) and the poster whose hero image represents the category
// on collection cards (landing, header menu).

// The home page's featured row: eight abstract posters under the hero,
// four in view at a time on desktop.
export const HOME_FEATURED_SLUGS = [
  "colorful-energy",
  "bauhaus-archiv-vom-bauhaus",
  "joan-miro-granollers",
  "max-bill",
  "bauhaus-ausstellung-weimar-1923",
  "now-is-now",
  "hantai-fondation-maeght",
  "bauhaus-riot",
];

// Hand-picked mix across themes: the search window before typing.
export const FEATURED_POSTER_SLUGS = [
  "tokyo-film-festival-26th",
  "colorful-energy",
  "city-on-the-move",
  "tragedy-of-macbeth",
  "new-york-book-country",
  "max-bill",
  "gloria",
  "climax",
];

export const CATEGORY_NAME_KEY: Record<PosterCategory, TranslationKey> = {
  "film-posters": "postersCatFilmPosters",
  music: "postersCatMusic",
  sports: "postersCatSports",
  "cities-travel": "postersCatCitiesTravel",
  "abstract-art": "postersCatAbstractArt",
  illustration: "postersCatIllustration",
  "famous-paintings": "postersCatFamousPaintings",
  "pop-art": "postersCatPopArt",
  "food-drink": "postersCatFoodDrink",
  "vintage-ads": "postersCatVintageAds",
  "botanical-nature": "postersCatBotanicalNature",
  culture: "postersCatCulture",
  typography: "postersCatTypography",
};

// Display name per colour bucket (filter, header menu).
export const COLOR_NAME_KEY: Record<PosterColor, TranslationKey> = {
  red: "postersFilterColorRed",
  orange: "postersFilterColorOrange",
  yellow: "postersFilterColorYellow",
  green: "postersFilterColorGreen",
  blue: "postersFilterColorBlue",
  purple: "postersFilterColorPurple",
  pink: "postersFilterColorPink",
  white: "postersFilterColorWhite",
  neutral: "postersFilterColorNeutral",
  black: "postersFilterColorBlack",
};

export const CATEGORY_DESC_KEY: Record<PosterCategory, TranslationKey> = {
  "film-posters": "postersCatFilmPostersDesc",
  music: "postersCatMusicDesc",
  sports: "postersCatSportsDesc",
  "cities-travel": "postersCatCitiesTravelDesc",
  "abstract-art": "postersCatAbstractArtDesc",
  illustration: "postersCatIllustrationDesc",
  "famous-paintings": "postersCatFamousPaintingsDesc",
  "pop-art": "postersCatPopArtDesc",
  "food-drink": "postersCatFoodDrinkDesc",
  "vintage-ads": "postersCatVintageAdsDesc",
  "botanical-nature": "postersCatBotanicalNatureDesc",
  culture: "postersCatCultureDesc",
  typography: "postersCatTypographyDesc",
};

// Three edits (lib/curated.ts) shown among the category cards on the home
// page, each after the category named in `after`, in this order. The cover
// differs from every category's, so no poster shows twice in the row.
export const HOME_EDIT_CARDS: { slug: string; after: PosterCategory; name: string; desc: string; cover: string }[] = [
  {
    slug: "cerceveli",
    after: "film-posters",
    name: "Çerçeveli posterler",
    desc: "Her poster meşe, ceviz, huş ya da siyah ahşap çerçeveyle, duvara asılmaya hazır.",
    cover: "great-wave-off-kanagawa",
  },
  {
    slug: "festival-afisleri",
    after: "film-posters",
    name: "Festival afişleri",
    desc: "Film ve caz festivallerinin resmi afişleri: Cannes, Tokyo ve Montreux Jazz.",
    cover: "cannes-2017",
  },
  {
    slug: "vintage",
    after: "vintage-ads",
    name: "Vintage posterler",
    desc: "1890'ların reklamlarından Londra metrosu ve havayolu afişlerine retro seçki.",
    cover: "brightest-london",
  },
];

export const COLLECTION_COVER: Record<PosterCategory, string> = {
  "film-posters": "parasite",
  music: "montreux-jazz-1983",
  sports: "tennis-match-by-the-sea",
  "cities-travel": "city-on-the-move",
  "abstract-art": "joan-miro-granollers",
  illustration: "summer-people",
  "famous-paintings": "cafe-terrace-at-night",
  "pop-art": "keith-haring-83-tokyo",
  "food-drink": "aperol-spritz",
  "vintage-ads": "bitter-campari",
  "botanical-nature": "pink-flamingo-audubon",
  culture: "womens-day-march-1975",
  typography: "now-is-now",
};
