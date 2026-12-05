import Link from "next/link";
import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

/**
 * Components available inside MDX posts. Extend this to add custom
 * elements (callouts, embeds) that authors can use in `content/blog`.
 *
 * Keys map to HTML tag names emitted by the MDX compiler.
 */
export const mdxComponents = {
  a: ({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) => {
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  },
  img: ({ src = "", alt = "" }: ComponentPropsWithoutRef<"img">) => (
    <Image src={typeof src === "string" ? src : ""} alt={alt} width={1200} height={750} className="h-auto w-full" />
  ),
};
