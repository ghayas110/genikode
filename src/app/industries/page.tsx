import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryPages } from "@/data/industryPages";
import { BASE_URL, withOg, pageTitle } from "@/data/site";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: pageTitle("Industries: Custom Software and Online Stores by Sector"),
  description: "Custom software for event venues, online stores, learning platforms, manufacturers, clinics and retail: booking systems, stores, LMS, ERP and POS.",
  alternates: { canonical: `${BASE_URL}/industries` },
  openGraph: withOg({
    title: "Industries – Custom Software by Sector | Genikode",
    description: "Custom software for event venues, manufacturers, healthcare and retail — booking systems, ERP, clinic management and POS, built around your workflow.",
    url: `${BASE_URL}/industries`,
  }),
};

export default function IndustriesIndex() {
  return (
    <main>
      <div className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">Custom software for your industry</h1>
        <p className="text-lg md:text-xl text-body max-w-2xl leading-relaxed">
          I build stores, platforms and business systems around the way your business actually works, with real projects to show in each sector.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {industryPages.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="group rounded-2xl border border-line p-7 hover:border-brand transition-colors">
              <h2 className="text-xl font-semibold mb-2">{p.serviceType}</h2>
              <p className="text-body leading-relaxed">{p.metaDescription}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-body group-hover:text-brand">
                Learn more <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
      <CtaBand />
    </main>
  );
}
