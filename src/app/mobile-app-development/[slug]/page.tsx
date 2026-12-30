import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnswerPage from "@/components/AnswerPage";
import { getServicePage, mobilePages } from "@/data/servicePages";
import { BASE_URL, withOg } from "@/data/site";

// Mobile app pages by industry, e.g. /mobile-app-development/ecommerce.
export function generateStaticParams() {
  return mobilePages.map((p) => ({ slug: p.slug.replace("mobile-app-development/", "") }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getServicePage(`mobile-app-development/${slug}`);
  if (!data) return {};
  const url = `${BASE_URL}/${data.slug}`;
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: withOg({ title: data.metaTitle, description: data.metaDescription, url }),
  };
}

export default async function MobileIndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getServicePage(`mobile-app-development/${slug}`);
  if (!data) notFound();
  return <AnswerPage data={data} />;
}
