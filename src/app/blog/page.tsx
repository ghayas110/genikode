import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, getPost, PILLAR, postsInCategory } from "@/data/blog";
import { BASE_URL, pageTitle, withOg } from "@/data/site";
import CtaBand from "@/components/CtaBand";

const title = "Blog – Web Development, App & Software Costs Explained";
const description =
  "Straight answers on web development cost and pricing, mobile app development, ERP and custom software — with real USD prices, timelines and checklists.";

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: `${BASE_URL}/blog` },
  openGraph: withOg({ title, description, url: `${BASE_URL}/blog` }),
};

export default function BlogIndex() {
  const pillar = getPost(PILLAR)!;
  const sections = CATEGORIES.map((c) => ({ ...c, posts: postsInCategory(c.id).filter((p) => p.slug !== PILLAR) }));

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${BASE_URL}/blog#blog`,
    name: "Genikode Blog",
    description,
    url: `${BASE_URL}/blog`,
    publisher: { "@id": `${BASE_URL}/#organization` },
    // The index changes whenever a post does, so its modified date is the newest post's.
    dateModified: [pillar, ...sections.flatMap((s) => s.posts)].map((p) => p.updated).sort().at(-1),
    blogPost: [pillar, ...sections.flatMap((s) => s.posts)].map((p) => ({
      "@type": "BlogPosting",
      headline: p.h1,
      url: `${BASE_URL}/blog/${p.slug}`,
      datePublished: p.published,
      dateModified: p.updated,
    })),
  };

  return (
    <main>
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <p className="text-sm font-semibold text-brand mb-4">Genikode Blog</p>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight max-w-4xl text-balance">
          What it really costs to build websites, apps and business software
        </h1>
        <p className="mt-6 text-lg md:text-xl text-body max-w-2xl leading-relaxed">
          Straight answers to the questions founders and business owners ask before they build: prices in USD, honest timelines, and what to watch out for.
        </p>

        {/* Category jump links */}
        <nav className="mt-10 flex flex-wrap gap-2" aria-label="Blog categories">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="inline-flex items-center min-h-11 px-5 rounded-full border border-line text-sm text-body hover:border-brand hover:text-brand transition-colors">
              {s.name} <span className="ml-2 text-quiet">{s.posts.length + (s.id === pillar.categoryId ? 1 : 0)}</span>
            </a>
          ))}
        </nav>

        {/* Featured pillar post */}
        <Link href={`/blog/${pillar.slug}`} className="group mt-12 block rounded-2xl border border-brand/30 bg-gradient-to-br from-brand-soft to-transparent p-7 md:p-10 hover:border-brand transition-colors">
          <p className="text-sm font-semibold text-brand">Featured guide · {pillar.readMinutes} min read</p>
          <h2 className="mt-4 text-2xl md:text-4xl font-semibold tracking-tight max-w-3xl">{pillar.h1}</h2>
          <p className="mt-4 text-body leading-relaxed max-w-3xl">{pillar.shortAnswer}</p>
          <span className="mt-6 inline-flex items-center gap-1 text-ink font-semibold">
            Read the full price guide <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <p className="mt-6 text-body">
          Short on time? See every price question on one page: <Link href="/software-cost" className="link">software costs in 2027</Link>.
        </p>

        {sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-20 scroll-mt-28">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">{s.name}</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {s.posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col rounded-2xl border border-line p-6 hover:border-brand transition-colors">
                  <h3 className="text-lg font-semibold leading-snug text-ink group-hover:text-brand">{p.h1}</h3>
                  <p className="mt-3 text-sm text-body leading-relaxed line-clamp-3">{p.metaDescription}</p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1 text-sm text-body group-hover:text-brand">
                    {p.readMinutes} min read <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <CtaBand heading="Have a project in mind?" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
    </main>
  );
}
