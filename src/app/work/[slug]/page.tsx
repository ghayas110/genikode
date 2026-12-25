import { Metadata } from "next";
import ClientDetail from "./ClientDetail";
import { projectsData } from "./data";
import { trimDescription, withOg } from "@/data/site";
import { industryPages } from "@/data/industryPages";
import RelatedLinks from "@/components/RelatedLinks";
import CtaBand from "@/components/CtaBand";

// Pre-render every case study as static HTML (fast, reliably crawlable).
export function generateStaticParams() {
  return Object.keys(projectsData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const project = projectsData[slug] || projectsData["digitalbank"];

  // Keep the title within ~60 chars once the " | Genikode" template is added:
  // drop "Case Study" when it would overflow.
  const kind = project.demo ? "Demo Project" : "Case Study";
  const full = `${project.title}: ${project.category} ${kind}`;
  const title = full.length <= 49 ? full : `${project.title}: ${project.category}${project.demo ? " (Demo)" : ""}`;
  const description = project.metaDescription ?? trimDescription(project.productAbout);

  return {
    title,
    description,
    openGraph: withOg({
      title: `${project.title}: Genikode ${kind}`,
      description,
      url: `https://genikode.com/work/${slug}`,
      images: [
        {
           url: project.image ?? "/og-image.jpg",
           width: 1200,
           height: 630,
           alt: `${project.title} Case Study`
        }
      ]
    }),
    alternates: {
      canonical: `https://genikode.com/work/${slug}`
    }
  };
}

/** The industry page that features this project (if any), then the next case studies in order. */
function relatedTo(slug: string) {
  const industries = industryPages
    .filter(
      (p) =>
        p.related?.items.some((i) => i.href === `/work/${slug}`) ||
        p.showcase?.items.some((i) => i.caseStudy === `/work/${slug}`),
    )
    .map((p) => ({ title: p.serviceType, desc: "How this kind of system is built, and what it costs.", href: `/${p.slug}` }));
  const slugs = Object.keys(projectsData);
  const at = slugs.indexOf(slug);
  const next = Array.from({ length: 5 }, (_, i) => slugs[(at + i + 1) % slugs.length]).map((s) => ({
    title: projectsData[s].title as string,
    desc: `${projectsData[s].demo ? "Demo project: " : ""}${projectsData[s].category}`,
    href: `/work/${s}`,
  }));
  return [...industries, ...next];
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const project = projectsData[slug] || projectsData["digitalbank"];

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: `${project.title}: ${project.category}${project.demo ? " (demo project)" : ""}`,
    abstract: project.productAbout,
    genre: project.category,
    dateCreated: project.year,
    ...(project.updated ? { dateModified: project.updated } : {}),
    url: `https://genikode.com/work/${slug}`,
    ...(project.image ? { image: new URL(project.image, "https://genikode.com").href } : {}),
    keywords: project.technology,
    creator: {
      "@type": "Organization",
      name: "Genikode",
      url: "https://genikode.com",
    },
  };

  return (
    <>
      <ClientDetail slug={slug} />
      <RelatedLinks heading="More case studies" items={relatedTo(slug)} />
      <CtaBand heading="Need a system like this?" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
      />
    </>
  );
}
