import Image from "next/image";
import { about, site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 border-t border-line bg-paper-2 py-20 md:py-28">
      <div className="container-x">
        <SectionHeading titleId="about-title" index="04" eyebrow="About" title={about.heading} />
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <div className="space-y-5 text-base leading-relaxed text-ink-2 md:text-[1.0625rem] [&>p:first-child]:font-serif [&>p:first-child]:text-2xl [&>p:first-child]:leading-snug [&>p:first-child]:text-ink">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul aria-label="Engineering principles" className="mt-10 grid gap-4 sm:grid-cols-2">
              {about.principles.map((p, i) => (
                <li key={p.title} className="card p-5">
                  <span className="font-mono text-[0.6875rem] text-accent tabular-nums" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-serif text-lg text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-8">
            <figure className="card flex items-center gap-4 p-4 sm:gap-5">
              <div className="relative aspect-[5/4] w-32 shrink-0 overflow-hidden rounded-xl bg-paper-2 sm:w-40">
                <Image
                  src="/images/about/mahesh-at-icpeev.jpg"
                  alt={site.shortName + " seated at the ICPEEV conference"}
                  fill
                  sizes="(min-width: 640px) 160px, 128px"
                  className="origin-[75%_69%] scale-[1.7] object-cover object-[50%_81%]"
                />
              </div>
              <figcaption>
                <p className="font-serif text-xl leading-tight text-ink sm:text-xl">{site.shortName}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2 sm:text-sm">ICPEEV, Mahindra University · 2024</p>
              </figcaption>
            </figure>
            <div>
              <h3 className="eyebrow mb-4 text-accent">Experience</h3>
              <ol className="relative ml-1.5 border-l border-line-strong">
                {about.experience.map((e) => <li className="relative pb-6 pl-6 last:pb-0" key={e.role}>
                  <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-paper-2 bg-accent" />
                  <span className="font-serif text-lg leading-snug text-ink">{e.role}</span>
                  <p className="mt-1 font-mono text-xs text-ink-3">{e.period} · {e.org}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{e.detail}</p>
                </li>)}
              </ol>
            </div>
            <div>
              <h3 className="eyebrow mb-4 text-accent">Education</h3>
              <ol className="relative ml-1.5 border-l border-line-strong">
                {about.education.map((e) => <li className="relative pb-6 pl-6 last:pb-0" key={e.role}>
                  <span aria-hidden className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border-2 border-paper-2 bg-accent" />
                  <span className="font-serif text-lg leading-snug text-ink">{e.role}</span>
                  <p className="mt-1 font-mono text-xs text-ink-3">{e.period} · {e.org}</p>
                </li>)}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
