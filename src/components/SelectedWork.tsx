"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import RevealHeading from "@/components/home/RevealHeading";
import Magnetic from "@/components/home/Magnetic";
import { ease, inView } from "@/components/home/motion";

type Item = {
  title: string;
  /** The client's own domain, shown as text so visitors see it is a real, live site. */
  domain: string;
  category: string;
  image: string;
  /** Things a visitor can check on the live site. */
  built: string[];
};

type Software = {
  title: string;
  category: string;
  desc: string;
  href: string;
  image?: string;
  /** Grid placement on large screens. */
  cell: string;
  tone: "mockup" | "photo" | "brand";
};

// Systems with a case study. Makkah Food Factory is internal, so it never shows screenshots.
const software: Software[] = [
  {
    title: "Welab Health",
    category: "Healthcare logistics platform",
    desc: "Patient booking app, health professional app, automated scheduling and routing, and admin portals.",
    href: "/work/welab",
    image: "/images/welab.png",
    cell: "lg:col-span-6 lg:row-span-2",
    tone: "mockup",
  },
  {
    title: "CartonXpert",
    category: "Factory website and ERP",
    desc: "The public website and the staff portal behind it, so a quote request and the order that follows live in one system.",
    href: "/work/cartonxpert",
    image: "/images/work/cartonxpert.jpg",
    cell: "lg:col-span-3",
    tone: "photo",
  },
  {
    title: "Makkah Food Factory",
    category: "Sales and accounts system",
    desc: "Quotations, invoices, ledgers and petty cash in one place, installable on a phone.",
    href: "/work/makkah-food-factory",
    cell: "lg:col-span-3",
    tone: "brand",
  },
  {
    title: "Skylight Ballroom",
    category: "Venue booking and catering management",
    desc: "Event bookings, hall availability, menus, guest counts and kitchen coordination in one system.",
    href: "/work/skyline-ballroom",
    image: "/images/work/skylight-ballroom.jpg",
    cell: "lg:col-span-3",
    tone: "photo",
  },
  {
    title: "Sarah Palace",
    category: "Banquet hall management system",
    desc: "Halls, dates and packages for couples and families, with the venue's bookings behind it.",
    href: "/work/sarah-palace",
    image: "/images/work/sarah-palace.jpg",
    cell: "lg:col-span-3",
    tone: "photo",
  },
];

function SoftwareTile({ p, i, reduced }: { p: Software; i: number; reduced: boolean | null }) {
  const big = p.tone === "mockup";
  return (
    <m.li
      className={`${p.cell} ${big ? "sm:col-span-2" : ""}`}
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.8, ease, delay: i * 0.08 }}
    >
      <Link
        href={p.href}
        className={`group relative flex h-full min-h-[19rem] flex-col overflow-hidden rounded-2xl border border-line ${
          p.tone === "brand" ? "bg-brand text-onbrand" : p.tone === "mockup" ? "bg-brand-soft" : "bg-ink text-onbrand"
        } ${big ? "lg:min-h-[40rem]" : ""}`}
      >
        {p.image && p.tone === "photo" && (
          <>
            <Image src={p.image} alt="" fill sizes="(max-width: 1024px) 50vw, 340px" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/0" />
          </>
        )}
        {p.image && big && (
          <span className="relative mx-6 mt-6 block h-60 sm:h-72 md:mx-10 md:mt-10 lg:h-auto lg:flex-1">
            <Image src={p.image} alt={`${p.title} app screens`} fill sizes="(max-width: 1024px) 90vw, 620px" className="object-contain transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]" />
          </span>
        )}
        {p.tone === "brand" && (
          <span className="relative flex flex-1 items-start p-6 text-2xl font-semibold leading-snug tracking-tight md:p-7 md:text-[1.7rem]">
            Quotations, invoices, ledgers and petty cash in one place.
          </span>
        )}
        <span className={`relative mt-auto block p-6 md:p-7 ${big ? "md:p-10" : ""}`}>
          <span className={`block font-semibold tracking-tight ${big ? "text-3xl md:text-4xl" : "text-xl"}`}>{p.title}</span>
          <span className={`mt-1 block ${p.tone === "mockup" ? "text-body" : "text-onbrand/85"}`}>{p.category}</span>
          {big && <span className="mt-3 block max-w-md leading-relaxed text-body">{p.desc}</span>}
          <span className={`mt-4 inline-flex items-center gap-1 font-semibold ${p.tone === "mockup" ? "text-brand" : ""}`}>
            Read the case study
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </span>
      </Link>
    </m.li>
  );
}

// Live client sites on the client's own domain only. Sites still on vercel.app are on /work.
const items: Item[] = [
  {
    title: "CartonXpert",
    domain: "cartonxpert.com",
    category: "Carton and packaging manufacturer",
    image: "/images/work/cartonxpert.jpg",
    built: [
      "Product range and past packaging projects by industry",
      "Every page leads to a quote form with the details needed to price a carton",
      "A staff portal behind it turns quotes into work orders",
    ],
  },
  {
    title: "Welab Health",
    domain: "welab.health",
    category: "Healthcare logistics platform",
    image: "/images/work/welab-health.jpg",
    built: [
      "Patients book lab tests and home services in an app",
      "A health professional is scheduled and routed to each booking",
      "Clinics and labs run the operation from one admin portal",
    ],
  },
  {
    title: "TapEdges",
    domain: "tapedges.com",
    category: "NFC smart business cards",
    image: "/images/work/tapedges.jpg",
    built: [
      "Card range with prices and an order flow",
      "A design studio where buyers plan their card",
      "Every card links to a profile its owner can update",
    ],
  },
  {
    title: "Papersdock",
    domain: "papersdock.com",
    category: "A-Level Computer Science platform",
    image: "/images/work/papersdock.jpg",
    built: [
      "Course pages with registration for each new course",
      "A pseudocode compiler that runs in the browser",
      "A student portal and a query portal for questions",
    ],
  },
  {
    title: "Elite Super Mart",
    domain: "elitesupermart.net",
    category: "Online supermarket and pharmacy",
    image: "/images/work/elite-super-mart.jpg",
    built: [
      "Shopping across more than 25 departments, from groceries to pharmacy",
      "Delivery across Karachi in about 60 minutes, or store pickup",
      "Pay by cash or card on arrival, or order on WhatsApp",
    ],
  },
  {
    title: "Faaslay",
    domain: "faaslay.com",
    category: "Clothing brand selling in drops",
    image: "/images/work/faaslay.jpg",
    built: [
      "Collections released as drops, with sizes and sale prices",
      "Cash on delivery, Easypaisa, JazzCash and bank transfer",
      "Size guide, exchange policy and WhatsApp help",
    ],
  },
  {
    title: "Arouse Enterprises",
    domain: "arouseenterprises.com",
    category: "Interiors, exteriors and construction",
    image: "/images/work/arouse-enterprises.jpg",
    built: [
      "Five disciplines explained on clear service pages",
      "A before and after comparison you can drag",
      "Project gallery and a project enquiry form",
    ],
  },
  {
    title: "Skylight Ballroom",
    domain: "skylightballroom.com",
    category: "Wedding venue and in-house caterer",
    image: "/images/work/skylight-ballroom.jpg",
    built: [
      "The ballroom, services and a booking request online",
      "A staff portal behind the public site",
      "Each event keeps its hall, date, package and menu together",
    ],
  },
  {
    title: "Abdul Razzak Catering",
    domain: "abdulrazzakcatering.com",
    category: "Wedding and event caterer",
    image: "/images/work/abdul-razzak-catering.jpg",
    built: [
      "Menu shown by dish, priced per head",
      "A quotation request for each function",
      "Staff login for the team",
    ],
  },
];

export default function SelectedWork() {
  const reduced = useReducedMotion();

  return (
    <section aria-labelledby="work-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <RevealHeading id="work-heading" text="More work you can open and try" className="text-3xl font-semibold tracking-tight md:text-5xl" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
          Business software, apps and live client websites. Click through and judge the quality yourself.
        </p>

        <h3 className="mt-12 text-xl font-semibold tracking-tight md:mt-16 md:text-2xl">Software I&apos;ve built</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2">
          {software.map((p, i) => (
            <SoftwareTile key={p.title} p={p} i={i} reduced={reduced} />
          ))}
        </ul>

        <h3 className="mt-16 text-xl font-semibold tracking-tight md:mt-20 md:text-2xl">Live client websites</h3>
        <p className="mt-2 max-w-2xl text-body">Each one runs on the client&apos;s own domain. Open it and try it.</p>

        <ul className="mt-6 border-b border-line md:mt-8">
          {items.map((p, i) => (
            <m.li
              key={p.title}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.7, ease, delay: (i % 3) * 0.06 }}
              className="border-t border-line"
            >
              <a
                href={`https://${p.domain === "skylightballroom.com" || p.domain === "welab.health" ? "www." : ""}${p.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 py-6 focus-visible:-outline-offset-2 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 md:grid-cols-[15rem_minmax(0,1fr)_minmax(0,1.15fr)_auto] md:items-center md:gap-8 md:py-8"
              >
                <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-brand-soft">
                  <Image
                    src={p.image}
                    alt={`${p.title} website`}
                    fill
                    sizes="(max-width: 640px) 90vw, 240px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-brand md:text-3xl">
                    {p.title}
                  </span>
                  <span className="mt-1.5 inline-flex items-center gap-1 font-semibold text-brand">
                    {p.domain}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-body">{p.category}</span>
                </span>
                <ul className="grid gap-2 sm:col-start-2 md:col-start-auto">
                  {p.built.map((b) => (
                    <li key={b} className="flex gap-2.5 leading-snug text-body">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <span className="hidden h-12 w-12 items-center justify-center rounded-full border border-line text-brand transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-onbrand md:flex">
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="sr-only">(opens the live site)</span>
              </a>
            </m.li>
          ))}
        </ul>

        <div className="mt-10">
          <Magnetic>
            <Link href="/work" className="btn btn-secondary">See all work</Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
