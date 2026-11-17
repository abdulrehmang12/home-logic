# Home Logic Pre-Deployment Review

**Review date:** November 17, 2026  
**Project:** `D:\Work\home-logic`  
**Scope:** Read-only stabilization audit, except for this report. No site content or application files were changed.

## 1. Executive summary

The local production routes, article/category registries, core metadata generation, sitemap/robots routes, and image assets were checked. All 11 published article routes, nine category routes, and the listed essential pages returned HTTP 200 from the local Next.js server. Unknown article and category slugs returned 404. The production build and lint results are recorded below.

No confirmed content or image issue warranted changing existing work. Several source hosts denied automated access; those URLs are **unverified**, not presumed broken. Actual desktop/mobile browser inspection could not be completed: no browser surface was available to the browser tool and Chrome exited with `GPU process isn't usable. Goodbye.` Consequently, responsive rendering and interactive behavior remain a manual QA item. AdSense account state, `ads.txt`, and regional consent configuration also require owner review.

**Recommendation:** Do not treat this audit as final visual sign-off. Complete manual browser testing and account-level privacy/AdSense checks before deployment or an AdSense application. No AdSense approval is asserted or guaranteed.

## 2. Git status and preserved existing changes

Initial `git status --short` showed these existing changes, which were preserved:

```text
 M src/app/category/[slug]/page.tsx
 M src/app/globals.css
 M src/app/page.tsx
 M src/app/privacy-policy/page.tsx
 M src/app/search/article/[slug]/page.tsx
 M src/app/search/page.tsx
 M src/components/site-header.tsx
 M src/data/editorial.ts
?? docs/adsense-readiness-review.md
?? docs/editorial-content-plan.md
?? docs/image-originals/
?? docs/image-sources.md
?? docs/implementation-report.md
?? docs/website-improvement-audit.md
?? public/images/
?? src/components/article-image.tsx
```

Those changes predated this audit. This report is the only file created during the audit. No changes were staged, committed, pushed, or deployed.

## 3. Article review — all 11 published articles

The review considered article records, rendered page structure, dates, source lists, related-guide configuration, image assignments, and the earlier editorial audit. It is a focused editorial/source audit, not professional engineering, financial, insurance, legal, or medical fact-checking.

| Article | Review result | Remaining verification / priority |
|---|---|---|
| Window and Roof Replacement in Canada | Includes repair-versus-replacement considerations, window performance terminology, roofing material trade-offs, contractor comparison and preparation guidance. Claims are generally qualified and no universal material recommendation was identified. | NRCan ratings/product pages were inaccessible to the audit fetcher; confirm current pages and certification criteria when revisiting the guide. **Medium** |
| Smart Home Repair and Maintenance | Covers device connectivity, troubleshooting, compatibility, privacy/security, and practical maintenance. Protocol sources include standards/industry organizations, appropriately treated as product/technology references rather than regulators. | Recheck source fit if making a specific claim about Bluetooth range or device support. Product behavior changes by model and manufacturer. **Low** |
| Home Heating Guide for Canadian Homeowners | Compares common furnace and heat-pump types, considers distribution, climate, rates, maintenance and safety, and qualifies cost examples. | NRCan heating pages could not be fetched by the audit tool. Do not use this as proof that claims or current equipment guidance were independently verified. **Medium** |
| Home Insulation Guide for Canadian Homes | Explains R-value and installation/assembly considerations; compares common insulation materials without claiming one is universally best. | Verify product-specific performance and local code requirements for any future recommendations. **Low** |
| Understanding Mortgages in Canada | Explains mortgage concepts, hypothetical calculations, renewal and financing considerations with Canadian sources and educational framing. No current market rate is presented as a universal offer. | Rates, lender qualification rules, provincial taxes/programs and eligibility are time-sensitive; confirm at the point of future update. **Medium** |
| Personal Loans in Canada | Discusses loan costs, repayment, alternatives and consumer-protection questions with an explicitly hypothetical example and educational disclaimer. | Lender disclosures and complaint routes can differ by institution and jurisdiction; current details should be checked with the identified regulator. **Medium** |
| Home Insurance in Canada | Distinguishes common coverage concepts, exclusions, deductibles, water endorsements, policy review and claims steps; uses a fictional policy example. | Coverage language is contract-specific. Readers are directed to their own policy/insurer; source access is not a substitute for policy interpretation. **Medium** |
| Car Insurance in Canada | Explains core coverage concepts and jurisdictional variation; hypothetical quote comparison emphasizes that price alone is not equivalent coverage. | Provincial/territorial minimum requirements and public/private arrangements are time-sensitive. Verify with the applicable regulator or public insurer before relying on a specific requirement. **Medium** |
| First-Time Home Buyer Guide in Canada | Follows the purchase process from planning and financing through property due diligence and closing; distinguishes federal programs from jurisdiction-specific rules and links to official resources. | Program eligibility, tax treatment, closing costs and transaction requirements change and vary by location. Verify for the buyer’s transaction date. **Medium** |
| Home Inspection Guide in Canada | Explains inspection scope and limitations, choosing an inspector, report follow-up, specialist checks and jurisdictional differences. It avoids treating an inspection as a guarantee. | Licensing and qualifications vary by jurisdiction; confirm local rules and inspector credentials directly. **Low** |
| Tenant Insurance in Canada | Covers belongings, liability, temporary living costs, deductibles, exclusions, water, roommates, leases and claims. Ontario lease guidance is explicitly an Ontario example, not a Canada-wide rule. | Tenant insurance terms and landlord/lease rules vary. Check current provincial/territorial tenancy guidance and the actual policy. **Medium** |

No obvious placeholder article text or claim of guaranteed financial, insurance, inspection, energy, or legal outcome was identified in the review. The published dates and visible update dates are present through the shared article template and registry; their historical accuracy was not independently established and was not changed.

## 4. Photography and attribution review

- The image source register contains 11 photographs with local JPEG originals and local WebP versions. Each original and derivative file exists.
- All 11 WebP photographs measured **1600 × 900** and ranged from **26,490 to 192,674 bytes**. Their matching source JPEGs ranged from approximately **262 KB to 3.32 MB**.
- Each article record maps a relevant local image path, descriptive alt text, a named source/creator, and the corresponding Unsplash or Pexels source page. Each hero is rendered via the shared article image component, which displays the courtesy credit; the image-source document records the license and source URL.
- The source pages and provider license pages were checked for the listed photographs. Unsplash and Pexels state that attribution is not required under their respective licenses; the project supplies credit as a courtesy. This does not independently determine rights to every incidental trademark, person, or third-party element in a photograph.
- A generated contact sheet was visually inspected at source level earlier in the image review; the subjects correspond to their assigned guides (homes, roof, thermostat, heat-pump equipment, attic, rental room, inspection checklist, calculator). This is not a rendered browser inspection of image crop or layout.
- No image was replaced. No license or creator record was fabricated during this audit.

**Priority: Low / informational.** Confirm provider license terms again if assets are reused outside the documented editorial placements.

## 5. Mobile and responsive review

**Automated browser/viewport testing: not completed.** The available computer-use surface reported no browsers or apps. Chrome at the supplied installation path failed during headless startup with `GPU process isn't usable. Goodbye.` after GPU acceleration was disabled. No screenshots were captured, and this report does not claim visual inspection at mobile, tablet, or desktop sizes.

Source-level checks found responsive image dimensions and existing responsive layout classes, but these do not prove that tables, menus, text, image crops, or tap targets render correctly. **Manual attention required:** inspect the homepage, search, all categories and article tables, global navigation/footer, and trust pages at mobile, tablet, and desktop widths; test the mobile menu and keyboard focus.

## 6. Privacy and AdSense implementation review

- `src/app/layout.tsx` contains one site-wide AdSense loader with publisher ID `ca-pub-2409034003486588`.
- Source search did not find a second loader, ad unit, AFS/RSOC code, analytics, or an additional tracking script.
- The privacy policy describes the presence and possible operation of Google advertising technologies and does not state that ads are serving or that approval has been granted.
- No `public/ads.txt` exists. **Owner action:** check the AdSense account and add only the exact seller line supplied for this publisher, then verify it at `https://www.homelogiccanada.com/ads.txt`.
- No consent-management platform was identified in the application. **Owner action:** check the AdSense Privacy & Messaging and consent settings, actual visitor regions, and current Google requirements. Google’s certified-CMP/IAB-TCF requirement applies when serving personalized ads to users in the EEA, UK, and Switzerland; applicability and account setup must be confirmed in the actual account. No CMP certification is claimed.
- Account review status, Auto ads settings, whether the site is approved, actual ad delivery, and region-specific consent behavior cannot be determined from source code. The owner must check these in AdSense. Do not infer approval from the loader.

## 7. External and internal link review

External article references were reviewed against their subject and authoritative role. Successfully accessed sources included FCAC, CMHC, CRA, Canada.ca/Health Canada, ISED, Insurance Bureau of Canada, SAAQ, FSRA, Alberta and BC authorities, the Office of the Privacy Commissioner of Canada, and recognized standards/industry references. Source lists remain in the articles; no content link was changed.

Several automated requests were denied or temporarily failed. These are **unverified, not confirmed broken**:

- Natural Resources Canada ratings/certified product and heating/heat-pump pages returned access-denied responses to the audit fetcher.
- Ontario land-transfer-tax refund page returned 403; a BC property-transfer exemption page returned 502.
- Ontario standard lease direct request was blocked, although the official Ontario guide/search result confirmed the cited lease guidance at a high level.
- Google account-facing Ad Settings returned a server error through the fetcher. This does not prove that the user-facing link is dead.

Unsplash/Pexels source pages and license pages were inspected for photography provenance. No confirmed unrelated redirect or dead link was identified among the references that could be opened. Temporary network failures were not labeled as broken.

The internal page routes, article/category destinations, navigation targets, related-guide route data, and primary trust-page destinations were checked at source and via local route responses. All required local routes returned 200; unknown article/category slugs returned 404. A comprehensive interactive click-through of every link was not completed because browser testing was unavailable.

## 8. Technical and SEO validation

- Local route responses: homepage, search, About, Contact, Privacy Policy, Terms, Disclaimer, Resources, all 9 category pages, all 11 article pages, sitemap and robots returned HTTP 200.
- Unknown article and category routes returned HTTP 404.
- Search with empty and no-match queries returned HTTP 200; unpublished roadmap items are kept separate from the `publishedEntries` registry used by search and sitemap.
- Sample article HTML showed a unique title/description, canonical and Open Graph URL on the canonical `https://www.homelogiccanada.com` origin, plus a Twitter summary-large-image card.
- Article JSON-LD is `Article` and takes its title, description, image, dates and canonical page URL from the article/registry data. Author and publisher are both Home Logic, matching the current visible publication attribution; no individual author or credential is invented.
- Homepage has one WebSite JSON-LD object. Sitemap generation uses `publishedEntries`, the nine categories and intended static pages; robots points to the canonical sitemap URL.
- `NEXT_PUBLIC_SITE_URL` is validated against the configured canonical www origin in `src/lib/seo.ts`; no production origin change was made.
- No claim is made that these local checks establish live production status or Google indexing. The live site, Search Console, account dashboards and external DNS/redirect behavior were not re-tested here.

## 9. Commands executed and results

| Command / check | Result |
|---|---|
| `git status --short` (before changes) | Existing work listed in section 2; preserved. |
| `git diff` / targeted source inspection | Existing changes reviewed; no unrelated edits made. |
| Local HTTP route checks | All requested local routes returned 200; unknown article/category routes returned 404. |
| Image file and dimension check | 11 originals and WebP derivatives present; each WebP is 1600 × 900. |
| `npm.cmd run lint` | Passed. |
| `npm.cmd run build` | Passed. Next.js 16.4.6 compiled, type-checked, and generated the static route set; article routes remain on-demand dynamic routes. |
| `git diff --check` | Passed before and after report creation. |
| Browser viewport inspection | Not completed; Chrome GPU startup failed. No screenshot captured. |

## 10. Changes made during the audit

Only `docs/pre-deployment-review.md` was created. No article, image, application code, privacy text, advertising implementation, route, or SEO setting was modified. No commit, push, or deployment was performed.

## 11. Outstanding issues and owner actions

1. **High — visual sign-off:** perform real desktop/tablet/mobile browser QA, especially article tables, the mobile menu, hero image crops, and footer/link interactions.
2. **High — account-level consent and AdSense:** check review status, Auto ads and serving settings, Privacy & Messaging, visitor regions and applicable certified CMP requirements in the actual Google account.
3. **Medium — ads.txt:** retrieve the exact authorized seller line from AdSense; publish and verify it only if the account supplies one.
4. **Medium — time-sensitive references:** revisit blocked NRCan and provincial tax/program links in a normal browser and verify the current material before relying on any current thresholds, product criteria, or incentives.
5. **Medium — historical dates:** publisher should confirm publication/update dates if they are intended to represent actual editorial history; the audit did not alter them.
6. **Informational — live production:** recheck canonical host, redirects, status codes, sitemap and robots against production immediately before deployment; this local audit does not revalidate the live origin.

## 12. Final deployment recommendation

**Not ready for an unconditional deployment sign-off from this audit alone.** Code-level routes, metadata samples, source configuration, image files and lint passed; the production build result must be recorded after completion. Complete real-browser responsive/interaction testing and the owner’s Google account/consent/ads.txt checks first. The site may then proceed to a separate deployment review. This recommendation is not a prediction or guarantee of AdSense approval.
