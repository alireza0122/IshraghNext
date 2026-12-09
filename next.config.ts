import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "news.eshraghcreativehouse.ir",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "api.fanoosts.ir",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;