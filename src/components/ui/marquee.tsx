import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  /** Pause the animation while hovered. */
  pauseOnHover?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
}

/**
 * Infinite horizontal marquee (Magic UI pattern). Pure CSS animation, so
 * it costs nothing on the main thread and respects reduced-motion via
 * the global media query in `globals.css`.
 *
 * Content is duplicated once so the loop is seamless.
 */
export function Marquee({ children, className, pauseOnHover = true, duration = 40 }: MarqueeProps) {
  return (
    <div
      className={cn("group flex overflow-hidden [--gap:3rem] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]", className)}
      style={{ gap: "var(--gap)" }}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "flex shrink-0 items-center justify-around motion-safe:animate-marquee",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
          )}
          style={{ gap: "var(--gap)", animationDuration: `${duration}s` }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
