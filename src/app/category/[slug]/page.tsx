import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleImage } from "@/components/article-image";
import { ArticleResearchNotes } from "@/components/article-research-notes";
import { articleResearchMethodology } from "@/data/article-research-notes";
import { categoryResearchNotes } from "@/data/category-research-notes";
import { categoryGuides } from "@/data/category-content";
import { categories, getCategory, getPublishedInCategory } from "@/data/editorial";
import { breadcrumbJsonLd, canonicalMetadata, canonicalUrl, collectionPageJsonLd, faqPageJsonLd, serializeJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  return category
    ? {
        title: category.seoTitle,
        description: category.seoDescription,
        ...canonicalMetadata(`/category/${slug}`, category.seoTitle, category.seoDescription),
      }
    : { title: "Category not found" };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  const guide = categoryGuides[slug];
  if (!category || !guide) notFound();

  const articles = getPublishedInCategory(slug);
  const relatedCategories = category.related.map(getCategory).filter((item) => item !== undefined);
  const relatedArticles = relatedCategories.flatMap((relatedCategory) =>
    getPublishedInCategory(relatedCategory.slug).map((entry) => ({ ...entry, categoryName: relatedCategory.name })),
  );
  const breadcrumbData = breadcrumbJsonLd([
    { name: "Home", url: canonicalUrl("/") },
    { name: category.name, url: canonicalUrl(`/category/${category.slug}`) },
  ]);
  const faqData = faqPageJsonLd(guide.faqs);
  const researchNotes = categoryResearchNotes[slug];
  const collectionData = collectionPageJsonLd({
    name: category.name,
    description: guide.introduction,
    url: canonicalUrl(`/category/${category.slug}`),
    citations: guide.sources.map((source) => source.url),
  });

  return (
    <main id="main-content" className="min-h-screen bg-[#faf9f6] text-[#172b46]">
      <SiteHeader />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 py-5 text-xs text-[#536170]">
          <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#172b46]">{category.name}</span>
        </nav>
      </div>

      <header className="border-y border-[#e8e5df] bg-white">
        <div className="motion-enter mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
          <p className="text-sm font-semibold text-[#765a33]">Home Logic Topics</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{category.name}</h1>
          <div className="mt-5 max-w-3xl space-y-4 text-lg leading-8 text-[#46515c]">{guide.introduction.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 md:px-8 xl:grid-cols-[220px_minmax(0,760px)] xl:justify-center xl:gap-14 lg:py-14">
        <aside className="h-fit xl:sticky xl:top-8">
          <nav aria-label={`${category.shortName} page contents`} className="border-l-2 border-[#bd9860] pl-4">
            <h2 className="text-sm font-bold">On this page</h2>
            <ol className="mt-3 space-y-3 text-sm leading-5 text-[#46515c]">
              <li><a className="underline decoration-transparent underline-offset-4 hover:decoration-[#bd9860]" href="#published-guides">Published guides</a></li>
              {guide.sections.map((section, index) => <li key={section.heading}><a className="underline decoration-transparent underline-offset-4 hover:decoration-[#bd9860]" href={`#topic-${index}`}>{section.heading}</a></li>)}
              <li><a className="underline decoration-transparent underline-offset-4 hover:decoration-[#bd9860]" href="#planning-checklist">Planning checklist</a></li>
              <li><a className="underline decoration-transparent underline-offset-4 hover:decoration-[#bd9860]" href="#provider-questions">Questions to ask</a></li>
              <li><a className="underline decoration-transparent underline-offset-4 hover:decoration-[#bd9860]" href="#sources">Canadian reality check and sources</a></li>
              <li><a className="underline decoration-transparent underline-offset-4 hover:decoration-[#bd9860]" href="#category-faqs">FAQs</a></li>
            </ol>
          </nav>
          <p className="mt-6 text-sm leading-6 text-[#536170]">Rules and product terms can vary. Confirm decisions with the provider or local authority responsible for your situation.</p>
        </aside>

        <div className="min-w-0">
          <section id="published-guides" aria-labelledby="published-guides-title" className="scroll-mt-8 border-b border-[#e5e0d7] pb-9">
            <h2 id="published-guides-title" className="text-2xl font-bold">Published {category.shortName} guides</h2>
            {articles.length ? (
              <ul className="mt-5 divide-y divide-[#e5e0d7] border-y border-[#e5e0d7] bg-white px-5">
                {articles.map((article) => (
                  <li key={article.slug} className={`editorial-card motion-reveal grid gap-4 py-5 sm:items-center ${article.image ? "sm:grid-cols-[176px_minmax(0,1fr)]" : "sm:grid-cols-1"}`}>
                    {article.image && <Link href={`/search/article/${article.slug}`} aria-label={`Read ${article.title}`} className="overflow-hidden rounded-lg"><ArticleImage slug={article.slug} className="rounded-none" sizes="(max-width: 640px) 100vw, 176px" /></Link>}
                    <div>
                    <p className="text-sm text-[#536170]">{article.readTime}</p>
                    <h3 className="mt-1 text-lg font-bold"><Link href={`/search/article/${article.slug}`} className="text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]">{article.title}</Link></h3>
                    <p className="mt-2 text-sm leading-6 text-[#46515c]">{article.summary}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 border-y border-[#e5e0d7] bg-white px-5 py-5">
                {relatedArticles[0] && <Link href={`/search/article/${relatedArticles[0].slug}`} aria-label={`Read ${relatedArticles[0].title}`} className="mb-5 block overflow-hidden rounded-lg"><ArticleImage slug={relatedArticles[0].slug} sizes="(max-width: 640px) 100vw, 720px" /></Link>}
                <p className="leading-7 text-[#46515c]">There are no published guides in this category yet. This page provides a subject overview and links to useful Canadian resources while readers explore the topic.</p>
                <Link href="/search" className="mt-3 inline-block font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">Search published Home Logic guides</Link>
              </div>
            )}
          </section>

          {guide.sections.map((section, index) => (
            <section key={section.heading} id={`topic-${index}`} aria-labelledby={`topic-heading-${index}`} className="scroll-mt-8 border-b border-[#e5e0d7] py-9">
              <h2 id={`topic-heading-${index}`} className="text-2xl font-bold leading-snug">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-8 text-[#46515c]">{paragraph}</p>)}
            </section>
          ))}

          <section id="planning-checklist" aria-labelledby="checklist-heading" className="scroll-mt-8 border-b border-[#e5e0d7] py-9">
            <h2 id="checklist-heading" className="text-2xl font-bold">A practical checklist</h2>
            <p className="mt-3 leading-7 text-[#46515c]">Use these points to prepare your next conversation or comparison. Which ones apply will depend on the product, property and jurisdiction.</p>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[#46515c]">{guide.checklist.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>

          <section id="provider-questions" aria-labelledby="provider-questions-heading" className="scroll-mt-8 border-b border-[#e5e0d7] py-9">
            <h2 id="provider-questions-heading" className="text-2xl font-bold">Questions to ask a provider or professional</h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[#46515c]">{guide.providerQuestions.map((question) => <li key={question}>{question}</li>)}</ul>
          </section>

          {researchNotes && (
            <ArticleResearchNotes
              keyTakeaways={researchNotes.keyTakeaways}
              canadianRealityCheck={researchNotes.canadianRealityCheck}
              holdWhen={researchNotes.holdWhen}
              actWhen={researchNotes.actWhen}
              methodology={articleResearchMethodology}
              sources={guide.sources.map((source) => ({ name: source.label, url: source.url }))}
            />
          )}

          <section id="category-faqs" aria-labelledby="faqs-heading" className="scroll-mt-8 border-b border-[#e5e0d7] py-9">
            <h2 id="faqs-heading" className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-3 divide-y divide-[#e5e0d7]">
              {guide.faqs.map((faq) => <div key={faq.question} className="py-5"><h3 className="font-bold leading-6 text-[#26394c]">{faq.question}</h3><p className="mt-2 leading-7 text-[#46515c]">{faq.answer}</p></div>)}
            </div>
          </section>

          <section aria-labelledby="related-topics-heading" className="py-9">
            <h2 id="related-topics-heading" className="text-2xl font-bold">Related topics</h2>
            <nav aria-label="Related categories" className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {relatedCategories.map((item) => <Link key={item.slug} href={`/category/${item.slug}`} className="py-1 font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]">{item.name}</Link>)}
            </nav>
            {relatedArticles.length > 0 && <ul className="mt-6 divide-y divide-[#e5e0d7] border-y border-[#e5e0d7]">{relatedArticles.slice(0, 4).map((article) => <li key={article.slug} className="py-4"><p className="text-xs text-[#536170]">{article.categoryName}</p><Link href={`/search/article/${article.slug}`} className="mt-1 inline-block font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4 hover:text-[#8e6938]">{article.title}</Link></li>)}</ul>}
          </section>

          <p className="border-t border-[#e5e0d7] py-6 text-sm leading-7 text-[#536170]">Looking for official Canadian references on this subject? Browse the <Link href="/resources" className="font-semibold text-[#315c80] underline decoration-[#bd9860] underline-offset-4">Home Logic resource directory</Link> for government and established industry sources.</p>

          <p className="border-t border-[#e5e0d7] py-6 text-sm leading-7 text-[#536170]">This page is general information, not individualized financial, insurance, legal, engineering or contractor advice. Verify important decisions with the relevant provider, regulator, local authority or qualified professional. <Link href="/disclaimer" className="font-semibold text-[#315c80] underline underline-offset-4">Read the full disclaimer</Link>.</p>
        </div>
      </div>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqData) }} />
    </main>
  );
}
