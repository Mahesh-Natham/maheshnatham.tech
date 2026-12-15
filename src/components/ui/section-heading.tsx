import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Editorial numeral, e.g. "01". */
  index: string;
  /** Small mono label above the title. */
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  /** id for the title, so the section can point aria-labelledby at it. */
  titleId?: string;
  /** Optional action rendered on the right (e.g. a "View all" link). */
  action?: React.ReactNode;
}

/**
 * Consistent section header: numeral + eyebrow on one line, a large
 * title, and an optional description. Everything reveals on scroll.
 */
export function SectionHeading({ index, eyebrow, title, description, className, titleClassName, titleId, action }: SectionHeadingProps) {
  return (
    <Reveal as="header" className={cn("mb-12 md:mb-16", className)}>
      <div className="mb-6 flex items-center gap-3">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-accent-soft px-2 font-mono text-xs text-accent tabular-nums">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-line-strong to-transparent" aria-hidden />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 id={titleId} className={cn("text-4xl leading-[1.04] md:text-5xl lg:text-[3.75rem]", titleClassName)}>{title}</h2>
          {description ? <p className="mt-5 text-base md:text-lg text-ink-2 max-w-xl">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </Reveal>
  );
}
