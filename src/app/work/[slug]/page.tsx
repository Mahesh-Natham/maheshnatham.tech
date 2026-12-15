import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { getProject, projects } from "@/content/projects";
import { categoryLabel } from "@/lib/catalogue";
import { Glyph } from "@/components/work/glyphs";

export const dynamicParams = false;

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}/` },
    openGraph: { title: project.title, description: project.summary, url: `/work/${slug}/`, images: [site.seo.ogImage] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const lead = project.media?.find((m) => m.kind === "image" && m.src === project.cover);
  const gallery = project.media?.filter((m) => m !== lead) ?? [];

  const specs = [
    { label: "Role", value: project.role },
    { label: "With", value: project.client },
    { label: "When", value: project.year },
    { label: "Status", value: project.stage ?? project.validation },
  ].filter((s): s is { label: string; value: string } => Boolean(s.value));

  const story = [
    { code: "01", label: "The problem", body: project.body.challenge },
    { code: "02", label: "The build", body: project.body.approach },
    { code: "03", label: "The result", body: project.body.outcome },
  ];

  return (
    <article className="pb-28 pt-28 md:pb-40 md:pt-36">
      <div className="frame">
        <Link href="/work/" className="group readout inline-flex items-center gap-2 text-fg-3 transition-colors hover:text-fg">
          <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-1" aria-hidden />
          All projects
        </Link>

        <header className="enter mt-10 max-w-5xl">
          <p className="readout text-volt">{categoryLabel[project.category]}</p>
          <h1 className="mt-5 text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[0.95] tracking-[-0.05em]">{project.title}</h1>
          <p className="mt-7 max-w-3xl text-xl leading-relaxed text-fg-2 md:text-2xl">{project.summary}</p>
        </header>

        <dl className="enter mt-12 grid grid-cols-2 overflow-hidden rounded-[1.25rem] border border-rule md:grid-cols-4" style={{ ["--d" as string]: "0.1s" }}>
          {specs.map((s, i) => (
            <div key={s.label} className={`bg-panel/60 p-5 md:p-6 ${i % 2 ? "border-l border-rule" : ""} ${i >= 2 ? "border-t border-rule md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
              <dt className="readout text-fg-3">{s.label}</dt>
              <dd className="mt-2.5 leading-snug text-fg">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="frame mt-6">
        {lead && lead.kind === "image" ? (
          <figure className="enter tile" style={{ ["--d" as string]: "0.18s" }}>
            <a href={lead.src} className="relative block bg-void" aria-label={`Open full image: ${lead.alt}`}>
              <Image src={lead.src} alt={lead.alt} width={lead.width} height={lead.height} priority sizes="(min-width: 1344px) 1264px, 100vw" className="h-auto max-h-[42rem] w-full object-contain" />
            </a>
            <figcaption className="flex flex-col gap-2 border-t border-rule px-5 py-4 text-sm text-fg-2 md:flex-row md:items-baseline md:gap-6">
              <span className="readout shrink-0 text-volt">{lead.evidence}</span>
              {lead.caption}
            </figcaption>
          </figure>
        ) : !project.cover ? (
          <div aria-hidden className="tile graticule enter flex h-56 items-center justify-center bg-void p-8 md:h-72">
            <div className="h-full w-full max-w-xl">
              <Glyph slug={project.slug} />
            </div>
          </div>
        ) : null}
      </div>

      <div className="frame mt-20 grid gap-14 md:mt-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="readout text-fg-3">Scope</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="rounded-full border border-rule-2 bg-panel px-3 py-1.5 text-sm text-fg">
                {t}
              </li>
            ))}
          </ul>
          {project.resources?.length ? (
            <>
              <p className="readout mt-10 text-fg-3">Sources</p>
              <ul className="mt-4 grid gap-2">
                {project.resources.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} className="group flex items-center justify-between gap-4 rounded-xl border border-rule-2 px-4 py-3.5 text-sm text-fg transition-colors hover:border-volt hover:text-volt">
                      {r.label}
                      <ArrowUpRight size={16} className="shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </aside>

        <div>
          {story.map((s) => (
            <section key={s.code} aria-labelledby={`story-${s.code}`} className="on-view grid gap-4 border-t border-rule py-10 first:border-t-0 first:pt-0 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-8">
              <p className="font-mono text-sm text-volt">{s.code}</p>
              <div>
                <h2 id={`story-${s.code}`} className="text-2xl md:text-3xl">
                  {s.label}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-fg-2">{s.body}</p>
              </div>
            </section>
          ))}

          {project.body.highlights?.length ? (
            <ul className="on-view mt-4 grid gap-3 sm:grid-cols-3">
              {project.body.highlights.map((h) => (
                <li key={h} className="rounded-2xl border border-volt/30 bg-volt/[0.06] p-5 text-lg font-medium leading-snug text-fg">
                  {h}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {gallery.length ? (
        <section aria-labelledby="gallery-title" className="frame mt-24">
          <h2 id="gallery-title" className="readout mb-6 text-fg-3">
            More from this project
          </h2>
          <div className={`grid gap-4 ${gallery.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
            {gallery.map((m) => (
              <figure key={m.src} className="tile on-view">
                {m.kind === "image" ? (
                  <a href={m.src} className="flex h-64 items-center justify-center bg-void p-4 md:h-80" aria-label={`Open full image: ${m.alt}`}>
                    <Image src={m.src} alt={m.alt} width={m.width} height={m.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-contain" />
                  </a>
                ) : (
                  <video aria-label={m.title} className="w-full bg-black" controls playsInline preload="none" poster={m.poster}>
                    <source src={m.src} type="video/mp4" />
                    {m.captions ? <track kind="captions" src={m.captions} srcLang="en" label="English" default /> : null}
                  </video>
                )}
                <figcaption className="border-t border-rule px-5 py-4 text-sm leading-relaxed text-fg-2">
                  <span className="readout mb-2 block text-volt">{m.evidence}</span>
                  {m.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <nav aria-label="Other projects" className="frame mt-28 grid gap-4 md:grid-cols-2">
        <Link href={`/work/${prev.slug}/`} data-spot className="tile group p-7">
          <span className="readout relative z-10 inline-flex items-center gap-2 text-fg-3">
            <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-1" aria-hidden />
            Previous
          </span>
          <span className="relative z-10 mt-4 block text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-volt-2">{prev.title}</span>
        </Link>
        <Link href={`/work/${next.slug}/`} data-spot className="tile group p-7 md:text-right">
          <span className="readout relative z-10 inline-flex items-center gap-2 text-fg-3">
            Next
            <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
          </span>
          <span className="relative z-10 mt-4 block text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-volt-2">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
