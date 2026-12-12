import Image from "next/image";
import Link from "next/link";

const people = [
  { name: "Ghayas Ali", role: "Founder and CEO", image: "/images/team/ghayas.png", href: "/founder", offset: "" },
  { name: "Kisa Ghayas", role: "Co-Founder and CTO", image: "/images/team/kisa.png", href: "/team", offset: "mt-10 md:mt-16" },
];

export default function Founders() {
  return (
    <section aria-label="About Genikode" className="border-t border-line bg-mist py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <ul className="grid max-w-lg grid-cols-2 gap-4 lg:col-span-5">
          {people.map((p) => (
            <li key={p.name} className={p.offset}>
              <Link href={p.href} className="group block rounded-2xl">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-brand-soft">
                  <Image src={p.image} alt={p.name} fill sizes="(max-width: 1024px) 45vw, 240px" className="object-cover object-top" />
                </span>
                <span className="mt-3 block font-semibold group-hover:text-brand">{p.name}</span>
                <span className="block text-sm text-body">{p.role}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            You talk to the people who build it
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-body">
            Genikode is a software development company working with clients worldwide, founded by Ghayas Ali. We build
            high-performance websites and mobile apps using Next.js, React Native and Node.js, and partner with startups,
            founders and growing businesses.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-body">
            There is no sales layer between you and the work. The person who scopes your project is the person
            responsible for delivering it.
          </p>
          <Link href="/agency" className="link mt-6 inline-flex min-h-11 items-center">More about Genikode</Link>
        </div>
      </div>
    </section>
  );
}
