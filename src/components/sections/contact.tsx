import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { SocialIcon } from "@/components/ui/social-icon";

/**
 * Contact. A single, honest call to action: the email address set large,
 * plus socials. No form, so nothing to break and nothing to spam.
 */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 border-t border-line py-24 md:py-32 [--paper:#f6f3ee] [--ink:#14161a] bg-ink text-paper dark:bg-paper-3 dark:[--paper:#f1ede6]"
    >
      <div className="container-x">
        <Reveal className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs text-accent-2 tabular-nums">05</span>
          <span className="h-px w-8 bg-paper/20" aria-hidden />
          <span className="eyebrow text-paper/60">Contact</span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 id="contact-title" className="max-w-3xl text-4xl leading-[1.05] md:text-6xl">
            Working on converters, EV charging or real-time controls? Let’s talk.
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex flex-col items-start gap-5">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex flex-wrap items-baseline gap-3 font-serif text-[clamp(1.5rem,5vw,4rem)] leading-none"
          >
            <span className="link-draw break-all">{site.email}</span>
            <ArrowUpRight className="size-[0.6em] self-center text-accent-2 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
          </a>
          {site.phone ? (
            <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="link-draw font-mono text-sm text-paper/60 hover:text-paper">
              {site.phone}
            </a>
          ) : null}
        </Reveal>

        <Reveal delay={0.25} className="mt-16 flex flex-col gap-6 border-t border-paper/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-sm text-paper/60">
            Open to research collaboration in power electronics, embedded control and hardware validation.
          </p>
          <ul className="flex flex-wrap gap-2">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={s.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-paper/20 text-paper/80 transition-colors duration-300 hover:border-accent-2 hover:text-accent-2"
                >
                  <SocialIcon id={s.id} size={16} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
