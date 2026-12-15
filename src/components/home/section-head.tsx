import type { ReactNode } from "react";

interface SectionHeadProps {
  index: string;
  label: string;
  title: ReactNode;
  titleId: string;
  intro?: ReactNode;
  action?: ReactNode;
}

/** Section opener: a numbered readout, a large title and an optional action. */
export function SectionHead({ index, label, title, titleId, intro, action }: SectionHeadProps) {
  return (
    <div className="on-view mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      <div className="max-w-3xl">
        <p className="readout flex items-center gap-3 text-fg-3">
          <span className="text-volt">{index}</span>
          <span className="h-px w-8 bg-rule-2" />
          {label}
        </p>
        <h2 id={titleId} className="mt-5 text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.02]">
          {title}
        </h2>
        {intro ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-2">{intro}</p> : null}
      </div>
      {action}
    </div>
  );
}
