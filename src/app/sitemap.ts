import type { MetadataRoute } from "next";
import { categories, publishedEntries } from "@/data/editorial";
import { siteBaseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteBaseUrl) return [];

  const staticPaths = ["/", "/about", "/editorial-policy", "/contact", "/resources", "/privacy-policy", "/cookie-policy", "/terms", "/disclaimer"];
  const urls: MetadataRoute.Sitemap = [
    ...staticPaths.map((path) => ({ url: new URL(path, siteBaseUrl).toString() })),
    ...categories.map((category) => ({ url: new URL(`/category/${category.slug}`, siteBaseUrl).toString() })),
    ...publishedEntries.map((entry) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.updatedAt) || Number.isNaN(Date.parse(`${entry.updatedAt}T00:00:00.000Z`))) {
        throw new Error(`Invalid updatedAt date for published guide: ${entry.slug}`);
      }
      return {
        url: new URL(`/search/article/${entry.slug}`, siteBaseUrl).toString(),
        lastModified: new Date(`${entry.updatedAt}T00:00:00.000Z`),
      };
    }),
  ];

  return urls;
}
