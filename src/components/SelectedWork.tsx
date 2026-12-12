import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Item = {
  title: string;
  category: string;
  image: string;
  href: string;
  /** Grid width and image treatment on desktop. */
  span: string;
  fit: string;
};

const items: Item[] = [
  {
    title: "Arouse Enterprises",
    category: "Construction and interiors website",
    image: "/images/work/arouse-enterprises.jpg",
    href: "https://arouseenterprises.com",
    span: "md:col-span-7",
    fit: "object-cover object-top",
  },
  {
    title: "Skylight Ballroom",
    category: "Wedding venue website and booking system",
    image: "/images/work/skylight-ballroom.jpg",
    href: "https://www.skylightballroom.com",
    span: "md:col-span-5",
    fit: "object-cover object-center",
  },
  {
    title: "Al-Aman Trust",
    category: "Corporate website",
    image: "/images/work/alamantrust.png",
    href: "https://alamantrustlltd.vercel.app",
    span: "md:col-span-5",
    fit: "object-cover object-left-top",
  },
  {
    title: "Shariah Compliance Solutions",
    category: "Finance and consulting website",
    image: "/images/work/shariahcompliance.png",
    href: "https://shariahcompliancessolutions.vercel.app",
    span: "md:col-span-7",
    fit: "object-cover object-center",
  },
];

// Text links only: the sites shown in the hero are not repeated here.
const more = [
  { title: "Abdul Razzak Catering", href: "https://abdulrazzakcatering.com" },
  { title: "Moosa Ministry", href: "https://moosaministry.vercel.app" },
  { title: "Dr Murtaza Kazmi", href: "https://murtuzakazmi.vercel.app" },
];

const isExternal = (href: string) => href.startsWith("http");
const external = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function SelectedWork() {
  return (
    <section aria-labelledby="work-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="work-heading" className="text-3xl font-semibold tracking-tight md:text-5xl">
          More work you can open and try
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
          All live client websites. Click through and judge the quality yourself.
        </p>

        <ul className="mt-10 grid gap-x-6 gap-y-10 md:mt-14 md:grid-cols-12">
          {items.map((p) => (
            <li key={p.title} className={`settle ${p.span}`}>
              <Link href={p.href} {...external(p.href)} className="group block rounded-2xl">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-brand-soft md:aspect-auto md:h-[24rem] xl:h-[28rem]">
                  <Image
                    src={p.image}
                    alt={`${p.title}, ${p.category.toLowerCase()}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 700px"
                    className={`${p.fit} transition-transform duration-500 ease-out group-hover:scale-[1.025]`}
                  />
                </span>
                <span className="mt-4 flex items-start justify-between gap-4">
                  <span>
                    <span className="block text-xl font-semibold tracking-tight">{p.title}</span>
                    <span className="block text-body">{p.category}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 pt-0.5 font-semibold text-brand group-hover:underline group-hover:underline-offset-4">
                    {isExternal(p.href) ? "Visit site" : "Case study"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className="text-body">More live sites:</span>
          {more.map((m) => (
            <Link key={m.title} href={m.href} {...external(m.href)} className="inline-flex min-h-11 items-center font-medium underline decoration-edge underline-offset-4 hover:text-brand hover:decoration-brand">
              {m.title}
            </Link>
          ))}
        </div>
        <Link href="/work" className="btn btn-secondary mt-6">See all work</Link>
      </div>
    </section>
  );
}
