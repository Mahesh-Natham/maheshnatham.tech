import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { projectSignal, SignalArt } from "@/components/ui/signal-art";
import { CoverImage } from "@/components/ui/cover-image";
import { Tag } from "@/components/ui/tag";
import { Reveal } from "@/components/motion/reveal";
import { cn, pad } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Stagger offset within the grid. */
  delay?: number;
}

/**
 * Project card. The whole card is one link for a large hit area. Hover
 * lifts the card a few pixels, zooms the cover slightly and reveals an
 * arrow; all transforms so they stay on the compositor.
 */
export function ProjectCard({ project, index, delay = 0 }: ProjectCardProps) {
  const featured = Boolean(project.featured);

  return (
    <Reveal as="li" delay={delay} className={cn("list-none", featured ? "md:col-span-6" : "md:col-span-6")}>
      <Link
        href={`/work/${project.slug}`}
        className="group block h-full rounded-lg outline-none transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
        aria-label={`${project.title}: ${project.summary}`}
      >
        <div className={cn("relative overflow-hidden rounded-lg border border-line", "aspect-[16/9]")}>
          {project.cover ? <CoverImage
            src={project.cover}
            alt=""
            tone={project.tone}
            sizes={featured ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 42vw, 100vw"}
          /> : <SignalArt variant={projectSignal(project.slug)} />}
          <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[0.6875rem] tabular-nums text-ink backdrop-blur">
            {pad(index + 1)}
          </span>
          <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:translate-y-2 motion-safe:group-hover:translate-y-0">
            <ArrowUpRight size={16} aria-hidden />
          </span>
        </div>

        <div className="mt-5 flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between sm:gap-5">
          <div>
            <h3 className="font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-accent md:text-[1.75rem]">{project.title}</h3>
            <p className="mt-2 max-w-md text-sm text-ink-2 md:text-base">{project.summary}</p>
          </div>
          <span className="shrink-0 font-mono text-xs text-ink-3">{project.year}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Link>
    </Reveal>
  );
}
