import { method } from "@/content/site";
import { getProject } from "@/content/projects";
import { MethodStory, type StoryStep } from "./method-story";

/** Pictures for each step, taken from real project media with their own captions. */
const pictures: Record<string, { project: string; src: string }> = {
  SIM: { project: "afe-converter", src: "/images/projects/afe-power-control-overview.svg" },
  PCB: { project: "ev-point-to-point-navigation", src: "/images/projects/ev-platform-electronics.webp" },
  LAB: { project: "afe-converter", src: "/images/projects/afe-itech-bench.webp" },
};

export function Method() {
  const steps: StoryStep[] = method.map((m) => {
    const pic = pictures[m.code];
    const project = getProject(pic.project);
    const media = project?.media?.find((x) => x.src === pic.src);
    return {
      id: m.code.toLowerCase(),
      title: m.title,
      body: m.body,
      image:
        media && media.kind === "image"
          ? { src: media.src, alt: media.alt, caption: media.caption, project: project!.title, slug: project!.slug, diagram: media.src.endsWith(".svg") }
          : undefined,
    };
  });

  return (
    <section className="section section-dark" aria-labelledby="method-title">
      <div className="wrap">
        <div className="section-head split">
          <h2 id="method-title" className="h2">
            How I work
          </h2>
          <p className="lead">How a design moves from model to board to measurement.</p>
        </div>
        <MethodStory steps={steps} />
      </div>
    </section>
  );
}
