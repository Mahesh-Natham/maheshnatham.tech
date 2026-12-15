import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { site } from "@/content/site";
import { getProject, projectCategories, projects } from "@/content/projects";
import { SystemDiagram } from "@/components/ui/system-diagram";
import { Tag } from "@/components/ui/tag";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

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

  const leadImage = project.media?.find((media) => media.kind === "image" && media.src === project.cover);
  const remainingMedia = project.media?.filter((media) => media !== leadImage);

  const category = projectCategories.find((entry) => entry.id === project.category)!;
  const sections = [
    { label: "Challenge", body: project.body.challenge },
    { label: "Approach", body: project.body.approach },
    { label: "Outcome", body: project.body.outcome },
  ];

  return (
    <article className="pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="container-x">
        <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-sm text-ink-3">
          <Link href="/" className="hover:text-ink">Home</Link>
          <ChevronRight size={13} aria-hidden />
          <Link href="/work/" className="hover:text-ink">Projects</Link>
          <ChevronRight size={13} aria-hidden />
          <Link href={`/work/#${category.id}`} className="rounded-md border border-line px-2 py-1 text-ink-2 hover:border-accent hover:text-accent">{category.title}</Link>
        </nav>

        <div className={leadImage?.kind === "image" ? "grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12" : ""}>
          <Reveal as="header">
            <p className="eyebrow text-accent">{[project.year, project.stage ?? project.validation].filter(Boolean).join(" · ")}</p>
            <h1 className="mt-4 max-w-4xl text-[clamp(2.35rem,5vw,4.2rem)] leading-[1.04]">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl">{project.summary}</p>
          </Reveal>

          {leadImage?.kind === "image" ? (
            <Reveal className="w-full max-w-lg lg:justify-self-end">
              <figure className="overflow-hidden rounded-xl border border-line bg-paper-2/60" data-project-lead>
                <a href={leadImage.src} className="flex min-h-36 items-center justify-center bg-paper/70 px-3 py-3 focus-visible:outline-2 focus-visible:outline-accent sm:px-4" aria-label={`Open image: ${leadImage.alt}`}>
                  <Image src={leadImage.src} alt={leadImage.alt} width={leadImage.width} height={leadImage.height} sizes="(min-width: 1024px) 512px, 100vw" className="block h-auto max-h-[17rem] w-full object-contain" />
                </a>
                <figcaption className="border-t border-line px-4 py-3 text-sm leading-relaxed text-ink-2">
                  <div className="mb-1 flex items-center justify-between gap-3">
                    <span className="eyebrow">{leadImage.evidence}</span>
                    <a href={leadImage.src} className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent hover:underline">
                      Open image <ArrowUpRight size={12} aria-hidden />
                    </a>
                  </div>
                  {leadImage.caption}
                </figcaption>
              </figure>
            </Reveal>
          ) : project.slug === "afe-converter" || project.slug === "bidirectional-grid-inverter" ? (
            <Reveal className="mt-8 max-w-lg">
              <SystemDiagram type={project.slug === "afe-converter" ? "afe" : "inverter"} />
            </Reveal>
          ) : null}
        </div>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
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
              {project.stage ? (
                <div>
                  <dt className="eyebrow mb-1.5">Status</dt>
                  <dd className="text-ink">{project.stage}</dd>
                </div>
              ) : null}
              {project.validation ? (
                <div>
                  <dt className="eyebrow mb-1.5">Validation</dt>
                  <dd className="text-ink">{project.validation}</dd>
                </div>
              ) : null}
              {project.resources?.length ? (
                <div>
                  <dt className="eyebrow mb-2">Resources</dt>
                  <dd className="flex flex-col items-start gap-2">
                    {project.resources.map(({ href, label }) => (
                      <Button key={href} href={href} variant="ghost" className="text-left">
                        {label}
                        <ArrowUpRight size={14} aria-hidden />
                      </Button>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>
          </Reveal>

          <div className="md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-6">
            {sections.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05} className="border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 className="mb-4 text-2xl md:text-3xl">{s.label}</h2>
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

      {remainingMedia?.length ? (
        <section id="evidence" aria-labelledby="project-evidence" className="container-x mt-14 scroll-mt-24">
          <h2 id="project-evidence" className="mb-6 text-3xl">Technical figures</h2>
          <div className={remainingMedia.length > 1 ? "grid max-w-4xl gap-4 sm:grid-cols-2" : "grid max-w-xl gap-4"}>
            {remainingMedia.map((media) => (
              <figure key={media.src} className="overflow-hidden rounded-lg border border-line bg-paper-2/60">
                {media.kind === "image" ? (
                  <a href={media.src} className="flex h-44 items-center justify-center bg-paper/75 p-3 focus-visible:outline-2 focus-visible:outline-accent sm:h-48" aria-label={`Open image: ${media.alt}`}>
                    <Image
                      src={media.src}
                      alt={media.alt}
                      width={media.width}
                      height={media.height}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="block h-full w-full object-contain"
                    />
                  </a>
                ) : (
                  <video aria-label={media.title} className="w-full bg-black" controls playsInline preload="none" poster={media.poster}>
                    <source src={media.src} type="video/mp4" />
                    {media.captions && <track kind="captions" src={media.captions} srcLang="en" label="English" default />}
                  </video>
                )}
                <figcaption className="border-t border-line p-4 text-sm leading-relaxed text-ink-2">
                  <div className="mb-1 flex items-center justify-between gap-3">
                    <span className="eyebrow">{media.evidence}</span>
                    {media.kind === "image" ? <a href={media.src} className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent hover:underline">Open image <ArrowUpRight size={12} aria-hidden /></a> : null}
                  </div>
                  {media.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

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
