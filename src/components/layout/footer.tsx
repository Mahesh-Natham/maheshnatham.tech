import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/content/site";
import { SocialIcon } from "@/components/ui/social-icon";

/**
 * Footer. Colophon-style: name, a short line, navigation, socials, and the
 * year. Server component, no client JS.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper-2/60">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-serif text-3xl leading-tight md:text-4xl">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm text-ink-3">{site.role}</p>
          <a href={`mailto:${site.email}`} className="link-draw mt-6 inline-block text-ink">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="space-y-2.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-draw text-sm text-ink-2 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2.5">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group inline-flex items-center gap-2 text-sm text-ink-2 hover:text-ink"
                >
                  <SocialIcon id={s.id} size={14} className="text-ink-3 transition-colors group-hover:text-accent" />
                  <span className="link-draw">{s.label}</span>
                  <ArrowUpRight size={12} className="text-ink-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col gap-2 border-t border-line py-6 font-mono text-[0.6875rem] tracking-wide text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {site.name}. All rights reserved.
        </p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
