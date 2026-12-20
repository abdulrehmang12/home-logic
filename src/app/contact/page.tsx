
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "Contact",
  description: "Contact Home Logic with questions, corrections or feedback about our Canadian consumer, insurance, property and home guides and editorial process.",
  ...canonicalMetadata(
    "/contact",
    "Contact",
    "Contact Home Logic with questions, corrections or feedback about our Canadian consumer, insurance, property and home guides and editorial process.",
  ),
};

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />

      <article className="mx-auto max-w-4xl px-6 py-20">
        <p className="mb-4 text-sm font-semibold  text-[#8e6938]">
          Get In Touch
        </p>

        <h1 className="mb-6 text-4xl font-bold md:text-5xl">
          Contact Home Logic
        </h1>

        <p className="mb-12 max-w-2xl text-lg leading-8 text-gray-600">
          Have a question, suggestion, or feedback? We&apos;d love to hear from you.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded-xl border border-gray-200 bg-white p-8">
            <h2 className="mb-3 text-xl font-bold">General inquiries and feedback</h2>
            <p className="mb-5 leading-7 text-gray-600">
              For general inquiries, content feedback, corrections and suggestions, or business inquiries, please contact us at:
            </p>
            <p className="border-l-2 border-[#bd9860] pl-4 leading-7 text-[#536170]">
              <strong>Email:</strong>{" "}
              <a href="mailto:contacthomelogic@gmail.com" className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]">
                contacthomelogic@gmail.com
              </a>
            </p>
            <p className="mt-4 text-sm leading-6 text-[#536170]">We aim to respond to inquiries as soon as possible.</p>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-8">
            <h2 className="mb-3 text-xl font-bold">Find a published guide</h2>
            <p className="mb-5 leading-7 text-gray-600">
              Browse currently published information by subject, or search the guides available on Home Logic.
            </p>
            <Link
              href="/"
              className="inline-block rounded-lg bg-[#172b46] px-6 py-3 font-semibold text-white transition hover:bg-[#8e6938]"
            >
              Browse published guides
            </Link>
          </section>
        </div>

        <section className="mt-10 border-t border-[#e5e0d7] pt-7">
          <h2 className="mb-3 text-xl font-bold">What to include in a correction</h2>
          <p className="leading-7 text-[#536170]">Name the article, quote or describe the relevant passage in your own words, and explain what should be checked. Do not include passwords, payment information, policy numbers or other sensitive personal details. Home Logic provides general information and cannot assess an individual financial, insurance or legal situation.</p>
        </section>
      </article>

      <SiteFooter />
    </main>
  );
}
