"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, site } from "@/content/site";

/** Floating pill navigation. Collapses to a panel below 860 px. */
export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (!href.includes("#") && href !== "/" && pathname.startsWith(href) ? "page" : undefined);

  return (
    <>
      <header className="nav">
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          {site.shortName}
        </Link>
        <div className="nav-right">
          <nav aria-label="Main" className="nav-links">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} aria-current={current(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/#contact" className="btn btn-primary nav-cta">
            Contact
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-panel"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={1.5} aria-hidden /> : <Menu size={20} strokeWidth={1.5} aria-hidden />}
          </button>
        </div>
      </header>
      <div id="nav-panel" className="nav-panel" data-open={open} aria-hidden={!open}>
        {navigation.map((item) => (
          <Link key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link href="/#contact" className="btn btn-primary" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
          Contact
        </Link>
      </div>
    </>
  );
}
