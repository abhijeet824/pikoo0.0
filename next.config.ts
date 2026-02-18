// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. Silence Turbopack warning in Next.js 16+
  turbopack: {},

  experimental: {
    serverActions: {
      bodySizeLimit: "10mb", 
    },
  },

  async redirects() {
    return [
      // Basic redirect
      {
        source: "/blog/hello-world",
        destination: "/",
        permanent: true,
      },
      {
        source: "/__/auth/:path*",
        destination: "https://pikoo-a2ab5.firebaseapp.com/__/auth/:path*",
        permanent: true, // Your project
      },
      {
        source: "/__/firebase/:path*",
        destination: "https://pikoo-a2ab5.firebaseapp.com/__/firebase/:path*",
        permanent: true,
      },
    
    ];
  },

  // 2. Allow images from your WordPress blog
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "blogs.pikoo.ai",
        port: "",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "www.blogs.pikoo.ai",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      }
      ,
      {
        protocol: "https",
        hostname: "thumbs.dreamstime.com",
      },
      {
        protocol: "https",
        hostname: "blogs-cdn.imagine.art",
      },
      {
        protocol: "https",
        hostname: "imgv3.facewow.ai",
      },
      {
        protocol: "https",
        hostname: "imgv3.fotor.com",
      },
      {
        protocol: "https",
        hostname: "a16z.com",
      },
      {
        protocol: "https",
        hostname: "lookaside.fbsbx.com",
      },
      {
        protocol: "https",
        hostname: "www.gematsu.com",
      },
      {
        protocol: "https",
        hostname: "www.arabnews.jp",
      },
      {
        protocol: "https",
        hostname: "t4.ftcdn.net",
      },
      {
        protocol: "https",
        hostname: "www.shutterstock.com",
      },
      {
        protocol: "https",
        hostname: "d112y698adiu2z.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "dp0rksi384o97.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "object.pixocial.com",
      },
      {
        protocol: "https",
        hostname: "wp.technologyreview.com",
      },
      {
        protocol: 'https',
        hostname: 'game.pikoo.ai',
        port: '',
        pathname: '/**',
      }
    ],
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

      config.ignoreWarnings.push((warning: any) =>
        /sourceMapURL could not be parsed/.test(warning.message ?? "")
      );

      if (isServer) {
        config.infrastructureLogging = { level: "error" };
      }
    }

    return config;
  },
};

export default nextConfig;
