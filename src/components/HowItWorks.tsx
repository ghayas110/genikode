"use client";

import { useRef, useState } from "react";
import { m, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Hammer, PhoneCall, ReceiptText, Rocket } from "lucide-react";
import { BOOKING_URL } from "@/data/site";
import RevealHeading from "@/components/home/RevealHeading";
import Magnetic from "@/components/home/Magnetic";

const steps = [
  { icon: PhoneCall, title: "Free call", desc: "Tell me what you want to build and what problem it solves. Bring examples you like." },
  { icon: ReceiptText, title: "Fixed quote", desc: "You get the scope, the timeline and one price in US dollars before any work starts." },
  { icon: Hammer, title: "Build in milestones", desc: "You see progress every week and pay as each agreed milestone is delivered." },
  { icon: Rocket, title: "Launch and support", desc: "I put it live, hand everything over and stay available for updates." },
];

/** The four steps, joined by a line that draws itself as you scroll; each step lights up as the line reaches it. */
export default function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.75"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [reached, setReached] = useState(reduced ? steps.length : 0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const n = Math.min(steps.length, Math.floor(v * (steps.length - 1) + 1.02));
    setReached((prev) => (prev === n ? prev : n));
  });
  const lit = reduced ? steps.length : reached;

  return (
    <section aria-labelledby="process-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <RevealHeading id="process-heading" text="From first call to launch" className="text-3xl font-semibold tracking-tight md:text-5xl" />

        <ol ref={ref} className="relative mt-10 grid gap-y-10 md:mt-16 lg:grid-cols-4 lg:gap-x-8">
          {/* Track and fill: across the top on large screens, down the left side on smaller ones. */}
          <span aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 bg-line lg:bottom-auto lg:left-6 lg:right-6 lg:top-6 lg:h-0.5 lg:w-auto" />
          <m.span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-0.5 origin-top bg-brand lg:hidden"
            style={{ scaleY: reduced ? 1 : progress }}
          />
          <m.span
            aria-hidden="true"
            className="absolute left-6 right-6 top-6 hidden h-0.5 origin-left bg-brand lg:block"
            style={{ scaleX: reduced ? 1 : progress }}
          />

          {steps.map(({ icon: Icon, title, desc }, i) => {
            const on = i < lit;
            return (
              <li key={title} className="relative pl-20 lg:pl-0 lg:pt-20">
                <m.span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border-2"
                  initial={false}
                  animate={{
                    scale: on ? 1 : 0.82,
                    backgroundColor: on ? "#0a7352" : "#fafbfa",
                    borderColor: on ? "#0a7352" : "#dce2de",
                    color: on ? "#f7fcfa" : "#5c6761",
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                >
                  <Icon className="h-5 w-5" />
                </m.span>
                <m.div
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.55, y: on ? 0 : 10 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 leading-relaxed text-body">{desc}</p>
                </m.div>
              </li>
            );
          })}
        </ol>

        <div className="mt-12">
          <Magnetic>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a free call
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
