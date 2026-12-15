import { method } from "@/content/site";
import { SectionHead } from "./section-head";

export function Method() {
  return (
    <section aria-labelledby="method-title" className="frame pt-28 md:pt-40">
      <SectionHead
        index="02"
        label="Method"
        titleId="method-title"
        title={
          <>
            Three habits behind every board <span className="text-fg-3">I put power through.</span>
          </>
        }
      />
      <ol className="grid gap-4 md:grid-cols-3 lg:gap-5">
        {method.map((step, i) => (
          <li key={step.code} data-spot className="tile on-view flex flex-col p-7 md:p-8">
            <div className="relative z-10 flex items-center justify-between">
              <span className="readout rounded-md border border-volt/40 bg-volt/10 px-2.5 py-1.5 text-volt">{step.code}</span>
              <span className="font-mono text-sm text-fg-3">0{i + 1}/03</span>
            </div>
            <h3 className="relative z-10 mt-14 text-2xl leading-tight md:mt-20">{step.title}</h3>
            <p className="relative z-10 mt-4 leading-relaxed text-fg-2">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
