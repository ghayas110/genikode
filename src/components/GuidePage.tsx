import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import type { ProofItem } from "@/data/proof";
import Faq from "@/components/Faq";
import type { FaqItem } from "@/components/Faq";
import { BASE_URL, BOOKING_URL } from "@/data/site";

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { caption?: string; head: string[]; rows: string[][] };
  /** Optional paragraphs rendered after the table/bullets. */
  after?: string[];
};

export type Guide = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Direct, quotable answer shown at the top (answer engines / AI search). */
  shortAnswer: string;
  published: string; // ISO date
  updated: string; // ISO date
  readMinutes: number;
  sections: GuideSection[];
  faqs: FaqItem[];
  related: { title: string; href: string }[];
  /** Blog category name, shown above the title and used as articleSection. */
  category?: string;
  keywords?: string[];
  wordCount?: number;
  /** External sources for figures quoted in the article. */
  sources?: { title: string; href: string }[];
};

export type PostLink = { slug: string; h1: string; category?: string };

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", year: "numeric", day: "numeric" });

/** Renders [label](/path) inside body copy as a link. External links open in a new tab. */
function RichText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!link) return part;
    const [, label, href] = link;
    const className = "font-medium text-brand underline underline-offset-4 hover:text-brand-strong";
    return href.startsWith("/") ? (
      <Link key={i} href={href} className={className}>{label}</Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
    );
  });
}

/** Link text that says where a related link goes. */
function linkLabel(href: string) {
  if (href.startsWith("/work/")) return "Read the case study";
  if (href.startsWith("/blog/")) return "Read the article";
  return "See the page";
}

export default function GuidePage({ guide, more = [], proof }: { guide: Guide; more?: PostLink[]; proof?: ProofItem[] }) {
  const url = `${BASE_URL}/blog/${guide.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: guide.h1,
    description: guide.metaDescription,
    url,
    mainEntityOfPage: url,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: "en",
    image: `${BASE_URL}/og-image.jpg`,
    ...(guide.category ? { articleSection: guide.category } : {}),
    ...(guide.keywords?.length ? { keywords: guide.keywords.join(", ") } : {}),
    ...(guide.wordCount ? { wordCount: guide.wordCount } : {}),
    author: { "@type": "Person", "@id": `${BASE_URL}/#founder`, name: "Ghayas Ali", url: `${BASE_URL}/founder` },
    publisher: { "@id": `${BASE_URL}/#organization` },
    ...(guide.sources?.length ? { citation: guide.sources.map((s) => s.href) } : {}),
    isPartOf: { "@type": "Blog", "@id": `${BASE_URL}/blog#blog`, name: "Genikode Blog", url: `${BASE_URL}/blog` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: guide.h1, item: url },
    ],
  };

  const proofItems = proof ?? [];
  const related = guide.related.filter((r) => !more.some((m) => `/blog/${m.slug}` === r.href));

  return (
    <main>
      {/* Hero */}
      <header className="px-5 md:px-8 pt-10 md:pt-16 pb-12 md:pb-16 max-w-6xl mx-auto">
        <nav className="text-sm text-quiet mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-brand transition-colors">Blog</Link>
          {guide.category && (
            <>
              <span className="mx-2">/</span>
              <span className="text-ink">{guide.category}</span>
            </>
          )}
        </nav>
        <h1 className="max-w-4xl text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1] text-balance">{guide.h1}</h1>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-quiet">
          <span>
            By <Link href="/founder" className="underline underline-offset-4 hover:text-brand">Ghayas Ali</Link>, founder of Genikode
          </span>
          <span>Updated <time dateTime={guide.updated}>{fmtDate(guide.updated)}</time></span>
          <span>{guide.readMinutes} min read</span>
        </p>
        <p className="mt-8 max-w-3xl text-lg md:text-xl text-body leading-relaxed">{guide.intro}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="btn btn-primary">Get a free quote</Link>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Book a free call
          </a>
        </div>
      </header>

      <div className="border-t border-line">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
          <article className="min-w-0 max-w-3xl">
            {/* Direct answer: the block AI answer engines and featured snippets quote */}
            <div className="rounded-2xl border border-brand/30 bg-brand-soft p-6 md:p-8">
              <p className="text-sm font-semibold text-brand mb-3">Short answer</p>
              <p className="text-lg md:text-xl leading-relaxed text-ink">{guide.shortAnswer}</p>
            </div>

            {/* Contents, small screens */}
            <details className="mt-8 rounded-2xl border border-line p-5 lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold text-ink">In this article</summary>
              <ol className="mt-4 space-y-2 list-decimal pl-5 text-body">
                {guide.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="hover:text-brand underline-offset-4 hover:underline">{s.heading}</a>
                  </li>
                ))}
              </ol>
            </details>

            {guide.sections.map((s, i) => (
              <section key={s.id} id={s.id} className="mt-14 scroll-mt-28">
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-5 text-balance">{s.heading}</h2>
                {s.paragraphs?.map((p, j) => (
                  <p key={j} className="text-body leading-relaxed mb-4 text-[17px]"><RichText text={p} /></p>
                ))}
                {s.bullets && (
                  <ul className="space-y-3 text-body text-[17px] leading-relaxed mb-4">
                    {s.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-brand shrink-0 mt-1" aria-hidden="true" />
                        <span><RichText text={b} /></span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.table && (
                  <div className="my-6 overflow-x-auto rounded-2xl border border-line">
                    <table className="w-full text-left text-sm md:text-base">
                      {s.table.caption && <caption className="text-left text-sm text-quiet p-4 pb-0">{s.table.caption}</caption>}
                      <thead className="bg-surface">
                        <tr className="border-b border-line">
                          {s.table.head.map((h, k) => <th key={`${h}-${k}`} scope="col" className="p-4 font-semibold text-ink whitespace-nowrap">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((r, j) => (
                          <tr key={j} className="border-b border-line last:border-0">
                            {r.map((c, k) => <td key={k} className={`p-4 align-top ${k === 0 ? "text-ink font-medium" : "text-body"}`}><RichText text={c} /></td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.after?.map((p, j) => (
                  <p key={j} className="text-body leading-relaxed mb-4 text-[17px]"><RichText text={p} /></p>
                ))}

                {/* Mid-article call to action */}
                {i === Math.floor(guide.sections.length / 2) && (
                  <div className="mt-10 rounded-2xl border border-line bg-surface p-6 md:p-7 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
                    <p className="text-ink leading-relaxed">Want an exact number for your project? Tell me what you need and get a fixed USD quote.</p>
                    <Link href="/contact" className="btn btn-primary shrink-0">Get a free quote</Link>
                  </div>
                )}
              </section>
            ))}

            {guide.sources && guide.sources.length > 0 && (
              <section className="mt-14 border-t border-line pt-8">
                <h2 className="text-lg font-semibold mb-4">Sources</h2>
                <ul className="space-y-2 text-body">
                  {guide.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-brand">{s.title}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          {/* Contents and quote, large screens */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <nav aria-label="Contents">
                <p className="text-sm font-semibold text-ink mb-4">In this article</p>
                <ol className="space-y-3 border-l border-line">
                  {guide.sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-body hover:border-brand hover:text-brand transition-colors">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="font-semibold text-ink">Planning a project?</p>
                <p className="mt-2 text-sm leading-relaxed text-body">You talk to the person who builds it, and get a fixed USD quote.</p>
                <Link href="/contact" className="btn btn-primary mt-4 w-full">Get a free quote</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Proof: real work a reader can open */}
      {proofItems.length > 0 && (
        <section className="border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight max-w-3xl text-balance">Work I built that you can open</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {proofItems.map((p) => (
                <article key={p.name} className="group rounded-2xl border border-line bg-paper overflow-hidden flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-mist">
                    <Image
                      src={p.image}
                      alt={`${p.name} website`}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="p-6 flex flex-1 flex-col">
                    <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                    <p className="mt-1 text-body leading-relaxed">{p.kind}</p>
                    <div className="mt-auto pt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                      {p.href && (
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                          Open the live site <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                      {p.caseStudy && (
                        <Link href={p.caseStudy} className="link inline-flex items-center gap-1">
                          Read the case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related pages and more posts */}
      {(related.length > 0 || more.length > 0) && (
        <section className="border-t border-line">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Keep reading</h2>
            {related.length > 0 && (
              <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 hover:border-brand transition-colors">
                      <span className="text-lg font-semibold leading-snug text-ink group-hover:text-brand">{r.title}</span>
                      <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm text-body group-hover:text-brand">
                        {linkLabel(r.href)} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {more.length > 0 && (
              <>
                <h3 className="mt-14 text-lg font-semibold">More {guide.category ? `on ${guide.category.toLowerCase()}` : "from the blog"}</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {more.map((m) => (
                    <li key={m.slug}>
                      <Link href={`/blog/${m.slug}`} className="group flex items-center justify-between gap-6 py-4 text-ink hover:text-brand">
                        <span className="leading-snug">{m.h1}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 text-quiet group-hover:text-brand" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}

      <Faq items={guide.faqs} heading="Frequently asked questions" />

      <CtaBand
        heading="Talk to the person who will build it"
        text="Tell me what you need on a free call. You get a fixed USD quote, paid by milestone, with the code in your name."
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </main>
  );
}
