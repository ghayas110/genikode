// Genikode blog — every post lives under /blog/[slug].
// Posts are authored as PostInput in the files below and normalised here
// (section ids, dates, word count, reading time, default related links).
import type { Guide, PostLink } from "@/components/GuidePage";
import { guides } from "@/data/guides";
import { CATEGORIES, type CategoryId, type PostInput } from "./types";
import { pillarPosts } from "./pillar";
import { webPostsA } from "./web-a";
import { webPostsB } from "./web-b";
import { appPostsA } from "./apps-a";
import { appPostsB } from "./apps-b";
import { softwarePostsA } from "./software-a";
import { softwarePostsB } from "./software-b";
import { hiringPosts } from "./hiring";
import { planningPosts } from "./planning";
import { costPosts } from "./costs";
import { queryPosts } from "./queries";

export { CATEGORIES };
export type { CategoryId };

export type BlogPost = Guide & { categoryId: CategoryId; category: string };

const DEFAULT_DATE = "2026-11-25";
const PILLAR_SLUG = "web-development-cost";

const DEFAULT_RELATED: Record<CategoryId, { title: string; href: string }[]> = {
  web: [
    { title: "Web development services", href: "/web-development" },
    { title: "Services & pricing (USD)", href: "/services" },
  ],
  apps: [
    { title: "Mobile app development services", href: "/mobile-app-development" },
    { title: "React Native development", href: "/react-native-development" },
    { title: "Services & pricing (USD)", href: "/services" },
  ],
  software: [
    { title: "Custom software by industry", href: "/industries" },
    { title: "Custom ERP software development", href: "/industries/erp-software-development" },
    { title: "Services & pricing (USD)", href: "/services" },
  ],
  hiring: [
    { title: "Hire a dedicated developer", href: "/hire-developers" },
    { title: "Services & pricing (USD)", href: "/services" },
  ],
};

const categoryName = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!.name;

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

function countWords(p: Pick<Guide, "intro" | "shortAnswer" | "faqs"> & { sections: PostInput["sections"] }) {
  const parts: string[] = [p.intro, p.shortAnswer];
  for (const s of p.sections) {
    parts.push(s.heading, ...(s.paragraphs ?? []), ...(s.bullets ?? []), ...(s.after ?? []));
    if (s.table) parts.push(...s.table.head, ...s.table.rows.flat());
  }
  for (const f of p.faqs) parts.push(f.question, f.answer);
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
}


/**
 * House style: no em or en dashes in visible copy. Number ranges become "x to y"
 * and dash asides become commas. Applied to every string in a post (not hrefs).
 */
function undash(text: string): string {
  if (/^\s*[\u2013\u2014]\s*$/.test(text)) return "None";
  return text
    .replace(/(\d[\d,.]*[%k+]?)\s*[\u2013\u2014]\s*(?=\$?\d)/g, "$1 to ")
    .replace(/\s*\u2014\s*/g, ", ")
    .replace(/\s+\u2013\s+/g, ", ")
    .replace(/\u2013/g, "-")
    .replace(/,\s*,/g, ",")
    .replace(/,\s*([.:;?!)])/g, "$1")
    // "$400 to $1,000 to $1,000 to $2,500" (a range of two price tiers) reads as "$400 to $2,500".
    .replace(/(\$[\d,]+) to \$[\d,]+ to \$[\d,]+ to (\$[\d,]+)/g, "$1 to $2");
}

function deepUndash<T>(value: T, key = ""): T {
  if (typeof value === "string") return (key === "href" || key === "slug" || key === "id" ? value : undash(value)) as T;
  if (Array.isArray(value)) return value.map((v) => deepUndash(v)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepUndash(v, k)])) as T;
  }
  return value;
}

function withRelated(category: CategoryId, slug: string, related?: { title: string; href: string }[]) {
  const links = [...(related ?? DEFAULT_RELATED[category])];
  if (category === "web" && slug !== PILLAR_SLUG && !links.some((l) => l.href === `/blog/${PILLAR_SLUG}`)) {
    links.unshift({ title: "How much does web development cost in 2027?", href: `/blog/${PILLAR_SLUG}` });
  }
  return links;
}

function normalize(p: PostInput): BlogPost {
  const seen = new Set<string>();
  const sections = p.sections.map((s) => {
    let id = s.id ?? slugify(s.heading);
    while (seen.has(id)) id = `${id}-2`;
    seen.add(id);
    return { ...s, id };
  });
  const wordCount = countWords(p);
  return {
    slug: p.slug,
    metaTitle: p.metaTitle,
    metaDescription: p.metaDescription,
    h1: p.h1,
    intro: p.intro,
    shortAnswer: p.shortAnswer,
    published: p.published ?? DEFAULT_DATE,
    updated: p.updated ?? p.published ?? DEFAULT_DATE,
    readMinutes: Math.max(3, Math.round(wordCount / 220)),
    wordCount,
    sections,
    faqs: p.faqs,
    related: withRelated(p.category, p.slug, p.related),
    keywords: p.keywords,
    sources: p.sources,
    category: categoryName(p.category),
    categoryId: p.category,
  };
}

// Long-form guides that used to live under /resources (301-redirected here).
const GUIDE_CATEGORY: Record<string, CategoryId> = {
  "app-development-cost": "apps",
  "outsourcing-software-development": "hiring",
};

const fromGuide = (g: Guide): BlogPost => {
  const categoryId = GUIDE_CATEGORY[g.slug];
  if (!categoryId) throw new Error(`Guide ${g.slug} has no blog category`);
  const wordCount = countWords(g);
  return {
    ...g,
    wordCount,
    readMinutes: Math.max(3, Math.round(wordCount / 220)),
    category: categoryName(categoryId),
    categoryId,
  };
};

export const posts: BlogPost[] = ([
  ...pillarPosts.map(normalize),
  ...guides.map(fromGuide),
  ...[
    ...webPostsA,
    ...webPostsB,
    ...appPostsA,
    ...appPostsB,
    ...softwarePostsA,
    ...softwarePostsB,
    ...hiringPosts,
    ...planningPosts,
    ...costPosts,
    ...queryPosts,
  ].map(normalize),
] as BlogPost[]).map((p) => deepUndash(p));

// Fail the build on duplicate slugs rather than silently shadowing a post.
{
  const slugs = new Set<string>();
  for (const p of posts) {
    if (slugs.has(p.slug)) throw new Error(`Duplicate blog slug: ${p.slug}`);
    slugs.add(p.slug);
  }
}

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const postsInCategory = (id: CategoryId) => posts.filter((p) => p.categoryId === id);

/**
 * The next posts in the same category, wrapping round at the end, so every post
 * links to `n` siblings and is linked from `n` siblings.
 */
export function morePosts(post: BlogPost, n = 4): PostLink[] {
  const list = postsInCategory(post.categoryId);
  const at = list.findIndex((p) => p.slug === post.slug);
  return Array.from({ length: Math.min(n, list.length - 1) }, (_, i) => list[(at + i + 1) % list.length]).map(
    (p) => ({ slug: p.slug, h1: p.h1, category: p.category })
  );
}

export const PILLAR = PILLAR_SLUG;
