import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PostRow } from "@/components/ui/post-row";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Engineering journal",
  alternates: { canonical: "/blog/" },
  description: "Essays and notes on design, engineering and process.",
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <div className="container-x pb-24 pt-32 md:pb-32 md:pt-44">
      <Reveal as="header" className="mb-16 max-w-3xl md:mb-24">
        <p className="eyebrow mb-5">Journal</p>
        <h1 className="text-5xl leading-[1.02] md:text-7xl">Notes from the electronics bench.</h1>
        <p className="mt-6 text-lg text-ink-2">
          {posts.length} {posts.length === 1 ? "post" : "posts"}. Practical notes on converter design, control and validation.
        </p>
      </Reveal>

      {posts.length > 0 ? (
        <ul className="border-b border-line">
          {posts.map((post, i) => (
            <PostRow key={post.slug} post={post} delay={Math.min(i, 4) * 0.06} />
          ))}
        </ul>
      ) : (
        <p className="border-t border-line pt-8 text-ink-3">
          Nothing here yet. Add an <code>.mdx</code> file to <code>content/blog</code> to publish your first post.
        </p>
      )}
    </div>
  );
}
