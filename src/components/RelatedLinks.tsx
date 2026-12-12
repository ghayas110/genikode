import Link from "next/link";

export type RelatedLink = { title: string; desc?: string; href: string };

/** Server-rendered list of links to sibling pages, so crawlers and readers can reach them. */
export default function RelatedLinks({ heading, items }: { heading: string; items: RelatedLink[] }) {
  if (!items.length) return null;
  return (
    <section className="bg-black text-white border-t border-white/5 px-4 md:px-12 py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-8">{heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-3xl border border-zinc-800 p-6 hover:border-zinc-600 transition-colors">
              <h3 className="font-semibold">{l.title}</h3>
              {l.desc && <p className="mt-2 text-zinc-400 leading-relaxed">{l.desc}</p>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
