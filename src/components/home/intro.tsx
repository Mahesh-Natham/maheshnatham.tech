import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Scope } from "./scope";

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-volt/[0.07] blur-3xl" />

      <div className="frame relative">
        <p className="enter readout inline-flex items-center gap-3 rounded-full border border-rule bg-panel/70 py-2 pl-3 pr-4 text-fg-2" style={{ ["--d" as string]: "0.05s" }}>
          <span className="pulse-dot" />
          {site.availability}
        </p>

        <h1 id="intro-title" className="enter mt-8 text-[clamp(2.75rem,10.5vw,9.75rem)] font-semibold leading-[0.88] tracking-[-0.055em]" style={{ ["--d" as string]: "0.12s" }}>
          Durga Mahesh
          <br />
          <span className="text-fg-3">Natham</span>
          <span className="text-volt">.</span>
        </h1>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-end">
          <p className="enter max-w-xl text-xl leading-relaxed text-fg-2 md:text-[1.4rem]" style={{ ["--d" as string]: "0.22s" }}>
            I design power converters and the control that runs them, from schematic and PCB to STM32 firmware and the bench. Today that means{" "}
            <span className="text-fg">EV charging and test hardware</span> at {site.affiliation.replace(" Pvt Ltd", "")}.
          </p>
          <div className="enter flex flex-wrap gap-3 md:justify-end" style={{ ["--d" as string]: "0.3s" }}>
            <Link href="/#systems" className="group inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 font-semibold text-void transition-colors hover:bg-volt-2">
              See the systems
              <ArrowDownRight size={18} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
            </Link>
            <a href={`mailto:${site.email}`} className="group inline-flex items-center gap-2 rounded-full border border-rule-2 px-6 py-3.5 font-semibold text-fg transition-colors hover:border-fg-3 hover:bg-panel-2">
              Write to me
              <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="enter mt-14 md:mt-20" style={{ ["--d" as string]: "0.4s" }}>
          <Scope />
        </div>
      </div>
    </section>
  );
}
