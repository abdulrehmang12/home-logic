
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonicalMetadata } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = {
  title: "Privacy Policy",
  description: "Learn what information Home Logic may collect through the website, how cookies and advertising technologies are used, and how to contact us about privacy.",
  ...canonicalMetadata(
    "/privacy-policy",
    "Privacy Policy",
    "Learn what information Home Logic may collect through the website, how cookies and advertising technologies are used, and how to contact us about privacy.",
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
          Last updated: November 27, 2026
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
              Canadian privacy principles
            </h2>
            <p>
              We aim to handle personal information in line with applicable Canadian privacy laws, including the Personal Information Protection and Electronic Documents Act (PIPEDA) where it applies, and relevant provincial laws. Our approach reflects principles of accountability, identified purposes, meaningful consent where required, limiting collection and retention, safeguards, openness, individual access and correction, and a way to raise concerns. You can ask about or request access to personal information by contacting us at{" "}
              <a href="mailto:contacthomelogic@gmail.com" className="font-semibold text-[#315c80] underline">contacthomelogic@gmail.com</a>.
              You may also raise a concern with the privacy regulator with jurisdiction, including the{" "}
              <a href="https://www.priv.gc.ca/en/report-a-concern/guide/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#315c80] underline">Office of the Privacy Commissioner of Canada</a>.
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
              The Contact page does not have a message form. Its email link
              opens your email application. If you choose to send a message
              to contacthomelogic@gmail.com, Home Logic receives the
              information you include, such as your email address and
              message. Do not send passwords, payment details, policy numbers
              or other sensitive information.
            </p>
            <p className="mt-3">
              The current production website is delivered through Vercel.
              Vercel may process request, device and usage information as part
              of providing its services. See the{" "}
              <a
                href="https://vercel.com/legal/privacy-notice"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#315c80] underline"
              >
                Vercel Privacy Notice
              </a>{" "}
              for its practices. The specific project settings and any
              additional infrastructure providers have not been independently
              verified for this policy.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              3. How We Use Information
            </h2>
            <p>Information may be used to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Deliver and maintain the website.</li>
              <li>Respond to messages and assess content correction reports.</li>
              <li>Protect the website and its services.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold text-[#172b46]">
              4. Cookies and Similar Technologies
            </h2>
            <p>
              Home Logic loads Google AdSense code on its pages. Depending on
              the services enabled, browser settings, location and advertising
              configuration, Google may use cookies, device identifiers,
              pixels or similar technologies and process information such as
              IP address, browser or device details, and activity associated
              with an ad request. Depending on the advertising configuration,
              Google or other enabled vendors may use cookies to show ads
              based on prior visits to this site or other sites. Ads may be
              personalized or non-personalized according to applicable
              settings and consent. These technologies may also be used to
              deliver, measure, limit or help protect advertising. The presence of
              the AdSense code does not confirm that ads are currently being
              served. The global page layout also loads Ahrefs web analytics
              and Google Tag Manager. Google Tag Manager can load tags
              configured for this site; the vendors, data collected and
              processing depend on the active container configuration.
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
              Google AdSense code is installed on the website. Google and, if
              enabled through the advertising configuration, other advertising
              partners may use information and technologies described above
              under their own policies. We have not verified from this website
              whether advertising is currently being served or which
              personalization options are active. Google explains its use of
              information on partner sites in its{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#315c80] underline"
              >
                partner-site privacy explanation
              </a> and provides an overview of{" "}
              <a
                href="https://support.google.com/adsense/answer/7549925"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#315c80] underline"
              >
                how AdSense uses cookies
              </a>.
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
              No method of transmission or electronic storage is completely
              secure. The website code does not set a fixed retention period
              for technical logs, and the Vercel project logging settings have
              not been verified for this policy. Messages sent by email may
              remain in the receiving mailbox or provider backups according to
              the account settings and provider practices; Home Logic has not
              published a fixed deletion schedule for those messages.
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
              to certain processing. You can manage or clear cookies through
              your browser, though blocking them may affect website or ad
              features.
            </p>
            <p className="mt-3">
              Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to homelogiccanada.com or other websites. Google&apos;s advertising cookies help recognize a browser, remember ad-related settings and support the selection, measurement and limitation of ads; depending on your settings and location, ads may be personalized using prior browsing activity. Learn more or opt out through{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#315c80] underline">Google Ads Settings</a> and{" "}
              <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#315c80] underline">YourAdChoices at aboutads.info</a>.
            </p>
            <p className="mt-3">
              You can review or change Google advertising preferences through{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#315c80] underline"
              >
                Google Ads Settings
              </a>. The controls available and their effect depend on your
              account, region and device. These settings do not control every
              third-party service.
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
