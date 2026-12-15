import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/site/copy-email";

export function Reach() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="frame scroll-mt-20 py-28 md:py-40">
      <div data-spot className="tile graticule on-view bg-void px-6 py-14 md:px-14 md:py-20">
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-[40rem] rounded-full bg-volt/10 blur-3xl" />
        <div className="relative z-10">
          <p className="readout flex items-center gap-3 text-fg-3">
            <span className="text-volt">07</span>
            <span className="h-px w-8 bg-rule-2" />
            Contact
          </p>
          <h2 id="contact-title" className="mt-6 max-w-4xl text-[clamp(2.4rem,6.4vw,5.6rem)] leading-[0.95]">
            Building something that switches? <span className="text-fg-3">Let’s talk.</span>
          </h2>
          <p className="mt-6 flex items-center gap-3 text-lg text-fg-2">
            <span className="pulse-dot" />
            {site.availability}.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="group mt-12 inline-flex max-w-full items-center gap-3 break-all font-mono text-[clamp(1.15rem,3.4vw,2.4rem)] text-volt"
          >
            <span className="wire">{site.email}</span>
            <ArrowUpRight className="size-[0.9em] shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
          </a>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <CopyEmail email={site.email} />
            {site.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                className="readout inline-flex items-center gap-2 rounded-full border border-rule-2 px-4 py-3 text-fg transition-colors hover:border-volt hover:text-volt"
              >
                {s.label}
                <ArrowUpRight size={14} aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
