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
    <>
      <header className="page-head">
        <div className="wrap">
          <h1 className="display intro-in">Writing</h1>
          <p className="lead intro-in" style={{ ["--i" as string]: 1 }}>
            Control tuning, board layout and test rigs, explained the way I wish they had been explained to me. Posts that started on LinkedIn link back to the original.
          </p>
        </div>
      </header>
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        {posts.length ? (
          <ul className="posts">
            {posts.map((post, i) => (
              <li key={post.slug} className="rv" style={{ ["--i" as string]: i % 3 }}>
                <PostCard post={post} headingLevel="h2" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="lead">The first post is on its way.</p>
        )}
      </div>
    </>
  );
}
