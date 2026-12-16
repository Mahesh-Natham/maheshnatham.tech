import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export function PostCard({ post, headingLevel = "h3" }: { post: PostMeta; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link href={`/blog/${post.slug}/`} className="post">
      <Heading className="post-title">{post.title}</Heading>
      {post.summary ? <p>{post.summary}</p> : null}
      <p className="tiny">
        <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readingTime}
      </p>
    </Link>
  );
}
