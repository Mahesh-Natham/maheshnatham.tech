import Link from "next/link";
import { projects, getProject } from "@/content/projects";
import { ProjectTile } from "@/components/work/project-tile";

const selection: { slug: string; span: 4 | 6 | 8 }[] = [
  { slug: "ev-emulator-hil", span: 8 },
  { slug: "pv-array-emulator", span: 4 },
  { slug: "ev-point-to-point-navigation", span: 4 },
  { slug: "afe-converter", span: 8 },
  { slug: "hydrogen-system-table", span: 6 },
  { slug: "regenerative-electronic-load", span: 6 },
];

export function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head split">
          <h2 id="work-title" className="h2 rv">
            Selected work
          </h2>
          <p className="lead rv">Inverters, test rigs, emulators and research, taken from first model to the bench.</p>
        </div>
        <ul className="grid bento">
          {selection.map(({ slug, span }, i) => {
            const p = getProject(slug);
            return p ? <ProjectTile key={slug} project={p} span={span} index={i} /> : null;
          })}
        </ul>
        <p className="more">
          <Link href="/work/" className="btn btn-quiet">
            See all {projects.length} projects
          </Link>
        </p>
      </div>
    </section>
  );
}
