"use client";

/**
 * Scroll-triggered reveal. Children fade and rise into place once when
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ ...transition, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
