type ArticleResearchNotesProps = {
  keyTakeaways: string[];
  canadianRealityCheck: string;
  holdWhen: string;
  actWhen: string;
  methodology: string;
  sources: { name: string; url: string }[];
};

export function ArticleResearchNotes({
  keyTakeaways,
  canadianRealityCheck,
  holdWhen,
  actWhen,
  methodology,
  sources,
}: ArticleResearchNotesProps) {
  return (
    <section
      id="sources"
      aria-labelledby="research-notes-heading"
      className="my-8 space-y-5"
    >
      <div className="rounded-xl border border-[#e5e0d7] bg-white p-6 md:p-8">
        <p className="text-sm font-semibold text-[#765a33]">
          Canadian Reality Check
        </p>
        <h2
          id="research-notes-heading"
          className="mt-2 text-2xl font-bold leading-snug"
        >
          Key takeaways
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-[#46515c]">
          {keyTakeaways.map((takeaway) => (
            <li key={takeaway}>{takeaway}</li>
          ))}
        </ul>
        <p className="mt-5 border-l-2 border-[#bd9860] pl-4 text-sm leading-7 text-[#46515c]">
          {canadianRealityCheck}
        </p>
      </div>

      <div className="rounded-xl border border-[#e5e0d7] bg-[#f2f0eb] p-6 md:p-8">
        <h2 className="text-xl font-bold">Decision trade-offs: when to hold vs. act</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="font-bold">Consider holding when</h3>
            <p className="mt-2 text-sm leading-7 text-[#46515c]">{holdWhen}</p>
          </div>
          <div>
            <h3 className="font-bold">Consider acting when</h3>
            <p className="mt-2 text-sm leading-7 text-[#46515c]">{actWhen}</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#e5e0d7] bg-white p-6 md:p-8">
        <h2 className="text-xl font-bold">Methodology &amp; official sources</h2>
        <p className="mt-3 text-sm leading-7 text-[#536170]">{methodology}</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#172b46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172b46]"
              >
                {source.name}
                <span className="ml-1" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
