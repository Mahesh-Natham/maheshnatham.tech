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

      <article>
        <header className="page-head">
          <div className="wrap-narrow">
            <Link href="/blog/" className="back">
              <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
              All writing
            </Link>
            <p className="small intro-in">
              <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readingTime}
            </p>
            <h1 className="display intro-in" style={{ ["--i" as string]: 1, marginTop: "var(--s3)" }}>
              {post.title}
            </h1>
            {post.summary ? (
              <p className="lead intro-in" style={{ ["--i" as string]: 2 }}>
                {post.summary}
              </p>
            ) : null}
            {post.tags.length ? (
              <ul className="tags intro-in" style={{ ["--i" as string]: 3, marginTop: "var(--s5)" }}>
                {post.tags.map((t) => (
                  <li key={t} className="pill">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </header>

        <div className="wrap-narrow" style={{ paddingBottom: "var(--section)" }}>
          <div className="article">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [rehypeSlug, rehypeKatex] } }}
            />
          </div>

          <footer className="post-foot">
            {post.linkedinUrl ? (
              <a href={post.linkedinUrl} className="link" target="_blank" rel="noopener noreferrer">
                Original post on LinkedIn <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
              </a>
            ) : null}
            <p className="small">
              Spotted a mistake or want to compare notes?{" "}
              <a href={`mailto:${site.email}`} className="link">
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
