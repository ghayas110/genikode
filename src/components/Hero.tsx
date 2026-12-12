"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { BOOKING_URL } from "@/data/site";

type Project = {
  /** Finishes the headline: "We build ___ your business can run on." */
  word: string;
  name: string;
  category: string;
  href: string;
  image: string;
  /** Photos fill their panel. Phone cut-outs stand in front of a colour. */
  kind: "photo" | "phones";
  /** Panel colour, plus the size of the cut-out for phones. */
  panel: string;
  cutout?: string;
  /** Which part of a photo stays visible in a narrow panel. */
  focus?: string;
};

const projects: Project[] = [
  {
    word: "websites",
    name: "Xpertva",
    category: "Corporate website",
    href: "/work/xpertva",
    image: "/images/hero/xpertva.jpg",
    kind: "photo",
    focus: "object-[16%_50%]",
    panel: "bg-mist",
  },
  {
    word: "mobile apps",
    name: "Bliq",
    category: "Banking app",
    href: "/work/digitalbank",
    image: "/images/bliq.png",
    kind: "phones",
    panel: "bg-brand",
    // Sits slightly below the panel edge, so the phones rise out of the floor.
    cutout: "h-[92%] w-[60cqw] -bottom-[8%]",
  },
  {
    word: "booking systems",
    name: "Sarah Palace",
    category: "Venue booking system",
    href: "/work/sarah-palace",
    image: "/images/hero/sarah-palace.jpg",
    kind: "photo",
    panel: "bg-mist",
  },
  {
    word: "health apps",
    name: "Welab Health",
    category: "Healthcare app",
    href: "/work/welab",
    image: "/images/welab.png",
    kind: "phones",
    panel: "bg-brand-soft",
    cutout: "h-[94%] w-[60cqw] -bottom-[4%]",
  },
  {
    word: "learning platforms",
    name: "Papersdock",
    category: "Online learning platform",
    href: "/work/papersdock",
    image: "/images/hero/papersdock.jpg",
    kind: "photo",
    focus: "object-[20%_50%]",
    panel: "bg-mist",
  },
];

const STEP_MS = 3400;
const OPEN = 6;
const spring = { type: "spring", stiffness: 130, damping: 24 } as const;
const glide = { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as const;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const inView = useInView(stage, { amount: 0.3 });
  const reduced = useReducedMotion();
  const running = playing && inView && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % projects.length), STEP_MS);
    return () => clearTimeout(id);
  }, [running, active]);

  // Phones: bring the box that matches the headline into view. Scrolls the row only, never the page.
  useEffect(() => {
    const row = strip.current;
    const box = row?.children[active] as HTMLElement | undefined;
    if (!playing || !row || !box) return;
    row.scrollTo({ left: box.offsetLeft - 20, behavior: "smooth" });
  }, [active, playing]);

  // Once a visitor picks a project the rotation stops, so it never moves away from them.
  const choose = (i: number) => {
    setActive(i);
    setPlaying(false);
  };

  const current = projects[active];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <section className="overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 pb-6 pt-8 md:px-8 md:pt-12">
            <h1 className="text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl md:text-6xl xl:text-[4.75rem]">
              <span className="sr-only">
                We build websites, mobile apps and software your business can run on.
              </span>
              <span aria-hidden="true">
                <span className="md:flex md:gap-[0.24em]">
                  <span className="block">We build</span>
                  {/* Extra padding keeps descenders clear of the mask. */}
                  <span className="-mb-[0.14em] grid overflow-hidden whitespace-nowrap pb-[0.14em] text-brand">
                    <AnimatePresence initial={false}>
                      <m.span
                        key={current.word}
                        className="[grid-area:1/1]"
                        initial={{ y: "115%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-115%" }}
                        transition={glide}
                      >
                        {current.word}
                      </m.span>
                    </AnimatePresence>
                  </span>
                </span>
                <span className="block">your business can run on.</span>
              </span>
            </h1>

            <div className="mt-5 flex flex-col gap-6 md:mt-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <p className="max-w-[36rem] text-pretty text-lg leading-relaxed text-body md:text-xl">
                Designed and built for businesses worldwide, at a fixed price agreed before any work starts.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:shrink-0">
                <Link href="/contact" className="btn btn-primary !px-3 sm:!min-h-14 sm:!px-8 sm:text-lg">
                  Get a free quote
                </Link>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary !px-3 sm:!min-h-14 sm:!px-8 sm:text-lg"
                >
                  Book a free call
                </a>
              </div>
            </div>

            <div ref={stage} className="mt-8 [container-type:inline-size] md:mt-10">
              {/* Phones: a row of project boxes to swipe through. */}
              <ul
                ref={strip}
                onPointerDown={() => setPlaying(false)}
                className="relative -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 pt-2 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
              >
                {projects.map((p, i) => (
                  <m.li
                    key={p.name}
                    className="w-44 shrink-0 snap-start"
                    initial={{ x: 60 + i * 40, y: 0 }}
                    animate={{ x: 0, y: i === active ? -6 : 0 }}
                    transition={{ x: { ...glide, duration: 0.9, delay: i * 0.06 }, y: spring }}
                  >
                    <Link
                      href={p.href}
                      className={`relative block aspect-[4/5] overflow-hidden rounded-2xl border border-line focus-visible:-outline-offset-4 ${p.panel}`}
                    >
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes={p.kind === "photo" ? "400px" : "240px"}
                        className={p.kind === "photo" ? `object-cover ${p.focus ?? "object-center"}` : "object-contain px-3 pb-12 pt-4"}
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent px-3.5 pb-3.5 pt-12 text-onbrand">
                        <span className="block font-semibold leading-snug">{p.name}</span>
                        <span className="block text-sm leading-snug">{p.category}</span>
                      </span>
                    </Link>
                  </m.li>
                ))}
              </ul>

              {/* Larger screens: panels that open to match the headline. */}
              <ul className="hidden h-[clamp(17rem,calc(100dvh-31.5rem),34rem)] gap-3 md:flex">
                {projects.map((p, i) => {
                  const open = i === active;
                  return (
                    <m.li
                      key={p.name}
                      className={`relative min-w-0 basis-0 overflow-hidden rounded-2xl ${p.panel}`}
                      initial={{ y: 90 + i * 45, flexGrow: i === 0 ? OPEN : 1 }}
                      animate={{ y: 0, flexGrow: open ? OPEN : 1 }}
                      transition={{
                        y: { ...glide, duration: 0.9, delay: i * 0.06 },
                        flexGrow: reduced ? { duration: 0 } : spring,
                      }}
                    >
                      {p.kind === "photo" ? (
                        // Fixed to the open width, so opening uncovers the photo instead of stretching it.
                        <div className="absolute inset-y-0 left-1/2 w-[64cqw] -translate-x-1/2">
                          <m.div
                            className="relative h-full w-full"
                            initial={false}
                            animate={{ scale: open ? 1 : 1.12 }}
                            transition={spring}
                          >
                            <Image
                              src={p.image}
                              alt=""
                              fill
                              sizes="64vw"
                              className={`object-cover ${p.focus ?? "object-center"}`}
                            />
                          </m.div>
                        </div>
                      ) : (
                        <div className={`absolute left-1/2 -translate-x-1/2 ${p.cutout}`}>
                          <m.div
                            className="relative h-full w-full origin-bottom"
                            initial={false}
                            animate={{ y: open ? "0%" : "14%", scale: open ? 1 : 0.82, rotate: open ? 0 : -5 }}
                            transition={{ ...spring, delay: open ? 0.06 : 0 }}
                          >
                            <Image
                              src={p.image}
                              alt=""
                              fill
                              sizes="45vw"
                              className="object-contain object-bottom drop-shadow-[0_18px_28px_rgb(7_60_44/0.35)]"
                            />
                          </m.div>
                        </div>
                      )}
                      <button
                        type="button"
                        aria-label={`Show ${p.name}, ${p.category.toLowerCase()}`}
                        aria-pressed={open}
                        onClick={() => choose(i)}
                        onPointerMove={(e) => {
                          if (e.pointerType !== "mouse") return;
                          // Browsers also report a resting cursor when a panel slides under it,
                          // so only a change of position counts as a hover.
                          const last = pointer.current;
                          pointer.current = { x: e.clientX, y: e.clientY };
                          const moved = last !== null && (last.x !== e.clientX || last.y !== e.clientY);
                          if (moved && !open) choose(i);
                        }}
                        className="absolute inset-0 cursor-pointer rounded-2xl focus-visible:-outline-offset-4"
                      />
                    </m.li>
                  );
                })}
              </ul>

              <div className="mt-3 flex min-h-11 items-center gap-4">
                {!reduced && (
                  <button
                    type="button"
                    onClick={() => setPlaying((v) => !v)}
                    aria-label={playing ? "Pause the project slideshow" : "Play the project slideshow"}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-edge text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                  </button>
                )}
                <m.div
                  key={current.name}
                  className="hidden min-w-0 items-center gap-x-4 md:flex"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <p>
                    <span className="font-semibold">{current.name}</span>
                    <span className="text-body">, {current.category.toLowerCase()}</span>
                  </p>
                  <Link
                    href={current.href}
                    className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand hover:underline hover:underline-offset-4"
                  >
                    View project
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </m.div>
                <Link href="/work" className="link inline-flex min-h-11 items-center md:hidden">
                  See all work
                </Link>
              </div>
            </div>
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
