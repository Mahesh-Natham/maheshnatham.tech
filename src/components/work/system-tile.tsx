import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { categoryLabel, pitch } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import { Glyph } from "./glyphs";

interface SystemTileProps {
  project: Project;
  size?: "hero" | "wide" | "regular";
  className?: string;
}

/** A project as a panel: picture or drawing above, readouts and a pitch below. */
export function SystemTile({ project, size = "regular", className }: SystemTileProps) {
  const imageHeight = size === "hero" ? "h-64 sm:h-80 lg:h-[26rem]" : size === "wide" ? "h-56 sm:h-64" : "h-48 sm:h-52";
  const status = project.stage ?? project.validation;

  return (
    <Link href={`/work/${project.slug}/`} data-spot className={cn("tile group on-view flex flex-col", className)}>
      <div className={cn("relative overflow-hidden border-b border-rule bg-void", imageHeight)}>
        {project.cover ? (
          <>
            <Image
              src={project.cover}
              alt=""
              fill
              sizes={size === "hero" ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 34vw, 100vw"}
              className="object-cover opacity-85 transition-all duration-700 ease-[var(--ease-snap)] group-hover:scale-[1.035] group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-panel/70 via-transparent to-transparent" />
          </>
        ) : (
          <div className="graticule absolute inset-0 flex items-center justify-center p-6">
            <Glyph slug={project.slug} />
          </div>
        )}
        <span className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-white/15 bg-void/60 text-fg backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:border-volt group-hover:bg-volt group-hover:text-void">
          <ArrowUpRight size={18} aria-hidden />
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <p className="readout flex flex-wrap items-center gap-x-3 gap-y-1 text-fg-3">
          <span className="text-volt">{categoryLabel[project.category]}</span>
          <span>{project.year}</span>
          {status ? <span>{status}</span> : null}
        </p>
        <h3 className={cn("mt-3 leading-tight", size === "hero" ? "text-3xl md:text-4xl" : "text-2xl")}>{project.title}</h3>
        <p className="mt-3 leading-relaxed text-fg-2">{pitch[project.slug] ?? project.summary}</p>
      </div>
    </Link>
  );
}
