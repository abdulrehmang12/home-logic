import Link from "next/link";
import { editorialLead } from "@/lib/authors";

export function ArticleTrustHeader({ updatedAt, published, readTime }: { updatedAt?: string; published: string; readTime: string }) {
  const date = updatedAt ?? published;
  const formattedDate = new Date(`${date}T00:00:00.000Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#ece9e3] pt-5 text-sm text-[#536170]">
    <Link href={editorialLead.url} className="font-semibold text-[#34485b] underline decoration-[#bd9860] underline-offset-4">{editorialLead.name}</Link>
    <span>Published {published}</span><span>Last Updated {formattedDate}</span><span>{readTime}</span>
    <Link href="/editorial-policy" className="rounded-full border border-[#dfd4c2] bg-[#f8f3ea] px-3 py-1 text-xs font-semibold text-[#765a33]">Editorial Policy</Link>
  </div>;
}

export function AuthorBioBox() {
  return <section className="mt-10 rounded-xl border border-[#e5e0d7] bg-white p-6 md:p-8" aria-label="About the author">
    <p className="text-xs font-bold uppercase tracking-wide text-[#765a33]">About the author</p>
    <h2 className="mt-2 text-xl font-bold">{editorialLead.name}</h2><p className="mt-1 text-sm font-semibold text-[#536170]">{editorialLead.role}</p>
    <p className="mt-3 leading-7 text-[#46515c]">{editorialLead.bio}</p>
    <p className="mt-3 text-sm leading-6 text-[#536170]">Canadian facts and recommendations are checked against official sources where applicable, including CMHC, FCAC, Natural Resources Canada (NRCan) and the Insurance Bureau of Canada (IBC). Consult the linked source for current guidance.</p>
    <Link href="/about" className="mt-4 inline-block font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">Read our editorial standards</Link>
  </section>;
}
