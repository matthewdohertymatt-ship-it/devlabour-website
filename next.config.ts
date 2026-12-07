import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder photos come from Unsplash. Swap for DevLabour's own site photos when available.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
