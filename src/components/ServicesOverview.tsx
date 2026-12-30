"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import RevealHeading from "@/components/home/RevealHeading";
import { ease, inView } from "@/components/home/motion";

const design = [
  { name: "UI/UX design", href: "/service/ui-ux" },
  { name: "Logo design", href: "/service/logo-design" },
  { name: "Brand building", href: "/service/brand-building" },
  { name: "Graphic design", href: "/service/graphic-design" },
  { name: "Video animation", href: "/service/video-animation" },
  { name: "SEO", href: "/service/seo" },
  { name: "Social media", href: "/service/smm" },
];

const services = [
  {
    title: "Websites and web apps",
    desc: "Company websites, online stores, customer portals and SaaS products, built with Next.js so they load fast.",
    link: { label: "Web development", href: "/web-development" },
  },
  {
    title: "Mobile apps",
    desc: "iPhone and Android apps in React Native, from a first version for real users to a full product.",
    link: { label: "App development", href: "/mobile-app-development" },
  },
  {
    title: "Business software",
    desc: "ERP, point of sale, booking and inventory systems that replace spreadsheets.",
    link: { label: "See industries", href: "/industries" },
  },
];

// Real client work on the client's own domain only (vercel.app sites stay on /work).
// Outer columns are hidden on phones.
const columns: { images: string[]; outer: boolean; side: -1 | 1 }[] = [
  { side: -1, outer: true, images: ["cartonxpert.jpg", "arouse-enterprises.jpg", "faaslay.jpg", "papersdock.jpg"] },
  { side: -1, outer: false, images: ["tapedges.jpg", "skylight-ballroom.jpg", "abdul-razzak-catering.jpg", "sarah-palace.jpg"] },
  { side: 1, outer: false, images: ["faaslay.jpg", "papersdock.jpg", "arouse-enterprises.jpg", "cartonxpert.jpg"] },
  { side: 1, outer: true, images: ["skylight-ballroom.jpg", "tapedges.jpg", "sarah-palace.jpg", "abdul-razzak-catering.jpg"] },
];

function Column({
  col,
  index,
  progress,
  reduced,
}: {
  col: (typeof columns)[number];
  index: number;
  progress: MotionValue<number>;
  reduced: boolean | null;
}) {
  // Slides in from its own side while the phone shrinks, then keeps drifting up or down.
  const spread = col.outer ? 34 : 20;
  const x = useTransform(progress, [0, 0.55], [`${col.side * spread}vw`, "0vw"]);
  const drift = index % 2 === 0 ? [8, -18] : [-14, 10];
  const y = useTransform(progress, [0, 1], [`${drift[0]}%`, `${drift[1]}%`]);
  const opacity = useTransform(progress, [0, 0.35], [0, 1]);
  return (
    <m.div
      aria-hidden="true"
      className={`flex w-[30vw] shrink-0 flex-col gap-3 md:w-[17vw] md:gap-5 ${col.outer ? "hidden md:flex" : ""}`}
      style={reduced ? undefined : { x, y, opacity }}
    >
      {col.images.map((src, i) => (
        <span
          key={src + i}
          className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-line bg-ink shadow-[0_20px_40px_-24px_rgb(17_22_20/0.5)] md:rounded-2xl"
        >
          <Image src={`/images/work/${src}`} alt="" fill sizes="(max-width: 768px) 30vw, 17vw" className="object-cover object-top" />
        </span>
      ))}
    </m.div>
  );
}

/**
 * A scroll scene: the Welab Health app fills the screen and shrinks into place while columns of
 * real client work slide in from both sides. The services and their links follow below it.
 */
export default function ServicesOverview() {
  const scene = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: scene, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const phoneScale = useTransform(progress, [0, 0.55], [1.9, 1]);
  const captionOpacity = useTransform(progress, [0.45, 0.65], [0, 1]);

  return (
    <section id="services" aria-labelledby="services-heading" className="pt-20 md:pt-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <RevealHeading
          id="services-heading"
          text="One studio for the whole job"
          className="max-w-3xl text-balance text-3xl font-semibold tracking-tight md:text-5xl"
        />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
          Apps, websites and business systems for clients worldwide. Everything in this scene is real work.
        </p>
      </div>

      <div ref={scene} className={reduced ? "" : "h-[190vh] md:h-[230vh]"}>
        <div
          className={`${reduced ? "py-12" : "sticky top-0 h-[100dvh]"} flex items-center justify-center overflow-hidden`}
        >
          <div className="flex items-center justify-center gap-3 md:gap-5">
            <Column col={columns[0]} index={0} progress={progress} reduced={reduced} />
            <Column col={columns[1]} index={1} progress={progress} reduced={reduced} />

            <div className="relative z-10 flex w-[48vw] shrink-0 flex-col items-center md:w-[30vw]">
              <m.div className="relative w-full origin-center" style={reduced ? undefined : { scale: phoneScale }}>
                <Image
                  src="/images/welab.png"
                  alt="The Welab Health patient app: test packages, services and booking"
                  width={573}
                  height={435}
                  sizes="(max-width: 768px) 90vw, 55vw"
                  className="h-auto w-full drop-shadow-[0_30px_40px_rgb(17_22_20/0.22)]"
                />
              </m.div>
              <m.p
                className="mt-4 text-center text-sm md:text-base"
                style={reduced ? undefined : { opacity: captionOpacity }}
              >
                <span className="font-semibold">Welab Health</span>
                <span className="text-body">, patient app</span>
                <Link href="/work/welab" className="group mt-1 flex min-h-11 items-center justify-center gap-1 font-semibold text-brand md:mt-0">
                  Read the case study
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </m.p>
            </div>

            <Column col={columns[2]} index={2} progress={progress} reduced={reduced} />
            <Column col={columns[3]} index={3} progress={progress} reduced={reduced} />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <ul className="grid gap-4 md:grid-cols-3">
          {services.map((s, i) => (
            <m.li
              key={s.title}
              initial={reduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
            >
              <Link
                href={s.link.href}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-brand md:p-8"
              >
                <span className="block text-2xl font-semibold tracking-tight">{s.title}</span>
                <span className="mt-3 block flex-1 leading-relaxed text-body">{s.desc}</span>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand">
                  {s.link.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </m.li>
          ))}
        </ul>

        <m.div
          className="mt-4 rounded-2xl bg-mist p-6 md:p-8"
          initial={reduced ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
        >
          <h3 className="text-2xl font-semibold tracking-tight">Design, SEO and marketing</h3>
          <p className="mt-3 max-w-xl leading-relaxed text-body">
            Everything around the product, so your brand looks the same everywhere and people can find it.
          </p>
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
        </m.div>
      </div>
    </section>
  );
}
