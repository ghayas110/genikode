"use client";

import { m, useReducedMotion } from "framer-motion";
import { ease, inView } from "./motion";

type Props = {
  text: string;
  as?: "h2" | "h3";
  id?: string;
  className?: string;
};

/**
 * A heading whose words rise out of a mask one after another as it scrolls in,
 * the way the old dark site's tagline did. The words stay real text for readers and crawlers.
 */
export default function RevealHeading({ text, as = "h2", id, className = "" }: Props) {
  const reduced = useReducedMotion();
  const Tag = as === "h2" ? m.h2 : m.h3;
  const words = text.split(" ");
  return (
    <Tag
      id={id}
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={inView}
      transition={{ staggerChildren: 0.05 }}
    >
      {words.map((word, i) => (
        <span key={i}>
          {/* Extra bottom padding keeps descenders clear of the mask. */}
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
            <m.span
              className="inline-block"
              variants={{
                hidden: { y: "110%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 0.75, ease } },
              }}
            >
              {word}
            </m.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
