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
export const organizationId = canonicalUrl("/#organization");
export const websiteId = canonicalUrl("/#website");

export function canonicalUrl(pathname: string): string {
  return new URL(pathname, siteBaseUrl).toString();
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: "Home Logic",
    url: canonicalUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: canonicalUrl("/images/home-logic-canada-logo.png"),
      width: 476,
      height: 296,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: "Home Logic",
    url: canonicalUrl("/"),
    publisher: { "@id": organizationId },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${canonicalUrl("/search")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function collectionPageJsonLd(page: {
  name: string;
  description: string;
  url: string;
  citations?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page.name,
    description: page.description,
    url: page.url,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    ...(page.citations?.length ? { citation: page.citations } : {}),
  };
}

export function articleJsonLd(article: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image: string;
  about?: string;
  isAccessibleForFree?: boolean;
  citations?: string[];
  author?: { name: string; url: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    mainEntityOfPage: article.url,
    author: article.author ? { "@type": "Person", name: article.author.name, url: article.author.url } : { "@id": organizationId },
    publisher: { "@id": organizationId },
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    image: article.image,
    ...(article.about ? { about: { "@type": "Thing", name: article.about } } : {}),
    ...(article.isAccessibleForFree === true ? { isAccessibleForFree: true } : {}),
    ...(article.citations?.length ? { citation: article.citations } : {}),
  };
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
): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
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
            images: [{ url: canonicalUrl("/images/home-logic-canada-logo.png"), width: 1200, height: 675, alt: "Home Logic Canada" }],
          },
        }
      : {}),
    ...(title && description ? {
      twitter: {
        card: "summary_large_image" as const,
        title,
        description,
        images: [{ url: canonicalUrl("/images/home-logic-canada-logo.png"), width: 1200, height: 675, alt: "Home Logic Canada" }],
      },
    } : {}),
  };
}
