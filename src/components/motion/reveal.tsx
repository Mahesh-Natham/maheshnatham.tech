"use client";

/**
 * Scroll-triggered accent. Children stay visible and settle into place when
 * they enter the viewport. Pass `delay` to offset within a group.
 *
 * Uses `m` (not `motion`) so it works with LazyMotion's strict mode and
 * keeps the bundle small.
 */
import { m, type HTMLMotionProps } from "motion/react";
import { transition, viewport } from "@/lib/motion";

type RevealTag = "div" | "section" | "li" | "article" | "header" | "footer" | "aside" | "nav";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  as?: RevealTag;
}

export function Reveal({ delay = 0, as = "div", children, ...rest }: RevealProps) {
  const Tag = m[as] as typeof m.div;
  return (
    <Tag
      initial={{ y: 6 }}
      whileInView={{ y: 0 }}
      viewport={viewport}
      transition={{ ...transition, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
