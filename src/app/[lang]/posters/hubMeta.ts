import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { localePath, type Locale } from "@/lib/i18n";
import { POSTERS } from "@/lib/posters";
import { pageCount, pagedDescription, pagedTitle, pagePath } from "./paging";

export const HUB_META: Record<Locale, { title: string; h1: string; description: string }> = {
  tr: {
    title: "Duvar posterleri · poster baskı ve çerçeveli tablo modelleri",
    h1: "Duvar posterleri ve çerçeveli tablolar",
    description:
      "Film afişleri, ünlü tablolar, soyut sanat, caz ve Bauhaus afişleri tek sayfada. Renge, boyuta ve yöne göre filtrele; baskı, çerçeveli tablo ya da dijital dosya.",
  },
};

/** Pages of the hub (/posters, /posters/2, …). */
export const hubPages = () => pageCount(POSTERS.length);

export function hubMetadata(locale: Locale, page = 1): Metadata {
  const m = HUB_META[locale];
  const title = pagedTitle(m.title, page);
  const description = pagedDescription(m.description, page);
  const path = pagePath(localePath(locale, "/posters"), page);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}
