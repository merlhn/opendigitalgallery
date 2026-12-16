import type { PosterCategory } from "@/lib/posters";
import type { TranslationKey } from "@/lib/i18n";

// Shared per-category presentation data: display name + one-line description
// (translation keys) and the poster whose hero image represents the category
// on collection cards (landing, header menu).

// Hand-picked posters: the home page's featured row (eight under the hero,
// four in view at a time on desktop) and the search window before typing.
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
  culture: "postersCatCulture",
  typography: "postersCatTypography",
};

export const CATEGORY_DESC_KEY: Record<PosterCategory, TranslationKey> = {
  "film-posters": "postersCatFilmPostersDesc",
  music: "postersCatMusicDesc",
  sports: "postersCatSportsDesc",
  "cities-travel": "postersCatCitiesTravelDesc",
  "abstract-art": "postersCatAbstractArtDesc",
  illustration: "postersCatIllustrationDesc",
  culture: "postersCatCultureDesc",
  typography: "postersCatTypographyDesc",
};

export const COLLECTION_COVER: Record<PosterCategory, string> = {
  "film-posters": "parasite",
  music: "montreux-jazz-1983",
  sports: "tennis-match-by-the-sea",
  "cities-travel": "city-on-the-move",
  "abstract-art": "joan-miro-granollers",
  illustration: "summer-people",
  culture: "womens-day-march-1975",
  typography: "now-is-now",
};

// Category hero art, where it differs from the plain centred cover crop.
// - slug: a different poster than the card cover.
// - focus: CSS object-position for the cover crop.
// - zoom: enlarge the cover around `focus`, pushing a poster's own white
//   paper margin out of the frame.
// - band: [top, bottom] fractions of the poster's height to fit the panel
//   height exactly (e.g. a title or motif near the top); with `bg` (the
//   poster's paper colour) the art also starts below the floating header
//   and the rest of the panel is filled seamlessly.
export type CollectionHero = {
  slug?: string;
  focus?: string;
  zoom?: number;
  band?: [number, number];
  bg?: string;
};
export const COLLECTION_HERO: Partial<Record<PosterCategory, CollectionHero>> = {
  "film-posters": { slug: "zorba-the-greek", band: [0.03, 0.8], bg: "#FFFFFF" },
  "abstract-art": { band: [0.02, 0.62], bg: "#ECE8DC" },
  culture: { focus: "50% 100%", zoom: 1.13 },
  // Lower part of the dancer plus the "MONTREUX 1983 / JAZZ FESTIVAL" lines
  // (88–97 % of the height); the sides fill with the poster's own yellow.
  music: { band: [0.38, 0.985], bg: "#FEEA07" },
  typography: { focus: "50% 100%" },
};
