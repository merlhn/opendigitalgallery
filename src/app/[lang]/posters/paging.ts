// Listings are paged on real URLs: /posters, /posters/2, …,
// /posters/c/salon, /posters/c/salon/2, … Each page is a static route
// with PAGE tiles in its HTML and a row of page numbers under the grid,
// so every poster is linked from a crawlable page. Filtering and sorting
// happen on the client over the whole list and switch the paging off.
import { brandTitle } from "@/lib/seoTitle";

export const PAGE = 20;

export const pageCount = (n: number) => Math.max(1, Math.ceil(n / PAGE));

/** The route of page `n` of a listing: the base path for 1, "/2" after. */
export const pagePath = (base: string, n: number) => (n <= 1 ? base : `${base}/${n}`);

export const pageSlice = <T,>(list: T[], page: number) => list.slice((page - 1) * PAGE, page * PAGE);

/** Numbers that form a valid page param, "2" and up ("1" is the base path). */
export const parsePage = (s: string): number | null => (/^[1-9]\d*$/.test(s) && Number(s) >= 2 ? Number(s) : null);

/** Title and description of page `n`, from the first page's. */
// `title` comes without the brand. Page 2 and up keep only the part before
// the first " · " (the page's name) so the page number stays visible.
export const pagedTitle = (title: string, n: number) =>
  brandTitle(n <= 1 ? title : `${title.split(" · ")[0]} · sayfa ${n}`);
// Page 2 and up get a short description of their own: the first sentence
// of the first page's (cut at a comma when it is long) and the page number,
// so it stays under 160 characters and differs from page to page.
export function pagedDescription(description: string, n: number): string {
  if (n <= 1) return description;
  let lead = description.split(/(?<=[.!?])\s+/)[0].replace(/[.!?:;]+$/, "");
  if (lead.length > 140) {
    const cut = lead.slice(0, 140);
    const stop = Math.max(cut.lastIndexOf(";"), cut.lastIndexOf(","), cut.lastIndexOf(":"));
    lead = (stop > 60 ? cut.slice(0, stop) : cut.replace(/\s+\S*$/, "")).trimEnd();
  }
  return `${lead}. Sayfa ${n}.`;
}
