import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { P } from "@/data/blog/prices";
import { formatTierPrice, getPricing } from "@/data/pricing";
import { BASE_URL, BOOKING_URL, pageTitle, withOg } from "@/data/site";

const PAGE_URL = `${BASE_URL}/software-cost`;
const title = "How Much Does Software Cost? 2027 Price Guide";
const description = `Software costs in 2027: websites from ${P.webFrom}, apps from ${P.appFrom}, business systems from ${P.swFrom}. Direct answers to the price questions buyers ask most.`;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: withOg({ title, description, url: PAGE_URL }),
};

// Real client and portfolio work. The pictures show the kind of product, not the price of that project.
const priceGroups = [
  {
    id: "website-development",
    name: "Websites and web apps",
    image: "/images/work/cartonxpert.jpg",
    alt: "CartonXpert website, built by Genikode",
    work: { name: "CartonXpert", href: "/work/cartonxpert" },
    span: "lg:col-span-7",
    fit: "object-cover object-top",
  },
  {
    id: "mobile-app-development",
    name: "Mobile apps",
    image: "/images/bliq.png",
    alt: "Bliq banking app screens, designed by Genikode",
    work: { name: "Bliq", href: "/work/digitalbank" },
    span: "lg:col-span-5",
    fit: "object-contain p-6",
  },
];

const software = getPricing("custom-software")!;

type Question = { q: string; a: string; href: string };

const questions: { id: string; heading: string; items: Question[] }[] = [
  {
    id: "website-questions",
    heading: "Websites",
    items: [
      { q: "How much does web development cost?", a: `${P.webStarter} for a small website, ${P.webBusiness} for a business website, and ${P.webApp} for a custom web application.`, href: "/blog/web-development-cost" },
      { q: "How much does a landing page cost?", a: `Under $200 with a template you set up yourself, or from ${P.webFrom} for a custom page.`, href: "/blog/landing-page-cost" },
      { q: "How much does a website redesign cost?", a: "About the same as a new site of that size, unless you keep the content and structure and change only the design.", href: "/blog/website-redesign-cost" },
      { q: "How much does it cost to build a SaaS product?", a: `A first version with one main feature sits at the lower end of ${P.webApp}.`, href: "/blog/saas-development-cost" },
      { q: "How much does it cost to build a web app?", a: `${P.webApp}, mostly decided by how many types of user it has.`, href: "/blog/web-app-development-cost" },
      { q: "How long does it take to build a website?", a: `${P.webStarterTime} for a small site and ${P.webBusinessTime} for a business website.`, href: "/blog/how-long-to-build-a-website" },
    ],
  },
  {
    id: "app-questions",
    heading: "Mobile apps",
    items: [
      { q: "How much does it cost to build an app?", a: `${P.appMvp} for a first version, ${P.appBusiness} for a full business app, and ${P.appComplex} for a complex platform.`, href: "/blog/app-development-cost" },
      { q: "How much does it cost to maintain an app?", a: "Plan for 15 to 20% of the build price each year, plus store and hosting fees.", href: "/blog/app-maintenance-cost" },
      { q: "How do you make an MVP app?", a: `Pick the one task the app must do well, test a prototype, then build only that. Expect ${P.appMvpTime}.`, href: "/blog/mvp-app-development" },
      { q: "How much does a marketplace app cost?", a: "More than a normal app, because it needs a buyer side, a seller side, an admin side and payouts.", href: "/blog/marketplace-app-cost" },
      { q: "How long does it take to build an app?", a: `${P.appMvpTime} for a first version and ${P.appBusinessTime} for a full business app.`, href: "/blog/how-long-to-build-an-app" },
      { q: "How do you validate an app idea?", a: "Talk to people with the problem, test a prototype, and ask for money before you build.", href: "/blog/validate-app-idea" },
    ],
  },
  {
    id: "system-questions",
    heading: "Business systems",
    items: [
      { q: "How much does a POS system cost?", a: `Subscription software runs from $0 to about $149 a month per location, plus card fees. A custom POS is ${P.swSingle}.`, href: "/blog/pos-system-cost" },
      { q: "How much does ERP software cost?", a: `Licensed ERP often starts around $80 per user per month. A custom multi-module ERP is ${P.swErp}.`, href: "/blog/erp-development-cost" },
      { q: "How much does it cost to build a CRM?", a: `${P.swSingle} for contacts, a sales pipeline, tasks and reports.`, href: "/blog/crm-development-cost" },
      { q: "What is the total cost of owning a POS system?", a: "Card fees are usually the biggest part. In a three-year example for one shop they are close to nine tenths of the total.", href: "/blog/pos-total-cost-of-ownership" },
      { q: "How much does CRM implementation cost?", a: "From a few days of your own time to several thousand dollars, on top of the licences.", href: "/blog/crm-implementation-cost" },
      { q: "What does it cost to build a CRM or dashboard internally?", a: "Mostly staff time. At US salaries, three months of one developer costs far more than most small teams expect.", href: "/blog/build-crm-in-house-cost" },
      { q: "How much does custom software cost?", a: `${P.swSingle} for one workflow and ${P.swErp} for several connected modules.`, href: "/blog/custom-software-development-cost" },
    ],
  },
  {
    id: "planning-questions",
    heading: "Hiring and planning",
    items: [
      { q: "Why do software projects fail during the design phase?", a: "Because the team designs a solution before agreeing on the problem, and nobody tests it with real users.", href: "/blog/why-software-projects-fail-design-phase" },
      { q: "How much does it cost to hire a React developer?", a: `About $51 to $75 an hour on large marketplaces, or ${P.hourly} with Genikode.`, href: "/blog/hire-react-developer-cost" },
      { q: "What happens in the software design phase?", a: "An agreed idea becomes journeys, screens, a data model and a written scope that can be priced.", href: "/blog/software-design-phase" },
      { q: "Do you need to pay for a discovery phase?", a: `Only when the project is complex or unclear. It costs ${P.discovery} and the documents are yours.`, href: "/blog/software-discovery-phase" },
      { q: "What does fixed price software development mean?", a: "One agreed price for a written scope, paid by milestone. Changes are priced and approved before they are built.", href: "/blog/fixed-price-software-development" },
      { q: "Who offers a discovery session before development?", a: `Studios, agencies and some freelancers. At Genikode the first call is free and a full workshop costs ${P.discovery}.`, href: "/blog/discovery-session-before-development" },
      { q: "How do you prevent scope creep?", a: "Write down what is not included, and put a price on every change before work starts.", href: "/blog/how-to-prevent-scope-creep" },
      { q: "How do you rescue a failing project?", a: "Secure your code and accounts first, then get an independent review before spending more.", href: "/blog/rescue-failing-software-project" },
    ],
  },
];

function Tiers({ id }: { id: string }) {
  return (
    <dl className="space-y-3">
      {getPricing(id)!.tiers.map((t) => (
        <div key={t.name} className="flex flex-wrap items-baseline justify-between gap-x-6">
          <dt className="text-body">{t.name}</dt>
          <dd className="text-lg font-semibold">{formatTierPrice(t).replace(" – ", " to ")}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function SoftwareCostPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#page`,
        name: title,
        description,
        url: PAGE_URL,
        inLanguage: "en",
        publisher: { "@id": `${BASE_URL}/#organization` },
        hasPart: questions.flatMap((g) => g.items).map((i) => ({ "@type": "BlogPosting", headline: i.q, url: `${BASE_URL}${i.href}` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Software cost", item: PAGE_URL },
        ],
      },
    ],
  };

  return (
    <main>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-14">
        <h1 className="max-w-4xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
          How much does software cost in 2027?
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body md:text-xl">
          Prices in US dollars for websites, apps and business systems, with direct answers to the questions buyers ask most.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn btn-primary !px-7">Get a free quote</Link>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary !px-7">
            Book a free call
          </a>
        </div>

        <section aria-labelledby="prices" className="mt-14 md:mt-16">
          <h2 id="prices" className="text-2xl font-semibold tracking-tight md:text-4xl">Genikode prices by project type</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {priceGroups.map((g) => (
              <article key={g.id} className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-surface ${g.span}`}>
                <div className="relative aspect-[16/9] bg-brand-soft lg:aspect-auto lg:h-72">
                  <Image src={g.image} alt={g.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className={g.fit} />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="mb-5 text-xl font-semibold md:text-2xl">{g.name}</h3>
                  <Tiers id={g.id} />
                  <p className="mt-auto pt-6 text-body">
                    Pictured: <Link href={g.work.href} className="link">{g.work.name}</Link>
                  </p>
                </div>
              </article>
            ))}
            <article className="grid overflow-hidden rounded-2xl border border-line bg-surface lg:col-span-12 lg:grid-cols-2">
              <div className="flex flex-col p-6 md:p-8">
                <h3 className="mb-5 text-xl font-semibold md:text-2xl">Business systems</h3>
                <Tiers id={software.id} />
                <p className="mt-6 max-w-[52ch] leading-relaxed text-body">
                  ERP, POS, CRM, booking and clinic software, built one module at a time so you can start small.
                </p>
                <p className="mt-auto pt-6 text-body">
                  Pictured: <Link href="/work/skyline-ballroom" className="link">Skylight Ballroom</Link>
                </p>
              </div>
              <div className="relative order-first aspect-[16/9] bg-brand-soft lg:order-none lg:aspect-auto lg:min-h-72">
                <Image src="/images/work/skylight-ballroom.jpg" alt="Skylight Ballroom website, built by Genikode" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </article>
          </div>
          <p className="mt-6 max-w-[68ch] leading-relaxed text-body">
            These are typical ranges for each type of project, not the price of the projects pictured. You get a fixed quote in writing before any work starts. See <Link href="/services" className="link">all services and prices</Link>.
          </p>
        </section>
      </div>

      {questions.map((g, i) => (
        <section key={g.id} aria-labelledby={g.id} className={`border-t border-line ${i % 2 === 0 ? "bg-mist" : ""}`}>
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[16rem_1fr] lg:gap-12">
            <h2 id={g.id} className="text-2xl font-semibold tracking-tight md:text-3xl">{g.heading}</h2>
            <ul className="grid gap-x-10 gap-y-9 md:grid-cols-2">
              {g.items.map((item) => (
                <li key={item.href}>
                  <h3 className="text-lg font-semibold leading-snug">
                    <Link href={item.href} className="group hover:text-brand">
                      {item.q}
                      <ArrowRight className="ml-1.5 inline h-4 w-4 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed text-body">{item.a.replace(/ ?– ?/g, " to ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CtaBand heading="Want the price for your project?" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </main>
  );
}
