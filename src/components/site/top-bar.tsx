"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navigation, site } from "@/content/site";
import { Mark } from "./mark";
import { Clock } from "./clock";
import { cn } from "@/lib/utils";

export function TopBar() {
  const pathname = usePathname();
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setRaised(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        raised || open ? "border-rule bg-base/80 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <div className="frame flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.shortName}, home`} onClick={() => setOpen(false)}>
          <Mark className="size-8 transition-transform duration-500 group-hover:rotate-[-8deg]" />
          <span className="text-[0.95rem] font-semibold tracking-tight">{site.shortName}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navigation.map((item, i) => {
            const active = item.href === "/blog/" ? pathname.startsWith("/blog") : false;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "readout flex items-center gap-1.5 rounded-full px-3.5 py-2.5 transition-colors hover:bg-panel-2 hover:text-fg",
                  active ? "text-fg" : "text-fg-2",
                )}
              >
                <span className="text-fg-3">0{i + 1}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <span className="readout flex items-center gap-2 text-fg-3">
            IST <span className="text-fg-2"><Clock /></span>
          </span>
          <Link href="/#contact" className="rounded-full bg-volt px-4 py-2 text-sm font-semibold text-void transition-colors hover:bg-volt-2">
            Contact
          </Link>
        </div>

        <button
          type="button"
          className="readout rounded-full border border-rule-2 px-4 py-2.5 text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="frame h-[calc(100dvh-4rem)] border-t border-rule pb-10 pt-6 md:hidden">
          <ul className="flex flex-col">
            {[...navigation, { label: "Contact", href: "/#contact" }].map((item, i) => (
              <li key={item.href} className="border-b border-rule">
                <Link href={item.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-5 text-3xl font-semibold tracking-tight">
                  {item.label}
                  <span className="readout text-fg-3">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="readout mt-8 flex items-center gap-2 text-fg-3">
            <span className="pulse-dot" /> {site.availability}
          </p>
        </nav>
      ) : null}
    </header>
  );
}
