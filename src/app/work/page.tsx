import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, projects } from "@/content/projects";
import { categoryLabel, pitch } from "@/lib/catalogue";
import { Glyph } from "@/components/work/glyphs";

export const metadata: Metadata = {
  title: "Projects",
  description: "Inverters, active front ends, EV charging test rigs, emulators and research by Durga Mahesh Natham, grouped by area.",
  alternates: { canonical: "/work/" },
};

export default function WorkIndexPage() {
  return (
    <div className="frame pb-28 pt-32 md:pb-40 md:pt-44">
      <header className="enter max-w-4xl">
        <p className="readout flex items-center gap-3 text-fg-3">
          <span className="text-volt">Index</span>
          <span className="h-px w-8 bg-rule-2" />
          {projects.length} projects
        </p>
        <h1 className="mt-6 text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.05em]">
          Every system, <span className="text-fg-3">in one place.</span>
        </h1>
      </header>

      <nav aria-label="Project areas" className="enter mt-10 flex flex-wrap gap-2" style={{ ["--d" as string]: "0.1s" }}>
        {projectCategories.map((c) => {
          const count = projects.filter((p) => p.category === c.id).length;
          return count ? (
            <a key={c.id} href={`#${c.id}`} className="readout rounded-full border border-rule-2 px-4 py-2.5 text-fg-2 transition-colors hover:border-volt hover:text-volt">
              {categoryLabel[c.id]} <span className="ml-1 text-fg-3">{count}</span>
            </a>
          ) : null;
        })}
      </nav>

      <div className="mt-16 grid gap-20 md:mt-24">
        {projectCategories.map((c) => {
          const group = projects.filter((p) => p.category === c.id);
          if (!group.length) return null;
          return (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-24">
              <h2 id={`${c.id}-title`} className="flex items-baseline justify-between border-b border-rule pb-5 text-2xl md:text-3xl">
                {categoryLabel[c.id]}
                <span className="readout text-fg-3">{String(group.length).padStart(2, "0")}</span>
              </h2>
              <ul>
                {group.map((p) => (
                  <li key={p.slug} className="on-view border-b border-rule">
                    <Link href={`/work/${p.slug}/`} className="group grid items-center gap-5 py-6 sm:grid-cols-[9rem_minmax(0,1fr)_auto] md:gap-8 md:py-7">
                      <div className="relative hidden aspect-[4/3] overflow-hidden rounded-xl border border-rule bg-void sm:block">
                        {p.cover ? (
                          <Image src={p.cover} alt="" fill sizes="144px" className="object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" />
                        ) : (
                          <div className="graticule absolute inset-0 p-2">
                            <Glyph slug={p.slug} />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="readout flex flex-wrap gap-x-3 gap-y-1 text-fg-3">
                          <span>{p.year}</span>
                          {p.client ? <span>{p.client}</span> : null}
                          {p.stage ?? p.validation ? <span className="text-volt">{p.stage ?? p.validation}</span> : null}
                        </p>
                        <h3 className="mt-2.5 text-2xl leading-tight transition-colors group-hover:text-volt-2 md:text-[1.75rem]">{p.title}</h3>
                        <p className="mt-2 max-w-3xl leading-relaxed text-fg-2">{pitch[p.slug] ?? p.summary}</p>
                      </div>
                      <span className="hidden size-12 place-items-center rounded-full border border-rule-2 text-fg-2 transition-all duration-500 group-hover:rotate-45 group-hover:border-volt group-hover:bg-volt group-hover:text-void sm:grid">
                        <ArrowUpRight size={20} aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
