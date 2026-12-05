import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  tone?: "neutral" | "sage" | "accent";
  className?: string;
}

/** Small pill for project tags and post topics. */
export function Tag({ children, tone = "neutral", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-wide",
        tone === "neutral" && "border-line text-ink-3",
        tone === "sage" && "border-transparent bg-sage-soft text-sage",
        tone === "accent" && "border-transparent bg-accent-soft text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
