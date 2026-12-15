import { ArrowRight } from "lucide-react";
import { about, research, site } from "@/content/site";
import { Button } from "@/components/ui/button";

/**
 * Hero. A dark "night" panel in both themes so the page opens with
 * presence: availability, a serif headline, the two credentials, and a
 * strip of facts drawn from the content files (never typed in twice).
 */
export function Hero() {
  const [lead, ...rest] = site.tagline.split(", ");
  const emphasis = rest.join(", ");
  const papers = research.filter((r) => r.kind === "paper").length;
  const granted = research.filter((r) => r.kind === "patent" && r.status === "Granted").length;
  const mtech = about.education[0];

  const facts = [
    { value: String(papers), label: papers === 1 ? "IEEE paper" : "IEEE papers" },
    { value: String(granted), label: granted === 1 ? "Granted patent" : "Granted patents" },
    { value: "2nd", label: "Rank, M.Tech" },
    { value: "10 kW", label: "Inverter prototype" },
  ];

  return (
    <section aria-labelledby="hero-title" className="container-x pt-24 sm:pt-28">
      <div className="night-panel rounded-[1.75rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-14">
          <div>
            {site.availability ? (
              <p className="pill border-night-line bg-white/5 text-night-ink-2 backdrop-blur">
                <span className="relative flex size-2" aria-hidden>
                  <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {site.availability}
              </p>
            ) : null}
            <p className="eyebrow mt-8 text-night-accent">
              {site.name} <span aria-hidden="true">/</span> {site.role}
            </p>
            <h1 id="hero-title" className="mt-4 max-w-[16ch] text-[clamp(2.75rem,6.2vw,5.75rem)] leading-[0.98] text-night-ink">
              {emphasis ? (
                <>
                  {lead},{" "}
                  <em className="italic text-night-accent [font-variation-settings:'opsz'_144,'SOFT'_100]">{emphasis}</em>
                </>
              ) : (
                site.tagline
              )}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-night-ink-2 sm:text-lg">
              I design chargers, inverters and emulators, from PCB layout to bench bring-up. I’m learning to use AI to explore design options, review code and write tests. Simulation and bench measurements still guide my decisions.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/#work" variant="accent" size="lg">
                See selected work
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Button>
              <Button href="/#research" variant="glass" size="lg">Papers and patents</Button>
            </div>
          </div>

          <dl className="grid gap-px overflow-hidden rounded-2xl border border-night-line bg-night-line backdrop-blur">
            <div className="bg-night/70 px-5 py-5 sm:px-6">
              <dt className="eyebrow text-night-accent">Industry R&amp;D</dt>
              <dd className="mt-2 font-serif text-xl leading-snug text-night-ink">{site.currentRole}</dd>
              <dd className="mt-1 text-sm text-night-ink-2">{site.affiliation}</dd>
            </div>
            <div className="bg-night/70 px-5 py-5 sm:px-6">
              <dt className="eyebrow text-night-accent">Research &amp; education</dt>
              <dd className="mt-2 font-serif text-xl leading-snug text-night-ink">M.Tech in Autonomous Electric Vehicles</dd>
              <dd className="mt-1 text-sm text-night-ink-2">{mtech.org}</dd>
            </div>
          </dl>
        </div>

        <ul aria-label="At a glance" className="mt-14 grid grid-cols-2 gap-y-8 border-t border-night-line pt-8 md:grid-cols-4">
          {facts.map((fact, i) => (
            <li key={fact.label} className={i % 2 === 1 ? "border-l border-night-line pl-6 md:pl-8" : i > 0 ? "md:border-l md:border-night-line md:pl-8" : ""}>
              <p className="font-serif text-4xl leading-none text-night-ink tabular-nums md:text-5xl">{fact.value}</p>
              <p className="mt-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-night-ink-2">{fact.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
