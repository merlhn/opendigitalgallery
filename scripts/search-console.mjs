// Daily Search Console check (.github/workflows/search-console.yml).
// 1. Resubmits the sitemap.
// 2. Asks the URL Inspection API about every URL in the live sitemap.
// 3. Writes a Turkish report: how many pages are indexed, why the rest are
//    not, and today's 10 URLs to send through "Request indexing" by hand
//    (Google offers no API for that). The 10 rotate from day to day.
//
// Needs GSC_OAUTH: {"client_id","client_secret","refresh_token"}, saved by
// scripts/gsc-auth.mjs. Writes the report to REPORT_FILE (default report.md).
import { writeFile } from "node:fs/promises";

const SITE = "sc-domain:opendigitalgallery.com";
const SITEMAP = "https://opendigitalgallery.com/sitemap.xml";
const PER_DAY = 10;
const PARALLEL = 4;

const oauth = JSON.parse(process.env.GSC_OAUTH ?? "null");
if (!oauth?.refresh_token) throw new Error("GSC_OAUTH is missing");

const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({
    client_id: oauth.client_id,
    client_secret: oauth.client_secret,
    refresh_token: oauth.refresh_token,
    grant_type: "refresh_token",
  }),
});
const { access_token: token, error } = await tokenRes.json();
if (!token) throw new Error(`token refresh failed: ${error ?? tokenRes.status}`);
const auth = { Authorization: `Bearer ${token}` };

// 1. Sitemap.
const submit = await fetch(
  `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/sitemaps/${encodeURIComponent(SITEMAP)}`,
  { method: "PUT", headers: auth },
);
const sitemapLine = submit.ok ? "Site haritası Google'a yeniden gönderildi." : `Site haritası gönderilemedi (${submit.status}).`;

// 2. Inspect every sitemap URL, highest priority first.
const xml = await fetch(SITEMAP, { headers: { "User-Agent": "generic-client" } }).then((r) => r.text());
const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
  .map(([, block]) => ({
    url: block.match(/<loc>([^<]+)<\/loc>/)?.[1],
    priority: Number(block.match(/<priority>([^<]+)<\/priority>/)?.[1] ?? 0.5),
  }))
  .filter((u) => u.url)
  .sort((a, b) => b.priority - a.priority);

async function inspect(url, attempt = 1) {
  const res = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE, languageCode: "tr-TR" }),
  });
  if (res.status === 429 && attempt < 4) {
    await new Promise((ok) => setTimeout(ok, 15000 * attempt));
    return inspect(url, attempt + 1);
  }
  if (!res.ok) return { verdict: "ERROR", coverageState: `API hatası ${res.status}` };
  const status = (await res.json()).inspectionResult?.indexStatusResult ?? {};
  return { verdict: status.verdict, coverageState: status.coverageState ?? "Bilinmiyor", lastCrawlTime: status.lastCrawlTime };
}

const results = [];
for (let i = 0; i < urls.length; i += PARALLEL) {
  const batch = urls.slice(i, i + PARALLEL);
  results.push(...(await Promise.all(batch.map(async (u) => ({ ...u, ...(await inspect(u.url)) })))));
}

// 3. Report.
const indexed = results.filter((r) => r.verdict === "PASS");
const waiting = results.filter((r) => r.verdict !== "PASS" && r.verdict !== "ERROR");
const errors = results.filter((r) => r.verdict === "ERROR");
const byState = Object.entries(
  waiting.reduce((acc, r) => ({ ...acc, [r.coverageState]: (acc[r.coverageState] ?? 0) + 1 }), {}),
).sort((a, b) => b[1] - a[1]);

// Rotate through the waiting list so each day suggests the next 10.
const day = Math.floor(Date.now() / 86400000);
const start = waiting.length ? (day * PER_DAY) % waiting.length : 0;
const today = [...waiting.slice(start), ...waiting.slice(0, start)].slice(0, PER_DAY);

const date = new Date().toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", year: "numeric" });
const report = [
  `**${date}** · ${results.length} sayfa kontrol edildi`,
  "",
  `- Dizinde: **${indexed.length}**`,
  `- Dizinde değil: **${waiting.length}**`,
  ...(errors.length ? [`- Kontrol edilemedi: ${errors.length}`] : []),
  `- ${sitemapLine}`,
  "",
  ...(byState.length ? ["**Dizinde olmayanların nedeni**", "", ...byState.map(([s, n]) => `- ${s}: ${n}`), ""] : []),
  ...(today.length
    ? [
        "**Bugün indekslemeye gönderilecek 10 adres**",
        "",
        "Search Console'da üstteki aramaya yapıştır, sonra \"Dizine eklenmesini iste\".",
        "",
        "```",
        ...today.map((r) => r.url),
        "```",
      ]
    : ["Site haritasındaki bütün sayfalar dizinde. Bugün gönderilecek adres yok."]),
].join("\n");

await writeFile(process.env.REPORT_FILE ?? "report.md", report + "\n");
console.log(report);
