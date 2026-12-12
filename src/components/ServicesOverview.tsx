import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const design = [
  { name: "UI/UX design", href: "/service/ui-ux" },
  { name: "Logo design", href: "/service/logo-design" },
  { name: "Brand building", href: "/service/brand-building" },
  { name: "Graphic design", href: "/service/graphic-design" },
  { name: "Video animation", href: "/service/video-animation" },
  { name: "SEO", href: "/service/seo" },
  { name: "Social media", href: "/service/smm" },
];

const tile = "group relative flex flex-col overflow-hidden rounded-2xl p-6 md:p-8";
const more = "mt-6 inline-flex items-center gap-2 font-semibold";
const arrow = "h-4 w-4 transition-transform group-hover:translate-x-1";

export default function ServicesOverview() {
  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="services-heading" className="max-w-3xl text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          One studio for the whole job
        </h2>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-3">
          <Link href="/web-development" className={`${tile} border border-line bg-surface hover:border-brand lg:col-span-2 lg:min-h-[21rem] lg:flex-row lg:items-center lg:gap-8`}>
            <span className="lg:w-[44%]">
              <span className="block text-2xl font-semibold tracking-tight">Websites and web apps</span>
              <span className="mt-3 block leading-relaxed text-body">
                Company websites, online stores, customer portals and SaaS products, built with Next.js so they load fast.
              </span>
              <span className={`${more} text-brand`}>
                Web development <ArrowRight className={arrow} aria-hidden="true" />
              </span>
            </span>
            <span className="relative mt-6 block aspect-[16/10] overflow-hidden rounded-xl lg:mt-0 lg:flex-1">
              <Image
                src="/images/agency/agency_5.png"
                alt="A desk with code open on a wide monitor"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover object-center"
              />
            </span>
          </Link>

          <Link href="/mobile-app-development" className={`${tile} justify-end bg-brand text-onbrand hover:bg-brand-strong transition-colors lg:min-h-[21rem]`}>
            <span className="block text-2xl font-semibold tracking-tight">Mobile apps</span>
            <span className="mt-3 block leading-relaxed">
              iPhone and Android apps in React Native, from a first version for real users to a full product.
            </span>
            <span className={more}>
              App development <ArrowRight className={arrow} aria-hidden="true" />
            </span>
          </Link>

          <Link href="/industries" className={`${tile} justify-end bg-brand-soft transition-colors hover:bg-mist lg:min-h-[19rem]`}>
            <span className="block text-2xl font-semibold tracking-tight">Business software</span>
            <span className="mt-3 block leading-relaxed text-body">
              ERP, point of sale, booking and inventory systems that replace spreadsheets.
            </span>
            <span className={`${more} text-brand`}>
              See industries <ArrowRight className={arrow} aria-hidden="true" />
            </span>
          </Link>

          <div className={`${tile} justify-end border border-line bg-surface lg:col-span-2`}>
            <h3 className="text-2xl font-semibold tracking-tight">Design, SEO and marketing</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-body">
              Everything around the product, so your brand looks the same everywhere and people can find it.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {design.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="inline-flex min-h-11 items-center rounded-full border border-edge px-4 font-medium transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-strong">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
