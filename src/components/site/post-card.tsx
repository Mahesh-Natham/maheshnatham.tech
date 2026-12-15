import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

/** A post as a panel, used on the home page and the writing index. */
export function PostCard({ post, headingLevel = "h3" }: { post: PostMeta; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link href={`/blog/${post.slug}/`} data-spot className="tile group on-view flex h-full flex-col p-7">
      <div className="relative z-10 flex items-center justify-between gap-4">
        <p className="readout text-fg-3">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="mx-2">·</span>
          {post.readingTime}
        </p>
        <ArrowUpRight size={18} className="text-fg-3 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" aria-hidden />
      </div>
      <Heading className="relative z-10 mt-12 text-2xl leading-tight transition-colors group-hover:text-volt-2">{post.title}</Heading>
      <p className="relative z-10 mt-4 flex-1 leading-relaxed text-fg-2">{post.summary}</p>
      {post.tags.length ? (
        <ul className="relative z-10 mt-6 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <li key={t} className="readout rounded-md border border-rule-2 px-2 py-1 text-fg-3">
              {t}
            </li>
          ))}
        </ul>
      ) : null}
    </Link>
  );
}
