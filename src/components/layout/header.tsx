"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { m, AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { navigation, site } from "@/content/site";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Site header.
 *
 * Behaviour:
 * - Transparent over the hero, gains a paper background + hairline once the
 *   page has scrolled.
 * - Hides on scroll down, reappears on scroll up so it never sits over content
 *   the reader is moving toward.
 * - Full-screen menu on small screens with staggered link reveal.
 */
export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    // Only hide after some travel, and never while the menu is open.
    setHidden(!open && latest > previous && latest > 160);
  });

  // Move keyboard focus into the menu, keep it there, and restore on Escape.
  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const items = Array.from(menuPanel.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    items[0]?.focus();
    const close = () => {
      setOpen(false);
      menuButton.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onResize = () => { if (wide.matches) setOpen(false); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
      if (event.key !== "Tab") return;
      const edges = [menuButton.current, ...items].filter(Boolean);
      const current = document.activeElement;
      if (event.shiftKey && current === edges[0]) {
        event.preventDefault();
        edges.at(-1)?.focus();
      } else if (!event.shiftKey && current === edges.at(-1)) {
        event.preventDefault();
        edges[0]?.focus();
      }
    };
    wide.addEventListener("change", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      wide.removeEventListener("change", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <m.header
        initial={false}
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="group flex items-baseline gap-2 font-serif text-lg tracking-tight">
            <span>{site.shortName ?? site.name}</span>
            <span className="hidden size-1.5 translate-y-[-2px] rounded-full bg-accent transition-transform duration-500 group-hover:scale-150 sm:inline-block" aria-hidden />
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-7">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn("link-draw text-sm text-ink-2 transition-colors hover:text-ink", isActive(item.href) && "text-ink")}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink-2"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>
      </m.header>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            ref={menuPanel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper pt-20 lg:hidden"
          >
            <ul className="container-x flex flex-col gap-2">
              {navigation.map((item, i) => (
                <m.li
                  key={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.5, ease: EASE_OUT }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-3 font-serif text-2xl"
                  >
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    {item.label}
                  </Link>
                </m.li>
              ))}
            </ul>
            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="container-x mt-auto pb-10 text-sm text-ink-3"
            >
              {site.location}
              <br />
              <a href={`mailto:${site.email}`} className="text-ink">
                {site.email}
              </a>
            </m.p>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
