import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Button / link styles. Renders a Next `<Link>` when `href` is given,
 * otherwise a `<button>`. Variants follow the editorial system: solid ink,
 * outlined, and a bare text link with an underline that draws in.
 */
const buttonVariants = cva(
  "group inline-flex items-center gap-2 font-sans text-sm font-medium transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid: "rounded-full bg-ink px-5 py-2.5 text-paper shadow-sm hover:bg-accent",
        outline: "rounded-full border border-line-strong bg-surface/60 px-5 py-2.5 text-ink hover:border-accent hover:text-accent",
        accent: "rounded-full bg-night-accent px-5 py-2.5 font-semibold text-night shadow-[0_8px_24px_-8px_rgba(232,160,108,0.6)] hover:bg-[#f2b98f]",
        glass: "rounded-full border border-night-line bg-white/5 px-5 py-2.5 text-night-ink backdrop-blur hover:border-night-accent hover:text-night-accent",
        ghost: "link-draw text-ink hover:text-accent",
      },
      size: {
        md: "",
        lg: "px-6 py-3 text-base",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

type ButtonBase = VariantProps<typeof buttonVariants> & { className?: string };

type ButtonAsLink = ButtonBase & ComponentPropsWithoutRef<typeof Link> & { href: string };
type ButtonAsButton = ButtonBase & ComponentPropsWithoutRef<"button"> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsLink;
    const external = /^https?:\/\//.test(href);
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      />
    );
  }

  return <button className={classes} {...(props as ButtonAsButton)} />;
}

export { buttonVariants };
