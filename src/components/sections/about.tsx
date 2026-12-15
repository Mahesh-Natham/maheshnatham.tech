import Image from "next/image";
import { about, site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 border-t border-line py-16 md:py-24">
      <div className="container-x">
        <SectionHeading index="04" eyebrow="About" title={about.heading} />
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <div className="space-y-4 text-base leading-relaxed text-ink-2">
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul aria-label="Engineering principles" className="mt-7 grid gap-x-5 sm:grid-cols-2">
              {about.principles.map((p) => (
                <li key={p.title} className="border-t border-line py-4">
                  <h3 className="font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid content-start gap-8">
            <figure className="flex items-center gap-4 border-b border-line pb-6 sm:gap-5">
              <div className="relative aspect-[5/4] w-32 shrink-0 overflow-hidden rounded-lg border border-line bg-paper-2 sm:w-40">
                <Image
                  src="/images/about/mahesh-at-icpeev.jpg"
                  alt={site.shortName + " seated at the ICPEEV conference"}
                  fill
                  sizes="(min-width: 640px) 160px, 128px"
                  className="origin-[75%_69%] scale-[1.7] object-cover object-[50%_81%]"
                />
              </div>
              <figcaption>
                <p className="font-serif text-lg leading-tight text-ink sm:text-xl">{site.shortName}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2 sm:text-sm">ICPEEV, Mahindra University · 2024</p>
              </figcaption>
            </figure>
            <div>
              <h3 className="mb-3 text-lg font-semibold">Experience</h3>
              <ol className="border-y border-line">
                {about.experience.map((e) => <li className="border-b border-line py-3 last:border-0" key={e.role}>
                  <span className="text-sm font-semibold text-ink">{e.role}</span>
                  <p className="mt-1 font-mono text-xs text-ink-3">{e.period} · {e.org}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{e.detail}</p>
                </li>)}
              </ol>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold">Education</h3>
              <ol className="border-y border-line">
                {about.education.map((e) => <li className="border-b border-line py-3 last:border-0" key={e.role}>
                  <span className="text-sm font-semibold text-ink">{e.role}</span>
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
