import Link from "next/link";
import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

/** Elements used when rendering MDX posts from content/blog. */
export const mdxComponents = {
  a: ({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) => {
    if (/^https?:\/\//.test(href)) {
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
    <Image src={typeof src === "string" ? src : ""} alt={alt} width={1200} height={750} style={{ width: "100%", height: "auto" }} />
  ),
};
