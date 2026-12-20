import Link from "next/link";
import { categories, publishedEntries } from "@/data/editorial";
import { canonicalMetadata, serializeJsonLd, websiteJsonLd } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleImage } from "@/components/article-image";
import { AdSenseScript } from "@/components/adsense-script";

export const metadata = {
  title: "Canadian Consumer & Home Guides",
  description: "Explore independent, source-backed Canadian guides to mortgages, insurance, property, home repairs and renovations. Make informed home decisions.",
  ...canonicalMetadata(
    "/",
    "Canadian Consumer & Home Guides",
    "Explore independent, source-backed Canadian guides to mortgages, insurance, property, home repairs and renovations. Make informed home decisions.",
  ),
};

// avoid-ai-design-ignore-file: L6
// The shared shell aligns reader navigation and text; full-width bands set the page's sectional rhythm.
export default function Home() {
  const featured = [publishedEntries[0], publishedEntries[2], publishedEntries[3]];
  const latest = [...publishedEntries].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));

  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />
      <AdSenseScript />
      <section className="bg-[#172b46] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-[#dfbd8b]">Canadian consumer and home information</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Clear information for the decisions that shape home and everyday life.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
              Independent, source-backed guides on mortgages, insurance, vehicles, property and making a home work better.
            </p>
          </div>
          <form action="/search" method="get" className="motion-enter rounded-xl bg-white p-5 text-[#172b46]">
            <label htmlFor="home-search" className="block text-sm font-bold">What would you like to understand?</label>
            <div className="mt-3 flex gap-2">
              <input id="home-search" name="q" maxLength={100} placeholder="Try mortgages or roofing" className="min-w-0 flex-1 rounded-lg border border-[#8793a0] px-3 py-3 text-sm placeholder:text-[#536170] focus:border-[#172b46]" />
              <button className="rounded-lg bg-[#bd9860] px-4 py-3 text-sm font-bold text-[#172b46] hover:bg-[#d0ad77]">Search</button>
            </div>
            <p className="mt-3 text-xs text-[#536170]">Search published Home Logic guides by topic.</p>
          </form>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="mb-7">
          <p className="text-sm font-semibold text-[#765a33]">Home Logic topics</p>
          <h2 className="mt-2 text-3xl font-bold">Browse by topic</h2>
          <p className="mt-2 text-[#536170]">Nine connected areas of Canadian consumer and home information.</p>
        </div>
        <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="editorial-card motion-reveal group border-t border-[#e5e0d7] bg-white px-5 py-5 transition-colors hover:border-[#bd9860]">
              <h3 className="text-lg font-bold group-hover:text-[#765a33]">{category.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#536170]">{category.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">
                Browse {category.shortName} guides
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[minmax(0,1fr)_300px] md:px-8">
        <div>
          <p className="text-sm font-semibold text-[#765a33]">A practical starting point</p>
          <h2 className="mt-2 max-w-3xl text-3xl font-bold">Home decisions connect to more than one topic</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#536170]">A repair can affect energy use, insurance questions and future maintenance. A home purchase can involve financing, inspection findings, closing tasks and an ongoing upkeep plan. Home Logic brings these subjects together in plain-language guides so readers can identify the questions to ask and the official information to check before deciding.</p>
        </div>
        <aside className="border-l-2 border-[#bd9860] pl-5 md:self-center">
          <h3 className="font-bold">Start with a subject hub</h3>
          <div className="mt-3 flex flex-col items-start gap-2 text-sm">
            <Link className="text-[#315c80] underline underline-offset-4" href="/category/property">Canadian property and homeownership</Link>
            <Link className="text-[#315c80] underline underline-offset-4" href="/category/mortgages-home-loans">Mortgages and home loans</Link>
            <Link className="text-[#315c80] underline underline-offset-4" href="/category/home-renovation">Home renovation planning</Link>
          </div>
        </aside>
      </section>

      <section id="featured" className="border-y border-[#e8e5df] bg-white py-14">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#765a33]">Start with these guides</p>
              <h2 className="mt-2 text-3xl font-bold">Featured guides</h2>
              <p className="mt-2 text-[#536170]">Practical starting points for Canadian home decisions.</p>
            </div>
            <Link href="/search" className="text-sm font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">View all published guides</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((article) => {
              const category = categories.find((item) => item.slug === article.category);
              return (
                <article key={article.slug} className="editorial-card motion-reveal overflow-hidden rounded-xl border border-[#e5e0d7] bg-[#faf9f6]">
                  <Link href={`/search/article/${article.slug}`} aria-label={`Read ${article.title}`}><ArticleImage slug={article.slug} className="rounded-none" sizes="(max-width: 768px) 100vw, 33vw" /></Link>
                  <div className="p-6">
                  <p className="text-sm font-semibold text-[#765a33]">{category?.shortName}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug">
                    <Link href={`/search/article/${article.slug}`} className="hover:text-[#765a33]">{article.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#536170]">{article.summary}</p>
                  <Link href={`/search/article/${article.slug}`} className="mt-5 inline-block text-sm font-bold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">Read guide</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="latest" className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="mb-7">
          <p className="text-sm font-semibold text-[#765a33]">Recently added</p>
          <h2 className="mt-2 text-3xl font-bold">Latest guides</h2>
        </div>
        <div className="divide-y divide-[#e5e0d7] border-y border-[#e5e0d7] bg-white px-5">
          {latest.map((article) => (
            <article key={article.slug} className="editorial-card motion-reveal flex flex-wrap items-center gap-4 py-5 sm:flex-nowrap">
              {article.image && <Link href={`/search/article/${article.slug}`} aria-label={`Read ${article.title}`} className="w-full shrink-0 overflow-hidden rounded-lg sm:w-40"><ArticleImage slug={article.slug} className="rounded-none" sizes="(max-width: 639px) calc(100svw - 80px), 160px" /></Link>}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#765a33]">{categories.find((item) => item.slug === article.category)?.shortName}</p>
                <h3 className="mt-1 font-bold"><Link href={`/search/article/${article.slug}`} className="hover:text-[#765a33]">{article.title}</Link></h3>
                <p className="mt-1 text-sm leading-6 text-[#536170]">{article.summary}</p>
              </div>
              <span className="shrink-0 text-sm text-[#536170]">{article.readTime}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f0eee8] px-5 py-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-[#765a33]">Popular starting points</p>
            <h2 className="mt-2 text-2xl font-bold">Explore a subject you are researching</h2>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {["mortgages-home-loans", "home-insurance", "auto-insurance", "roofing-windows", "heating-cooling"].map((slug) => {
              const category = categories.find((item) => item.slug === slug)!;
              return <Link key={slug} href={`/category/${slug}`} className="inline-block py-2 text-sm font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#172b46]">{category.shortName}</Link>;
            })}
          </div>
        </div>
      </section>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(websiteJsonLd()),
        }}
      />
    </main>
  );
}
