import type { NextConfig } from "next";

// Addresses from the earlier version of the store keep working.
const moved: [string, string][] = [
  ["/candles/:slug", "/products/:slug"],
  ["/shop/:old", "/collections"],
  ["/shop/:old/:sub", "/collections"],
  ["/about", "/our-story"],
  ["/help", "/faq"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  experimental: {
    // the admin panel uploads photographs and videos through a server action
    serverActions: { bodySizeLimit: "100mb" },
  },
};

export default nextConfig;
