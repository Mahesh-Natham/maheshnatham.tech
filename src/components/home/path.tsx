import Image from "next/image";
import { profile } from "@/content/site";
import { SectionHead } from "./section-head";

function Track({ title, items }: { title: string; items: readonly { period: string; role: string; org: string; detail?: string; note?: string }[] }) {
  return (
    <div>
      <p className="readout mb-6 text-fg-3">{title}</p>
      <ol className="relative border-l border-rule-2 pl-8">
        {items.map((item, i) => (
          <li key={item.role + item.period} className="on-view relative pb-10 last:pb-0">
            <span
              aria-hidden
              className={`absolute -left-[2.375rem] top-1.5 size-3 rounded-full border-2 ${i === 0 && title === "Work" ? "border-volt bg-volt" : "border-rule-2 bg-base"}`}
            />
            <p className="readout text-fg-3">{item.period}</p>
            <h3 className="mt-2 text-xl leading-snug">{item.role}</h3>
            <p className="mt-1 text-fg-2">
              {item.org}
              {item.note ? <span className="ml-2 readout rounded border border-volt/40 px-1.5 py-0.5 align-middle text-volt">{item.note}</span> : null}
            </p>
            {item.detail ? <p className="mt-3 max-w-xl text-sm leading-relaxed text-fg-3">{item.detail}</p> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Path() {
  return (
    <section id="path" aria-labelledby="path-title" className="frame scroll-mt-20 pt-28 md:pt-40">
      <SectionHead
        index="04"
        label="Path"
        titleId="path-title"
        title={
          <>
            From a polytechnic diploma <span className="text-fg-3">to an R&D bench.</span>
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <figure className="on-view lg:sticky lg:top-24 lg:self-start">
          <div className="tile aspect-[4/5]" data-spot>
            <Image src={profile.portrait} alt={profile.portraitAlt} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover object-[50%_70%] grayscale-[35%]" />
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-void via-void/70 to-transparent p-6 pt-20">
              <p className="readout text-volt">ICPEEV 2024</p>
              <p className="mt-2 text-sm text-fg-2">At the international conference on cyber-physical systems, power electronics and electric vehicles, Mahindra University.</p>
            </div>
          </div>
        </figure>

        <div className="grid gap-14">
          <Track title="Work" items={profile.experience} />
          <Track title="Study" items={profile.education} />
        </div>
      </div>
    </section>
  );
}
