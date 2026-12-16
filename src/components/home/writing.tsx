import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "@/components/site/post-card";

export async function Writing() {
  const posts = (await getAllPosts()).slice(0, 3);
  if (!posts.length) return null;

  return (
    <section className="section" aria-labelledby="writing-title">
      <div className="wrap">
        <div className="section-head split">
          <h2 id="writing-title" className="h2 rv">
            Writing
          </h2>
          <p className="lead rv">Control tuning, board layout and test rigs, explained from the bench.</p>
        </div>
        <ul className="posts">
          {posts.map((p, i) => (
            <li key={p.slug} className="rv" style={{ ["--i" as string]: i }}>
              <PostCard post={p} headingLevel="h3" />
            </li>
          ))}
        </ul>
        <p className="more">
          <Link href="/blog/" className="btn btn-quiet">
            All writing
          </Link>
        </p>
      </div>
    </section>
  );
}
