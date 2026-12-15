import { site } from "@/content/site";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-11 pt-24 sm:pb-16 sm:pt-32 lg:pt-36">
      <div className="ruled pointer-events-none absolute inset-0 opacity-15" aria-hidden />
      <div className="container-x relative grid gap-8 lg:grid-cols-[1.55fr_.9fr] lg:items-center lg:gap-14">
        <div>
          <p className="eyebrow mb-4 text-accent">{site.name} <span aria-hidden="true">/</span> {site.role}</p>
          <h1 id="hero-title" className="max-w-[19ch] text-[clamp(2.65rem,5.5vw,5.25rem)] leading-[.98] text-ink">
            {site.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">
            I design chargers, inverters and emulators, from PCB layout to bench bring-up. I’m learning to use AI to explore design options, review code and write tests. Simulation and bench measurements still guide my decisions.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href="/#work">See selected work</Button>
            <Button href="/#research" variant="outline">Papers and patents</Button>
          </div>
        </div>
        <dl className="grid gap-0 rounded-xl border border-line bg-paper-2/80 px-4 sm:px-6">
          <div className="py-4 sm:py-5">
            <dt className="eyebrow text-accent">Industry R&amp;D</dt>
            <dd className="mt-2 font-serif text-xl text-ink">{site.currentRole}</dd>
            <dd className="mt-1 text-sm text-ink-2">{site.affiliation}</dd>
          </div>
          <div className="border-t border-line py-4 sm:py-5">
            <dt className="eyebrow text-accent">Research &amp; education</dt>
            <dd className="mt-2 font-serif text-xl text-ink">M.Tech in Autonomous Electric Vehicles</dd>
            <dd className="mt-1 text-sm text-ink-2">Mahindra University · 2nd rank</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
