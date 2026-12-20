import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { categories, publishedEntries } from "@/data/editorial";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "About Home Logic",
  description:
    "Learn how Home Logic researches Canadian home, property, mortgage, insurance and renovation topics, who our guides serve, and how we support informed decisions.",
  ...canonicalMetadata(
    "/about",
    "About Home Logic",
    "Learn how Home Logic researches Canadian home, property, mortgage, insurance and renovation topics, who our guides serve, and how we support informed decisions.",
  ),
};

const audiences = [
  "First-time home buyers",
  "Existing homeowners",
  "Renters researching housing topics",
  "People comparing mortgages or financing options",
  "Homeowners planning repairs, upgrades or renovations",
  "Readers researching insurance and property ownership",
];

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />

      <header className="border-b border-[#e8e5df] bg-white">
        <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
          <p className="mb-3 text-sm font-semibold text-[#765a33]">About Home Logic</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Clear information for decisions about homes and property.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#46515c]">
            Home Logic is an independent informational publication focused on Canadian homes,
            property, mortgages, insurance, renovations and homeownership. Home Logic is the
            publisher named on its guides and is responsible for the editorial process described
            below. Articles are attributed to our Canadian Home & Finance Editorial Lead. Research notes and citations are provided so readers can check important claims against primary sources; we do not claim independent professional review. Home Logic is not a financial institution, lender, insurer,
            brokerage or licensed professional service. Its purpose is to make practical
            information easier to understand so readers can research their options, compare
            considerations and make more informed decisions.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
        <section aria-labelledby="what-we-cover" className="border-b border-[#e5e0d7] pb-10 md:pb-12">
          <h2 id="what-we-cover" className="text-2xl font-bold md:text-3xl">What We Cover</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#46515c]">
            Our guides address the questions that can come with finding a home, maintaining a
            property and understanding the decisions around ownership.
          </p>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 text-[#34485b]">
            {categories.map((category) => <li key={category.slug}>{category.name}</li>)}
          </ul>
        </section>

        <section aria-labelledby="our-mission" className="border-b border-[#e5e0d7] py-10 md:py-12">
          <h2 id="our-mission" className="text-2xl font-bold md:text-3xl">Our Mission</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#394653]">
            Our mission is to make information about homes and property easier to understand,
            more practical to use and more accessible to people researching decisions in Canada.
          </p>
        </section>

        <section aria-labelledby="who-its-for" className="border-b border-[#e5e0d7] py-10 md:py-12">
          <h2 id="who-its-for" className="text-2xl font-bold md:text-3xl">Who It&apos;s For</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#46515c]">
            Home Logic is for readers looking for a clear starting point as they explore housing,
            financing, insurance and property topics.
          </p>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 text-[#34485b]">
            {audiences.map((audience) => <li key={audience}>{audience}</li>)}
          </ul>
        </section>

        <section aria-labelledby="editorial-standards" className="border-b border-[#e5e0d7] py-10 md:py-12">
          <h2 id="editorial-lead" className="sr-only">About the editorial lead</h2>
          <h2 id="editorial-standards" className="text-2xl font-bold md:text-3xl">Editorial Standards</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#46515c]">
            Home Logic publishes general educational guides. The standards below describe the
            approach used to prepare and maintain that information; they do not imply a separate
            editorial team or professional review service.
          </p>
          <div className="mt-6 max-w-3xl space-y-6">
            <div>
              <h3 className="text-lg font-bold">Research and source selection</h3>
              <p className="mt-2 leading-7 text-[#46515c]">
                Guides use clear language to explain relevant terms and practical considerations.
                For rules, eligibility, public programs and technical guidance, Home Logic prefers
                the responsible Canadian government, regulator or other primary source. Established
                industry sources may add context where useful. Links let readers consult the
                original material and do not endorse a provider or product.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Accuracy and context</h3>
              <p className="mt-2 leading-7 text-[#46515c]">
                Care is taken to distinguish general information from rules or terms that depend on
                a province, territory, municipality, provider, policy or individual circumstances.
                Rates, costs, eligibility, coverage and requirements can change, so readers should
                confirm important details with the responsible source before acting.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Corrections and content updates</h3>
              <p className="mt-2 leading-7 text-[#46515c]">
                Readers can report a possible error or suggest an update through the <Link href="/contact" className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]">Contact page</Link>. Include the guide and section, explain what should be checked, and share a supporting source when available. The publisher assesses reported claims against relevant sources. If a material error or change is confirmed, the affected guide and its update date are revised. Not every suggestion changes a page, and no response or review schedule is promised.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Advertising</h3>
              <p className="mt-2 leading-7 text-[#46515c]">
                The current site code includes Google AdSense, but that code does not confirm that
                ads are being served or which settings are active. No sponsored guide or manual ad
                placement was found in the site source reviewed. Ad placement does not determine
                a guide&apos;s conclusions or source choices; those remain the publisher&apos;s editorial
                responsibility. An advertisement is not an endorsement. If sponsored material or
                another paid relationship is introduced, it should be clearly identified near the
                related content and kept distinct from editorial conclusions.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Educational information</h3>
              <p className="mt-2 leading-7 text-[#46515c]">
                Mortgage, insurance and property content is general education, not individualized
                financial, insurance, legal or professional advice. It does not replace guidance
                from a qualified professional who understands a reader&apos;s circumstances.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="explore-home-logic" className="pt-10 md:pt-12">
          <h2 id="explore-home-logic" className="text-2xl font-bold md:text-3xl">Explore Home Logic</h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#46515c]">
            Browse a subject area or continue to one of our published guides.
          </p>

          <h3 className="mt-8 text-lg font-bold">Browse categories</h3>
          <nav aria-label="Home Logic categories" className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {categories.map((category) => (
              <Link key={category.slug} href={`/category/${category.slug}`} className="w-fit py-1 font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172b46]">
                {category.name}
              </Link>
            ))}
          </nav>

          <h3 className="mt-10 text-lg font-bold">Published guides</h3>
          <ul className="mt-4 divide-y divide-[#e5e0d7] border-y border-[#e5e0d7]">
            {publishedEntries.map((entry) => (
              <li key={entry.slug} className="py-4">
                <Link href={`/search/article/${entry.slug}`} className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172b46]">
                  {entry.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-[#e5e0d7] bg-white p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
            <div>
              <h3 className="text-lg font-bold">Questions or corrections?</h3>
              <p className="mt-2 leading-7 text-[#536170]">
                Visit the Contact page for current information about reaching Home Logic.
              </p>
            </div>
            <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-[#172b46] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#294765] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172b46] md:mt-0">
              Contact Home Logic
            </Link>
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
