import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AdSenseScript } from "@/components/adsense-script";
import { canonicalMetadata } from "@/lib/seo";
import { resourceDirectory } from "@/data/resources";

export const metadata: Metadata = {
  title: "Canadian Home, Property & Consumer Resources",
  description: "A curated directory of Canadian government, regulatory and established industry resources for mortgages, insurance, home repairs, energy, smart homes and property.",
  ...canonicalMetadata(
    "/resources",
    "Canadian Home, Property & Consumer Resources",
    "A curated directory of Canadian government, regulatory and established industry resources for mortgages, insurance, home repairs, energy, smart homes and property.",
  ),
};

export default function ResourcesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />
      <AdSenseScript />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 py-5 text-xs text-[#536170]">
          <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#172b46]">Resources</span>
        </nav>
      </div>
      <header className="border-y border-[#e8e5df] bg-white">
        <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
          <p className="text-sm font-semibold text-[#765a33]">Canadian reference directory</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Resources for home and property decisions</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#46515c]">This directory brings together Canadian government, regulatory and established industry references related to Home Logic&apos;s nine subject areas. Each note describes what a source can help you research; it does not replace current provider terms, local rules or professional advice.</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 md:px-8 lg:grid-cols-[220px_minmax(0,820px)] lg:justify-center lg:gap-14 lg:py-14">
        <aside className="h-fit lg:sticky lg:top-8">
          <nav aria-label="Resource categories" className="border-l-2 border-[#bd9860] pl-4">
            <h2 className="text-sm font-bold">Browse by subject</h2>
            <ol className="mt-3 space-y-3 text-sm leading-5 text-[#46515c]">
              {resourceDirectory.map((category) => <li key={category.slug}><a className="underline decoration-transparent underline-offset-4 hover:decoration-[#bd9860]" href={`#${category.slug}`}>{category.name}</a></li>)}
            </ol>
          </nav>
          <p className="mt-6 text-sm leading-6 text-[#536170]">External sources open in a new tab. Check publication dates and jurisdiction before relying on time-sensitive information.</p>
        </aside>

        <div className="min-w-0">
          {resourceDirectory.map((category) => (
            <section key={category.slug} id={category.slug} aria-labelledby={`${category.slug}-heading`} className="scroll-mt-8 border-b border-[#e5e0d7] py-9 first:pt-0">
              <h2 id={`${category.slug}-heading`} className="text-2xl font-bold leading-snug">{category.name}</h2>
              <p className="mt-3 leading-7 text-[#46515c]">{category.description}</p>
              {category.guides.length > 0 && <div className="mt-4"><h3 className="text-sm font-bold text-[#34485b]">Published Home Logic guides</h3><ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">{category.guides.map((guide) => <li key={guide.slug}><Link href={`/search/article/${guide.slug}`} className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]">{guide.title}</Link></li>)}</ul></div>}
              <ul className="mt-5 divide-y divide-[#e5e0d7] border-y border-[#e5e0d7]">
                {category.resources.map((resource) => <li key={resource.url} className="py-4">
                  <a href={resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex flex-wrap items-baseline gap-x-2 font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172b46]">
                    <span>{resource.label}</span><span className="text-xs font-normal text-[#536170]">External resource ↗<span className="sr-only">, opens in a new tab</span></span>
                  </a>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-[#536170]">{resource.description}</p>
                </li>)}
              </ul>
              <Link href={`/category/${category.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]">View {category.shortName} topic hub</Link>
            </section>
          ))}
          <p className="mt-8 text-sm leading-7 text-[#536170]">Home Logic is an informational publication. For decisions about an individual mortgage, insurance policy, loan, building project or legal obligation, confirm details with the responsible provider, regulator, local authority or qualified professional. <Link href="/disclaimer" className="font-semibold text-[#315c80] underline underline-offset-4">Read the disclaimer</Link>.</p>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
