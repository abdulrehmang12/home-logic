
import type { Metadata } from "next";
import Script from "next/script";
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
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID && <>
          <meta name="google-adsense-account" content={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID} />
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}`}
            crossOrigin="anonymous"
          />
        </>}
      </head>
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K9WC2HDT"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#172b46] focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.id='gtm-loader';j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;if(!d.getElementById(j.id)){f.parentNode.insertBefore(j,f);}
})(window,document,'script','dataLayer','GTM-K9WC2HDT');`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
