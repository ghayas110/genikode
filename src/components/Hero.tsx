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
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { BOOKING_URL } from "@/data/site";

type Site = {
  /** Finishes the headline: "We build ___ your business can run on." */
  word: string;
  name: string;
  category: string;
  /** The live client site. */
  href: string;
  /** Long page captures: {image}-desktop.jpg (1440x2450) and {image}-phone.jpg (585x2250). */
  image: string;
  /** Horizontal point of the page (in %) to show while the panel is closed. */
  focus: number;
};

const sites: Site[] = [
  {
    word: "websites",
    name: "CartonXpert",
    category: "packaging manufacturer",
    href: "https://cartonxpert.com",
    image: "/images/hero/cartonxpert",
    focus: 58,
  },
  {
    word: "online stores",
    name: "TapEdges",
    category: "NFC smart cards",
    href: "https://tapedges.com",
    image: "/images/hero/tapedges",
    focus: 78,
  },
  {
    word: "fashion shops",
    name: "Faaslay",
    category: "clothing brand",
    href: "https://faaslay.com",
    image: "/images/hero/faaslay",
    focus: 37,
  },
  {
    word: "learning platforms",
    name: "Papersdock",
    category: "computer science LMS",
    href: "https://papersdock.com",
    image: "/images/hero/papersdock",
    focus: 15,
  },
  {
    word: "ordering sites",
    name: "Elite Super Mart",
    category: "grocery delivery",
    href: "https://elite-super-mart.vercel.app",
    image: "/images/hero/elite",
    focus: 78,
  },
];

const STEP_MS = 5200;
const OPEN = 6;
// Share of the capture that scrolls past. The rest always covers the frame at every size.
const SCROLL = { desktop: "-37%", phone: "-45%" };
// Opens first, then browses down the page at a readable pace. Closing rewinds quickly.
const browse = { duration: 3.8, delay: 0.9, ease: [0.45, 0, 0.3, 1] } as const;
const rewind = { duration: 0.5, ease: [0.16, 1, 0.3, 1] } as const;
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
    const id = setTimeout(() => setActive((i) => (i + 1) % sites.length), STEP_MS);
    return () => clearTimeout(id);
  }, [running, active]);

  // Phones: bring the box that matches the headline into view. Scrolls the row only, never the page.
  useEffect(() => {
    const row = strip.current;
    const box = row?.children[active] as HTMLElement | undefined;
    if (!playing || !row || !box) return;
    row.scrollTo({ left: box.offsetLeft - 20, behavior: "smooth" });
  }, [active, playing]);

  // Once a visitor picks a site the rotation stops, so it never moves away from them.
  const choose = (i: number) => {
    setActive(i);
    setPlaying(false);
  };

  const current = sites[active];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <section className="overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 pb-6 pt-8 md:px-8 md:pt-12">
            <h1 className="text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl md:text-[3.25rem] lg:text-6xl xl:text-[4.75rem]">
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
                Websites, mobile apps and software at a fixed price. Open any client site below and try it yourself.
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
              {/* Phones: a row of client sites to swipe through. */}
              <ul
                ref={strip}
                onPointerDown={() => setPlaying(false)}
                className="relative -mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 pt-2 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
              >
                {sites.map((p, i) => (
                  <m.li
                    key={p.name}
                    className="w-44 shrink-0 snap-start"
                    initial={{ x: 60 + i * 40, y: 0 }}
                    animate={{ x: 0, y: i === active ? -6 : 0 }}
                    transition={{ x: { ...glide, duration: 0.9, delay: i * 0.06 }, y: spring }}
                  >
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-ink focus-visible:-outline-offset-4"
                    >
                      <m.span
                        className="absolute inset-x-0 top-0 block"
                        initial={{ y: "0%" }}
                        animate={{ y: i === active && !reduced ? SCROLL.phone : "0%" }}
                        transition={i === active ? browse : rewind}
                      >
                        <Image src={`${p.image}-phone.jpg`} alt="" width={585} height={2250} sizes="180px" className="h-auto w-full" />
                      </m.span>
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent px-3.5 pb-3.5 pt-12 text-onbrand">
                        <span className="block font-semibold leading-snug">{p.name}</span>
                        <span className="block text-sm leading-snug first-letter:uppercase">{p.category}</span>
                      </span>
                    </a>
                  </m.li>
                ))}
              </ul>

              {/* Larger screens: panels that open to match the headline. */}
              <ul className="hidden h-[clamp(17rem,calc(100dvh-31.5rem),26rem)] gap-3 md:flex lg:h-[clamp(17rem,calc(100dvh-31.5rem),34rem)]">
                {sites.map((p, i) => {
                  const open = i === active;
                  return (
                    <m.li
                      key={p.name}
                      className="relative min-w-0 basis-0 overflow-hidden rounded-2xl border border-line bg-ink"
                      initial={{ y: 90 + i * 45, flexGrow: i === 0 ? OPEN : 1 }}
                      animate={{ y: 0, flexGrow: open ? OPEN : 1 }}
                      transition={{
                        y: { ...glide, duration: 0.9, delay: i * 0.06 },
                        flexGrow: reduced ? { duration: 0 } : spring,
                      }}
                    >
                      {/* Fixed to the open width, so opening uncovers the page instead of stretching it. */}
                      <m.div
                        className="absolute left-1/2 top-0 -ml-[29cqw] w-[58cqw]"
                        initial={false}
                        animate={{ x: open ? "0%" : `${50 - p.focus}%` }}
                        transition={spring}
                      >
                        <m.div
                          initial={{ y: "0%" }}
                          animate={{ y: open && !reduced ? SCROLL.desktop : "0%" }}
                          transition={open ? browse : rewind}
                        >
                          <Image src={`${p.image}-desktop.jpg`} alt="" width={1440} height={2450} sizes="58vw" className="h-auto w-full" />
                        </m.div>
                      </m.div>
                      <button
                        type="button"
                        aria-label={`Show ${p.name}, ${p.category}`}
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
                      {/* Mouse and touch shortcut. Keyboard and screen readers use the "Visit site" link below. */}
                      {open && (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={-1}
                          aria-hidden="true"
                          className="absolute inset-0"
                        />
                      )}
                    </m.li>
                  );
                })}
              </ul>

              <div className="mt-3 flex min-h-11 items-center gap-4">
                {/* Hidden with CSS, so the server and browser render the same markup. */}
                <button
                  type="button"
                  onClick={() => setPlaying((v) => !v)}
                  aria-label={playing ? "Pause the site previews" : "Play the site previews"}
                  className="flex motion-reduce:hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-edge text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                </button>
                <m.div
                  key={current.name}
                  className="hidden min-w-0 items-center gap-x-4 md:flex"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <p>
                    <span className="font-semibold">{current.name}</span>
                    <span className="text-body">, {current.category}</span>
                  </p>
                  <a
                    href={current.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1 font-semibold text-brand hover:underline hover:underline-offset-4"
                  >
                    Visit site
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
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
