// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. Silence Turbopack warning in Next.js 16+
  turbopack: {},

  // 2. Allow images from your WordPress blog
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "blogs.pikoo.ai",
        port: "",
        pathname: "/wp-content/uploads/**",
      },
      // Optional: if you ever use www or other subdomains
      {
        protocol: "https",
        hostname: "www.blogs.pikoo.ai",
      },
      // Optional: fallback for any image from the domain (less strict)
      // {
      //   protocol: "https",
      //   hostname: "blogs.pikoo.ai",
      // },
    ],
    // Or the simpler (but still safe) version most people use:
    // domains: ["blogs.pikoo.ai"], // ← deprecated in Next.js 15+, but still works
  },

  // 3. Silence dev noise (source maps, etc.)
  logging: {
    fetches: {
      fullUrl: false,
    },
  },

  webpack(config, { dev, isServer }) {
    if (dev) {
      config.ignoreWarnings = config.ignoreWarnings || [];

      config.ignoreWarnings.push(
        (warning:any) => /sourceMapURL could not be parsed/.test(warning.message ?? ""),
      );

      if (isServer) {
        config.infrastructureLogging = { level: "error" };
      }
    }

    return config;
  },
};

export default nextConfig;