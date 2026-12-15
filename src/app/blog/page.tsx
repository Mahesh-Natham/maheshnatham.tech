import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "@/components/site/post-card";

export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/blog/" },
  description: "Posts by Durga Mahesh Natham on power electronics, control, embedded systems, bench testing and using AI in engineering work.",
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <div className="frame pb-28 pt-32 md:pb-40 md:pt-44">
      <header className="enter max-w-4xl">
        <p className="readout flex items-center gap-3 text-fg-3">
          <span className="text-volt">Writing</span>
          <span className="h-px w-8 bg-rule-2" />
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
        <h1 className="mt-6 text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.05em]">
          Notes from the bench<span className="text-volt">.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-relaxed text-fg-2">
          Control tuning, board layout and test rigs, explained the way I wish they had been explained to me. Posts that started on LinkedIn link back to the original.
        </p>
      </header>

      {posts.length ? (
        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} headingLevel="h2" />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-fg-2">The first post is on its way.</p>
      )}
    </div>
  );
}
