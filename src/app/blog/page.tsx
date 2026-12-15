import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PostRow } from "@/components/ui/post-row";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Engineering Blog",
  alternates: { canonical: "/blog/" },
  description: "Professional posts on power electronics, embedded systems, testing and learning to use AI in engineering.",
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <div className="container-x pb-24 pt-32 md:pb-32 md:pt-44">
      <Reveal as="header" className="mb-16 max-w-3xl md:mb-24">
        <p className="eyebrow mb-5">Blog</p>
        <h1 className="text-5xl leading-[1.02] md:text-7xl">Engineering Blog</h1>
        <p className="mt-6 text-lg text-ink-2">
          Practical notes on hardware, control, bench testing and what I’m learning about AI in engineering. When a post also appears on LinkedIn, I’ll link to the original.
        </p>
      </Reveal>

      {posts.length > 0 ? (
        <ul className="card overflow-hidden px-2 md:px-4">
          {posts.map((post, i) => (
            <PostRow key={post.slug} post={post} delay={Math.min(i, 4) * 0.06} />
          ))}
        </ul>
      ) : (
        <p className="border-t border-line pt-8 text-ink-3">
          No posts yet.
        </p>
      )}
    </div>
  );
}
