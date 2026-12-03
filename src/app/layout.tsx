
import type { Metadata } from "next";
import "./globals.css";
import { organizationJsonLd, serializeJsonLd, siteBaseUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteBaseUrl,
  title: {
    default: "Home Logic | Canadian Consumer & Home Guides",
    template: "%s | Home Logic",
  },
  description:
    "Guides for Canadian readers on mortgages, loans, insurance, vehicles, property, home repairs and renovations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <meta name="google-adsense-account" content="ca-pub-2409034003486588" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2409034003486588"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#172b46] focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
