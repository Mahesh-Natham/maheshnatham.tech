"use client";

import { m, useScroll, useSpring } from "motion/react";

/**
 * Thin reading-progress bar pinned to the top of the viewport. Driven by
 * a motion value, so it never triggers React re-renders while scrolling.
 */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  return (
    <m.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
    />
  );
}
