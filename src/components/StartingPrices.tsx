import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_STARTING_PRICE, WEBSITE_STARTING_PRICE, getPricing } from "@/data/pricing";

const softwareFrom = `$${getPricing("custom-software")!.tiers[0].min.toLocaleString("en-US")}`;

const offers = [
  {
    name: "Website",
    desc: "A professional site that looks right on every phone and can be found on Google.",
    price: WEBSITE_STARTING_PRICE,
    href: "/web-development",
  },
  {
    name: "Mobile app",
    desc: "iPhone and Android from one codebase, with the backend and admin panel.",
    price: APP_STARTING_PRICE,
    href: "/mobile-app-development",
  },
  {
    name: "Business software",
    desc: "Bookings, point of sale, inventory or a full ERP built around how you work.",
    price: softwareFrom,
    href: "/industries",
  },
];

export default function StartingPrices() {
  return (
    <section aria-labelledby="prices-heading" className="border-y border-line bg-mist py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="prices-heading" className="text-3xl font-semibold tracking-tight md:text-5xl">
          Know the price before you start
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
          These are real starting prices. After a free call you get one fixed quote for your project.
        </p>
        <ul className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
          {offers.map((o) => (
            <li key={o.name} className="border-line not-last:border-b">
              <Link
                href={o.href}
                className="group grid gap-x-8 gap-y-2 p-6 transition-colors hover:bg-brand-soft md:grid-cols-[14rem_1fr_auto] md:items-center md:px-8 md:py-7"
              >
                <span className="text-xl font-semibold tracking-tight md:text-2xl">{o.name}</span>
                <span className="max-w-lg leading-relaxed text-body">{o.desc}</span>
                <span className="mt-2 flex items-center gap-4 md:mt-0">
                  <span className="text-body">from</span>
                  <span className="text-3xl font-semibold tracking-tight text-brand md:text-4xl">{o.price}</span>
                  <ArrowRight aria-hidden="true" className="ml-auto h-5 w-5 text-brand transition-transform group-hover:translate-x-1 md:ml-0" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/services" className="link inline-flex min-h-11 items-center">See all services and prices</Link>
        </p>
      </div>
    </section>
  );
}
