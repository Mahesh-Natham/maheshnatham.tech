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
import { ProgressBar } from "@/components/site/progress-bar";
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
      <ProgressBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="frame pb-28 pt-28 md:pb-40 md:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link href="/blog/" className="group readout inline-flex items-center gap-2 text-fg-3 transition-colors hover:text-fg">
            <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-1" aria-hidden />
            All writing
          </Link>

          <header className="enter mt-12">
            <p className="readout flex flex-wrap items-center gap-x-3 gap-y-2 text-fg-3">
              <time dateTime={post.date} className="text-volt">
                {formatDate(post.date)}
              </time>
              <span>{post.readingTime}</span>
            </p>
            <h1 className="mt-6 text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1] tracking-[-0.045em]">{post.title}</h1>
            {post.summary ? <p className="mt-7 text-xl leading-relaxed text-fg-2">{post.summary}</p> : null}
            {post.tags.length ? (
              <ul className="mt-8 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <li key={t} className="readout rounded-md border border-rule-2 px-2 py-1 text-fg-3">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </header>

          <div className="article mt-14 border-t border-rule pt-10">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [rehypeSlug, rehypeKatex] } }}
            />
          </div>

          <footer className="mt-20 rounded-[1.25rem] border border-rule bg-panel p-7">
            {post.linkedinUrl ? (
              <a href={post.linkedinUrl} className="readout mb-5 inline-flex items-center gap-2 text-volt">
                Original post on LinkedIn <ArrowUpRight size={14} aria-hidden />
              </a>
            ) : null}
            <p className="text-fg-2">
              Spotted a mistake or want to compare notes?{" "}
              <a href={`mailto:${site.email}`} className="text-fg underline decoration-volt underline-offset-4">
                Write to {site.shortName.split(" ")[0]}
              </a>
              .
            </p>
          </footer>
        </div>
      </article>
    </>
  );
}
