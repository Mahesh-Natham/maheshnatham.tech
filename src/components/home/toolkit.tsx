import { profile } from "@/content/site";
import { SectionHead } from "./section-head";

export function Toolkit() {
  return (
    <section aria-labelledby="toolkit-title" className="frame pt-28 md:pt-40">
      <SectionHead
        index="05"
        label="Toolkit"
        titleId="toolkit-title"
        title={
          <>
            What sits open on my desk <span className="text-fg-3">and on my bench.</span>
          </>
        }
      />
      <div className="grid gap-px overflow-hidden rounded-[1.25rem] border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
        {profile.tools.map((group, i) => (
          <div key={group.title} className="on-view bg-base p-6 md:p-7">
            <p className="readout flex items-center justify-between text-fg-3">
              {group.title}
              <span className="text-fg-3">{String(i + 1).padStart(2, "0")}</span>
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((tool) => (
                <li key={tool} className="rounded-full border border-rule-2 bg-panel px-3 py-1.5 text-sm text-fg">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
