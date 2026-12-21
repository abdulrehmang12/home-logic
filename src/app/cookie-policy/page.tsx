import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonicalMetadata } from "@/lib/seo";

export const dynamic = "force-static";
const title = "Cookie Policy";
const description = "Learn how essential, analytics and advertising cookies may be used on Home Logic, how to manage them in your browser and where to find advertising choices.";
export const metadata: Metadata = { title, description, ...canonicalMetadata("/cookie-policy", title, description) };

export default function CookiePolicyPage() {
  return <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]"><SiteHeader />
    <article className="mx-auto max-w-4xl px-6 py-16 md:py-20">
      <p className="text-sm font-semibold text-[#765a33]">Home Logic policies</p><h1 className="mt-3 text-4xl font-bold md:text-5xl">Cookie Policy</h1>
      <p className="mt-5 leading-7 text-[#536170]">This policy describes cookies and similar technologies that may be used when you visit homelogiccanada.com. The services enabled on the deployed site can change over time.</p>
      <div className="mt-10 space-y-8 leading-7 text-[#46515c]">
        <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">What cookies are</h2><p>Cookies are small files stored by your browser. Similar technologies such as pixels, local storage and device identifiers may also read or store information to operate a site, understand usage or support advertising.</p></section>
        <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Cookie categories</h2><ul className="list-disc space-y-3 pl-6"><li><strong>Essential:</strong> technologies needed for site delivery, security, navigation or remembering basic preferences. Blocking these may affect site functions.</li><li><strong>Analytics and tag management:</strong> the site loads Ahrefs web analytics and Google Tag Manager through the global page layout. These services may use cookies or similar technologies depending on their configuration. Google Tag Manager can load tags configured for this site; the services and data practices of those tags depend on the active container configuration.</li><li><strong>Advertising:</strong> Google AdSense and other advertising vendors, when enabled, may use cookies to deliver, personalize, measure or limit ads. Third-party vendors, including Google, may use cookies based on a user&apos;s prior visits to this site or other websites. Google&apos;s advertising cookies can associate browser activity with ad settings and help select and measure ads. The exact cookies and practices depend on the services and consent settings active at the time.</li></ul></section>
        <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">Managing cookies</h2><p>You can use your browser settings to block, delete or restrict cookies. Browser help pages explain how to manage cookies for that browser. Clearing cookies may reset preferences, sign you out of services or affect site features. Browser controls may not remove all similar technologies or opt you out of every advertising service.</p><p className="mt-3">Manage Google advertising preferences at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#315c80] underline">Google Ads Settings</a>. You can also visit <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#315c80] underline">aboutads.info</a> for additional interest-based advertising choices.</p><p className="mt-3 rounded-lg border border-[#dfd4c2] bg-[#f8f3ea] p-4 leading-7"><strong>How Google uses data:</strong> Google explains how it uses data when you use its partners&apos; sites or apps in its <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#315c80] underline">How Google uses data when you use our partners&apos; sites or apps</a> disclosure.</p></section>
        <section><h2 className="mb-2 text-2xl font-bold text-[#172b46]">More information</h2><p>See our <Link href="/privacy-policy" className="font-semibold text-[#315c80] underline">Privacy Policy</Link> for information about data handling and contact options. For cookie questions, please use our <Link href="/contact" className="font-semibold text-[#315c80] underline">Contact page</Link>.</p></section>
      </div>
    </article><SiteFooter /></main>;
}
