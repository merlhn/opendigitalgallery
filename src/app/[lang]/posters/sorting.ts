import { POSTER_COLOR_ORDER } from "@/lib/posters";
import type { FilterItem, SortKey } from "./PostersFilter";

const COLOR_RANK = new Map(POSTER_COLOR_ORDER.map((c, i) => [c, i]));
const colorRank = (p: FilterItem) => COLOR_RANK.get(p.colors[0]) ?? POSTER_COLOR_ORDER.length;

// The order of a listing. The server pages use the "featured" order to
// cut the static pages; the grid uses every key.
export function sortItems(list: FilterItem[], key: SortKey, locale: string, themeOrder?: readonly string[]): FilterItem[] {
  const themeRank = (p: FilterItem) => themeOrder?.indexOf(p.category) ?? 0;
  switch (key) {
    case "az":
      return [...list].sort((a, b) => a.title.localeCompare(b.title, locale));
    case "za":
      return [...list].sort((a, b) => b.title.localeCompare(a.title, locale));
    case "priceAsc":
      return [...list].sort((a, b) => a.fromPrice - b.fromPrice);
    case "priceDesc":
      return [...list].sort((a, b) => b.fromPrice - a.fromPrice);
    case "featured":
      // Theme by theme, by main colour inside a theme; a curated list
      // (no theme order) keeps the order it was picked in.
      if (!themeOrder) return list;
      return [...list].sort((a, b) => themeRank(a) - themeRank(b) || colorRank(a) - colorRank(b));
    default:
      return list;
  }
}
