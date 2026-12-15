import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "@/components/site/post-card";
import { SectionHead } from "./section-head";

export async function Writing() {
  const posts = (await getAllPosts()).slice(0, 3);
  if (!posts.length) return null;

  return (
    <section aria-labelledby="writing-title" className="frame pt-28 md:pt-40">
      <SectionHead
        index="06"
        label="Writing"
        titleId="writing-title"
        title={
          <>
            Notes from the bench, <span className="text-fg-3">written down so they stick.</span>
          </>
        }
        action={
          <Link href="/blog/" className="group readout inline-flex items-center gap-2 self-start rounded-full border border-rule-2 px-4 py-3 text-fg transition-colors hover:border-volt hover:text-volt md:self-end">
            All writing
            <ArrowRight size={14} className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
          </Link>
        }
      />
      <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
