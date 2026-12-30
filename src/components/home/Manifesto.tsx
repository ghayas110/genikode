"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

const statement =
  "I scope it, build it and answer your messages myself. You get one fixed price in US dollars, pay by milestone, and the code is yours.";
// Words drawn in the brand green once lit.
const accent = new Set(["myself.", "fixed", "price", "yours."]);

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <m.span style={{ opacity }} className={accent.has(word) ? "text-brand" : undefined}>
      {word}
    </m.span>
  );
}

/** A short statement that reads itself in as you scroll: each word goes from faint to full ink. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = statement.split(" ");

  return (
    <section aria-label="How I work" className="py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p
          ref={ref}
          className="max-w-5xl text-pretty text-[2rem] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-[3.6rem]"
        >
          {words.map((word, i) => (
            <span key={i}>
              {reduced ? (
                <span className={accent.has(word) ? "text-brand" : undefined}>{word}</span>
              ) : (
                <Word word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              )}
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
