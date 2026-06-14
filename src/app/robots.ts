import type { MetadataRoute } from "next";
import { headers } from "next/headers";

const SITE_URL = "https://opendigitalgallery.com";

// Only the canonical production hosts may be crawled. Everything else — the
// dev/staging subdomain, the orphan tr. subdomain, and Vercel preview
// deployments (*.vercel.app) — gets Disallow: / so Googlebot never spends
// crawl budget on them or risks indexing staging/duplicate content.
//
// Reading the Host header makes this route request-time (uncached), so the
// SAME deployment returns the right robots.txt per host instead of one frozen
// copy baked at build. (Next caches robots.ts unless it touches a request API.)
const CRAWLABLE_HOSTS = new Set([
  "opendigitalgallery.com",
  "www.opendigitalgallery.com",
]);

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host")?.split(":")[0] ?? "";

  if (!CRAWLABLE_HOSTS.has(host)) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
