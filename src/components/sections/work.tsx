import Link from "next/link";
import Image from "next/image";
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
      <Link href={`/work/${project.slug}`} className="group flex h-full flex-col rounded-xl border border-line bg-paper px-4 py-4 transition-colors hover:border-accent sm:px-5">
        <span className="font-serif text-xl leading-tight group-hover:text-accent">{project.title}</span>
        <span className="mt-2 text-sm leading-relaxed text-ink-2">{project.summary}</span>
      </Link>
    </li>
  ));
  return (
    <>
      <section id="work" aria-labelledby="work-title" className="scroll-mt-24 border-t border-line py-16 md:py-24">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="Selected work" title="Autonomous EVs and power electronics." titleClassName="max-w-[22ch]" />
          <article className="mb-12 grid items-center gap-6 rounded-xl border border-line bg-paper-2/65 p-5 md:grid-cols-2 md:gap-8 md:p-7">
            <div>
              <p className="eyebrow text-accent">Featured project · Work in progress</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight text-ink">{autonomous.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-2">{autonomous.summary}</p>
              <Link href={`/work/${autonomous.slug}/`} className="link-draw mt-5 inline-flex text-sm font-semibold text-accent">Explore the EV project</Link>
            </div>
            {autonomous.cover ? (
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[24rem] overflow-hidden rounded-lg border border-line bg-paper">
                <Image src={autonomous.cover} fill sizes="(min-width: 768px) 45vw, 100vw" alt={autonomous.media?.filter((item) => item.kind === "image").find((item) => item.src === autonomous.cover)?.alt ?? ""} className="object-contain" />
              </div>
            ) : null}
          </article>
          <h3 className="mb-2 font-serif text-3xl leading-tight text-ink">Converter hardware and control.</h3>
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-ink-2">A grid-connected inverter tested on the bench and an active front end whose control design was validated in simulation.</p>
          <ul className="grid gap-5 md:grid-cols-2">
            {feature.map(({slug, type, label}) => {
              const project = projects.find((p) => p.slug === slug)!;
              return (
                <li key={slug}>
                  <article className="flex h-full flex-col rounded-md border border-line bg-paper-2/55 p-4 sm:p-6">
                    {project.cover ? (
                      <div className="relative aspect-[15/8] overflow-hidden rounded-md border border-line bg-paper-2" data-feature-image>
                        <Image src={project.cover} alt={project.media?.filter((item) => item.kind === "image").find((item) => item.src === project.cover)?.alt ?? ""} fill sizes="(min-width: 768px) 48vw, 100vw" className="object-contain" />
                      </div>
                    ) : (
                      <SystemDiagram type={type} />
                    )}
                    <p className="eyebrow mt-6 text-accent">{label}</p>
                    <h3 className="mt-2 font-serif text-[1.65rem] leading-tight sm:text-3xl">{project.title}</h3>
                    <p className="mb-5 mt-3 text-base leading-relaxed text-ink-2">{project.summary}</p>
                    <Link className="link-draw mt-auto self-start text-sm font-semibold text-accent" href={`/work/${slug}`} aria-label={`Read case study: ${project.title}`}>Read the case study</Link>
                  </article>
                </li>
              );
            })}
          </ul>
          <Link href="/work/" className="link-draw mt-6 inline-flex text-sm font-semibold text-accent">
            Browse all projects
          </Link>
        </div>
      </section>
      <section id="industry" aria-labelledby="industry-title" className="scroll-mt-24 border-t border-line bg-paper-2/60 py-16 md:py-24">
        <div className="container-x">
          <p className="eyebrow text-accent">02 / Industry R&amp;D</p>
          <h2 id="industry-title" className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">Charger development and test equipment at Silov Solutions.</h2>
          <p className="mb-8 mt-4 max-w-2xl text-base leading-relaxed text-ink-2">Selected industry projects covering EV charging, emulation, regenerative loads and grid-connected hardware.</p>
          <ul className="grid gap-3 sm:grid-cols-2">{linkedRows(industry)}</ul>
        </div>
      </section>
      <section id="tools" aria-labelledby="tools-title" className="scroll-mt-24 border-t border-line py-16 md:py-24">
        <div className="container-x">
          <p className="eyebrow text-accent">03 / Software &amp; tools</p>
          <h2 id="tools-title" className="mt-3 text-3xl leading-tight md:text-5xl">Tools and software I use.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2">From circuit design and simulation to firmware, bench testing and AI-assisted development.</p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {about.tools.map((group) => (
              <li key={group.title} className="rounded-xl border border-line bg-paper-2/45 p-5">
                <h3 className="font-serif text-lg text-ink">{group.title}</h3>
                <ul aria-label={group.title} className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => <li key={item} className="rounded-full border border-line bg-paper px-2.5 py-1 text-xs text-ink-2">{item}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          {tools.length ? (
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-ink">A tool I built</h3>
              <ul className="mt-3 grid gap-4 sm:grid-cols-2">{linkedRows(tools)}</ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
