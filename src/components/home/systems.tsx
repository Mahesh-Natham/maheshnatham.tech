import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects, getProject } from "@/content/projects";
import { SystemTile } from "@/components/work/system-tile";
import { SectionHead } from "./section-head";

const layout: { slug: string; size: "hero" | "wide" | "regular"; span: string }[] = [
  { slug: "bidirectional-grid-inverter", size: "hero", span: "lg:col-span-7 lg:row-span-2" },
  { slug: "ev-point-to-point-navigation", size: "regular", span: "lg:col-span-5" },
  { slug: "afe-converter", size: "regular", span: "lg:col-span-5" },
  { slug: "ev-emulator-hil", size: "regular", span: "lg:col-span-4" },
  { slug: "pv-array-emulator", size: "regular", span: "lg:col-span-4" },
  { slug: "hydrogen-system-table", size: "regular", span: "lg:col-span-4" },
  { slug: "regenerative-electronic-load", size: "regular", span: "lg:col-span-4" },
  { slug: "gan-gate-clamp", size: "regular", span: "lg:col-span-4" },
  { slug: "tapline", size: "regular", span: "lg:col-span-4" },
];

export function Systems() {
  return (
    <section id="systems" aria-labelledby="systems-title" className="frame scroll-mt-20 pt-28 md:pt-40">
      <SectionHead
        index="01"
        label="Systems"
        titleId="systems-title"
        title={
          <>
            Hardware that moves kilowatts, <span className="text-fg-3">and the tools that test it.</span>
          </>
        }
        action={
          <Link href="/work/" className="group readout inline-flex items-center gap-2 self-start rounded-full border border-rule-2 px-4 py-3 text-fg transition-colors hover:border-volt hover:text-volt md:self-end">
            All {projects.length} projects
            <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {layout.map(({ slug, size, span }) => {
          const project = getProject(slug);
          return project ? <SystemTile key={slug} project={project} size={size} className={`${span} ${size === "hero" ? "md:col-span-2" : ""}`} /> : null;
        })}
      </div>
    </section>
  );
}
