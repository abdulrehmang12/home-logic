import type { MetadataRoute } from "next";
import { siteBaseUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "Googlebot", allow: ["/search/article/", "/search/article/*"] },
      { userAgent: "Mediapartners-Google", allow: ["/search/article/", "/search/article/*"] },
    ],
    sitemap: new URL("/sitemap.xml", siteBaseUrl).toString(),
  };
}
