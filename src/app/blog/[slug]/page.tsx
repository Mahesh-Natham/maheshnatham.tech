import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/content/site";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { Reveal } from "@/components/motion/reveal";
import { Tag } from "@/components/ui/tag";
import { formatDate } from "@/lib/utils";

export const dynamicParams = false;

interface Params {
  slug: string;
}

/** Pre-render every post at build time. */
export async function generateStaticParams(): Promise<Params[]> {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: [site.name],
      images: [site.seo.ogImage],
      url: `${site.url}/blog/${post.slug}/`,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    url: `${site.url}/blog/${post.slug}/`,
  };

  return (
    <>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="container-x pb-24 pt-32 md:pb-32 md:pt-40">
        <Reveal as="header" className="mx-auto max-w-3xl">
          <Link href="/blog/" className="group inline-flex items-center gap-2 text-sm text-ink-3 transition-colors hover:text-ink">
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
            Back to the blog
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-3">
            <time dateTime={post.date} className="text-sage">
              {formatDate(post.date)}
            </time>
            <span aria-hidden>&middot;</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="mt-5 text-4xl leading-[1.05] md:text-6xl">{post.title}</h1>
          {post.summary ? <p className="mt-6 font-serif text-xl leading-relaxed text-ink-2 md:text-2xl">{post.summary}</p> : null}

          {post.tags.length ? (
            <div className="mt-8 flex flex-wrap gap-1.5">
              {post.tags.map((t) => (
                <Tag key={t} tone="sage">
                  {t}
                </Tag>
              ))}
            </div>
          ) : null}
        </Reveal>

        <Reveal delay={0.1} className="prose mx-auto mt-16 max-w-3xl">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [rehypeSlug, rehypeKatex] } }}
          />
        </Reveal>

        <footer className="mx-auto mt-20 max-w-3xl border-t border-line pt-8">
          {post.linkedinUrl ? (
            <a href={post.linkedinUrl} className="link-draw mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              View the original LinkedIn post <ArrowUpRight size={14} aria-hidden />
            </a>
          ) : null}
          <p className="text-sm text-ink-3">
            Written by <span className="text-ink">{site.name}</span>. Thoughts or corrections?{" "}
            <a href={`mailto:${site.email}`} className="link-draw text-ink">
              Send a note
            </a>
            .
          </p>
        </footer>
      </article>
    </>
  );
}
