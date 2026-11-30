import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  images: {
  deviceSizes: [
    640, 660, 750, 828, 1080,
    1200, 1920, 2048, 3840
  ],
  formats: ['image/webp'],
},
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
