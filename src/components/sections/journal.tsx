import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { SectionHeading } from "@/components/ui/section-heading";
import { PostRow } from "@/components/ui/post-row";
import { Button } from "@/components/ui/button";

/** Latest three posts on the home page. Async server component. */
export async function Journal() {
  const posts = (await getAllPosts()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="journal" aria-labelledby="journal-title" className="scroll-mt-24 border-t border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Blog"
          title="Engineering notes and updates."
          description="Professional posts on power electronics, embedded development and what I’m learning about using AI in engineering."
          action={
            <Button href="/blog/" variant="ghost">
              All posts
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Button>
          }
        />

        <ul className="border-b border-line">
          {posts.map((post, i) => (
            <PostRow key={post.slug} post={post} delay={i * 0.08} />
          ))}
        </ul>
      </div>
    </section>
  );
}
