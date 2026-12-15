import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { about } from "@/content/site";
import { projects, type Project } from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { SystemDiagram } from "@/components/ui/system-diagram";

const feature = [
  { slug: "bidirectional-grid-inverter", type: "inverter", label: "M.Tech thesis · Bench validation" },
  { slug: "afe-converter", type: "afe", label: "Converter control · Simulation" },
] as const;

export function Work() {
  const autonomous = projects.find((p) => p.slug === "ev-point-to-point-navigation")!;
  const industry = projects.filter((p) => p.category === "industry");
  const tools = projects.filter((p) => p.category === "software");
  const linkedRows = (entries: Project[]) => entries.map((project) => (
    <li key={project.slug}>
      <Link href={`/work/${project.slug}`} className="card card-hover group flex h-full flex-col px-5 py-5 sm:px-6">
        <span className="flex items-start justify-between gap-4">
          <span className="font-serif text-xl leading-tight transition-colors group-hover:text-accent">{project.title}</span>
          <ArrowUpRight size={16} aria-hidden className="mt-1 shrink-0 text-ink-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </span>
        <span className="mt-2 text-sm leading-relaxed text-ink-2">{project.summary}</span>
      </Link>
    </li>
  ));
  return (
    <>
      <section id="work" aria-labelledby="work-title" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading titleId="work-title" index="01" eyebrow="Selected work" title="Autonomous EVs and power electronics." titleClassName="max-w-[22ch]" />
          <article className="card mb-16 grid items-center gap-8 overflow-hidden p-6 shadow-md md:grid-cols-2 md:gap-10 md:p-10">
            <div>
              <p className="pill border-accent/25 bg-accent-soft font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-accent">Featured project · Work in progress</p>
              <h3 className="mt-5 font-serif text-3xl leading-tight text-ink md:text-4xl">{autonomous.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-2">{autonomous.summary}</p>
              <Link href={`/work/${autonomous.slug}/`} className="group mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper shadow-sm transition-colors hover:bg-accent">
                Explore the EV project
                <ArrowUpRight size={15} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            {autonomous.cover ? (
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[28rem] overflow-hidden rounded-xl bg-gradient-to-br from-paper-2 to-paper-3">
                <Image src={autonomous.cover} fill sizes="(min-width: 768px) 45vw, 100vw" alt={autonomous.media?.filter((item) => item.kind === "image").find((item) => item.src === autonomous.cover)?.alt ?? ""} className="object-contain" />
              </div>
            ) : null}
          </article>
          <h3 className="mb-2 font-serif text-3xl leading-tight text-ink md:text-4xl">Converter hardware and control.</h3>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-ink-2">A grid-connected inverter tested on the bench and an active front end whose control design was validated in simulation.</p>
          <ul className="grid gap-6 md:grid-cols-2">
            {feature.map(({slug, type, label}) => {
              const project = projects.find((p) => p.slug === slug)!;
              return (
                <li key={slug}>
                  <article className="card card-hover group flex h-full flex-col p-3 sm:p-4">
                    {project.cover ? (
                      <div className="relative aspect-[15/8] overflow-hidden rounded-xl bg-paper-2" data-feature-image>
                        <Image src={project.cover} alt={project.media?.filter((item) => item.kind === "image").find((item) => item.src === project.cover)?.alt ?? ""} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-contain" />
                      </div>
                    ) : (
                      <SystemDiagram type={type} />
                    )}
                    <div className="flex flex-1 flex-col px-2 pb-2 pt-5 sm:px-3">
                    <p className="eyebrow text-accent">{label}</p>
                    <h3 className="mt-2 font-serif text-[1.65rem] leading-tight sm:text-3xl">{project.title}</h3>
                    <p className="mb-6 mt-3 text-base leading-relaxed text-ink-2">{project.summary}</p>
                    <Link className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent" href={`/work/${slug}`} aria-label={`Read case study: ${project.title}`}>
                      <span className="link-draw">Read the case study</span>
                      <ArrowUpRight size={14} aria-hidden />
                    </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          <Link href="/work/" className="mt-10 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink shadow-sm transition-colors hover:border-accent hover:text-accent">
            Browse all projects
            <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </section>
      <section id="industry" aria-labelledby="industry-title" className="scroll-mt-24 border-y border-line bg-paper-2 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            titleId="industry-title"
            index="02"
            eyebrow="Industry R&D"
            title="Charger development and test equipment at Silov Solutions."
            titleClassName="max-w-[22ch]"
            description="Selected industry projects covering EV charging, emulation, regenerative loads and grid-connected hardware."
            className="mb-10 md:mb-12"
          />
          <ul className="grid gap-4 sm:grid-cols-2">{linkedRows(industry)}</ul>
        </div>
      </section>
      <section id="tools" aria-labelledby="tools-title" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            titleId="tools-title"
            index="03"
            eyebrow="Software & tools"
            title="Tools and software I use."
            description="From circuit design and simulation to firmware, bench testing and AI-assisted development."
            className="mb-10 md:mb-12"
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.tools.map((group) => (
              <li key={group.title} className="card p-6">
                <h3 className="font-serif text-xl text-ink">{group.title}</h3>
                <ul aria-label={group.title} className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => <li key={item} className="rounded-full border border-line bg-paper-2 px-3 py-1 text-xs text-ink-2">{item}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          {tools.length ? (
            <div className="mt-12">
              <h3 className="eyebrow text-accent">A tool I built</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">{linkedRows(tools)}</ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
