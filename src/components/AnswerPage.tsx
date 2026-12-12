import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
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
  /** Optional breadcrumb parent, e.g. { name: "Industries", href: "/industries" }. */
  parent?: { name: string; href: string };
  // schema
  serviceType: string;
  metaTitle: string;
  metaDescription: string;
};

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
            See our work
          </Link>
        </div>
      </section>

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

      {data.related && data.related.items.length > 0 && (
        <section className="px-6 md:px-8 py-16 md:py-20 border-t border-line max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight mb-10">{data.related.heading}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {data.related.items.map((r) => (
              <Link key={r.href} href={r.href} className="group rounded-2xl border border-line p-6 hover:border-brand transition-colors">
                <h3 className="text-lg font-semibold mb-2">{r.title}</h3>
                <p className="text-body leading-relaxed">{r.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-body group-hover:text-brand">
                  Read the case study <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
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
