"use client";

import { useRef } from "react";
import {
  m,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { Asterisk } from "lucide-react";

const things = [
  "Websites",
  "Online stores",
  "Mobile apps",
  "ERP systems",
  "Point of sale",
  "Learning platforms",
  "Booking systems",
  "Customer portals",
];

/** Drifts left on its own; scrolling speeds it up, and scrolling back up reverses it. */
export default function BuildMarquee() {
  const reduced = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2000, 0, 2000], [4, 0, -4]);
  const direction = useRef(1);
  // Four copies of the row; moving one copy's width (25%) loops seamlessly.
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    let move = direction.current * -1.6 * (delta / 1000);
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    move += direction.current * -1.6 * (delta / 1000) * Math.abs(b);
    base.set(base.get() + move);
  });

  const row = (copy: number) => (
    <span key={copy} className="flex shrink-0 items-center" aria-hidden={copy > 0 || undefined}>
      {things.map((t, i) => (
        <span key={t} className="flex items-center">
          <span
            className={
              i % 2 === 0
                ? "text-ink"
                : "text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)]"
            }
          >
            {t}
          </span>
          <Asterisk className="mx-5 h-8 w-8 shrink-0 text-brand md:mx-8 md:h-12 md:w-12" strokeWidth={2.5} aria-hidden="true" />
        </span>
      ))}
    </span>
  );

  return (
    <section aria-label="What I build" className="overflow-hidden border-y border-line bg-surface py-8 md:py-12">
      <p className="sr-only">What I build: {things.join(", ")}.</p>
      <m.div
        aria-hidden="true"
        className="flex w-max whitespace-nowrap text-5xl font-semibold tracking-[-0.04em] md:text-7xl lg:text-8xl"
        style={reduced ? undefined : { x, skewX: skew }}
      >
        {[0, 1, 2, 3].map(row)}
      </m.div>
    </section>
  );
}
