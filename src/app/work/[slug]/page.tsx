import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { getProject, projects } from "@/content/projects";
import { projectSignal, SignalArt } from "@/components/ui/signal-art";
import { CoverImage } from "@/components/ui/cover-image";
import { Tag } from "@/components/ui/tag";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { pad } from "@/lib/utils";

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

/**
 * Case study page. Cover, a metadata rail, then three short sections
 * (challenge, approach, outcome). Ends with prev/next so readers can move
 * through the portfolio without returning home.
 */
export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const sections = [
    { label: "Challenge", body: project.body.challenge },
    { label: "Approach", body: project.body.approach },
    { label: "Outcome", body: project.body.outcome },
  ];

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="container-x">
        <Reveal as="header">
          <Link href="/#work" className="group inline-flex items-center gap-2 text-sm text-ink-3 transition-colors hover:text-ink">
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            Selected work
          </Link>

          <div className="mt-10 flex items-center gap-3">
            <span className="font-mono text-xs text-accent tabular-nums">{pad(index + 1)}</span>
            <span className="h-px w-8 bg-line" aria-hidden />
            <span className="eyebrow">{project.year}</span>
          </div>
          <h1 className="mt-4 max-w-4xl text-5xl leading-[1.02] md:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl font-serif text-xl leading-relaxed text-ink-2 md:text-2xl">{project.summary}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 aspect-[16/9] overflow-hidden rounded-lg border border-line md:mt-20">
          {project.cover ? <CoverImage src={project.cover} alt={`${project.title} cover`} tone={project.tone} sizes="100vw" priority /> : <SignalArt variant={projectSignal(project.slug)} />}
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          <Reveal as="aside" className="md:col-span-4 lg:col-span-3">
            <dl className="space-y-6 text-sm">
              <div>
                <dt className="eyebrow mb-1.5">Role</dt>
                <dd className="text-ink">{project.role}</dd>
              </div>
              {project.client ? (
                <div>
                  <dt className="eyebrow mb-1.5">Client</dt>
                  <dd className="text-ink">{project.client}</dd>
                </div>
              ) : null}
              <div>
                <dt className="eyebrow mb-2">Scope</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </dd>
              </div>
              {project.link ? (
                <div>
                  <dt className="sr-only">Live site</dt>
                  <dd>
                    <Button href={project.link} variant="ghost">
                      Visit live site
                      <ArrowUpRight size={14} aria-hidden />
                    </Button>
                  </dd>
                </div>
              ) : null}
            </dl>
          </Reveal>

          <div className="md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
            {sections.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05} className="border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 className="mb-4 font-serif text-2xl md:text-3xl">{s.label}</h2>
                <p className="text-lg leading-relaxed text-ink-2">{s.body}</p>
              </Reveal>
            ))}

            {project.body.highlights?.length ? (
              <Reveal className="mt-4 rounded-lg border border-line bg-paper-2/60 p-6 md:p-8">
                <p className="eyebrow mb-4">Technical highlights</p>
                <ul className="grid gap-4 sm:grid-cols-3">
                  {project.body.highlights.map((h) => (
                    <li key={h} className="font-serif text-lg leading-snug text-ink">
                      {h}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>

      <nav aria-label="More projects" className="container-x mt-24 grid gap-px border-t border-line pt-8 sm:grid-cols-2">
        <Link href={`/work/${prev.slug}`} className="group flex flex-col gap-1 py-4 sm:pr-8">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-3">
            <ArrowLeft size={12} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            Previous
          </span>
          <span className="font-serif text-2xl transition-colors group-hover:text-accent">{prev.title}</span>
        </Link>
        <Link href={`/work/${next.slug}`} className="group flex flex-col gap-1 py-4 sm:items-end sm:border-l sm:border-line sm:pl-8 sm:text-right">
          <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-3">
            Next
            <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </span>
          <span className="font-serif text-2xl transition-colors group-hover:text-accent">{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
