# Home Logic — production verification and AdSense readiness follow-up

**Prepared:** 27 November 2026  
**Project:** `D:\Work\home-logic`  
**Production site:** [www.homelogiccanada.com](https://www.homelogiccanada.com)  
**Scope:** Live HTTP checks, current source review, four priority articles, publisher pages, and local changes. No production settings were changed and no changes were deployed.

## Executive assessment

**Recommendation: Recheck after publication.**

The live site’s redirect destinations, priority article responses, sitemap, robots rules, AdSense tags and ads.txt passed the checks below. The four priority articles already contain substantial, practical Canadian guidance, supported by relevant Canadian sources and meaningful limitations; I left their article text unchanged. Google’s “Low-value content” decision cannot be diagnosed from the repository or these HTTP checks.

Local improvements are not on production yet. The live About page still includes an unverified statement that an individual operates the site; the live Privacy Policy is still the November 17 version. Review and publish the local About, Editorial Standards and Privacy changes before relying on them for publisher transparency. Owner confirmation remains necessary for the public owner identity, Vercel project settings, email retention and AdSense consent/ad settings. Do not request a new AdSense review until after publication and a live recheck.

## 1. Live redirects and preferred host

Tested with `curl.exe -L` on 27 November 2026. Every final destination below returned HTTP 200. Redirect responses were permanent HTTP 308; there were no loops.

### Preferred-home URL variants

| Requested URL | Redirect chain | Final result |
|---|---|---|
| `http://homelogiccanada.com/` | 308 to `https://homelogiccanada.com/`; 308 to `https://www.homelogiccanada.com/` | 200, 2 redirects |
| `https://homelogiccanada.com/` | 308 to `https://www.homelogiccanada.com/` | 200, 1 redirect |
| `http://www.homelogiccanada.com/` | 308 to `https://www.homelogiccanada.com/` | 200, 1 redirect |
| `https://www.homelogiccanada.com/` | None | 200 |

### Seven Search Console redirect examples

| Requested URL | Permanent redirect destination | Final result |
|---|---|---|
| `https://homelogiccanada.com/category/property` | `https://www.homelogiccanada.com/category/property` | 200, 1 redirect |
| `https://homelogiccanada.com/search/article/personal-loans-canada` | `https://www.homelogiccanada.com/search/article/personal-loans-canada` | 200, 1 redirect |
| `https://homelogiccanada.com/category/home-insurance` | `https://www.homelogiccanada.com/category/home-insurance` | 200, 1 redirect |
| `http://homelogiccanada.com/` | HTTP apex → HTTPS apex → HTTPS www | 200, 2 redirects |
| `http://www.homelogiccanada.com/` | `https://www.homelogiccanada.com/` | 200, 1 redirect |
| `https://homelogiccanada.com/` | `https://www.homelogiccanada.com/` | 200, 1 redirect |
| `https://homelogiccanada.com/search/article/window-roof-replacement` | `https://www.homelogiccanada.com/search/article/window-roof-replacement` | 200, 1 redirect |

The two-step HTTP-apex homepage chain is real but terminates correctly. The first redirect is Vercel’s HTTP-to-HTTPS upgrade and the second moves apex to www. No redirect configuration was changed; shortening the chain would involve deployment routing and is not needed to fix a broken destination.

## 2. Four previously unindexed articles

Each production URL returned **200**, with no redirect. The page included a visible H1, title and description metadata, a self-referencing canonical, server-rendered article text, and Article JSON-LD whose headline matched the H1. The JSON-LD parsed as JSON and had `@type: Article`. No `noindex` was present in HTML and no `X-Robots-Tag` header was returned.

| URL | Visible title | Approx. rendered article-body words* | Result |
|---|---|---:|---|
| `/search/article/first-time-home-buyer-guide-canada` | First-Time Home Buyer Guide in Canada | 3,274 | 200; self-canonical; Article data valid |
| `/search/article/smart-home-repair` | Smart Home Repair and Maintenance Guide | 2,227 | 200; self-canonical; Article data valid |
| `/search/article/tenant-insurance-guide-canada` | Tenant Insurance in Canada: Coverage, Costs and What Renters Need to Know | 4,064 | 200; self-canonical; Article data valid |
| `/search/article/understanding-mortgages-canada` | Understanding Mortgages in Canada | 2,282 | 200; self-canonical; Article data valid |

\*Counts are approximate rendered article-region text, including headings, FAQs and tables; they are not a quality score and differ from the source-only estimates in the companion audit.

I extracted 19 unique internal destinations linked from these four live pages. All returned 200 with no redirects. Eleven unique optimized image URLs referenced by the pages and related guides also returned 200. These checks confirm reachability, not Google indexing.

## 3. Sitemap, robots, search, AdSense and ads.txt

- `/sitemap.xml`: HTTP 200, `application/xml`, parsed as valid XML. It contains **27 unique URLs**: 7 static pages, 9 categories and 11 articles. Every URL uses HTTPS and www. No duplicate, search-result or redirect-source URL was found.
- `/robots.txt`: HTTP 200; allows `/`; references `https://www.homelogiccanada.com/sitemap.xml`.
- `/search`: production HTML retains `noindex,follow`; it does not appear in the sitemap.
- Homepage: exactly one AdSense loader script and one `google-adsense-account` meta tag, both using `ca-pub-2409034003486588`.
- `/ads.txt`: HTTP 200 with `google.com, pub-2409034003486588, DIRECT, f08c47fec0942fa0`.

## 4. Article review and content changes

I reviewed the full source for the four priority articles. I made **no article-body or source-link changes** because the existing text already covers the requested decision areas with meaningful examples, practical checklists/tables, Canadian context, source links and appropriate qualifications:

- **Understanding Mortgages in Canada:** explains term versus amortization, fixed and variable structures, payment changes, pre-approval limits, qualification, down payment/default insurance, renewal and switching. Its hypothetical payment example states its assumptions; I independently recalculated the payment and total interest shown and confirmed the arithmetic. FCAC’s live [mortgage overview](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/choose-mortgage.html) and [pre-approval guide](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preapproval-qualify-mortgage.html) support the related concepts.
- **First-Time Home Buyer Guide in Canada:** walks from budgeting through financing, offer conditions, inspection, closing and move-in. It distinguishes FHSA and HBP eligibility and, in text checked November 17, includes CRA’s stated $60,000 HBP withdrawal limit and temporary repayment relief for first withdrawals during 2026–2028. This matches the current [CRA Home Buyers’ Plan page](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html). It cautions readers to verify provincial programs and transaction costs.
- **Tenant Insurance in Canada:** distinguishes contents, liability and additional living expenses; gives a coverage comparison, inventory method, quote questions, claim steps and exclusions. The landlord-insurance and tenant-policy distinction links to [FCAC’s home-insurance guidance](https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html). The Ontario standard-lease reference is explicitly Ontario-specific; its URL returned 200 in the direct HTTP check.
- **Smart Home Repair and Maintenance Guide:** includes safe troubleshooting order, device updates, account security, privacy, offline/backup considerations and when to contact a manufacturer or qualified technician. Its router and device-lifecycle material is consistent with the [Canadian Centre for Cyber Security router guidance](https://www.cyber.gc.ca/en/guidance/routers-cyber-security-best-practices-itsap80019) and [ISED’s IoT consumer checklist](https://ised-isde.canada.ca/site/office-consumer-affairs/en/connected-consumer/internet-things-iot-checklist-consumers).

No new article sources were added or corrected. The source pages above were checked against current official material. This was not an exhaustive live status check of every reference across all eleven articles; the companion source audit lists references that merit periodic checking.

## 5. Publisher transparency and privacy

### Verified live state

- The live About page still says the site is “personally managed and operated by an individual publisher.” The repository contains no verified owner name, biography, credentials, Canadian residency, office or company registration to substantiate more specific identity claims.
- The live About page describes research and corrections but had no advertising-independence section.
- The live Privacy Policy was last dated November 17, 2026. Its AdSense description is appropriately conditional and says the code does not prove ads are being served. The live production headers identify Vercel. The code contains no contact form and no separate analytics product/script; Contact uses a `mailto:` link.
- Consent configuration, actual AdSense personalization, Vercel project/logging settings, additional providers and mailbox retention are not discoverable from the repository or public HTTP response.

### Local changes pending review

- About now identifies Home Logic as the publisher and responsible editorial publisher, without naming an individual or implying licensed review. Editorial Standards now prefer primary sources for rules/programs, state a correction approach, and distinguish the verified AdSense code from whether ads are served. It calls for clear labeling and separation if sponsored material is introduced.
- Privacy Policy now explains that the contact link opens the reader’s email application and that no website message form exists. It identifies Vercel as the observed production host and links the [Vercel Privacy Notice](https://vercel.com/legal/privacy-notice). It no longer asserts an unverified security practice or fixed retention period. The policy leaves Vercel settings and additional providers unverified.
- The public owner’s identity remains intentionally undisclosed pending owner instruction. Confirm email retention and any consent/ad settings before publication. No legal-compliance guarantee is made.

## 6. Other confirmed defect and local changes

Six guide-listing read-time labels disagreed with the corresponding article pages. In `src/data/editorial.ts`, I aligned the listings for insulation (7 min), mortgages (7), tenant insurance (15), personal loans (7), home insurance (8) and car insurance (8). Local checks confirmed each article page and category listing now agree.

Files changed:

- `src/app/about/page.tsx` — publisher wording and editorial standards.
- `src/app/privacy-policy/page.tsx` — actual contact path, hosting provider, provider notice and non-claims about retention.
- `src/data/editorial.ts` — six reading-time labels.
- `docs/adsense-search-readiness-audit-2026-11-27.md` — updated source audit with live findings.
- `docs/adsense-readiness-follow-up-2026-11-27.md` — this production follow-up.

## 7. Local verification

- `npm.cmd run lint`: passed.
- `npm.cmd run build`: passed.
- `git diff --check`: passed.
- Local route smoke checks: all 11 article routes, 9 categories, core pages, sitemap and robots returned 200; internal-link crawl found no broken route and local image checks passed.
- Rendered local `/search` retained `noindex,follow`; article pages retained self-canonicals and Article schema. The six changed listing read times matched article pages.

These checks apply to the local working tree. The live site has not been changed by this work.

## 8. Remaining risks and manual actions

1. Review the local publisher/advertising/Privacy copy. Confirm whether the individual owner should be named; no personal name or details have been added.
2. Confirm the actual Vercel project settings/log retention, email account retention, any other third-party services, and AdSense consent/personalization configuration.
3. Publish only after review, then recheck the live About, Editorial Standards and Privacy pages, the six read-time labels, ads.txt and AdSense tags.
4. In Search Console, use URL Inspection to check Google's selected canonical and indexing state for the four pages. A successful response does not mean Google has indexed a URL; do not repeatedly request indexing.
5. In AdSense, check the current Low-value content status yourself and consider requesting a review only after the approved changes are published and verified. No account changes or review requests were made.

## AdSense readiness recommendation

**Recheck after publication.** Production technical checks passed, and the four priority articles provide substantial utility. However, the locally improved publisher and privacy disclosures are not live, the public owner identity and account-level privacy/ad settings need confirmation, and the breadth of nine categories with eleven guides remains a positioning weakness. Once the owner has reviewed and published the changes, recheck the affected live pages before deciding whether to request another AdSense review. Approval is not guaranteed.
