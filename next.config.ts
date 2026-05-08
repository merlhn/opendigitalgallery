import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      // Legacy locale prefixes (old Squarespace site)
      { source: "/en-us", destination: "/", permanent: true },
      { source: "/en-us/:path*", destination: "/:path*", permanent: true },
      { source: "/en-au", destination: "/", permanent: true },
      { source: "/en-au/:path*", destination: "/", permanent: true },
      { source: "/tr", destination: "/", permanent: true },
      { source: "/tr/:path*", destination: "/", permanent: true },

      // Legacy Squarespace e-commerce paths
      { source: "/products/:path*", destination: "/", permanent: true },
      { source: "/product-page/:path*", destination: "/", permanent: true },
      { source: "/collections/:path*", destination: "/", permanent: true },
      { source: "/pages/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
