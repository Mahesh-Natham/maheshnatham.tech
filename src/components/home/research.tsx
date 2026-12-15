import { ArrowUpRight } from "lucide-react";
import { research } from "@/content/site";
import { SectionHead } from "./section-head";

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="frame scroll-mt-20 pt-28 md:pt-40">
      <SectionHead
        index="03"
        label="Research"
        titleId="research-title"
        title={
          <>
            Peer-reviewed <span className="text-fg-3">and on file at the patent office.</span>
          </>
        }
      />
      <ul className="border-t border-rule">
        {research.map((item) => {
          const tag = item.kind === "paper" ? `Paper · ${item.credit ?? item.status}` : `Patent · ${item.status}`;
          return (
            <li key={item.title} className="on-view grid gap-5 border-b border-rule py-8 md:grid-cols-[7rem_minmax(0,1fr)_auto] md:gap-10 md:py-10">
              <p className="font-mono text-3xl tracking-tight text-fg-3 md:text-4xl">{item.year}</p>
              <div>
                <p className={`readout ${item.kind === "paper" ? "text-volt" : "text-phase-b"}`}>{tag}</p>
                <h3 className="mt-3 text-xl leading-snug md:text-2xl">{item.title}</h3>
                <p className="mt-3 text-fg-2">{item.venue}</p>
                {item.authors ? <p className="mt-2 text-sm leading-relaxed text-fg-3">{item.authors}</p> : null}
                {item.doi ? <p className="readout mt-3 normal-case tracking-normal text-fg-3">DOI {item.doi}</p> : null}
              </div>
              {item.link ? (
                <a
                  href={item.link}
                  className="group readout inline-flex h-fit items-center gap-2 self-start rounded-full border border-rule-2 px-4 py-3 text-fg transition-colors hover:border-volt hover:bg-volt hover:text-void"
                  aria-label={`Read the paper “${item.title}”`}
                >
                  Read paper
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              ) : (
                <span className="readout self-start text-fg-3">Indian Patent Office</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
