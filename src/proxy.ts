import { NextResponse, type NextRequest } from "next/server";

// Branded body for the 410 responses below. The status stays 410 (the correct
// "permanently gone" signal for crawlers); humans who land here from an old
// link get an on-brand page with a way back instead of bare "Gone" text.
// Self-contained inline CSS — proxy runs before the app, so it can't reach the
// Tailwind bundle or React components. Colors mirror globals.css.
const GONE_HTML = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sayfa artık mevcut değil — opendigitalgallery</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{background:#FFFFFF;color:#0A0A0A;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;line-height:1.5}
.card{max-width:480px;text-align:center}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#71717A}
h1{margin-top:12px;font-size:30px;font-weight:700;letter-spacing:-.02em;line-height:1.1}
p{margin-top:12px;font-size:15px;color:#71717A}
.actions{margin-top:28px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
a{text-decoration:none}
.btn{display:inline-block;padding:11px 20px;border-radius:10px;font-size:14px;font-weight:600}
.btn-primary{background:#5B5FE9;color:#fff}
.btn-primary:hover{background:#4A4FD8}
.btn-ghost{color:#0A0A0A;border:1px solid #E7E5E4}
.btn-ghost:hover{border-color:#D4D4D8}
</style>
</head>
<body>
<main class="card">
<p class="eyebrow">Kaldırıldı</p>
<h1>Bu sayfa artık mevcut değil</h1>
<p>Aradığın sayfa kalıcı olarak kaldırıldı. Bunun yerine güncel koleksiyona göz atabilirsin.</p>
<div class="actions">
<a class="btn btn-primary" href="/posters">Posterlere göz at</a>
<a class="btn btn-ghost" href="/">Ana sayfaya dön</a>
</div>
</main>
</body>
</html>`;

// Permanently-removed legacy content (old Shopify store + the deleted
// blue-winter poster). Returns 410 Gone regardless of locale handling below.
// (/mesafeli-satis-sozlesmesi was here too; it is a live page again.)
const GONE_PREFIXES = ["/products", "/product-page", "/collections", "/pages"];
const GONE_EXACT = new Set([
  "/all-products",
  "/film",
  "/printyournft",
  "/sports-posters",
  "/ll-strasyon",
  "/posters/blue-winter",
]);

function isGone(pathname: string): boolean {
  if (GONE_EXACT.has(pathname)) return true;
  return GONE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

// Content sections removed when the site went Turkish-only (Dec 2026): the
// English SEO guides/ideas/styles/templates pages and the old services page.
// They had inbound links and rankings, so 301 each to its Turkish
// counterpart (REMOVED_TARGETS) instead of letting it 404.
const REMOVED_SECTION_PREFIXES = [
  "/guides",
  "/ideas",
  "/styles",
  "/templates",
  "/services",
];

// Where a removed English page goes: its Turkish counterpart when there is
// one (a guide, a room listing, the designer's ready layouts), the guide
// index or the home page otherwise.
const REMOVED_TARGETS: [RegExp, string][] = [
  [/^\/guides\/how-to-plan-a-gallery-wall/, "/rehber/galeri-duvari"],
  [/^\/guides\/gallery-wall-frames/, "/rehber/cerceveleme"],
  [/^\/guides\/.*(hang|height|nail)/, "/rehber/poster-asma"],
  [/^\/guides\/.*size/, "/rehber/poster-boyutu"],
  [/^\/guides/, "/rehber"],
  [/^\/templates/, "/app/sablon"],
  [/^\/services\/gallery-wall-design/, "/app"],
  [/^\/ideas\/.*(couch|sofa|living-room)/, "/rehber/salon-duvari"],
  [/^\/ideas\/.*(stair|hallway|entryway)/, "/rehber/poster-boyutu"],
  [/^\/ideas\/.*bedroom/, "/posters/c/yatak-odasi"],
  [/^\/ideas\/.*(kitchen|dining)/, "/posters/c/mutfak"],
  [/^\/ideas\/.*office/, "/posters/c/ofis"],
  [/^\/ideas/, "/rehber/galeri-duvari"],
  [/^\/styles/, "/rehber/galeri-duvari"],
];

function removedTarget(pathname: string): string {
  return REMOVED_TARGETS.find(([re]) => re.test(pathname))?.[1] ?? "/";
}

function isRemovedSection(pathname: string): boolean {
  return REMOVED_SECTION_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

// Strip a legacy /tr or /en locale prefix: "/tr/posters" -> "/posters",
// "/tr" -> "/". Returns null when the path has no such prefix.
function stripLocalePrefix(pathname: string): string | null {
  const m = pathname.match(/^\/(tr|en)(\/.*)?$/);
  if (!m) return null;
  return m[2] || "/";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host")?.split(":")[0] ?? "";

  // 0. Orphan tr. subdomain → 301 to the apex. The site is Turkish-only and
  //    unprefixed, so tr.opendigitalgallery.com/tr/posters and
  //    tr.opendigitalgallery.com/posters both land on /posters.
  if (host === "tr.opendigitalgallery.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.port = "";
    url.host = "opendigitalgallery.com";
    url.pathname = stripLocalePrefix(pathname) ?? pathname;
    return NextResponse.redirect(url, 301);
  }

  // 0b. www → apex 301. Every canonical signal (sitemap, metadataBase,
  //     hreflang, robots) points at the bare apex; www serves a full 200
  //     duplicate that was eating ~a quarter of crawl budget. Collapse it to
  //     the apex, path untouched, so there's one indexable host.
  if (host === "www.opendigitalgallery.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.port = "";
    url.host = "opendigitalgallery.com";
    return NextResponse.redirect(url, 301);
  }

  // 1. Permanently-removed legacy content → branded 410.
  if (isGone(pathname)) {
    return new Response(GONE_HTML, {
      status: 410,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }

  // 1b. File-based share images (app/[lang]/opengraph-image.tsx) live at
  //     /tr/.../opengraph-image, and Next writes that address into og:image.
  //     Serve it as is: link previews (WhatsApp) do not follow a redirect.
  if (/^\/tr(\/.*)?\/(opengraph|twitter)-image(-\w+)?$/.test(pathname)) {
    return NextResponse.next();
  }

  // 2. Legacy locale prefixes. Turkish used to live under /tr and English at
  //    the root (with /en as an internal alias). The site is now Turkish-only
  //    at the root, so /tr/x and /en/x both 301 to /x. Removed sections are
  //    checked on the stripped path so /tr/guides/... goes straight to its target.
  const stripped = stripLocalePrefix(pathname);
  if (stripped !== null) {
    const url = request.nextUrl.clone();
    url.pathname = isRemovedSection(stripped) ? removedTarget(stripped) : stripped;
    return NextResponse.redirect(url, 301);
  }

  // 3. Removed content sections → 301 to their Turkish counterpart.
  if (isRemovedSection(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = removedTarget(pathname);
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // 4. Rewrite the clean URL onto the internal /tr tree so the [lang] route
  //    renders while the address stays prefix-free.
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/tr" : `/tr${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Run on everything except Next internals and any path with a file
  // extension (static assets, sitemap.xml, robots.txt, icon.svg).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
