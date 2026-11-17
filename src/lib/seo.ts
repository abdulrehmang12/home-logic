import type { Metadata } from "next";

const canonicalOrigin = "https://www.homelogiccanada.com";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || canonicalOrigin;
const parsedSiteUrl = new URL(configuredSiteUrl);

if (parsedSiteUrl.hostname === "homelogiccanada.com" || parsedSiteUrl.hostname === "www.homelogiccanada.com") {
  parsedSiteUrl.protocol = "https:";
  parsedSiteUrl.hostname = "www.homelogiccanada.com";
  parsedSiteUrl.port = "";
  parsedSiteUrl.pathname = "/";
  parsedSiteUrl.search = "";
  parsedSiteUrl.hash = "";
}

if (parsedSiteUrl.origin !== canonicalOrigin) {
  throw new Error(`NEXT_PUBLIC_SITE_URL must use ${canonicalOrigin}`);
}

export const siteBaseUrl = new URL(canonicalOrigin);

export function canonicalMetadata(
  pathname: string,
  title?: string,
  description?: string,
): Pick<Metadata, "alternates" | "openGraph"> {
  const canonicalUrl = new URL(pathname, siteBaseUrl).toString();

  return {
    alternates: { canonical: canonicalUrl },
    ...(title && description
      ? {
          openGraph: {
            type: "website" as const,
            url: canonicalUrl,
            siteName: "Home Logic",
            locale: "en_CA",
            title,
            description,
          },
        }
      : {}),
  };
}
