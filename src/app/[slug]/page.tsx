import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnswerPage from "@/components/AnswerPage";
import { getServicePage, topLevelPages } from "@/data/servicePages";
import { BASE_URL, withOg } from "@/data/site";

// Service and hire pages at the top level, e.g. /software-development, /hire-react-developers.
// Static routes (/blog, /work, ...) always win over this dynamic segment.
export function generateStaticParams() {
  return topLevelPages.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getServicePage(slug);
  if (!data) return {};
  const url = `${BASE_URL}/${data.slug}`;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: withOg({ title: data.metaTitle, description: data.metaDescription, url }),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getServicePage(slug);
  if (!data) notFound();
  return <AnswerPage data={data} />;
}
