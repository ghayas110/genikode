import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidePage from "@/components/GuidePage";
import { getPost, morePosts, posts } from "@/data/blog";
import { BASE_URL, pageTitle, withOg } from "@/data/site";
import { proofFor } from "@/data/proof";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${BASE_URL}/blog/${post.slug}`;
  return {
    title: pageTitle(post.metaTitle),
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: url },
    authors: [{ name: "Ghayas Ali", url: `${BASE_URL}/founder` }],
    openGraph: withOg({
      type: "article",
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      publishedTime: post.published,
      modifiedTime: post.updated,
      section: post.category,
    }),
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <GuidePage guide={post} more={morePosts(post)} proof={proofFor(post.slug, post.categoryId)} />;
}
