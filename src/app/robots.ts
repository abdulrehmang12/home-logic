import type { MetadataRoute } from "next";
import { siteBaseUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteBaseUrl ? { sitemap: new URL("/sitemap.xml", siteBaseUrl).toString() } : {}),
  };
}
