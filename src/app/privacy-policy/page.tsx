
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonicalMetadata } from "@/lib/seo";

export const metadata = {
  title: "Privacy Policy",
  description: "Learn how Home Logic handles website information, cookies and privacy.",
  ...canonicalMetadata(
    "/privacy-policy",
    "Privacy Policy",
    "Learn how Home Logic handles website information, cookies and privacy.",
  ),
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />

      <article className="mx-auto max-w-4xl px-6 py-16">
        <p className="mb-4 text-sm font-semibold  text-[#8e6938]">
          Legal Information
        </p>

        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          Privacy Policy
        </h1>

        <p className="mb-10 text-sm text-gray-500">
          Last updated: November 13, 2026
        </p>

        <div className="space-y-10 text-gray-600 leading-8">
          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              1. Introduction
            </h2>
            <p>
              Welcome to Home Logic. We respect your privacy and are
              committed to explaining how information may be collected,
              used and protected when you visit our website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              2. Information We May Collect
            </h2>
            <p>
              Depending on how you use our website, we may collect
              information such as your IP address, browser type, device
              information, pages visited, approximate location, referral
              source and other technical usage information.
            </p>
            <p className="mt-3">
              If you contact us, we may collect the information you
              voluntarily provide, such as your name, email address
              and message.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              3. How We Use Information
            </h2>
            <p>Information may be used to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Operate and maintain our website.</li>
              <li>Respond to questions and enquiries.</li>
              <li>Understand website usage and improve our content.</li>
              <li>Protect the website against spam, fraud and misuse.</li>
              <li>Maintain, protect and improve the website and its information.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              4. Cookies and Similar Technologies
            </h2>
            <p>
              The current Home Logic project does not include analytics tags,
              advertising scripts or a custom cookie-based tracking feature.
              Hosting and infrastructure providers may process technical
              information needed to deliver and secure the website. We will
              update this policy before adding analytics, advertising or other
              non-essential tracking technologies.
            </p>
            <p className="mt-3">
              Browser settings can be used to manage or clear cookies. The
              effect depends on the browser and any services enabled on the
              deployed site.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              5. Advertising and Third-Party Services
            </h2>
            <p>
              No advertising service is currently integrated into the Home
              Logic project. If an advertising service is approved and later
              enabled, this policy will be revised to describe the service and
              its data practices before it is used.
            </p>
            <p className="mt-3">
              Third-party providers process information according to
              their own privacy policies and settings. We do not control
              the privacy practices of external websites or services.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              6. Third-Party Links
            </h2>
            <p>
              Our articles may contain links to external websites,
              government resources and other third-party services.
              Visiting those websites is subject to their own privacy
              policies and terms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              7. Data Security and Retention
            </h2>
            <p>
              We take reasonable measures to protect information
              handled through our website. However, no method of
              transmission or electronic storage is completely secure.
              Information is retained only for as long as reasonably
              necessary for the purposes described in this policy
              or as required by applicable law.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              8. Your Privacy Choices
            </h2>
            <p>
              Depending on your location and applicable privacy laws,
              you may have rights to request access to, correction of
              or deletion of certain personal information, or to object
              to certain processing.
            </p>
            <p className="mt-3">
              You can manage browser cookies. If optional services are added
              later, this policy will explain any applicable controls.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              9. Children&apos;s Privacy
            </h2>
            <p>
              Home Logic is not intended to knowingly collect personal
              information from children. If you believe a child has
              provided personal information through our website,
              please contact us.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              10. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy as our website,
              services or legal obligations change. Updates will be
              published on this page with a revised date.
            </p>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-8">
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              11. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or
              how information is handled, please contact us through
              our <Link href="/contact" className="font-semibold text-[#315c80] underline">Contact Us</Link> page.
            </p>
          </section>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
