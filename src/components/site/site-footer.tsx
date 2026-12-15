import Link from "next/link";
import { site } from "@/content/site";
import { Mark } from "./mark";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-rule bg-void">
      <div className="frame grid gap-10 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div className="flex items-center gap-4">
          <Mark className="size-10" />
          <div>
            <p className="font-semibold tracking-tight">{site.name}</p>
            <p className="readout mt-1.5 text-fg-3">{site.role} · {site.location}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-fg-2">
          {site.socials.map((s) => (
            <a key={s.id} href={s.href} className="wire hover:text-fg">
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="wire hover:text-fg">
            Email
          </a>
          <Link href="/blog/" className="wire hover:text-fg">
            Writing
          </Link>
          <span className="readout text-fg-3">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
