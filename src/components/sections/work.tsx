import Link from "next/link";
import Image from "next/image";
import { projects, type Project } from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { SystemDiagram } from "@/components/ui/system-diagram";

const feature = [
  { slug: "bidirectional-grid-inverter", type: "inverter", label: "M.Tech thesis · Bench validation" },
  { slug: "afe-converter", type: "afe", label: "Converter control · Simulation" },
] as const;

const industrySlugs = ["ev-emulator-hil", "regenerative-electronic-load", "evse-prototype", "pv-array-emulator", "grid-connected-inverter-silov"];

export function Work() {
  const industry = projects.filter((p) => industrySlugs.includes(p.slug));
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
          <SectionHeading index="01" eyebrow="Selected work" title="Converter hardware and control." description="Two case studies: a grid-connected inverter built and tested on the bench, and an active front end designed and validated in simulation." />
          <ul className="grid gap-5 md:grid-cols-[1.25fr_1fr]">
            {feature.map(({slug, type, label}) => {
              const project = projects.find((p) => p.slug === slug)!;
              return (
                <li key={slug}>
                  <article className="flex h-full flex-col rounded-md border border-line bg-paper-2/55 p-4 sm:p-6">
                    {project.cover ? (
                      <div className="relative aspect-[1500/804] overflow-hidden rounded-md border border-line">
                        <Image src={project.cover} alt="The annotated inverter bench, with the autotransformer below the bench." fill sizes="(min-width: 768px) 55vw, 100vw" className="object-contain" />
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

        </div>
      </section>
      <section id="industry" aria-labelledby="industry-title" className="scroll-mt-24 border-t border-line bg-paper-2/60 py-16 md:py-24">
        <div className="container-x">
          <p className="eyebrow text-accent">02 / Industry R&amp;D</p>
          <h2 id="industry-title" className="mt-3 max-w-3xl font-serif text-3xl leading-tight md:text-5xl">Charger development and test equipment at Silov Solutions.</h2>
          <p className="mb-8 mt-4 max-w-2xl text-base leading-relaxed text-ink-2">Selected industry projects covering EV charging, emulation, regenerative loads and grid-connected hardware.</p>
          <ul className="grid gap-3 sm:grid-cols-2">{linkedRows(industry)}</ul>
        </div>
      </section>
      <section id="tools" aria-labelledby="tools-title" className="scroll-mt-24 border-t border-line py-16 md:py-24">
        <div className="container-x">
          <p className="eyebrow text-accent">03 / Software &amp; tools</p>
          <h2 id="tools-title" className="mt-3 font-serif text-3xl leading-tight md:text-5xl">Tools I build alongside the hardware.</h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            <li className="border border-line bg-paper-2/55 p-5">
              <h3 className="font-serif text-2xl">Tapline</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">A local communication debugger for embedded lab setups, with serial and bus inspection and a demo simulator.</p>
              <a className="link-draw mt-4 inline-flex text-sm font-semibold text-accent" href="https://github.com/Mahesh-Natham/Tapline-CommunicationDebugger">Tapline on GitHub</a>
            </li>
            <li className="border border-line bg-paper-2/55 p-5">
              <h3 className="font-serif text-2xl">Zeno Whiteboard</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">A collaborative canvas for systems diagrams, notes and rich-text documents.</p>
              <a className="link-draw mt-4 inline-flex text-sm font-semibold text-accent" href="https://github.com/Mahesh-Natham/Zeno-White-Board">Zeno on GitHub</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
