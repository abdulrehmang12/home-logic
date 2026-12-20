import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    imageSizes: [32, 48, 64, 96, 128, 160, 256, 320, 384, 480],
  },
  async redirects() {
    return [
      {
        source: "/search/article/smart-home-repair-maintenance",
        destination: "https://www.homelogiccanada.com/search/article/smart-home-repair",
        permanent: true,
      },
      {
        source: "/search/article/mortgages-canada",
        destination: "https://www.homelogiccanada.com/search/article/understanding-mortgages-canada",
        permanent: true,
      },
      {
        source: "/search/article/tenant-insurance-canada",
        destination: "https://www.homelogiccanada.com/search/article/tenant-insurance-guide-canada",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "homelogiccanada.com" }],
        destination: "https://www.homelogiccanada.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
      ],
    }];
  },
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
