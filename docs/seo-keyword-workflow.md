# Home Logic SEO and editorial workflow

## Source of truth

`src/data/editorial.ts` contains the nine categories, the published article catalogue, the future topic roadmap, and a `KeywordBrief` for every row. `seoKeywordPlan` exposes the tracking fields used to review URL, category, keywords, intent, Ahrefs metrics, publication date, update date and editorial status.

Only published entries receive an `articleUrl`; roadmap entries expose a suggested slug but no live URL. Search results and `sitemap.xml` include published guides only.

## Public site origin

The canonical public origin is `https://www.homelogiccanada.com`. Set `NEXT_PUBLIC_SITE_URL=https://www.homelogiccanada.com` in the Vercel Production environment before each production build. The SEO helper defaults to this confirmed origin and normalizes the apex hostname to `www`; canonicals, Open Graph URLs, structured data, the sitemap and robots sitemap reference all use the www origin. Keep the Vercel production variable set to this exact value so the deployment configuration is explicit and consistent.

## Ahrefs status

All current briefs are marked `provisional-awaiting-ahrefs`. The search terms and questions are editorial hypotheses, not measured demand. Ahrefs volume, KD, Traffic Potential, Parent Topic and competing-page fields are deliberately `null` or empty. Do not publish those values as verified metrics.

Before prioritizing or drafting a planned topic, run Keywords Explorer with **Canada** selected. Export the keyword list and available metrics, Parent Topic and SERP/competitor data. Keep the country and export date with the source file, then update the matching brief. Recheck intent and Parent Topic against existing published articles to avoid overlapping targets.

The requested export should contain, where available:

- Keyword and country
- Search volume, Keyword Difficulty and Traffic Potential
- Parent Topic
- Search intent or SERP results/competing URLs
- Export date

Do not fill gaps with US metrics or estimates. If a field is absent, retain `null` and state that it was unavailable.

## Publishing checklist

1. Review the Canada Ahrefs brief and the topic's distinct search intent.
2. Verify time-sensitive statements with Canadian primary sources and note the review date.
3. Write and fact-check the article before changing its status to `published`.
4. Add its article data to the reusable article template and its published catalogue entry here.
5. Add internal links to real related articles/categories and check the destination URLs.
6. Set accurate publication/update dates, a unique SEO title and description, and keep financial, insurance, legal and safety limits clear.
7. Run lint/build and verify category, search and article routes.

## Initial topic coverage

The central roadmap includes the requested mortgage, personal loan, home insurance, auto insurance, roofing/window, heating/energy, renovation/property and smart-home topics. Only rows marked `published` appear in search. Planned topics are not presented as published articles.
