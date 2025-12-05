import type { NextConfig } from "next";

// Temporarily disabled next-pwa due to Next.js 15 compatibility
// PWA will be handled by Vercel's built-in optimization
const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
