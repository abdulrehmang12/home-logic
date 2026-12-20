import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleImage } from "@/components/article-image";
import { categories, publishedEntries } from "@/data/editorial";
import { canonicalMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<{ q?: string }> };
const searchDescription = "Search Home Logic's Canadian guides on mortgages, insurance, property, repairs and renovations. Find practical information and related topics for your research.";
const topicPresets = [
  "Heat Pump Rebates",
  "CMHC Eco Refund",
  "HELOC vs Refinance",
  "Land Transfer Tax",
  "Home Insurance",
] as const;
export const metadata = {
  title: "Search",
  description: searchDescription,
  robots: { index: false, follow: true },
  alternates: { canonical: "https://www.homelogiccanada.com/search" },
  openGraph: {
    type: "website",
    url: "https://www.homelogiccanada.com/search",
    siteName: "Home Logic",
    locale: "en_CA",
    title: "Search",
    description: searchDescription,
  },
};

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim().slice(0, 100);
  const normalized = query.toLocaleLowerCase();
  const terms = normalized.split(/\s+/).filter(Boolean);
  const results = terms.length ? publishedEntries.map((entry) => {
    const category = categories.find((item) => item.slug === entry.category)!;
    const title = entry.title.toLocaleLowerCase();
    const categoryName = category.name.toLocaleLowerCase();
    const keywords = entry.keywords.join(" ").toLocaleLowerCase();
    const description = entry.summary.toLocaleLowerCase();
    const text = `${title} ${categoryName} ${category.shortName.toLocaleLowerCase()} ${keywords} ${description}`;
    const matched = terms.every((term) => text.includes(term));
    const score = (title.includes(normalized) ? 12 : 0) + (keywords.includes(normalized) ? 8 : 0) + (categoryName.includes(normalized) ? 7 : 0) + terms.filter((term) => title.includes(term)).length * 4 + terms.filter((term) => text.includes(term)).length;
    return { entry, category, score, matched };
  }).filter((item) => item.matched).sort((a, b) => b.score - a.score) : [];
  const categoryMatches = terms.length ? categories.filter((category) => terms.every((term) => `${category.name} ${category.description}`.toLocaleLowerCase().includes(term))) : [];
  const popularSlugs = ["first-time-home-buyer-guide-canada", "understanding-mortgages-canada", "home-insurance-canada", "home-maintenance-checklist-canada"];
  const popularGuides = popularSlugs.map((slug) => publishedEntries.find((entry) => entry.slug === slug)).filter((entry) => entry !== undefined);

  return <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]"><SiteHeader />
    <section className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16"><div className="motion-enter"><h1 className="mt-3 text-4xl font-bold">Search Home Logic</h1><p className="mt-4 max-w-2xl leading-7 text-[#536170]">Find published information across mortgages, insurance, vehicles, home repairs and property.</p></div>
      <form action="/search" method="get" className="mt-8 flex gap-3 rounded-xl border border-[#e5e0d7] bg-white p-3 shadow-sm"><label className="sr-only" htmlFor="q">Search published guides</label><input id="q" name="q" defaultValue={query} maxLength={100} placeholder="Try mortgage, insurance or roofing" className="min-w-0 flex-1 rounded-lg border border-[#8793a0] px-3 py-3 text-sm placeholder:text-[#536170] focus:border-[#172b46]"/><button className="rounded-lg bg-[#172b46] px-6 py-3 font-semibold text-white hover:bg-[#294765]">Search</button></form>
      <nav aria-label="Popular homeowner search topics" className="mt-5">
        <p className="text-sm font-semibold text-[#536170]">Popular Canadian homeowner topics</p>
        <ul className="mt-3 flex flex-wrap gap-2">{topicPresets.map((topic) => <li key={topic}><Link aria-current={normalized === topic.toLocaleLowerCase() ? "page" : undefined} href={`/search?q=${encodeURIComponent(topic)}`} className={`inline-flex rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${normalized === topic.toLocaleLowerCase() ? "border-[#172b46] bg-[#172b46] text-white" : "border-[#e1dbd0] bg-white text-[#315c80] hover:border-[#bd9860]"}`}>{topic}</Link></li>)}</ul>
      </nav>
      {query ? <div className="mt-10"><h2 className="text-xl font-bold">{results.length ? `${results.length} published ${results.length === 1 ? "guide" : "guides"} found` : "No matching published guides yet"}</h2>{results.length ? <ul className="mt-4 grid gap-4">{results.map(({ entry, category }) => <li key={entry.slug} className="editorial-card motion-reveal overflow-hidden rounded-xl border border-[#e5e0d7] bg-white">{entry.image && <Link href={`/search/article/${entry.slug}`} aria-label={`Read ${entry.title}`}><ArticleImage slug={entry.slug} className="rounded-none" sizes="(max-width: 640px) 100vw, 768px" /></Link>}<div className="p-6"><p className="text-xs font-bold text-[#765a33]">{category.name}</p><h3 className="mt-2 text-xl font-bold"><Link className="hover:text-[#8e6938]" href={`/search/article/${entry.slug}`}>{entry.title}</Link></h3><p className="mt-2 leading-7 text-[#536170]">{entry.summary}</p><Link className="mt-4 inline-block text-sm font-semibold text-[#315c80]" href={`/search/article/${entry.slug}`}>Read guide</Link></div></li>)}</ul> : <div className="mt-4 rounded-xl border border-[#e5e0d7] bg-white p-6"><p className="leading-7 text-[#536170]">No published guide matches “{query}” yet. Try one of these subjects or browse a category to find related information.</p><h3 className="mt-5 font-bold">Try a published topic</h3><div className="mt-3 flex flex-wrap gap-3">{["mortgage", "home insurance", "roofing", "smart home"].map((term) => <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="rounded-md border border-[#e1dbd0] bg-white px-4 py-2 text-sm font-semibold hover:border-[#bd9860]">{term}</Link>)}</div></div>}{(categoryMatches.length > 0 || !results.length) && <section className="mt-8"><h2 className="text-lg font-bold">Explore related categories</h2><div className="mt-3 flex flex-wrap gap-3">{(categoryMatches.length ? categoryMatches : categories).map((category) => <Link key={category.slug} href={`/category/${category.slug}`} className="rounded-md border border-[#e1dbd0] bg-white px-4 py-2 text-sm font-semibold hover:border-[#bd9860]">{category.name}</Link>)}</div></section>}</div> : <div className="mt-8"><p className="text-sm text-[#536170]">Enter a topic to search published guides.</p><h2 className="mt-8 font-bold">Browse subjects</h2><div className="mt-3 flex flex-wrap gap-3">{categories.map((category) => <Link key={category.slug} href={`/category/${category.slug}`} className="rounded-md border border-[#e1dbd0] bg-white px-4 py-2 text-sm font-semibold hover:border-[#bd9860]">{category.shortName}</Link>)}</div></div>}{(!query || results.length === 0) && <section className="mt-10"><h2 className="text-lg font-bold">Popular Canadian homeowner guides</h2><ul className="mt-3 grid gap-3 sm:grid-cols-2">{popularGuides.map((entry) => <li key={entry.slug} className="rounded-lg border border-[#e5e0d7] bg-white p-4"><Link className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]" href={`/search/article/${entry.slug}`}>{entry.title}</Link><p className="mt-2 text-sm leading-6 text-[#536170]">{entry.summary}</p></li>)}</ul></section>}</section>
    <SiteFooter /></main>;
}
