import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The Reels video route (lib/social) reads the poster files and runs
  // ffmpeg; neither is traced into the function on its own.
  outputFileTracingIncludes: {
    "/api/social/reel/*": ["./public/posters/*/hero.jpg", "./node_modules/ffmpeg-static/ffmpeg"],
    // The daily job renders the video itself and uploads the bytes.
    "/api/cron/instagram": [
      "./public/posters/*/hero.jpg",
      "./public/textures/wood-292929.webp",
      "./node_modules/ffmpeg-static/ffmpeg",
    ],
  },
  images: {
    // Posters don't come through here: they have pre-built files
    // (components/PosterPicture). This covers the remaining photos.
    formats: ["image/avif", "image/webp"],
    // No photo on the site is wider than 1920 px.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Keep resized images for 31 days (default 4 hours), so a visitor rarely
    // waits for the optimizer to resize a poster again. Poster files are
    // versioned (?v=N); any other image must get a new file name when its
    // content changes, or browsers may show the old one for up to a month.
    minimumCacheTTL: 2678400,
    // The quality values the pages ask for (quality={60|70} on small tiles).
    // Next 16 serves only the values listed here; anything else falls back
    // to the nearest one.
    qualities: [60, 70, 75],
    // Local images may be optimized only without a query string, except
    // poster files carrying a cache-busting version (see posterImage() in
    // src/lib/posters.ts). Add a "?v=N" entry for each version in use.
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/posters/**", search: "?v=2" },
    ],
  },
  // Static poster files are versioned (?v=N in posterImage /
  // posterHeroFile), so browsers may keep them for 30 days instead of
  // revalidating on every visit. Wood tiles are not versioned: one day.
  async headers() {
    return [
      {
        // Image files only (hero*, tile, og) — not the /posters pages.
        source: "/posters/:slug/:file((?:hero|tile|og)[^/]*\\.(?:jpg|webp|avif))",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        // The home page's photo, pre-built in the same way.
        source: "/hero/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/textures/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/en-us", destination: "/", permanent: true },
      { source: "/en-us/:path*", destination: "/:path*", permanent: true },
      { source: "/en-au", destination: "/", permanent: true },
      { source: "/en-au/:path*", destination: "/", permanent: true },
      // Renamed product pages.
      {
        source: "/posters/londeners",
        destination: "/posters/london-is-the-place-for-me",
        permanent: true,
      },
      {
        source: "/posters/herman-miller-chair",
        destination: "/posters/portrait-of-a-chair",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
