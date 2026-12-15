import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { Tag } from "@/components/ui/tag";
import { Reveal } from "@/components/motion/reveal";
import { formatDate } from "@/lib/utils";

/**
 * A single row in the journal list. Index-style layout: date on the left,
 * title and summary in the middle, reading time on the right.
 */
export function PostRow({ post, delay = 0 }: { post: PostMeta; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className="list-none border-t border-line first:border-t-0">
      <Link
        href={`/blog/${post.slug}`}
        className="group -mx-2 grid gap-3 rounded-xl px-4 py-7 transition-colors hover:bg-paper-2/70 md:-mx-4 md:grid-cols-12 md:items-baseline md:gap-8 md:px-6"
      >
        <time dateTime={post.date} className="font-mono text-xs text-sage tabular-nums md:col-span-2">
          {formatDate(post.date)}
        </time>
        <div className="md:col-span-8">
          <h3 className="font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-accent md:text-3xl">
            {post.title}
          </h3>
          {post.summary ? <p className="mt-2 max-w-2xl text-ink-2">{post.summary}</p> : null}
          {post.tags.length ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((t) => (
                <Tag key={t} tone="sage">
                  {t}
                </Tag>
              ))}
            </div>
          ) : null}
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-ink-3 md:col-span-2 md:justify-end">
          <span>{post.readingTime}</span>
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </div>
      </Link>
    </Reveal>
  );
}
