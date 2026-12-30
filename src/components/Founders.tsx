"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import RevealHeading from "@/components/home/RevealHeading";
import { ease, inView } from "@/components/home/motion";

const people = [
  { name: "Ghayas Ali", role: "Founder and CEO", image: "/images/team/ghayas.png", href: "/founder", offset: "" },
  { name: "Kisa Ghayas", role: "Co-Founder and CTO", image: "/images/team/kisa.png", href: "/team", offset: "mt-10 md:mt-16" },
];

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export default function Founders() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The two portraits drift in opposite directions while the section passes.
  const up = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const down = useTransform(scrollYProgress, [0, 1], [-30, 70]);

  return (
    <section ref={ref} aria-label="About Genikode" className="overflow-hidden bg-mist py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <ul className="grid max-w-lg grid-cols-2 gap-4 lg:col-span-5">
          {people.map((p, i) => (
            <m.li key={p.name} className={p.offset} style={reduced ? undefined : { y: i === 0 ? up : down }}>
              <Link href={p.href} className="group block rounded-2xl">
                <m.span
                  className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-brand-soft"
                  initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={inView}
                  transition={{ duration: 0.9, ease, delay: i * 0.12 }}
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 1024px) 45vw, 240px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </m.span>
                <span className="mt-3 block font-semibold transition-colors group-hover:text-brand">{p.name}</span>
                <span className="block text-sm text-body">{p.role}</span>
              </Link>
            </m.li>
          ))}
        </ul>

        <div className="lg:col-span-6 lg:col-start-7">
          <RevealHeading
            text="You talk to the people who build it"
            className="text-balance text-3xl font-semibold tracking-tight md:text-5xl"
          />
          <m.div
            initial={reduced ? false : "hidden"}
            whileInView="show"
            viewport={inView}
            transition={{ staggerChildren: 0.12, delayChildren: 0.2 }}
          >
            <m.p variants={rise} className="mt-6 text-lg leading-relaxed text-body">
              Genikode is a software development company working with clients worldwide, founded by Ghayas Ali. We build
              high-performance websites and mobile apps using Next.js, React Native and Node.js, and partner with startups,
              founders and growing businesses.
            </m.p>
            <m.p variants={rise} className="mt-4 text-lg leading-relaxed text-body">
              There is no sales layer between you and the work. The person who scopes your project is the person
              responsible for delivering it.
            </m.p>
            <m.div variants={rise}>
              <Link href="/agency" className="link mt-6 inline-flex min-h-11 items-center">More about Genikode</Link>
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
