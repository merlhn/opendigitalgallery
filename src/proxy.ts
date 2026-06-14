import { NextResponse, type NextRequest } from "next/server";

// Branded body for the 410 responses below. The status stays 410 (the correct
// "permanently gone" signal for crawlers); humans who land here from an old
// link get an on-brand page with a way back instead of bare "Gone" text.
// Self-contained inline CSS — proxy runs before the app, so it can't reach the
// Tailwind bundle or React components. Colors mirror globals.css.
const GONE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page no longer available — opendigitalgallery</title>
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
<p class="eyebrow">Gone</p>
<h1>This page is no longer available</h1>
<p>The page you were looking for has been permanently removed. Browse the current collection instead.</p>
<div class="actions">
<a class="btn btn-primary" href="/posters">Browse posters</a>
<a class="btn btn-ghost" href="/">Back home</a>
</div>
</main>
</body>
</html>`;

// Permanently-removed legacy content (old Shopify store + the deleted
// blue-winter poster). Returns 410 Gone regardless of locale handling below.
const GONE_PREFIXES = ["/products", "/product-page", "/collections", "/pages"];
const GONE_EXACT = new Set([
  "/all-products",
  "/film",
  "/printyournft",
  "/sports-posters",
  "/ll-strasyon",
  "/mesafeli-satis-sozlesmesi",
  "/posters/blue-winter",
]);

function isGone(pathname: string): boolean {
  if (GONE_EXACT.has(pathname)) return true;
  return GONE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host")?.split(":")[0] ?? "";

  // 0. Orphan tr. subdomain → 301 to the canonical path-based locale. Turkish
  //    lives at opendigitalgallery.com/tr (the [lang] tree), not on its own
  //    host; collapse the duplicate so link equity and crawl budget land on
  //    the apex. tr.opendigitalgallery.com/posters → opendigitalgallery.com/tr/posters
  if (host === "tr.opendigitalgallery.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.port = "";
    url.host = "opendigitalgallery.com";
    url.pathname = pathname.startsWith("/tr")
      ? pathname
      : pathname === "/"
        ? "/tr"
        : `/tr${pathname}`;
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

  // 2. Turkish locale — serve the [lang]=tr tree as-is. Untranslated routes
  //    are gated per-page (their generateStaticParams returns en only with
  //    dynamicParams = false), so /tr/<untranslated> 404s natively. Phase 2
  //    drops the gate from each page as it gets a Turkish version.
  if (pathname === "/tr" || pathname.startsWith("/tr/")) {
    return NextResponse.next();
  }

  // 3. English is unprefixed in the URL bar. Strip any explicit /en prefix so
  //    /en/posters can't become an indexable duplicate of /posters.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  // 4. Default English — rewrite the clean URL onto the internal /en tree so
  //    the [lang] route renders while the address stays prefix-free.
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Run on everything except Next internals, the SVG asset route, and any path
  // with a file extension (static assets, sitemap.xml, robots.txt, icon.svg).
  matcher: ["/((?!_next|api|seo|.*\\..*).*)"],
};
