import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/app/work/[slug]/data";
import CtaBand from "@/components/CtaBand";
import TextCover from "@/components/TextCover";
import { withOg, pageTitle } from "@/data/site";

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
  title: pageTitle("Case Studies: Websites, Apps and Systems I've Built"),
  description:
    "Case studies of websites, mobile apps and custom software built by Genikode for clients worldwide, across fintech, healthcare, education and retail.",
  alternates: { canonical: `${baseUrl}/case-studies` },
  openGraph: withOg({
    title: "Case Studies | Genikode",
    description: "Client projects and demo systems built by Genikode, with what each one does.",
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
      name: study.demo ? `${study.title} (demo project)` : study.title,
    })),
  },
};

type Study = (typeof studies)[number];

function StudyGrid({ items }: { items: Study[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {items.map((study) => (
        <Link
          key={study.slug}
          href={`/work/${study.slug}`}
          className="group border border-line bg-surface flex flex-col rounded-2xl overflow-hidden transition hover:-translate-y-1 hover:border-brand"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
            {study.image ? (
              <Image
                src={study.image}
                alt={`${study.title}, ${study.category}${study.demo ? ", demo project" : ""}`}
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
              <span className="text-sm text-body">{study.category}</span>
              <span className="text-sm text-body">{study.demo ? "Demo" : study.year}</span>
            </div>
            <h3 className="text-2xl font-semibold tracking-tight mb-3 flex items-center gap-2">
              {study.title}
              <ArrowUpRight className="w-5 h-5 text-body group-hover:text-brand transition-colors" />
            </h3>
            <p className="text-sm md:text-base text-body leading-relaxed line-clamp-3">{study.productAbout}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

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
          Case studies: what I built and how it works.
        </h1>
        <p className="text-lg md:text-xl text-body leading-relaxed max-w-3xl">
          A closer look at websites, apps and business systems I have designed and built for clients in Pakistan
          and around the world, followed by demo projects that show other kinds of system.
        </p>
      </section>

      <section className="px-6 md:px-8 pb-24 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-10">Client projects</h2>
        <StudyGrid items={studies.filter((st) => !st.demo)} />

        <h2 className="mt-24 text-3xl md:text-4xl font-semibold tracking-tight">Demo projects</h2>
        <p className="mt-4 mb-10 max-w-2xl text-lg leading-relaxed text-body">
          Concepts I designed to show how these systems work. They are not client projects.
        </p>
        <StudyGrid items={studies.filter((st) => st.demo)} />
      </section>

      <CtaBand heading="Want to be the next case study?" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
    </main>
  );
}
