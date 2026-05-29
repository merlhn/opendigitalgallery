import type { NextRequest } from "next/server";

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

export function proxy(_request: NextRequest) {
  return new Response(GONE_HTML, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

export const config = {
  matcher: [
    "/products",
    "/products/:path*",
    "/product-page",
    "/product-page/:path*",
    "/collections",
    "/collections/:path*",
    "/pages",
    "/pages/:path*",
    "/all-products",
    "/film",
    "/printyournft",
    "/sports-posters",
    "/ll-strasyon",
    "/mesafeli-satis-sozlesmesi",
    "/posters/blue-winter",
  ],
};
