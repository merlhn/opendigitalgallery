import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      { source: "/en-us", destination: "/", permanent: true },
      { source: "/en-us/:path*", destination: "/:path*", permanent: true },
      { source: "/tr", destination: "/", permanent: true },
      { source: "/tr/:path*", destination: "/", permanent: true },
      { source: "/en-au", destination: "/", permanent: true },
      { source: "/en-au/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
