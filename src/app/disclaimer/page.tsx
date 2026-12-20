import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "Disclaimer",
  description: "Review the limits of Home Logic's general Canadian consumer, finance, insurance, vehicle, property and home information before acting on it.",
  ...canonicalMetadata(
    "/disclaimer",
    "Disclaimer",
    "Review the limits of Home Logic's general Canadian consumer, finance, insurance, vehicle, property and home information before acting on it.",
  ),
};

export default function DisclaimerPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold  text-[#8e6938]">Legal Information</p>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Disclaimer</h1>
        <p className="mb-10 text-sm text-gray-500">Last updated: November 13, 2026</p>
        <div className="space-y-8 leading-8 text-gray-600">
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">General information only</h2><p>Home Logic provides general educational information about Canadian consumer finance, insurance, vehicles, property, home maintenance and improvement. Content cannot account for every policy, product, property, location or personal circumstance.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Not professional advice</h2><p>Our content is not financial, lending, insurance, legal, engineering, medical, safety or contractor advice. Home Logic is not a lender, insurer, broker or licensed professional. Do not rely on a general article to decide whether a financial product, insurance policy, vehicle coverage or building project is right for you.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Verify before acting</h2><p>Financial products, insurance coverage, vehicle rules, building codes, permits and utility programs vary across provinces, territories and municipalities and may change. Confirm current terms with your provider, relevant authority and qualified professional. Do not use website content to diagnose or repair hazardous systems.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">No guarantees or endorsement</h2><p>We work to make information useful and accurate but do not guarantee that every page is complete, current, error-free or suitable for a specific purpose. Links to third-party sources are for reference and do not constitute endorsement.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Contact</h2><p>Corrections and questions are welcome through the <Link className="font-semibold text-[#315c80] underline" href="/contact">Contact page</Link>.</p></section>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
