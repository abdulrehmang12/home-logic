import type { Metadata } from "next";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const siteBaseUrl = configuredSiteUrl ? new URL(configuredSiteUrl) : undefined;

export function canonicalMetadata(pathname: string): Pick<Metadata, "alternates"> {
  return siteBaseUrl
    ? { alternates: { canonical: new URL(pathname, siteBaseUrl).toString() } }
    : {};
}
