import { about } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { CoverImage } from "@/components/ui/cover-image";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/motion/reveal";
import { pad } from "@/lib/utils";

/**
 * About.
 *
 * Two-column editorial layout: portrait and experience on the left, bio
 * and principles on the right. A tools marquee runs full-bleed underneath.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 border-t border-line bg-paper-2/50 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading index="02" eyebrow="About" title={about.heading} />

        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-4">
            {about.portrait ? <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line">
              <CoverImage src={about.portrait} alt="" tone="#5a4a42" sizes="(min-width: 768px) 33vw, 100vw" />
            </div> : <h3 className="font-serif text-2xl">Experience and education</h3>}

            <dl className="mt-8 space-y-4">
              {about.experience.map((e) => (
                <div key={e.period} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line pt-4 text-sm">
                  <dt className="font-mono text-xs text-ink-3 tabular-nums">{e.period}</dt>
                  <dd>
                    <span className="block text-ink">{e.role}</span>
                    <span className="block text-ink-3">{e.org}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal className="space-y-5 text-lg leading-relaxed text-ink-2">
              {about.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-accent" : undefined}>
                  {p}
                </p>
              ))}
            </Reveal>

            <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {about.principles.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 0.08} className="border-t border-line pt-5">
                  <span className="font-mono text-xs text-accent tabular-nums">{pad(i + 1)}</span>
                  <h3 className="mt-2 font-serif text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">{p.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <Reveal className="mt-24 border-y border-line py-6">
        <Marquee duration={45}>
          {about.tools.map((tool) => (
            <span key={tool} className="flex items-center gap-12 whitespace-nowrap font-serif text-2xl text-ink-2 md:text-3xl">
              {tool}
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            </span>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
