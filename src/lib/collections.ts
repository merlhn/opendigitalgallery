import type { PosterCategory } from "@/lib/posters";
import type { TranslationKey } from "@/lib/i18n";

// Shared per-category presentation data: display name + one-line description
// (translation keys) and the poster whose hero image represents the category
// on collection cards (landing, header menu).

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
