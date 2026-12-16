import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { categoryLabel, pitch } from "@/lib/catalogue";

interface Props {
  project: Project;
  span?: 4 | 6 | 8;
  index?: number;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}

/** A project in a double-bezel frame. Missing photos show a labelled placeholder. */
export function ProjectTile({ project: p, span = 4, index = 0, headingLevel = "h3", priority = false }: Props) {
  const Heading = headingLevel;
  const ratio = span === 8 ? "ratio-16x10" : "ratio-4x3";
  const image = p.cover ?? p.media?.find((m) => m.kind === "image")?.src;
  const isDiagram = image?.endsWith(".svg");
  const sizes = span === 8 ? "(min-width: 1069px) 790px, 100vw" : span === 6 ? "(min-width: 1069px) 590px, (min-width: 735px) 50vw, 100vw" : "(min-width: 1069px) 390px, (min-width: 735px) 50vw, 100vw";

  return (
    <li className={`span-${span} rv`} style={{ ["--i" as string]: index % 3 }}>
      <Link href={`/work/${p.slug}/`} className="tile">
        <div className="bezel">
          <div className={`bezel-core ${ratio} ${isDiagram ? "light-stage" : ""}`}>
            {image ? (
              <Image src={image} alt="" fill sizes={sizes} priority={priority} className={isDiagram ? "contain" : "cover"} />
            ) : (
              <div className="ph">
                <div>
                  <strong>{categoryLabel[p.category]}</strong>
                  <span>Photo to be added</span>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="tile-body">
          <p className="tile-meta">
            <span>{categoryLabel[p.category]}</span>
            <span>{p.year}</span>
            {p.validation ?? p.stage ? <span>{p.validation ?? p.stage}</span> : null}
          </p>
          <Heading className="tile-title">{p.title}</Heading>
          <p className="tile-text">{pitch[p.slug] ?? p.summary}</p>
        </div>
      </Link>
    </li>
  );
}
