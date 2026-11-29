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

export function canonicalUrl(pathname: string): string {
  return new URL(pathname, siteBaseUrl).toString();
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return (JSON.stringify(data) ?? "").replace(/</g, "\\u003c");
}

export function canonicalMetadata(
  pathname: string,
  title?: string,
  description?: string,
): Pick<Metadata, "alternates" | "openGraph"> {
  const pageUrl = canonicalUrl(pathname);

  return {
    alternates: { canonical: pageUrl },
    ...(title && description
      ? {
          openGraph: {
            type: "website" as const,
            url: pageUrl,
            siteName: "Home Logic",
            locale: "en_CA",
            title,
            description,
          },
        }
      : {}),
  };
}
