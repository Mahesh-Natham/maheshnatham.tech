import type { Metadata } from "next";
import { projectCategories, projects } from "@/content/projects";
import { categoryLabel } from "@/lib/catalogue";
import { ProjectTile } from "@/components/work/project-tile";

export const metadata: Metadata = {
  title: "Projects",
  description: "Inverters, active front ends, EV charging test rigs, emulators and research by Durga Mahesh Natham, grouped by area.",
  alternates: { canonical: "/work/" },
};

export default function WorkIndexPage() {
  const groups = projectCategories
    .map((c) => ({ ...c, items: projects.filter((p) => p.category === c.id) }))
    .filter((g) => g.items.length);

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1 className="display intro-in">Projects</h1>
          <p className="lead intro-in" style={{ ["--i" as string]: 1 }}>
            {projects.length} projects across power electronics, industry R&D, autonomous EVs and software. Each one opens into the full story.
          </p>
          <nav aria-label="Project areas" className="chips intro-in" style={{ ["--i" as string]: 2 }}>
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="chip">
                {categoryLabel[g.id]} <span className="count">{g.items.length}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        {groups.map((g) => (
          <section key={g.id} id={g.id} className="group" aria-labelledby={`${g.id}-title`}>
            <h2 id={`${g.id}-title`} className="group-title">
              {g.title}
            </h2>
            <ul className="grid bento">
              {g.items.map((p, i) => (
                <ProjectTile key={p.slug} project={p} span={4} index={i} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
