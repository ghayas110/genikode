"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import RevealHeading from "@/components/home/RevealHeading";
import { ease } from "@/components/home/motion";

const design = [
  { name: "UI/UX design", href: "/service/ui-ux" },
  { name: "Logo design", href: "/service/logo-design" },
  { name: "Brand building", href: "/service/brand-building" },
  { name: "Graphic design", href: "/service/graphic-design" },
  { name: "Video animation", href: "/service/video-animation" },
  { name: "SEO", href: "/service/seo" },
  { name: "Social media", href: "/service/smm" },
];

type Service = {
  title: string;
  desc: string;
  link?: { label: string; href: string };
  chips?: boolean;
  /** The real work shown beside it, and the caption that names it. */
  visual: { src: string; caption: string; kind: "desktop" | "phone" | "photo" };
};

const services: Service[] = [
  {
    title: "Websites and web apps",
    desc: "Company websites, online stores, customer portals and SaaS products, built with Next.js so they load fast.",
    link: { label: "Web development", href: "/web-development" },
    visual: { src: "/images/hero/cartonxpert-desktop.jpg", caption: "CartonXpert, packaging manufacturer", kind: "desktop" },
  },
  {
    title: "Mobile apps",
    desc: "iPhone and Android apps in React Native, from a first version for real users to a full product.",
    link: { label: "App development", href: "/mobile-app-development" },
    visual: { src: "/images/hero/papersdock-phone.jpg", caption: "Papersdock, computer science learning platform", kind: "phone" },
  },
  {
    title: "Business software",
    desc: "ERP, point of sale, booking and inventory systems that replace spreadsheets.",
    link: { label: "See industries", href: "/industries" },
    visual: { src: "/images/work/cartonxpert.jpg", caption: "CartonXpert, factory website and ERP", kind: "photo" },
  },
  {
    title: "Design, SEO and marketing",
    desc: "Everything around the product, so your brand looks the same everywhere and people can find it.",
    chips: true,
    visual: { src: "/images/hero/faaslay-desktop.jpg", caption: "Faaslay, clothing brand", kind: "desktop" },
  },
];

function Visual({ v, sizes }: { v: Service["visual"]; sizes: string }) {
  if (v.kind === "phone") {
    return (
      <span className="absolute inset-0 flex items-center justify-center bg-brand">
        <span className="relative block h-[86%] aspect-[9/19] overflow-hidden rounded-[2.2rem] border-[6px] border-ink bg-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]">
          <Image src={v.src} alt="" fill sizes="260px" className="object-cover object-top" />
        </span>
      </span>
    );
  }
  return <Image src={v.src} alt="" fill sizes={sizes} className={`object-cover ${v.kind === "desktop" ? "object-top" : "object-center"}`} />;
}

function Block({ s, index, onActive }: { s: Service; index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Counts as current while it crosses the middle band of the screen.
  const centred = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (centred) onActive(index);
  }, [centred, index, onActive]);

  return (
    <div ref={ref} className="flex flex-col justify-center py-10 lg:min-h-[78dvh] lg:py-0">
      {/* Phones and tablets: each service carries its own picture. */}
      <figure className="mb-6 lg:hidden">
        <span className="relative block aspect-[16/11] overflow-hidden rounded-2xl border border-line bg-ink">
          <Visual v={s.visual} sizes="100vw" />
        </span>
        <figcaption className="mt-2 text-sm text-quiet">{s.visual.caption}</figcaption>
      </figure>
      <m.div
        initial={reduced ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease }}
      >
        <h3 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">{s.title}</h3>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">{s.desc}</p>
        {s.link && (
          <Link href={s.link.href} className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
            {s.link.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        )}
        {s.chips && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {design.map((d) => (
              <li key={d.href}>
                <Link
                  href={d.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-edge bg-surface px-4 font-medium transition-[color,background-color,border-color,transform] hover:-translate-y-0.5 hover:border-brand hover:bg-brand-soft hover:text-brand-strong active:translate-y-0"
                >
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </m.div>
    </div>
  );
}

/**
 * Services as a scroll story: on large screens the picture on the left stays put and changes
 * to real work for whichever service is in the middle of the screen.
 */
export default function ServicesOverview() {
  const [active, setActive] = useState(0);
  const current = services[active].visual;

  return (
    <section id="services" aria-labelledby="services-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <RevealHeading
          id="services-heading"
          text="One studio for the whole job"
          className="max-w-3xl text-balance text-3xl font-semibold tracking-tight md:text-5xl"
        />

        <div className="mt-6 lg:mt-0 lg:grid lg:grid-cols-12 lg:gap-16">
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(50dvh-17rem)] pt-4">
              <figure>
                <span className="relative block h-[30rem] overflow-hidden rounded-2xl border border-line bg-ink">
                  <AnimatePresence initial={false}>
                    <m.span
                      key={current.src}
                      className="absolute inset-0 block"
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.7, ease }}
                    >
                      <Visual v={current} sizes="600px" />
                    </m.span>
                  </AnimatePresence>
                </span>
                <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-quiet">
                  <span>{current.caption}</span>
                  <span className="flex gap-1.5" aria-hidden="true">
                    {services.map((s, i) => (
                      <m.span
                        key={s.title}
                        className="block h-1.5 w-6 origin-left rounded-full bg-brand"
                        animate={{ opacity: i === active ? 1 : 0.2, scaleX: i === active ? 1 : 0.5 }}
                        transition={{ duration: 0.4, ease }}
                      />
                    ))}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="lg:col-span-6">
            {services.map((s, i) => (
              <Block key={s.title} s={s} index={i} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
