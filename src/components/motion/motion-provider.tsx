"use client";

/**
 * Wraps the app in Framer Motion's LazyMotion so only the features we
 * use (`domAnimation`) are shipped. Also enforces reduced motion when the
 * user has requested it at the OS level.
 */
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
