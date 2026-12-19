import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { withOg } from "@/data/site";

const baseUrl = "https://genikode.com";

const team = [
  {
    id: "ghayas",
    schemaId: `${baseUrl}/#founder`,
    name: "Ghayas Ali",
    role: "Founder & CEO",
    image: "/images/team/ghayas.png",
    bio: "Ghayas leads Genikode hands-on, staying close to both the code and the client. A full-stack engineer at heart, he works across the modern web and mobile stack — Next.js, React, React Native, and Node.js — and cares as much about performance and search visibility as he does about design.",
    knowsAbout: ["Web Development", "Mobile App Development", "Next.js", "Node.js", "UI/UX Design"],
    link: "/founder",
  },
  {
    id: "kisa",
    schemaId: `${baseUrl}/#cofounder`,
    name: "Kisa Ghayas",
    role: "Co-Founder & CTO",
    image: "/images/team/kisa.png",
    bio: "Kisa works across the technical side of the business, moving projects from direction to delivery. She partners with the creative and engineering teams on platforms where precision, judgment, and reliability matter, keeping quality high as work ships.",
    knowsAbout: ["Software Engineering", "Technical Architecture", "Product Delivery"],
    link: null as string | null,
  },
];

export const metadata: Metadata = {
  title: "Our Team – Senior Web & App Developers",
  description:
    "Meet the senior team behind Genikode, led by Ghayas Ali and Kisa Ghayas, building websites and mobile apps for clients worldwide.",
  alternates: { canonical: `${baseUrl}/team` },
  openGraph: withOg({
    title: "About the Team | Genikode",
    description: "Meet the senior team building software for Genikode clients worldwide.",
    url: `${baseUrl}/team`,
  }),
};

const teamSchema = {
  "@context": "https://schema.org",
  "@graph": team.map((m) => ({
    "@type": "Person",
    "@id": m.schemaId,
    name: m.name,
    jobTitle: m.role,
    description: m.bio,
    image: `${baseUrl}${m.image}`,
    url: m.link ? `${baseUrl}${m.link}` : `${baseUrl}/team`,
    worksFor: { "@type": "Organization", "@id": `${baseUrl}/#organization`, name: "Genikode", url: baseUrl },
    knowsAbout: m.knowsAbout,
  })),
};

export default function TeamPage() {
  return (
    <main>
      {/* Hero */}
      <section className="px-6 md:px-8 pt-10 md:pt-16 pb-16 max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-quiet mb-10">
          <Link href="/" className="hover:text-brand transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">Team</span>
        </nav>
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-balance">
          The people behind Genikode.
        </h1>
        <p className="text-lg md:text-xl text-body leading-relaxed max-w-2xl">
          A small, senior team building web and mobile products for founders and businesses worldwide.
          Real people you talk to directly, not a faceless agency.
        </p>
      </section>

      {/* Team */}
      <section className="px-6 md:px-8 pb-24 max-w-5xl mx-auto">
        <div className="grid gap-10 md:grid-cols-2">
          {team.map((m) => (
            <article key={m.id} className="flex flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line">
                <Image
                  src={m.image}
                  alt={`${m.name}, ${m.role} at Genikode`}
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6">
                <h2 className="text-2xl font-semibold tracking-tight">{m.name}</h2>
                <p className="mt-1 text-sm text-body">{m.role}</p>
                <p className="mt-4 text-base text-body leading-relaxed">{m.bio}</p>
                {m.link && (
                  <Link
                    href={m.link}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:gap-2.5 transition-all"
                  >
                    Read full bio <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        heading="Want to work with us directly?"
        text="You'll talk to the founders, not a sales layer, and get a clear, fixed quote."
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }} />
    </main>
  );
}
