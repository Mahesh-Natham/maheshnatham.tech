"use client";

/**
 * Splits a string into words and reveals each from behind a clip mask,
 * staggered. Used for the hero headline. Screen readers get the full
 * string once via `aria-label`; the visual words are aria-hidden.
 */
import { m } from "motion/react";
import { stagger, wordReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SplitWordsProps {
  text: string;
  className?: string;
  /** Delay before the first word. */
  delay?: number;
  /** Element rendered around the whole line. */
  as?: "h1" | "h2" | "p" | "span";
}

export function SplitWords({ text, className, delay = 0, as = "span" }: SplitWordsProps) {
  const Tag = m[as] as typeof m.span;
  const words = text.split(" ");

  return (
    <Tag
      aria-label={text}
      className={cn("inline", className)}
      variants={stagger(delay, 0.045)}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <m.span className="inline-block will-change-transform" variants={wordReveal}>
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}
