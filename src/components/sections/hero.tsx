import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { SignalArt } from "@/components/ui/signal-art";

const disciplines = [
  { label: "Power hardware", text: "Grid-connected converters, schematics and PCB layout" },
  { label: "Embedded control", text: "MATLAB / Simulink models and STM32 firmware" },
  { label: "Bench validation", text: "EV emulation, HIL and prototype bring-up" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-12 pt-24 sm:pt-32 lg:pb-16 lg:pt-40">
      <div className="ruled pointer-events-none absolute inset-0 opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_45%,transparent)]" aria-hidden />
      <div className="container-x relative">
        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div>
            <p className="eyebrow mb-5 text-accent">{site.name} <span aria-hidden>·</span> {site.role}</p>
            <h1 id="hero-title" className="max-w-[15ch] text-[clamp(2.7rem,7.1vw,6rem)] leading-[0.98] text-ink">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">
              I design power converters, write the controls that run them, and test the result on real hardware.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/#work" size="lg">
                Explore projects <ArrowDown size={16} aria-hidden />
              </Button>
              <Button href="/#contact" variant="outline" size="lg">
                Get in touch <ArrowUpRight size={16} aria-hidden />
              </Button>
            </div>
          </div>
          <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line lg:aspect-[5/4]">
            <SignalArt />
          </figure>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-3 lg:mt-14">
          {disciplines.map((item, index) => (
            <li key={item.label} className="border-t border-line bg-paper/75 py-4 sm:px-3 lg:px-4">
              <span className="font-mono text-xs text-accent">0{index + 1}</span>
              <h2 className="mt-2 font-serif text-xl">{item.label}</h2>
              <p className="mt-1 text-sm text-ink-2">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
