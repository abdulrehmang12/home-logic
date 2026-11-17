# Home Logic implementation report

Completed: 17 November 2026  
Project: `D:\Work\home-logic`

## Summary

The initial audit is in [website-improvement-audit.md](./website-improvement-audit.md). This implementation pass addressed the highest confirmed trust and presentation gaps without changing the site's brand, routes or article text: the privacy policy now reflects the AdSense code already present, and each of the eight published articles has an original, optimized editorial illustration with descriptive alt text and social image metadata.

No domain was purchased, nothing was deployed, no commit or push was made, no publisher ID was changed, and no ad unit, analytics product, AFS or RSOC code was added. The existing AdSense loader was preserved.

## Files changed

- `docs/website-improvement-audit.md` — recorded the initial findings, implementation and verification limits.
- `docs/implementation-report.md` — this report.
- `src/app/privacy-policy/page.tsx` — corrected advertising/cookie disclosure and linked Google's privacy and ad-preference references.
- `src/data/editorial.ts` — added image paths and alt text for each published article.
- `src/components/article-image.tsx` — added a reusable responsive image component using `next/image` with width/height reserved through a 16:9 aspect ratio.
- `src/app/search/article/[slug]/page.tsx` — added the article hero image, Article JSON-LD image, Open Graph image and Twitter summary image. The file already had a substantial uncommitted article-content diff before this work; that work was preserved.
- `src/app/page.tsx` — added images to featured and latest guide listings.
- `src/app/category/[slug]/page.tsx` — added images to published guide listings.
- `src/app/search/page.tsx` — added images to published search results.
- `public/images/articles/` — added eight original SVG editorial illustrations and eight 1200×675 WebP exports.

## Content and images

The eight existing articles remain the published set. No new article was created and no article facts, dates, summaries, titles, source references, or article prose were rewritten in this pass. The images are original conceptual illustrations, not stock photos or representations of real people or properties. WebP files are approximately 8–19 KB each in this export. Alt text describes the illustration without repeating article keywords unnaturally.

Images are shown on article pages, homepage featured/latest guides, category guide lists, search results and related-guide cards. The article WebP is also referenced by Open Graph, Twitter card and Article JSON-LD metadata. Canonical URL generation and existing publication/modification dates were left unchanged.

## Privacy and monetization

The previous Privacy Policy said no advertising script or service was integrated, which conflicted with the existing site-wide AdSense loader in `src/app/layout.tsx`. The policy now says the code is installed, describes possible advertising cookies/identifiers and data processing with qualified language, explains that code presence does not establish that ads are serving, and links Google's partner-site privacy explanation, AdSense cookie guidance and Google Ads Settings.

`public/ads.txt` is still absent. Owner action: check the AdSense account for the exact authorized-seller line and publish only Google's supplied text at `public/ads.txt` if provided. No seller line was guessed or added.

No CMP was found in the inspected application source. The owner must check AdSense Privacy & Messaging, personalization settings and regional traffic. If personalized ads are served to people in the EEA, UK or Switzerland, select a Google-certified CMP integrated with IAB TCF according to Google's current requirements. This implementation does not add a homemade consent banner or claim CMP compliance.

The Google publisher ID `ca-pub-2409034003486588` and its existing root-layout loader were not altered. The codebase scan found one loader and no ad units, analytics tags, AFS/RSOC code or tracking parameters. Account-level Auto ads and live serving status cannot be determined from source code.

## SEO and route verification

- Article hero images were added to article social metadata and JSON-LD.
- Existing metadata helpers, canonical host, canonical routes, sitemap and robots configuration were not changed.
- The local production build returned HTTP 200 for the homepage, search, About, Contact, Privacy Policy, Terms, Disclaimer, Resources, nine category routes and eight article routes.
- Unknown article slug returned HTTP 404.
- All eight new WebP paths returned HTTP 200 with `image/webp` content type.
- Local sitemap returned HTTP 200 and contained 24 URLs; robots returned HTTP 200.
- Planned topics remain outside published search results and sitemap because those continue to use `publishedEntries`.

## Validation

- `npm.cmd run lint` — passed.
- `npm.cmd run build` — passed; Next.js 16.4.6 generated all 22 app pages successfully.
- `git diff --check` — passed with no whitespace errors.
- Local HTTP route checks — passed for the routes listed above.

No real browser was used in this implementation pass. Therefore, visual layout, keyboard interaction, real-device mobile usability, console errors, Lighthouse results and Core Web Vitals have not been verified. The live production host could not be checked from the available environment because external DNS/network access was unavailable in the earlier audit attempt.

## Remaining owner and pre-launch work

1. Obtain the exact `ads.txt` line from the AdSense dashboard if Google supplies one, then add it and verify `/ads.txt` on production.
2. Confirm advertising serving status, Auto ads/unit configuration, personalization choices, vendor settings and consent requirements in AdSense.
3. Configure and verify an appropriate certified CMP if required for the site's ad configuration and audience regions.
4. Run browser-based desktop/mobile visual QA, keyboard checks, accessibility checks and Lighthouse/Core Web Vitals measurements after the changes are deployed to a preview environment.
5. Verify the production website, external source links, canonical redirects, sitemap and robots from an independent network.
6. Confirm article publication and update dates against the publisher's source records; this pass preserved existing dates but did not independently validate their history.
7. Review article-specific content and sources for current factual accuracy before submission. Lint/build and route success do not establish editorial accuracy or guarantee AdSense approval.

## Assessment

The source tree builds and the local route checks pass. The confirmed privacy-policy conflict is corrected, and the article imagery gap is addressed. Home Logic is not fully verified for production or AdSense submission yet: the missing `ads.txt` decision, AdSense/CMP account settings, browser-based accessibility/performance checks, live-domain checks, and date/source confirmation remain open. AdSense approval or revenue is not guaranteed.
