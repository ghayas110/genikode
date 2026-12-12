import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

export default function GuidePage({ guide, more = [] }: { guide: Guide; more?: PostLink[] }) {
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

  return (
    <main>
      <article className="max-w-3xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <nav className="text-sm text-quiet mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-brand">Blog</Link>
          {guide.category && (
            <>
              <span className="mx-2">/</span>
              <span className="text-body">{guide.category}</span>
            </>
          )}
        </nav>

        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-balance">{guide.h1}</h1>
        <p className="mt-5 text-sm text-quiet">
          By <Link href="/founder" className="underline hover:text-brand">Ghayas Ali</Link>, founder of Genikode ·
          Updated <time dateTime={guide.updated}>{fmtDate(guide.updated)}</time> · {guide.readMinutes} min read
        </p>
        <p className="mt-8 text-lg md:text-xl text-body leading-relaxed">{guide.intro}</p>

        {/* Direct answer — the block AI answer engines and featured snippets quote */}
        <div className="mt-10 rounded-2xl border border-brand/30 bg-brand-soft p-6 md:p-7">
          <p className="text-sm font-semibold text-brand mb-3">Short answer</p>
          <p className="text-base md:text-lg leading-relaxed text-ink">{guide.shortAnswer}</p>
        </div>

        {/* Table of contents */}
        <nav className="mt-10 rounded-2xl border border-line p-6" aria-label="Contents">
          <p className="text-sm font-semibold text-quiet mb-4">In this article</p>
          <ol className="space-y-2 list-decimal pl-5 text-body">
            {guide.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-brand underline-offset-4 hover:underline">{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        {guide.sections.map((s, i) => (
          <section key={s.id} id={s.id} className="mt-14 scroll-mt-28">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-5">{s.heading}</h2>
            {s.paragraphs?.map((p, j) => (
              <p key={j} className="text-body leading-relaxed mb-4 text-[17px]"><RichText text={p} /></p>
            ))}
            {s.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-body text-[17px] leading-relaxed mb-4">
                {s.bullets.map((b, j) => <li key={j}><RichText text={b} /></li>)}
              </ul>
            )}
            {s.table && (
              <div className="my-6 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full text-left text-sm md:text-base">
                  {s.table.caption && <caption className="text-left text-sm text-quiet p-4 pb-0">{s.table.caption}</caption>}
                  <thead>
                    <tr className="border-b border-line">
                      {s.table.head.map((h) => <th key={h} scope="col" className="p-4 font-semibold text-ink whitespace-nowrap">{h}</th>)}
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
              <div className="mt-10 rounded-2xl border border-line bg-mist p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <p className="text-ink">Want an exact number for your project? Get a free scoping call and a fixed USD quote.</p>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0">
                  Book a free call
                </a>
              </div>
            )}
          </section>
        ))}

        {guide.sources && guide.sources.length > 0 && (
          <section className="mt-14">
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

        {/* End-of-article call to action */}
        <section className="mt-16 rounded-2xl border border-brand/30 bg-gradient-to-br from-brand-soft to-transparent p-7 md:p-9">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Talk to the person who will build it</h2>
          <p className="mt-3 text-body leading-relaxed">
            Genikode is a founder-led software studio building websites, mobile apps and custom business software for clients worldwide.
            Tell us what you need on a free call and get a fixed USD quote, paid by milestone, with the code in your name from day one.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a free call
            </a>
            <Link href="/services" className="btn btn-secondary">
              See services & pricing
            </Link>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-line p-6">
          <h2 className="text-lg font-semibold mb-4">Related</h2>
          <ul className="space-y-2">
            {guide.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-flex items-center gap-1 text-body hover:text-brand">
                  {r.title} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {more.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold mb-4">More {guide.category ? `on ${guide.category.toLowerCase()}` : "from the blog"}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {more.map((m) => (
                <Link key={m.slug} href={`/blog/${m.slug}`} className="group rounded-2xl border border-line p-5 hover:border-brand transition-colors">
                  <p className="text-ink group-hover:text-brand leading-snug">{m.h1}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <Faq items={guide.faqs} heading="Frequently asked questions" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </main>
  );
}
