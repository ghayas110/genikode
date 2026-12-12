import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { BOOKING_URL } from "@/data/site";
import { servicesData } from "./data";

export default function ClientDetail({ slug }: { slug: string }) {
  // Fallback to web-design if slug is not found
  const service = servicesData[slug] || servicesData["web-design"];

  return (
    <main>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm text-quiet">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/services" className="hover:text-brand">Services</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{service.title}</span>
        </nav>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">{service.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-body md:text-xl">{service.overview}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary !px-7">Get a free quote</Link>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !px-7">
                Book a free call
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
            <Image
              src={service.heroImage}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="offer-heading" className="border-t border-line bg-mist py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">How we approach it</h2>
            <p className="mt-5 text-lg leading-relaxed text-body">{service.approach}</p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6 md:p-8 lg:col-span-6 lg:col-start-7">
            <h2 id="offer-heading" className="text-2xl font-semibold tracking-tight">What we offer</h2>
            <ul className="mt-6 grid gap-6">
              {service.offerings.map((item: { title: string; desc: string }) => (
                <li key={item.title} className="flex gap-4">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-body">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
