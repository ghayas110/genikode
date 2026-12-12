import type { FaqItem } from "@/components/Faq";
import type { GuideSection } from "@/components/GuidePage";

export const CATEGORIES = [
  { id: "web", name: "Web Development" },
  { id: "apps", name: "Mobile Apps" },
  { id: "software", name: "ERP & Custom Software" },
  { id: "hiring", name: "Hiring & Process" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

/** Authoring shape for a blog post. Section ids, dates and reading time are filled in by `normalize`. */
export type PostInput = {
  slug: string;
  category: CategoryId;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Direct, quotable answer shown at the top (featured snippets / AI answers). */
  shortAnswer: string;
  /** Search phrases this post targets; also emitted as BlogPosting keywords. */
  keywords?: string[];
  sections: (Omit<GuideSection, "id"> & { id?: string })[];
  faqs: FaqItem[];
  related?: { title: string; href: string }[];
  /** External sources for figures quoted in the post. */
  sources?: { title: string; href: string }[];
  published?: string;
  updated?: string;
};
