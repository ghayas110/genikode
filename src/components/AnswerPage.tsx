import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Faq from "@/components/Faq";
import type { FaqItem } from "@/components/Faq";
import PricingTiers from "@/components/PricingTiers";
import { getPricing, pricingOffers } from "@/data/pricing";
import CtaBand from "@/components/CtaBand";

const baseUrl = "https://genikode.com";

export type AnswerPageData = {
  slug: string;
  // H1 answers the full human question, not just the keyword.
  h1: string;
  intro: string;
  // The one-sentence, AI-quotable answer to "what is this".
  definition: { heading: string; lead: string; body: string[] };
  process: { heading: string; intro?: string; steps: { title: string; desc: string }[] };
  cost: { heading: string; lead: string; startingPrice: string; factors: string[]; note?: string };
  // "Why us" block that answers trust / affordability / overseas-clients intent.
  trust: { heading: string; points: { title: string; desc: string }[] };
  faqs: FaqItem[];
  /** Optional: id from src/data/pricing.ts to show a USD price table. */
  pricingId?: string;
  /** Optional: related case studies / pages, shown as proof. */
  related?: { heading: string; items: { title: string; desc: string; href: string }[] };
  /** Optional: articles answering the questions buyers search before they hire. */
  guides?: { heading: string; items: { title: string; desc: string; href: string }[] };
  /** Optional: real projects shown with screenshots near the top, as proof. Facts only. */
  showcase?: { heading: string; items: ShowcaseItem[] };
  /** Optional breadcrumb parent, e.g. { name: "Industries", href: "/industries" }. */
  parent?: { name: string; href: string };
  // schema
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
};

export type ShowcaseItem = {
  name: string;
  /** What the business is, in a few words. */
  kind: string;
  image: string;
  /** Live site, opened in a new tab. */
  href?: string;
  /** Internal case study. */
  caseStudy?: string;
  /** What the site or system does. Only things a visitor can check. */
  built: string[];
};

function Showcase({ heading, items }: { heading: string; items: ShowcaseItem[] }) {
  return (
    <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10 max-w-3xl text-balance">{heading}</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item, i) => {
          const wide = i === 0;
          return (
            <article
              key={item.name}
              className={`group rounded-2xl border border-line bg-paper overflow-hidden ${
                wide ? "md:col-span-2 md:grid md:grid-cols-[1.35fr_1fr]" : ""
              }`}
            >
              <div className={`relative overflow-hidden bg-mist ${wide ? "aspect-[16/10] md:aspect-auto md:min-h-[22rem]" : "aspect-[16/10]"}`}>
                <Image
                  src={item.image}
                  alt={`${item.name} website`}
                  fill
                  sizes={wide ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 560px, 100vw"}
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight">{item.name}</h3>
                <p className="mt-1 text-body">{item.kind}</p>
                <ul className="mt-6 space-y-3">
                  {item.built.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-ink leading-relaxed">
                      <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                  {item.href && (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                      Open the live site <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {item.caseStudy && (
                    <Link href={item.caseStudy} className="link inline-flex items-center gap-1">
                      Read the case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function AnswerPage({ data }: { data: AnswerPageData }) {
  const url = `${baseUrl}/${data.slug}`;
  const price = data.pricingId ? getPricing(data.pricingId) : undefined;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: data.serviceType,
    serviceType: data.serviceType,
    description: data.metaDescription,
    url,
    areaServed: { "@type": "Place", name: "Worldwide" },
    ...(price ? { offers: pricingOffers(price, baseUrl) } : {}),
    provider: {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: "Genikode",
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      ...(data.parent
        ? [{ "@type": "ListItem", position: 2, name: data.parent.name, item: `${baseUrl}${data.parent.href}` }]
        : []),
      { "@type": "ListItem", position: data.parent ? 3 : 2, name: data.serviceType, item: url },
    ],
  };

  return (
    <main>
      {/* Hero */}
      <section className="px-6 md:px-8 pt-10 md:pt-16 pb-20 max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-quiet mb-8">
          <Link href="/" className="hover:text-brand transition-colors">Home</Link>
          <span className="mx-2">/</span>
          {data.parent && (
            <>
              <Link href={data.parent.href} className="hover:text-brand transition-colors">{data.parent.name}</Link>
              <span className="mx-2">/</span>
            </>
          )}
          <span className="text-ink">{data.serviceType}</span>
        </nav>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-balance leading-[1.1] mb-8">
          {data.h1}
        </h1>
        <p className="text-lg md:text-xl text-body leading-relaxed max-w-3xl">
          {data.intro}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="btn btn-primary">
            Get a free quote
          </Link>
          <Link href="/case-studies" className="btn btn-secondary">
            See my work
          </Link>
        </div>
      </section>

      {data.showcase && data.showcase.items.length > 0 && (
        <Showcase heading={data.showcase.heading} items={data.showcase.items} />
      )}

      {/* Definition */}
      <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">{data.definition.heading}</h2>
        <p className="text-xl md:text-2xl leading-relaxed text-ink mb-8 max-w-3xl">
          {data.definition.lead}
        </p>
        <div className="space-y-5 max-w-3xl">
          {data.definition.body.map((p, i) => (
            <p key={i} className="text-base md:text-lg text-body leading-relaxed">{p}</p>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">{data.process.heading}</h2>
        {data.process.intro && (
          <p className="text-base md:text-lg text-body leading-relaxed mb-12 max-w-3xl">{data.process.intro}</p>
        )}
        <ol className="grid gap-px bg-line border border-line rounded-2xl overflow-hidden md:grid-cols-2">
          {data.process.steps.map((step, i) => (
            <li key={i} className="bg-paper p-8">
              <span className="block text-sm text-body mb-4">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg md:text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-sm md:text-base text-body leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Cost */}
      <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">{data.cost.heading}</h2>
        <p className="text-base md:text-lg text-body leading-relaxed mb-8 max-w-3xl">{data.cost.lead}</p>
        <div className="border border-line bg-surface inline-flex flex-col rounded-2xl p-8 mb-8">
          <span className="text-sm text-body mb-2">Starts from</span>
          <span className="text-4xl md:text-5xl font-semibold tracking-tight">{data.cost.startingPrice}</span>
        </div>
        <ul className="space-y-3 max-w-3xl">
          {data.cost.factors.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-base md:text-lg text-ink">
              <Check className="w-5 h-5 text-brand shrink-0 mt-1" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        {data.cost.note && (
          <p className="mt-6 text-sm text-body max-w-3xl">{data.cost.note}</p>
        )}
        {price && (
          <div className="mt-14">
            <PricingTiers pricing={price} />
            <p className="mt-6 text-sm text-quiet">
              Typical USD ranges. <Link href="/services" className="underline hover:text-brand">See all services &amp; pricing</Link>.
            </p>
          </div>
        )}
      </section>

      {data.guides && data.guides.items.length > 0 && (
        <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight mb-10 text-balance">{data.guides.heading}</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {data.guides.items.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 hover:border-brand transition-colors">
                  <h3 className="text-lg font-semibold leading-snug group-hover:text-brand">{g.title}</h3>
                  <p className="mt-2 text-body leading-relaxed">{g.desc}</p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm text-body group-hover:text-brand">
                    Read the article <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.related && data.related.items.length > 0 && (
        <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight mb-10">{data.related.heading}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {data.related.items.map((r) => {
              const external = r.href.startsWith("http");
              const body = (
                <>
                  <h3 className="text-lg font-semibold mb-2">{r.title}</h3>
                  <p className="text-body leading-relaxed">{r.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm text-body group-hover:text-brand">
                    {external ? "Open the live site" : r.href.startsWith("/work/") ? "Read the case study" : "Read more"}
                    {external ? <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /> : <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
                  </span>
                </>
              );
              const cls = "group rounded-2xl border border-line p-6 hover:border-brand transition-colors";
              return external ? (
                <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
              ) : (
                <Link key={r.href} href={r.href} className={cls}>{body}</Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Trust / why us — answers the full human question */}
      <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight mb-12">{data.trust.heading}</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {data.trust.points.map((p, i) => (
            <div key={i}>
              <h3 className="text-lg font-semibold mb-3">{p.title}</h3>
              <p className="text-sm md:text-base text-body leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ (emits FAQPage schema) */}
      <Faq items={data.faqs} heading={`${data.serviceType}: common questions`} />

      {/* Final CTA */}
      <CtaBand heading="Ready to build with a partner you can trust?" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </main>
  );
}
