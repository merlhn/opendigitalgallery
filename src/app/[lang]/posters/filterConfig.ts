import { CATEGORY_NAME_KEY, COLOR_NAME_KEY } from "@/lib/collections";
import { PRINT_PRICES, type PrintSizeCode } from "@/lib/printPrices";
import {
  localizedPoster,
  posterCaption,
  POSTER_CATEGORY_ORDER,
  POSTER_COLOR_ORDER,
  POSTER_COLOR_SWATCH,
  type Poster,
} from "@/lib/posters";
import { getTranslator, localePath, type Locale } from "@/lib/i18n";
import type { FilterItem, FilterOptions, FilterLabels, SortOption } from "./PostersFilter";

// Server-side setup for the listing filter, shared by the posters hub and
// every category, collection and artist page: the items (localized, with
// sizes and the lowest price) and the option lists with their labels.

export function toFilterItems(posters: Poster[], locale: Locale): FilterItem[] {
  return posters.map((p) => {
    const text = localizedPoster(p, locale);
    return {
      slug: p.slug,
      href: localePath(locale, `/posters/${p.slug}`),
      title: text.title,
      tileCaption: posterCaption(text),
      alt: text.alt,
      colors: p.colors,
      category: p.category,
      landscape: p.digitalPixels.width > p.digitalPixels.height,
      sizes: p.sizes.map((s) => s.code),
      fromPrice: Math.min(...p.sizes.map((s) => s.price)),
    };
  });
}

const SIZE_CODES = Object.keys(PRINT_PRICES) as PrintSizeCode[];

/** Option lists; `categories` is left out when the listing has one category. */
export function filterOptions(locale: Locale, withCategories: boolean): FilterOptions {
  const t = getTranslator(locale);
  return {
    colors: POSTER_COLOR_ORDER.map((key) => ({ key, label: t(COLOR_NAME_KEY[key]), swatch: POSTER_COLOR_SWATCH[key] })),
    sizes: SIZE_CODES.map((code) => ({ key: code, label: `${code.replace("x", " × ")} cm` })),
    categories: withCategories
      ? POSTER_CATEGORY_ORDER.map((key) => ({ key, label: t(CATEGORY_NAME_KEY[key]) }))
      : undefined,
  };
}

export function sortOptions(locale: Locale): SortOption[] {
  const t = getTranslator(locale);
  return [
    { key: "featured", label: t("postersSortFeatured") },
    { key: "newest", label: t("postersSortNewest") },
    { key: "priceAsc", label: "Fiyat: düşükten yükseğe" },
    { key: "priceDesc", label: "Fiyat: yüksekten düşüğe" },
    { key: "az", label: t("postersSortAZ") },
    { key: "za", label: t("postersSortZA") },
  ];
}

export function filterLabels(locale: Locale): FilterLabels {
  const t = getTranslator(locale);
  return {
    button: t("postersFilterButton"),
    title: t("postersFilterTitle"),
    sortSection: "Sırala",
    categorySection: "Kategori",
    sizeSection: "Boyut",
    orientSection: t("postersFilterOrientSection"),
    colorSection: "Renk",
    portrait: t("postersFilterPortrait"),
    landscape: t("postersFilterLandscape"),
    apply: "posteri gör",
    clear: "Filtreleri temizle",
    close: t("postersFilterClose"),
    countSuffix: t("postersFilterCountSuffix"),
    empty: "Bu seçimle eşleşen poster yok.",
    gallery: "Görünüm",
    pagination: "Sayfalar",
    prevPage: "Önceki sayfa",
    nextPage: "Sonraki sayfa",
    from: "'den",
  };
}
