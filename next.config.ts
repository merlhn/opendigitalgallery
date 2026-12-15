import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    // Local images may be optimized only without a query string, except
    // poster files carrying a cache-busting version (see posterImage() in
    // src/lib/posters.ts). Add a "?v=N" entry for each version in use.
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/posters/**", search: "?v=2" },
    ],
  },
  async redirects() {
    return [
      { source: "/en-us", destination: "/", permanent: true },
      { source: "/en-us/:path*", destination: "/:path*", permanent: true },
      { source: "/en-au", destination: "/", permanent: true },
      { source: "/en-au/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
