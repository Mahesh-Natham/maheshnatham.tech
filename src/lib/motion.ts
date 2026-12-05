/**
 * Shared motion vocabulary.
 *
 * Keeping every easing and duration here means the whole site moves with
 * one voice. Components import these instead of inventing values inline.
 *
 * Design intent: motion should feel like paper and ink settling, not
 * floating. Short distances, expo ease-out, staggered reveals.
 */
import type { Transition, Variants } from "motion/react";

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];

export const DURATION = {
  fast: 0.25,
  base: 0.6,
  slow: 0.9,
} as const;

export const transition: Transition = {
  duration: DURATION.base,
  ease: EASE_OUT,
};

/** Rise a few pixels and fade in. The default reveal. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition },
};

/** Fade only. For elements where movement would feel busy. */
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition },
};

/** Parent variant that staggers its children. */
export const stagger = (delayChildren = 0.06, staggerChildren = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
});

/** Words sliding up from behind a clip mask. Used in the hero. */
export const wordReveal: Variants = {
  hidden: { y: "110%" },
  visible: { y: 0, transition: { duration: DURATION.slow, ease: EASE_OUT } },
};

/** Viewport settings shared by all scroll-triggered reveals. Fires once, when ~15% of the element is visible. */
export const viewport = { once: true, amount: 0.15 } as const;
