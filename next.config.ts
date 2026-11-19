import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
