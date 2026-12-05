import { projects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";

/**
 * Selected work. Asymmetric 12-column grid: featured projects take 7
 * columns, the rest take 5, so rows alternate weight and the page reads
 * like a magazine spread instead of a uniform card wall.
 */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          title="Converters and systems I have taken from schematic to bench."
          description="Selected hardware from graduate research and industry R&D: grid-connected inverters, EV charging infrastructure, test equipment and control design. Each links to a short case study."
        />

        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-20">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} delay={(i % 2) * 0.1} />
          ))}
        </ul>
      </div>
    </section>
  );
}
