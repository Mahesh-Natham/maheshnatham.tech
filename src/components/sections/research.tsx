import { FileText, ScrollText } from "lucide-react";
import { research } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Tag } from "@/components/ui/tag";

/**
 * Research: publications and patents as a compact index. Papers and
 * patents are grouped in two columns; each row shows year, status, title
 * and venue.
 */
export function Research() {
  if (research.length === 0) return null;

  const papers = research.filter((r) => r.kind === "paper");
  const patents = research.filter((r) => r.kind === "patent");
  const groups = [
    { label: "Papers", icon: FileText, items: papers },
    { label: "Patents", icon: ScrollText, items: patents },
  ].filter((g) => g.items.length > 0);

  return (
    <section id="research" aria-labelledby="research-title" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading titleId="research-title"
          index="05"
          eyebrow="Research"
          title="Publications and patents."
          description="Selected work on grid-connected converter control, power semiconductor switching and EV charging."
        />

        <div className={groups.length > 1 ? "grid gap-14 lg:grid-cols-2 lg:gap-10" : ""}>
          {groups.map((group, gi) => (
            <div key={group.label} className="min-w-0">
              <Reveal delay={gi * 0.05} className="eyebrow mb-5 flex items-center gap-2">
                <group.icon size={13} className="text-accent" aria-hidden />
                {group.label}
              </Reveal>
              <ul className="grid gap-4">
                {group.items.map((item, i) => (
                  <Reveal as="li" key={item.title} delay={gi * 0.05 + i * 0.06} className="card list-none p-6 md:p-7">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-ink-3 tabular-nums">{item.year}</span>
                      <Tag tone={item.status === "Published" ? "sage" : "accent"}>{item.status}</Tag>
                    </div>
                    <h3 className="mt-3 font-serif text-xl leading-snug md:text-2xl">
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-accent">
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="mt-2 text-sm text-ink-3">{item.venue}</p>
                    {item.authors && <p className="mt-3 text-sm leading-relaxed text-ink-2">{item.authors}</p>}
                    {item.credit && <p className="mt-3 inline-flex rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[0.6875rem] text-accent">{item.credit}</p>}
                    {item.doi && <a className="link-draw mt-3 block break-all font-mono text-xs text-ink-2" href={`https://doi.org/${item.doi}`}>DOI {item.doi}</a>}
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
