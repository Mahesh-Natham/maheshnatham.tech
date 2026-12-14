import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projectCategories, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "All projects",
  description: "Power electronics research, industry R&D and software projects by Durga Mahesh Natham.",
  alternates: { canonical: "/work/" },
};

export default function WorkIndex() {
  return (
    <div className="container-x pb-24 pt-28 md:pt-36">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-ink-3 hover:text-ink">
        <ArrowLeft size={14} aria-hidden />
        Home
      </Link>
      <h1 className="mt-6 font-serif text-5xl md:text-7xl">All projects</h1>
      <p className="mt-4 max-w-2xl text-lg text-ink-2">
        Converter hardware and control, EV navigation research, and the tools I build for engineering and testing.
      </p>
      <nav aria-label="Project categories" className="mt-8 flex flex-wrap gap-4 text-sm font-medium text-accent">
        {projectCategories.map(({ id, title }) => <a key={id} href={`#${id}`} className="link-draw">{title}</a>)}
      </nav>
      {projectCategories.map(({ id, title }) => (
        <section key={id} id={id} aria-labelledby={`group-${id}`} className="mt-12 scroll-mt-24 border-t border-line pt-7">
          <h2 id={`group-${id}`} className="font-serif text-3xl">{title}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {projects.filter((project) => project.category === id).map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}/`} className="group block h-full rounded-lg border border-line p-5 transition-colors hover:border-accent">
                  <span className="eyebrow text-ink-3">{[project.year, project.stage ?? project.validation].filter(Boolean).join(" · ")}</span>
                  <h3 className="mt-2 font-serif text-xl text-ink group-hover:text-accent">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{project.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
