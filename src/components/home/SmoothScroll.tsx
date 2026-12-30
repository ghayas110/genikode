"use client";

import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Smooth, eased wheel scrolling for the homepage only (the old site had it everywhere).
 * Visitors who ask for reduced motion keep the browser's own scrolling.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, anchors: true, allowNestedScroll: true }}>
      {children}
    </ReactLenis>
  );
}
