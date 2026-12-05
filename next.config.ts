import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
    // Add remote hosts here if you load images from a CDN or CMS.
    remotePatterns: [],
  },
  // Tree-shake icon imports so only used icons ship.
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
};

export default nextConfig;
