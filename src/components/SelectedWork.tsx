"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import RevealHeading from "@/components/home/RevealHeading";
import Magnetic from "@/components/home/Magnetic";
import { ease, inView } from "@/components/home/motion";

type Item = {
  title: string;
  category: string;
  image: string;
  href: string;
};

// The sites shown in the hero are not repeated here.
const items: Item[] = [
  { title: "Arouse Enterprises", category: "Construction and interiors", image: "/images/work/arouse-enterprises.jpg", href: "https://arouseenterprises.com" },
  { title: "Skylight Ballroom", category: "Wedding venue and booking system", image: "/images/work/skylight-ballroom.jpg", href: "https://www.skylightballroom.com" },
  { title: "Shariah Compliance Solutions", category: "Finance and consulting", image: "/images/work/shariahcompliance.png", href: "https://shariahcompliancessolutions.vercel.app" },
  { title: "Al-Aman Trust", category: "Corporate website", image: "/images/work/alamantrust.png", href: "https://alamantrustlltd.vercel.app" },
  { title: "Abdul Razzak Catering", category: "Catering company", image: "/images/work/abdul-razzak-catering.jpg", href: "https://abdulrazzakcatering.com" },
  { title: "Moosa Ministry", category: "Ministry website", image: "/images/work/moosaministry.jpg", href: "https://moosaministry.vercel.app" },
  { title: "Dr Murtaza Kazmi", category: "Doctor's practice website", image: "/images/work/murtaza-kazmi.jpg", href: "https://murtuzakazmi.vercel.app" },
];

/**
 * An index of live client sites. With a mouse, a preview of the hovered site follows the
 * cursor (the old dark site's portfolio did the same). On phones each row carries a thumbnail.
 */
export default function SelectedWork() {
  const reduced = useReducedMotion();
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 170, damping: 22, mass: 0.5 });
  const y = useSpring(py, { stiffness: 170, damping: 22, mass: 0.5 });
  // The card leans into the direction it is moving.
  const rotate = useTransform(useVelocity(x), [-1800, 0, 1800], [-9, 0, 9], { clamp: true });

  const track = (e: React.PointerEvent) => {
    const r = list.current?.getBoundingClientRect();
    if (!r) return;
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  };

  return (
    <section aria-labelledby="work-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <RevealHeading id="work-heading" text="More work you can open and try" className="text-3xl font-semibold tracking-tight md:text-5xl" />
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">
          All live client websites. Click through and judge the quality yourself.
        </p>

        <ul
          ref={list}
          onPointerMove={(e) => e.pointerType === "mouse" && track(e)}
          onPointerLeave={() => setActive(null)}
          className="relative mt-10 border-b border-line md:mt-14"
        >
          {items.map((p, i) => (
            <m.li
              key={p.title}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.7, ease, delay: (i % 4) * 0.06 }}
              className="border-t border-line"
            >
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  track(e);
                  setActive(i);
                }}
                className="group flex items-center gap-4 py-4 focus-visible:-outline-offset-2 md:gap-8 md:py-7"
              >
                {/* Phones and touch screens: a small thumbnail stands in for the floating preview. */}
                <span className="relative block aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-brand-soft sm:w-32 md:hidden">
                  <Image src={p.image} alt="" fill sizes="128px" className="object-cover object-top" />
                </span>
                <span className="min-w-0 flex-1 md:flex md:items-baseline md:justify-between md:gap-8">
                  <span
                    className={`block text-xl font-semibold leading-tight tracking-tight transition-[color,transform] duration-500 ease-out md:text-4xl lg:text-5xl md:group-hover:translate-x-4 group-hover:text-brand ${
                      active !== null && active !== i ? "md:text-quiet" : ""
                    }`}
                  >
                    {p.title}
                  </span>
                  <span className="mt-1 block text-body md:mt-0 md:shrink-0 md:text-right md:text-lg">{p.category}</span>
                </span>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-7 md:w-7"
                  aria-hidden="true"
                />
                <span className="sr-only">(opens the live site)</span>
              </a>
            </m.li>
          ))}

          {/* The floating preview. Mouse only; hidden from assistive tech, which reads the links. */}
          {!reduced && (
            <m.div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
              style={{ x, y }}
            >
              <AnimatePresence>
                {active !== null && (
                  <m.div
                    key="preview"
                    className="relative -ml-[13rem] -mt-[9.75rem] h-[19.5rem] w-[26rem] overflow-hidden rounded-2xl border border-line bg-ink shadow-[0_30px_60px_-20px_rgb(17_22_20/0.35)]"
                    style={{ rotate }}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    {items.map((p, i) => (
                      <m.span
                        key={p.title}
                        className="absolute inset-0 block"
                        initial={false}
                        animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.12 }}
                        transition={{ duration: 0.45, ease }}
                      >
                        <Image src={p.image} alt="" fill sizes="416px" className="object-cover object-top" />
                      </m.span>
                    ))}
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>
          )}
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
