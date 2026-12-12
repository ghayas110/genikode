import Link from "next/link";

export type RelatedLink = { title: string; desc?: string; href: string };

/** Server-rendered list of links to sibling pages, so crawlers and readers can reach them. */
export default function RelatedLinks({ heading, items }: { heading: string; items: RelatedLink[] }) {
  if (!items.length) return null;
  return (
    <section className="bg-paper text-ink border-t border-line px-4 md:px-12 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight mb-8">{heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-2xl border border-line p-6 hover:border-brand transition-colors">
              <h3 className="font-semibold">{l.title}</h3>
              {l.desc && <p className="mt-2 text-body leading-relaxed">{l.desc}</p>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
