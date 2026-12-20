import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "Terms of Use",
  description: "Read the terms for using Home Logic's Canadian consumer, finance, insurance, property and home information, including its limits and responsibilities.",
  ...canonicalMetadata(
    "/terms",
    "Terms of Use",
    "Read the terms for using Home Logic's Canadian consumer, finance, insurance, property and home information, including its limits and responsibilities.",
  ),
};

export default function TermsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold  text-[#8e6938]">Legal Information</p>
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Terms of Use</h1>
        <p className="mb-10 text-sm text-gray-500">Last updated: November 13, 2026</p>
        <div className="space-y-8 leading-8 text-gray-600">
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Using this website</h2><p>Use Home Logic lawfully and in a way that does not interfere with its operation or other visitors’ access. These terms apply to this informational website and its content.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Informational content</h2><p>Home Logic publishes general information about Canadian consumer finance, insurance, vehicles, homes and property. Content may not reflect every province or circumstance and is not professional, engineering, legal, financial, insurance or other individualized advice. Verify requirements with qualified professionals and relevant authorities before acting.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Content and external links</h2><p>Unless otherwise stated, website text and branding belong to Home Logic. You may read and share links to our pages; reproduction or commercial reuse of substantial content requires prior permission. External links are provided for convenience. Their content and practices are controlled by their operators.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Changes and availability</h2><p>We may update content or these terms as the website develops. We do not guarantee that the website will always be available or that every page will remain unchanged. The latest terms will be posted here.</p></section>
          <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Contact</h2><p>For questions about these terms, use the <Link className="font-semibold text-[#315c80] underline" href="/contact">Contact page</Link>.</p></section>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
