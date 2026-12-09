import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonicalMetadata } from "@/lib/seo";

const title = "Editorial Policy";
const description = "How Home Logic researches, writes, reviews and updates Canadian consumer and home guides, including corrections and source standards.";

export const metadata = {
  title,
  description,
  ...canonicalMetadata("/editorial-policy", title, description),
};

export default function EditorialPolicyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <p className="mb-3 text-sm font-semibold text-[#765a33]">How our guides are prepared</p>
        <h1 className="text-4xl font-bold md:text-5xl">Editorial Policy</h1>
        <p className="mt-6 text-lg leading-8 text-[#46515c]">Home Logic publishes general educational information for Canadian readers. Our goal is to explain practical questions clearly, identify where rules vary by province or territory, and help readers verify important details with the responsible source.</p>

        <section className="mt-10 border-t border-[#e5e0d7] pt-8">
          <h2 className="text-2xl font-bold">Research and sources</h2>
          <p className="mt-4 leading-8 text-[#46515c]">For laws, public programs, eligibility and technical requirements, we prefer primary Canadian government, regulator and program sources. Industry sources may be used for context or explanations of products and practices. Articles link to sources so readers can check the underlying information. A citation supports the specific point it accompanies; it is not an endorsement of a lender, insurer, contractor or product.</p>
          <p className="mt-4 leading-8 text-[#46515c]">Rules, rates, program intake and product terms can change. We identify dates where timing matters and encourage readers to confirm current terms with the authority or provider responsible for their situation. Examples and calculations are labelled as illustrations when they do not represent an individual quote or forecast.</p>
        </section>

        <section className="mt-8 border-t border-[#e5e0d7] pt-8">
          <h2 className="text-2xl font-bold">Authorship, review and updates</h2>
          <p className="mt-4 leading-8 text-[#46515c]">Guides identify Home Logic&apos;s editorial lead and show publication and update dates. The date reflects an editorial review of the page; it does not mean every source was independently audited or that a licensed professional reviewed the article. Home Logic is not a financial institution, insurer, brokerage, law firm, engineering firm or licensed advisory service.</p>
          <p className="mt-4 leading-8 text-[#46515c]">We update articles when material information changes or a correction is needed. Readers can report an error by naming the page and describing the point that should be checked. We assess the report against the cited source and relevant jurisdiction, then revise the article when warranted.</p>
        </section>

        <section className="mt-8 border-t border-[#e5e0d7] pt-8">
          <h2 className="text-2xl font-bold">Corrections and contact</h2>
          <p className="mt-4 leading-8 text-[#46515c]">For corrections, questions about our process or feedback on a guide, use the <Link href="/contact" className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">Contact page</Link>. Please do not send account numbers, policy details, passwords or other sensitive personal information. For information about the publisher, see <Link href="/about" className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">About Home Logic</Link>.</p>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
