import type { MetadataRoute } from "next";
import { categories, publishedEntries } from "@/data/editorial";
import { siteBaseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteBaseUrl) return [];

  const staticPaths = ["/", "/about", "/editorial-policy", "/contact", "/resources", "/privacy-policy", "/cookie-policy", "/terms", "/disclaimer"];
  const urls: MetadataRoute.Sitemap = [
    ...staticPaths.map((path) => ({ url: new URL(path, siteBaseUrl).toString() })),
    ...categories.map((category) => ({ url: new URL(`/category/${category.slug}`, siteBaseUrl).toString() })),
    ...publishedEntries.map((entry) => ({
      url: new URL(`/search/article/${entry.slug}`, siteBaseUrl).toString(),
      lastModified: entry.updatedAt ? new Date(`${entry.updatedAt}T00:00:00.000Z`) : undefined,
    })),
  ];

  return urls;
}
