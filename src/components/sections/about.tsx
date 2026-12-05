import { about } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 border-t border-line py-16 md:py-24">
      <div className="container-x">
        <SectionHeading index="04" eyebrow="About" title="Building hardware, step by step." />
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
        <h3 className="mb-3 mt-10 text-lg font-semibold">Tools I use</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {about.tools.map((group) => <li key={group.title} className="border border-line bg-paper-2/65 p-4">
            <h4 className="text-sm font-semibold text-ink">{group.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{group.detail}</p>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
