import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/app/work/[slug]/data";
import CtaBand from "@/components/CtaBand";
import TextCover from "@/components/TextCover";
import { withOg } from "@/data/site";

const baseUrl = "https://genikode.com";

// Curated case-study order for the hub.
const order = [
  "cartonxpert",
  "makkah-food-factory",
  "sarah-palace",
  "skyline-ballroom",
  "pos-system",
  "restaurant-management-system",
  "textile-erp",
  "clinic-management-system",
  "digitalbank",
  "welab",
  "papersdock",
  "xpertva",
];
const studies = order
  .filter((slug) => projectsData[slug])
  .map((slug) => ({ slug, ...projectsData[slug] }));

export const metadata: Metadata = {
  title: "Case Studies: Real Products We've Built",
  description:
    "Case studies of websites, mobile apps and custom software built by Genikode for clients worldwide, across fintech, healthcare, education and retail.",
  alternates: { canonical: `${baseUrl}/case-studies` },
  openGraph: withOg({
    title: "Case Studies | Genikode",
    description: "Real products, real clients, real outcomes — explore Genikode's work.",
    url: `${baseUrl}/case-studies`,
  }),
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${baseUrl}/case-studies#collection`,
  name: "Genikode Case Studies",
  description:
    "A collection of digital product case studies built by Genikode for clients in Pakistan and worldwide.",
  url: `${baseUrl}/case-studies`,
  isPartOf: { "@id": `${baseUrl}/#website` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: studies.map((study, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${baseUrl}/work/${study.slug}`,
      name: study.title,
    })),
  },
};

export default function CaseStudiesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="px-6 md:px-8 pt-10 md:pt-16 pb-16 max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-quiet mb-10">
          <Link href="/" className="hover:text-brand transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">Case Studies</span>
        </nav>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-balance">
          Case studies: real products, real outcomes.
        </h1>
        <p className="text-lg md:text-xl text-body leading-relaxed max-w-3xl">
          A closer look at digital products Genikode has designed and engineered across fintech, healthcare,
          education, aviation, and corporate web, for clients in Pakistan and around the world.
        </p>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-8 pb-24 max-w-6xl mx-auto">
        <div className="grid gap-8 md:grid-cols-2">
          {studies.map((study) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className="group border border-line bg-surface flex flex-col rounded-2xl overflow-hidden transition hover:-translate-y-1 hover:border-brand"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                {study.image ? (
                  <Image
                    src={study.image}
                    alt={`${study.title}, ${study.category}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <TextCover text={study.cover} />
                )}
              </div>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-sm text-body">
                    {study.category}
                  </span>
                  <span className="text-sm text-body">{study.year}</span>
                </div>
                <h2 className="text-2xl font-semibold tracking-tight mb-3 flex items-center gap-2">
                  {study.title}
                  <ArrowUpRight className="w-5 h-5 text-body group-hover:text-brand transition-colors" />
                </h2>
                <p className="text-sm md:text-base text-body leading-relaxed line-clamp-3">
                  {study.productAbout}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand heading="Want to be our next case study?" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
    </main>
  );
}
