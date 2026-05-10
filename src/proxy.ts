import type { NextRequest } from "next/server";

export function proxy(_request: NextRequest) {
  return new Response("Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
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
    "/tr",
    "/tr/:path*",
    "/en-au",
    "/en-au/:path*",
    "/all-products",
    "/film",
    "/printyournft",
    "/sports-posters",
    "/ll-strasyon",
    "/mesafeli-satis-sozlesmesi",
  ],
};
