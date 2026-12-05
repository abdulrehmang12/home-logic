# Search Console Indexing and Canonicalisation Audit

**Date:** 2026-11-29  
**Project:** Home Logic, local checkout at `D:\Work\home-logic`  
**Production origin:** `https://www.homelogiccanada.com`

## Executive summary

The seven reported redirect sources work as canonicalisation redirects. All return permanent 308 responses and reach the intended HTTPS www destination with HTTP 200. Six take one hop; the bare HTTP apex homepage takes two hops because HTTPS is established first and the host is then canonicalised. No redirect rule needed changing, and redirect sources should remain excluded from indexing.

The four discovered-not-indexed articles are technically eligible on production: each returns 200, has a self-referencing canonical, no robots or X-Robots noindex, server-rendered article content, Article structured data, and a production sitemap entry. Each is internally discoverable. Search Console's crawl date and Google-selected canonical could not be read because no authenticated Search Console session or connector was available. No site-side technical defect was found that explains Google's current indexing decision.

There is a separate, confirmed production/local release gap. The local source and build contain 14 published articles and a 30-URL sitemap, but production currently exposes only 11 articles and a 27-URL sitemap. The three locally published November 27 guides return 404 on production and are absent from its sitemap. They are present and linked locally. This requires a deployment after owner approval; no deployment was made.

The first-time buyer guide also omitted the currently available CRA first-time home buyer GST/HST rebate. I added a concise, eligibility-qualified explanation with direct CRA references and recorded the real update date. I also recalculated the 14 displayed reading-time labels from article text at 220 words per minute, rounded up. No article URLs changed, and no redirect, canonical, robots, advertising or account setting was changed.

## Scope and evidence

- Discovered routes from the current App Router source, editorial registry, public files, sitemap, navigation/footer and rendered local links: 31 HTML routes (7 indexable static pages, 9 categories, 14 articles, plus the intentional `/search` route), and 4 public endpoints/assets: `/sitemap.xml`, `/robots.txt`, `/icon.svg`, and `/ads.txt`.
- Production sweep: 44 unique URL inputs covering the 31 source routes, service endpoints and the seven reported plus three known legacy aliases. A later focused retry for sitemap lastmod and ads.txt encountered DNS resolution failures; those fields are marked unverified below.
- Local post-build check: 31 HTML routes and all four public endpoints returned 200. The local link graph had 443 unique page-to-page edges, no broken internal paths, no links to redirect aliases and no orphaned indexable routes. All 12 rendered local image URLs returned successfully.
- Production external-link check: 80 unique external source/credit URLs were attempted. Fifty returned 2xx/3xx. Thirty were inconclusive (9 returned 403, 10 returned 401, 11 failed at the network layer). These are not classified as dead links. Official CRA, FCAC, Ontario and CMHC references were additionally checked through authoritative public pages/search results where direct automated requests were blocked.
- No authenticated Search Console session/connector was available. No URL Inspection result, crawl date or Google-selected canonical is claimed.
- No browser session was available (`apps=[]`, `browsers=[]`), so rendered desktop/tablet/mobile and console checks were not completed.

## 1. Page with redirect: the seven reported URLs

Every initial request returned a permanent **308**. The final destination returned **200**, had the expected canonical and was present in the live sitemap. Production internal links use canonical destinations; the source URLs are not in the sitemap.

| Reported source | Production chain | Final canonical destination | Result |
|---|---|---|---|
| `https://homelogiccanada.com/category/property` | 308 → 200 | `https://www.homelogiccanada.com/category/property` | Pass; current category, not obsolete |
| `https://homelogiccanada.com/search/article/personal-loans-canada` | 308 → 200 | `https://www.homelogiccanada.com/search/article/personal-loans-canada` | Pass |
| `https://homelogiccanada.com/category/home-insurance` | 308 → 200 | `https://www.homelogiccanada.com/category/home-insurance` | Pass; current category, not obsolete |
| `http://homelogiccanada.com/` | 308 → `https://homelogiccanada.com/`; 308 → 200 | `https://www.homelogiccanada.com/` | Pass; two permanent hops, no loop |
| `http://www.homelogiccanada.com/` | 308 → 200 | `https://www.homelogiccanada.com/` | Pass; one permanent hop |
| `https://homelogiccanada.com/` | 308 → 200 | `https://www.homelogiccanada.com/` | Pass; one permanent hop |
| `https://homelogiccanada.com/search/article/window-roof-replacement` | 308 → 200 | `https://www.homelogiccanada.com/search/article/window-roof-replacement` | Pass |

**Cause:** the sources use HTTP and/or the apex host while the canonical site is HTTPS on www. The Next permanent host rule and production HTTPS redirect produce the observed 308s. Six sources reach the preferred URL in one hop. The bare HTTP apex goes through HTTPS apex and then HTTPS www, a two-hop platform/host sequence. Reducing that chain would require changing the hosting-layer redirect order; no Vercel or DNS setting was changed. The redirect report is not evidence that these source URLs should be indexable. A failed Search Console validation does not make a correct redirect defective.

Three additional existing legacy article aliases were also checked; each uses one permanent 308 and ends at a 200 canonical article:

| Legacy alias | Destination |
|---|---|
| `/search/article/smart-home-repair-maintenance` | `/search/article/smart-home-repair` |
| `/search/article/mortgages-canada` | `/search/article/understanding-mortgages-canada` |
| `/search/article/tenant-insurance-canada` | `/search/article/tenant-insurance-guide-canada` |

## 2. Discovered — currently not indexed: four separate checks

| Canonical article | Live status | Canonical / robots | SSR / Article data | Live sitemap and links | Diagnosis |
|---|---|---|---|---|---|
| `/search/article/first-time-home-buyer-guide-canada` | 200 | Self; no robots meta or X-Robots-Tag; robots.txt allows crawl | Main article present in HTML; Article JSON-LD; title, description and one H1 present | In sitemap; linked from its mortgage category, homepage and related buying/inspection guides | No technical block found. Google crawl/canonical selection unavailable. Added a current CRA rebate section locally. |
| `/search/article/smart-home-repair` | 200 | Self; no robots meta or X-Robots-Tag; robots.txt allows crawl | Main article present in HTML; Article JSON-LD; title, description and one H1 present | In sitemap; linked from smart-home category, homepage and related home guides | No technical block found. The article covers troubleshooting, compatibility, privacy, updates, maintenance and escalation. |
| `/search/article/tenant-insurance-guide-canada` | 200 | Self; no robots meta or X-Robots-Tag; robots.txt allows crawl | Main article present in HTML; Article JSON-LD; title, description and one H1 present | In sitemap; linked from home-insurance category, homepage and relevant home-insurance/buyer guides | No technical block found. Coverage and legal examples are qualified by contract and jurisdiction. |
| `/search/article/understanding-mortgages-canada` | 200 | Self; no robots meta or X-Robots-Tag; robots.txt allows crawl | Main article present in HTML; Article JSON-LD; title, description and one H1 present | In sitemap; linked from mortgage category, homepage and relevant finance/buyer guides | No technical block found. The article explains contract structures and avoids presenting current market rates. |

The local and production titles/descriptions are relevant to each page. The article pages render their main content without requiring client-side JavaScript. The route implementation binds Article headline and main entity URL to the visible article and canonical; publication and modification dates come from the editorial registry. No old duplicate slug or conflicting canonical was found for these four.

### Content change made

The first-time buyer guide already explained the FHSA, Home Buyers' Plan, cash-to-close costs, provincial differences, pre-approval, offers and closing. It did not cover the active federal first-time buyer GST/HST rebate. I added the current federal price bands, the $50,000 maximum, the separate Ontario rebate caveat, new/substantially-renovated primary-home scope, eligibility/date limitations and the need to confirm the application route before budgeting. CRA sources are linked next to the claim and in the source list. The FHSA and HBP amounts and 2026–2028 repayment-relief statement were checked against current CRA guidance. The mortgage payment illustration was independently recalculated and matches its stated assumptions.

The Ontario standard-lease example in the tenant guide was checked against Ontario's current guide: it distinguishes liability insurance that the parties can agree to require from contents insurance that remains the tenant's choice. The article identifies it as an Ontario example, not a Canada-wide rule.

## 3. Intentional noindex and crawled-not-indexed status

- `/search` returns 200 with `noindex, follow`, has a self canonical, is allowed by robots.txt and is absent from the production and local sitemaps. Individual article routes do not inherit that noindex.
- The user-provided Crawled — currently not indexed report has 0 affected URLs and validation passed. No change was made for that issue; monitor it.
- The redirect source URLs remain redirecting and are expected not to be indexed.

## 4. Complete page-by-page route inventory

Expected indexability reflects the current local source. Production status is from the successful production sweep; local status is from the final local production build served with `next start`.

| URL | Expected indexable | Production | Local | Production canonical | Outcome |
|---|---|---:|---:|---|---|
| `https://www.homelogiccanada.com/` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/about` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/auto-insurance` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/heating-cooling` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/home-insurance` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/home-renovation` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/mortgages-home-loans` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/personal-loans` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/property` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/roofing-windows` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/category/smart-home` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/contact` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/disclaimer` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/privacy-policy` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/resources` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search` | No — intentional | 200 | 200 | Self | Intentional noindex,follow; excluded from sitemap |
| `https://www.homelogiccanada.com/search/article/bathroom-renovation-planning-canada` | Yes | 404 | 200 | Unavailable (no live canonical) | Live 404; local route 200; absent from production sitemap |
| `https://www.homelogiccanada.com/search/article/car-insurance-canada` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/debt-consolidation-canada` | Yes | 404 | 200 | Unavailable (no live canonical) | Live 404; local route 200; absent from production sitemap |
| `https://www.homelogiccanada.com/search/article/first-time-home-buyer-guide-canada` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/home-heating-guide` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/home-inspection-guide-canada` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/home-insulation-guide` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/home-insurance-canada` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/home-maintenance-checklist-canada` | Yes | 404 | 200 | Unavailable (no live canonical) | Live 404; local route 200; absent from production sitemap |
| `https://www.homelogiccanada.com/search/article/personal-loans-canada` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/smart-home-repair` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/tenant-insurance-guide-canada` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/understanding-mortgages-canada` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/search/article/window-roof-replacement` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |
| `https://www.homelogiccanada.com/terms` | Yes | 200 | 200 | Self | Live 200; self-canonical; in sitemap |

### Public endpoint and asset checks

| Endpoint | Production | Local | Result |
|---|---:|---:|---|
| `/sitemap.xml` | 200 | 200 | Production contained 27 canonical locations; local XML parsed successfully with 30. |
| `/robots.txt` | 200 | 200 | Allows public crawling and references `https://www.homelogiccanada.com/sitemap.xml`. |
| `/icon.svg` | 200 | 200 | Available. |
| `/ads.txt` | DNS retry failed; not confirmed live in the focused retest | 200 | Local file still contains `google.com, pub-2409034003486588, DIRECT, f08c47fec0942fa0`. |

### Local route, metadata and graph results

- 31/31 HTML routes return 200 locally: homepage, 14 articles, 9 categories, About, Contact, Resources, Privacy Policy, Terms, Disclaimer and intentional `/search`.
- 30/30 intended indexable pages have self-referencing HTTPS www canonicals and appear once in the local sitemap. `/search` remains noindex and excluded.
- All local HTML routes have a title, meta description and exactly one H1. All 14 article routes have Article JSON-LD and server-rendered introduction content. No unintended noindex or X-Robots-Tag was found.
- Production had no duplicate canonical among 200 pages. The only repeated title was the shared not-found title on the three 404 article routes; those responses have no canonical and are noindex. Local indexable page titles are unique.
- 443 unique internal page-to-page edges; zero broken internal paths, zero links to redirecting aliases and zero orphan indexable routes.
- 12 rendered local image URLs checked, all returned successfully. The three November 27 guides have no hero image entry; the image component omits an image cleanly when none is supplied. No broken image placeholder was found.
- Local `adsbygoogle.js` loader and `google-adsense-account` verification meta each appear once on tested HTML routes with publisher ID `ca-pub-2409034003486588`.

## 5. Production sitemap, robots and canonical consistency

| Check | Production | Current local source/build |
|---|---|---|
| Sitemap locations | 27 total: 7 static pages, 9 categories, 11 articles | 30 total: 7 static pages, 9 categories, all 14 articles |
| Article coverage | 11/14; missing the three November 27 articles listed below | 14/14, each exactly once |
| Category coverage | 9/9, each once | 9/9, each once |
| Redirect aliases | None found | None |
| Search page | Excluded | Excluded |
| Host/scheme | All returned sitemap URLs use HTTPS and www | All 30 URLs use HTTPS and www |
| Duplicate locations | None | None |
| robots.txt | 200; allow `/`; canonical sitemap reference | Same; 200 |
| Article lastmod | Exact production values were not captured; a later focused request failed DNS | Generated from each article's real `updatedAt`; first-time buyer now has `2026-11-29T00:00:00.000Z` after a genuine content update |

### Confirmed production/local release gap

These pages are present in source, local sitemap, local internal-link graph and local build, but production currently returns 404 and its sitemap omits them:

| Local article | Production | Local | Category |
|---|---:|---:|---|
| `/search/article/home-maintenance-checklist-canada` | 404 | 200 | property |
| `/search/article/bathroom-renovation-planning-canada` | 404 | 200 | home-renovation |
| `/search/article/debt-consolidation-canada` | 404 | 200 | personal-loans |

The production deployment therefore predates these current local additions, or otherwise does not contain this checkout. That is an inference from the 404s and the 11-vs-14 sitemap count; no Vercel deployment record was available to verify the exact release. No deployment was made. Until an approved deployment, production cannot serve or index these three guides. The category page code explicitly says when no guide is published and still supplies a category-specific overview and references; it does not claim an empty listing contains guides.

## 6. Article content, reading time and source review

Word counts are estimates from article source content: introduction, headings, prose, tables, lists/checklists and FAQs. Navigation, repeated layout, source lists and related-card templates are excluded. Reading-time labels were recalculated at 220 words per minute and rounded up; the count is a UX estimate, not a quality score.

| Article | URL | Est. words | Read time | Content review |
|---|---|---:|---:|---|
| Window and Roof Replacement in Canada | `/search/article/window-roof-replacement` | 2,086 | 10 min read | Condition-led repair vs replacement; Canadian window ratings; roofing systems; quote scope, contractor selection, permits, safety and project sequencing. Does not invent a national replacement price. |
| Smart Home Repair and Maintenance Guide | `/search/article/smart-home-repair` | 1,890 | 9 min read | Practical network/device/app troubleshooting; compatibility across Wi-Fi, Bluetooth, Zigbee, Z-Wave and Matter; privacy, security updates, outage planning and safe escalation. |
| Home Heating Guide for Canadian Homeowners | `/search/article/home-heating-guide` | 1,725 | 8 min read | Compares common systems and heat pumps, discusses comfort and cost variables, maintenance and when to use a qualified technician; avoids unsupported savings claims. |
| Home Insulation Guide for Canadian Homes | `/search/article/home-insulation-guide` | 1,611 | 8 min read | Explains R-value, common materials, air sealing, moisture and older-home safety, plus project planning and contractor follow-up. |
| First-Time Home Buyer Guide in Canada | `/search/article/first-time-home-buyer-guide-canada` | 2,977 | 14 min read | Practical sequence from budget/down payment and qualification through offers, due diligence, closing and move-in; Canadian provincial/territorial variation is explicit. Added a CRA-based federal GST/HST rebate explanation and Ontario caveat on 2026-11-29. |
| Understanding Mortgages in Canada | `/search/article/understanding-mortgages-canada` | 1,943 | 9 min read | Explains term vs amortization, fixed/variable payment structures, qualification, fees, insurance, renewal and written offer comparisons. Its $400,000 example is explicitly hypothetical; the payment calculation was independently checked using the stated Canadian compounding convention. |
| Home Inspection Guide in Canada: What Buyers Need to Know | `/search/article/home-inspection-guide-canada` | 3,592 | 17 min read | Clear scope limits, inspector selection and fees, safety/environmental limits, specialist follow-up, and condominium/new/rural property differences. Does not treat an inspection as a guarantee. |
| Personal Loans in Canada: A Complete Guide | `/search/article/personal-loans-canada` | 1,859 | 9 min read | Compares product structure, total borrowing cost, fees, repayment, security, lender checks and alternatives without inventing current rates or lender rankings. |
| Home Insurance in Canada: Complete Guide | `/search/article/home-insurance-canada` | 2,102 | 10 min read | Covers insured interests, common perils/exclusions, water, limits, deductibles, replacement cost vs actual cash value, inventories and claims; no blanket coverage promise. |
| Car Insurance in Canada: Complete Guide | `/search/article/car-insurance-canada` | 1,992 | 10 min read | Covers provincial insurance-system differences, common coverages, first-time drivers, comparable quote requests, optional physical damage and claim steps; no unsupported insurer ranking or price claim. |
| Tenant Insurance in Canada: Coverage, Costs and What Renters Need to Know | `/search/article/tenant-insurance-guide-canada` | 3,672 | 17 min read | Separates tenant and landlord interests; explains contents, liability, additional living expenses, limits, water exclusions, deductibles, quote comparison, roommates/students and claims. Ontario lease example is explicitly jurisdiction-limited. |
| Home Maintenance Checklist for Canadian Homeowners | `/search/article/home-maintenance-checklist-canada` | 1,281 | 6 min read | Property-specific records, risk-based priorities, seasonal prompts and safe next steps; avoids presenting one national schedule as universal. |
| Bathroom Renovation Planning in Canada | `/search/article/bathroom-renovation-planning-canada` | 1,193 | 6 min read | A focused first guide to project scope, moisture/ventilation, accessibility, local requirements, written comparable quotes, trade questions and closeout records. |
| Debt Consolidation in Canada: Options, Costs and Risks | `/search/article/debt-consolidation-canada` | 1,298 | 6 min read | Compares options by total cost and repayment, explains secured-borrowing risk, poor-credit limitations and Canadian credit-counselling/Licensed Insolvency Trustee pathways. |

All 14 articles have a distinct topic, source references and relevant related-guide links. The 220-word/minute pass corrected visible mismatches in both directions: the new maintenance, bathroom and debt guides were previously labelled 9–10 minutes at about 1,200–1,300 words, while several roughly 2,000-word guides were labelled 7–8 minutes. The labels now follow one consistent estimate.

### Source-link results

The 80 unique external references/credit links were checked with limited-concurrency GET requests. Fifty returned 2xx/3xx; 30 could not be adjudicated by that method (9 HTTP 403, 10 HTTP 401, 11 network errors). CMHC, Unsplash, Pexels and some government sites block automated requests or challenge them. Those results are not proof of broken URLs. Search checks confirmed current official pages for the core CMHC homebuying and condominium guides, FCAC mortgage/home-insurance guidance, CRA FHSA/HBP/GST-HST rules and Ontario's lease guidance. No external URL was changed solely because an automated request was blocked. A future manual pass can open the 30 unresolved links in a normal browser.

Representative primary references checked:

- [CRA — First-time home buyers' GST/HST rebate](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate.html) and [eligibility](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/gst-hst-rebates/first-time-home-buyers-gst-hst-rebate/who-can-apply.html).
- [CRA — Home Buyers' Plan](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/what-home-buyers-plan.html) and [FHSA participation limits](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html).
- [FCAC — Preparing to get a mortgage](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/preparing-mortgage.html) and [home insurance, including tenant coverage](https://www.canada.ca/en/financial-consumer-agency/services/insurance/home.html).
- [Ontario — Guide to the standard lease](https://www.ontario.ca/page/guide-ontarios-standard-lease).
- [CMHC — Homebuying Step by Step](https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/home-buying), [condominium buyer guide](https://www.cmhc-schl.gc.ca/consumers/home-buying/buying-guides/condominium) and [mortgage-insurance eligibility](https://www.cmhc-schl.gc.ca/consumers/home-buying/mortgage-loan-insurance-for-consumers/what-are-the-general-requirements-to-qualify-for-homeowner-mortgage-loan-insurance).

## 7. Category and static-page findings

All nine production category routes returned 200 with self canonicals, titles, descriptions and one H1, and all appear in the production sitemap. In current local source each category has a distinct, substantial overview with topic-specific sections, checklist, provider questions, FAQs and linked sources. The local guide counts are:

| Category URL | Category | Local guides | Production route | Local category content |
|---|---|---:|---|---|
| `/category/mortgages-home-loans` | Mortgages & Home Loans | 2 | Live 200; self-canonical; sitemap | 2 current local guides; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/personal-loans` | Personal Loans & Financing | 2 | Live 200; self-canonical; sitemap | 2 current local guides; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/home-insurance` | Home Insurance | 2 | Live 200; self-canonical; sitemap | 2 current local guides; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/auto-insurance` | Auto & Car Insurance | 1 | Live 200; self-canonical; sitemap | 1 current local guide; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/roofing-windows` | Roofing, Windows & Home Repairs | 1 | Live 200; self-canonical; sitemap | 1 current local guide; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/heating-cooling` | Heating, Cooling & Energy Efficiency | 2 | Live 200; self-canonical; sitemap | 2 current local guides; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/home-renovation` | Home Improvement & Renovations | 1 | Live 200; self-canonical; sitemap | 1 current local guide; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/smart-home` | Smart Homes & Security | 1 | Live 200; self-canonical; sitemap | 1 current local guide; topic-specific overview, sections, checklist, provider questions, FAQs and source links |
| `/category/property` | Canadian Property & Homeownership | 2 | Live 200; self-canonical; sitemap | 2 current local guides; topic-specific overview, sections, checklist, provider questions, FAQs and source links |

Production's current 11-article sitemap has no article mapped to `home-renovation`; its Bathroom Renovation guide is one of the three production 404s. The current local source maps that guide to the category, and the category component includes an explicit empty-state message for builds with no published guide. The live category route itself returns 200; its exact card list was not retained in the successful HTTP sweep.

The homepage, About, Contact, Resources, Privacy Policy, Terms, Disclaimer and all nine categories passed production status/canonical/metadata checks. Their local route versions also returned 200 with one H1 and a description. About identifies Home Logic as publisher and editorially responsible, explains source selection, corrections/updates and ad/editorial separation, and does not claim individual author credentials or professional review. Contact exposes `contact@homelogiccanada.com`. Privacy wording describes possible AdSense processing without claiming a consent-management platform or confirmed ad serving. The disclaimer and terms consistently limit the site to general information.

**Owner confirmation still needed if desired:** the project does not provide a named natural-person owner, a registered legal entity name, business registration, office address or professional qualifications. The site correctly avoids inventing those details. If the publisher wants a person/legal entity or mailing address displayed, the owner must supply and confirm it.

## 8. Structured data, metadata, images and technical findings

- Canonical origin is fixed to `https://www.homelogiccanada.com`; all successful production HTML routes checked use self canonicals. The homepage canonical without a trailing slash resolves to the same root URL.
- Production's 11 live article pages have Article structured data; the four GSC pages each have it. Local all 14 article routes have it. Category/static pages do not add Article schema.
- The article schema implementation takes headline/description from the article record, `mainEntityOfPage` from the canonical article URL and publication/modification dates from the editorial registry. Visible article headings and metadata matched in the route checks.
- Final review found that image-free article pages inherited `og:type=website` from shared metadata while image-backed articles used `og:type=article`. The article metadata now sets `og:type=article` for every valid article regardless of image availability; a post-build check confirmed all 14 article routes use it.
- No accidental noindex, robots block, duplicate canonical, internal redirect link or broken local image was found. The intentional `/search` noindex remains intact.
- Production page-response observations ranged from 298 ms to 1,172 ms in the audit requests (median 356 ms; p95 1,151 ms). These are single-request observations, not a field performance or Core Web Vitals assessment; no performance code change was justified.
- Visual viewport, keyboard, browser-console and layout-shift checks were not completed because no browser session was connected.

## 9. Files changed in this pass

| File | Change |
|---|---|
| `src/app/search/article/[slug]/page.tsx` | Added the CRA-based first-time buyer GST/HST explanation and inline/source-list links; refreshed the HBP verification date; recalculated article read-time labels; set article Open Graph type consistently for pages with or without images. |
| `src/data/editorial.ts` | Added CRA rebate source URLs to the first-time buyer editorial record; set its genuine `updatedAt` to 2026-11-29; recalculated read-time labels used by listings. |
| `docs/search-console-indexing-fix-report-2026-11-29.md` | This consolidated audit report. |

The two source files were already locally modified before this pass. Existing work was preserved; no unrelated changes were reverted. No URL, slug, redirect, canonical, sitemap route, robots rule, AdSense code, account setting or deployment setting was changed.

## 10. Verification results

| Check | Result |
|---|---|
| `npm.cmd run lint` | Pass |
| `npm.cmd run build` | Pass; Next.js 16.4.6 generated the 9 category paths and dynamic server-rendered article route. |
| `git diff --check` | Pass; Git printed existing LF-to-CRLF working-copy notices only. |
| Local article and category routes | 14/14 and 9/9 returned 200. |
| Final article metadata recheck | 14/14 article routes had self canonicals, one H1, Article JSON-LD, no noindex and `og:type=article`. |
| Local static HTML routes | 8/8 returned 200, including intentional `/search`. |
| Local sitemap / robots / icon / ads.txt | 200 / 200 / 200 / 200; sitemap XML well formed with 30 URLs; robots points to canonical sitemap. |
| Local indexable sitemap | 30 unique URLs: 14 articles, 9 categories, 7 static pages; no search, aliases, duplicates or non-www URLs. |
| Production seven redirects | 7/7 permanent 308 sources, correct final destination, final 200; one two-hop chain. |
| Production current article/category routes | 11 article pages and 9 categories returned 200; the 3 local-only articles returned 404. |
| Production sitemap / robots / icon | 200 / 200 / 200 in the successful full sweep; sitemap had 27 locations. |
| Production `/ads.txt` | Not confirmed in the focused retest because DNS resolution failed. Local seller line is intact. |
| Broken internal links / local image failures | 0 / 0. |
| External links | 50/80 returned 2xx/3xx; 30 blocked or failed at the network layer; no dead URL confirmed from those failures. |
| Search Console URL Inspection | Not available; no Google crawl date or selected canonical claimed. |
| Visual mobile/tablet/desktop and console review | Not completed; no browser session available. |

## 11. Remaining actions and exact Search Console steps

1. After approval, deploy the reviewed local change set through the owner's normal deployment workflow. Do not deploy this report's findings automatically. After deployment, verify all 14 article routes return 200 and the production sitemap contains 30 canonical URLs, including the maintenance, bathroom-renovation and debt-consolidation guides. Confirm the home-renovation category reflects its now-published guide.
2. In the verified Search Console property for `https://www.homelogiccanada.com/`, open **URL inspection** and inspect each of these exact canonical URLs separately:
   - `https://www.homelogiccanada.com/search/article/first-time-home-buyer-guide-canada`
   - `https://www.homelogiccanada.com/search/article/smart-home-repair`
   - `https://www.homelogiccanada.com/search/article/tenant-insurance-guide-canada`
   - `https://www.homelogiccanada.com/search/article/understanding-mortgages-canada`
3. For each, record the indexed/not-indexed reason, last crawl date, crawl allowed/page fetch status, user-declared canonical and Google-selected canonical. Use **Test live URL** to inspect live accessibility/rendering. Do not click **Request indexing** as part of this audit.
4. After an approved deployment, inspect the three newly live routes the same way if useful. Confirm sitemap processing; do not repeatedly resubmit the sitemap or request indexing.
5. Leave the seven redirect-source URLs excluded. They are expected to redirect and are not candidates for indexing. The Search Console validation failure does not call for making them indexable. Monitor the user-reported Crawled — currently not indexed group, which has 0 affected URLs.
6. Retry the production `/ads.txt` and sitemap-lastmod request when DNS access is available. The focused retries in this run failed with `Could not resolve host`; this is an unresolved verification, not a confirmed production defect.

## Overall assessment

- **Technical SEO:** local source/build is internally consistent. Production canonical redirects and the four GSC article technical checks pass, but production is missing three current local articles.
- **Search Console:** the seven redirect examples are correct canonicalisation; the four discovered-not-indexed pages have no confirmed site-side technical defect. Google's indexing selection remains unverified.
- **Content quality:** the 14 current articles are specific and differentiated, with Canadian context and source links. One current buyer-program gap was fixed locally; no broad rewrites or new articles were added.
- **Internal linking:** all local indexable pages are linked; no broken or redirecting internal links were found. Production cannot expose the three new guides until deployment.
- **Mobile/desktop:** not visually verified because no browser session was available.
- **Google indexing:** cannot be guaranteed. Google must recrawl and make its own indexing and canonical selections.
