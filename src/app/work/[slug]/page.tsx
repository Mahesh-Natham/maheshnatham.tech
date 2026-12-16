import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { getProject, projects } from "@/content/projects";
import { categoryLabel } from "@/lib/catalogue";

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
  const images = project.media?.filter((m) => m.kind === "image") ?? [];
  const lead = images.find((m) => m.src === project.cover) ?? images[0];
  const gallery = project.media?.filter((m) => m !== lead) ?? [];

  const specs = [
    { label: "Role", value: project.role },
    { label: "With", value: project.client },
    { label: "When", value: project.year },
    { label: "Status", value: project.stage ?? project.validation },
  ].filter((s): s is { label: string; value: string } => Boolean(s.value));

  const story = [
    { id: "problem", label: "The problem", body: project.body.challenge },
    { id: "build", label: "The build", body: project.body.approach },
    { id: "result", label: "The result", body: project.body.outcome },
  ];

  return (
    <article>
      <header className="page-head">
        <div className="wrap">
          <Link href="/work/" className="back">
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
            All projects
          </Link>
          <p className="small intro-in">{categoryLabel[project.category]}</p>
          <h1 className="display intro-in" style={{ ["--i" as string]: 1, marginTop: "var(--s3)" }}>
            {project.title}
          </h1>
          <p className="lead intro-in" style={{ ["--i" as string]: 2, maxWidth: "52ch" }}>
            {project.summary}
          </p>
          <dl className="specs intro-in" style={{ ["--i" as string]: 3 }}>
            {specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <figure className="wrap intro-in" style={{ ["--i" as string]: 4 }}>
        <div className="bezel">
          {lead && lead.kind === "image" ? (
            <div className={`bezel-core ${lead.src.endsWith(".svg") ? "light-stage" : ""}`}>
              <Image
                src={lead.src}
                alt={lead.alt}
                width={lead.width}
                height={lead.height}
                priority
                sizes="(min-width: 1240px) 1188px, 100vw"
                style={{ width: "100%", height: "auto", maxHeight: "44rem", objectFit: "contain" }}
              />
            </div>
          ) : (
            <div className="bezel-core ratio-16x10">
              <div className="ph">
                <div>
                  <strong>Photo to be added</strong>
                  <span>A real photo of this project goes here.</span>
                </div>
              </div>
            </div>
          )}
        </div>
        {lead ? (
          <figcaption className="caption">
            <b>{lead.evidence}.</b> {lead.caption}
          </figcaption>
        ) : null}
      </figure>

      <div className="wrap section case">
        <aside>
          <h2>Scope</h2>
          <ul className="tags">
            {project.tags.map((t) => (
              <li key={t} className="pill">
                {t}
              </li>
            ))}
          </ul>
          {project.resources?.length ? (
            <>
              <h2>Sources</h2>
              <ul className="sources">
                {project.resources.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noopener noreferrer">
                      {r.label}
                      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </aside>

        <div>
          {story.map((s) => (
            <section key={s.id} className="case-block rv" aria-labelledby={`story-${s.id}`}>
              <h2 id={`story-${s.id}`}>{s.label}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          {project.body.highlights?.length ? (
            <ul className="highlights rv">
              {project.body.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {gallery.length ? (
        <section className="wrap" aria-labelledby="gallery-title" style={{ paddingBottom: "var(--section)" }}>
          <h2 id="gallery-title" className="h3" style={{ marginBottom: "var(--s6)" }}>
            More from this project
          </h2>
          <ul className="gallery">
            {gallery.map((m) => (
              <li key={m.src} className="rv">
                <figure>
                  <div className="bezel">
                    {m.kind === "image" ? (
                      <div className={`bezel-core ratio-4x3 ${m.src.endsWith(".svg") ? "light-stage" : ""}`}>
                        <Image src={m.src} alt={m.alt} fill sizes="(min-width: 735px) 50vw, 100vw" className="contain" />
                      </div>
                    ) : (
                      <div className="bezel-core">
                        <video aria-label={m.title} controls playsInline preload="none" poster={m.poster} style={{ width: "100%" }}>
                          <source src={m.src} type="video/mp4" />
                          {m.captions ? <track kind="captions" src={m.captions} srcLang="en" label="English" default /> : null}
                        </video>
                      </div>
                    )}
                  </div>
                  <figcaption className="caption">
                    <b>{m.evidence}.</b> {m.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav aria-label="Other projects" className="wrap pager" style={{ paddingBottom: "var(--section)" }}>
        <Link href={`/work/${prev.slug}/`}>
          <span>Previous project</span>
          <strong>{prev.title}</strong>
        </Link>
        <Link href={`/work/${next.slug}/`}>
          <span>Next project</span>
          <strong>{next.title}</strong>
        </Link>
      </nav>
    </article>
  );
}
