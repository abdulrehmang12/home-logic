# Home Logic website improvement audit

Audit started: 17 November 2026  
Project: `D:\Work\home-logic`  
Production origin configured in code: `https://www.homelogiccanada.com`

## Scope and method

This initial audit is based on source inspection of the Next.js App Router project, a repository and dependency inventory, the current Git diff, route/data registries, shared layouts, metadata helpers, content templates, and a scan for advertising and tracking code. It is not a complete live-browser or live-domain audit: the available environment could not resolve the production hostname, no local server was running at the initial inspection, and Google/Vercel account settings are not available here.

## Existing project and routes

- Framework: Next.js 16.4.6 App Router, React 19, TypeScript, Tailwind CSS; lint and production build scripts are present.
- Main routes: `/`, `/search`, `/search/article/[slug]`, `/category/[slug]`, `/about`, `/contact`, `/resources`, `/privacy-policy`, `/terms`, `/disclaimer`, `/sitemap.xml`, and `/robots.txt`.
- The content registry contains nine categories and eight published articles. Planned editorial topics are separate from published entries; search and sitemap are built from published entries only.
- The shared article template provides breadcrumbs, introduction, table of contents, sections, optional comparison tables/checklists, FAQs, references, related guides, disclaimer, and Article JSON-LD.
- The homepage has category discovery, search, featured guides, latest guides, and popular topics. Category hubs include educational sections, guides, checklists, questions, FAQs, and related topics.
- The header exposes Home, Categories, Latest guides, Resources, About, and Search guides; it wraps on narrow screens but has no collapsible mobile menu. Footer includes company/legal/resource links. Contact email is displayed on the Contact page.
- No article-specific image assets exist; `public/` only contains default Next/Vercel SVGs. Article, category, homepage, search, and related-guide listings therefore lack relevant imagery.

## Findings by priority

### Critical

No confirmed critical source-level breakage was found in this initial audit. Production availability, ad serving and Google review status could not be verified from this environment.

### High priority

1. **Privacy disclosure contradicts installed advertising code.** `src/app/layout.tsx` loads the Google AdSense library site-wide with publisher ID `ca-pub-2409034003486588`, while `src/app/privacy-policy/page.tsx` says no advertising scripts or advertising service are integrated and promises to revise the policy before enabling them. That statement is now inaccurate and should be replaced with a qualified description of the installed Google tag, possible cookie/identifier use, settings, and the fact that active ad serving/configuration has not been confirmed.
2. **No `ads.txt` is present.** `public/ads.txt` does not exist. Do not guess the seller line; retrieve the exact entry from the AdSense account and publish it at `/ads.txt` if Google provides one.
3. **No article imagery.** No relevant article image files or image metadata are present. This leaves article pages and guide cards without the requested editorial visual context and misses useful image alt text, dimension reservation, and social-image metadata opportunities.
4. **European consent configuration is unknown.** No CMP implementation is present in the inspected source. If personalized ads are served to users in the EEA, UK or Switzerland, Google requires a certified CMP integrated with IAB TCF. Traffic, AdSense privacy configuration and account messaging must be checked by the owner; do not substitute a homemade banner for the certified flow.

### Medium priority

1. **Mobile navigation wraps rather than collapsing.** `src/components/site-header.tsx` keeps all navigation links visible and wraps them below the brand on smaller screens. This remains operable in source and is not necessarily broken, but should be rechecked in a real browser at narrow widths and may occupy substantial vertical space.
2. **Performance has not been measured in a browser.** Article image work and any future advertising scripts can affect LCP, CLS and interaction performance. No Lighthouse or field Core Web Vitals data was available during this source audit.
3. **Live HTTP and link checks remain unverified.** The execution environment could not resolve `www.homelogiccanada.com`; this is an environment DNS failure and does not establish that the public site is down. Internal links were reviewed structurally, not clicked in a browser.
4. **Privacy details depend on production configuration.** The repository scan confirms a Google ad loader but cannot reveal AdSense account settings, consent signals, enabled vendors, serving status, hosting logs/retention, or regional traffic. The policy must describe known code accurately and avoid claims about unknown runtime configuration.

### Low priority

1. **Image/social metadata could be more complete.** Current shared canonical metadata sets canonical and Open Graph title/description/url, but no article-specific image or Twitter card fields are configured.
2. **No evidence of duplicate AdSense tags or unapproved monetization code was found.** There is one global Google AdSense loader and no ad units, analytics tags, RSOC/AFS scripts, fabricated publisher parameters, or automatic ad-click/search code in scanned application and public files.

## SEO and infrastructure checks

- `src/lib/seo.ts` canonicalizes the site to `https://www.homelogiccanada.com` and rejects an unexpected site origin.
- `next.config.ts` permanently redirects the non-www host to the www host.
- `src/app/sitemap.ts` emits seven static informational pages, nine category pages, and eight published articles (24 URLs); search is excluded.
- `src/app/robots.ts` allows crawling and names the www sitemap.
- Article and category metadata are generated from their data records. The search route is noindex/follow. Article pages have Article JSON-LD; the homepage has one WebSite JSON-LD object.
- No separate Organization JSON-LD, fake ratings, or fabricated author credentials were found. Article schema uses Home Logic attribution and existing dates; those historical dates still require owner/source confirmation before being represented as independently verified.

## Monetization and trust review

- Existing publisher ID and Google AdSense bootstrap are present once in the root layout. Preserve both. No ad placements are configured in the source inspected, and no ad is being enabled by this work.
- The About page describes Home Logic as an independent publication personally managed and operated by an individual publisher; no invented editor, expert team, credential or company registration was found.
- The Contact page uses `contact@homelogiccanada.com`; no invented phone number or address was found.
- Terms and Disclaimer make the educational scope clear. The Privacy Policy is the confirmed trust issue because it describes a pre-advertising state despite the installed script.
- `public/ads.txt` is absent. Owner action: check AdSense for its exact authorized-seller line; add only that exact line if supplied.
- Owner action: review AdSense Privacy & Messaging and ad-personalization configuration, geographic traffic, and certified CMP requirements before serving personalized ads in the EEA, UK or Switzerland.

## Git safety

At the start of work, `git status --short` showed a single existing uncommitted change: `src/app/search/article/[slug]/page.tsx`. It contains substantial prior article edits. This audit preserves it; no reset, staging, commit or push was performed.

## Verified Google references

- [Google AdSense: How AdSense uses cookies](https://support.google.com/adsense/answer/7549925)
- [Google AdSense: Required content](https://support.google.com/adsense/answer/1348695?hl=en)
- [Google Publisher Policies](https://support.google.com/adsense/answer/10502938)
- [Google: CMP requirements for serving ads in the EEA and UK](https://support.google.com/adsense/answer/13554116?hl=en)
- [Google AdSense: ads.txt guide](https://support.google.com/adsense/answer/9785052?hl=en)

## Work completed in this implementation pass

- Replaced the contradictory pre-advertising statements in `src/app/privacy-policy/page.tsx`. The page now discloses the installed AdSense code, describes possible cookie/identifier and ad-request data use conditionally, distinguishes installed code from confirmed ad serving, links Google's partner-site privacy explanation and AdSense cookie guidance, and links Google Ads Settings. It does not claim that a CMP is installed or that the site is legally compliant.
- Added eight original editorial vector illustrations under `public/images/articles/`, each exported as a 1200×675 WebP for delivery. The source SVGs are also kept with the assets. The illustrations are conceptual diagrams, not photographs or depictions of real case studies.
- Added image paths and descriptive alt text for all eight published articles in `src/data/editorial.ts`, with a reusable `src/components/article-image.tsx` component.
- Displayed the images on article hero sections, homepage featured and latest guide listings, category guide listings, search results, and related article cards. Article metadata includes its WebP in Open Graph and Twitter card data; Article JSON-LD now includes the same image URL. Existing canonical URLs, article content, dates and author attribution remain unchanged.

## Verification performed after changes

- `npm.cmd run lint`: passed.
- `npm.cmd run build`: passed with Next.js 16.4.6; all 22 generated app pages completed.
- Local production server route checks: homepage, search, About, Contact, Privacy Policy, Terms, Disclaimer, Resources, all nine categories and all eight published articles returned HTTP 200.
- Unknown article route returned HTTP 404.
- All eight article WebP image URLs returned HTTP 200 and `image/webp` content type.
- Local sitemap returned HTTP 200 and contained 24 `<loc>` entries. Robots returned HTTP 200.
- Privacy page output contained the new installed-AdSense disclosure.
- `git diff --check`: no whitespace errors.

These checks validate the local production build and route responses. They do not replace visual browser testing, an accessibility audit, Lighthouse/Core Web Vitals measurement, live production checks, source-by-source fact-checking, or review of settings in Google AdSense/Vercel.

