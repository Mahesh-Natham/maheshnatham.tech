/**
 * Blog content loader.
 *
 * Posts are MDX files in /content/blog. Each file needs frontmatter:
 *
 *   ---
 *   title: "Post title"
 *   date: "2024-03-12"          # ISO date
 *   summary: "One or two sentences shown in the list."
 *   tags: ["design", "process"] # optional
 *   draft: false                # optional; drafts are hidden in production
 *   ---
 *
 * This module runs on the server only (uses `fs`). Import it from Server
 * Components, route handlers, or `generateStaticParams`.
 */
import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingTime: string;
}

export interface Post extends PostMeta {
  content: string;
}

interface Frontmatter {
  title?: string;
  date?: string;
  summary?: string;
  tags?: string[];
  draft?: boolean;
}

function isVisible(post: PostMeta) {
  return process.env.NODE_ENV !== "production" || !post.draft;
}

async function readPostFile(filename: string): Promise<Post> {
  const slug = filename.replace(/\.mdx?$/, "");
  const raw = await fs.readFile(path.join(BLOG_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const fm = data as Frontmatter;

  if (!fm.title || !fm.date) {
    throw new Error(`Blog post "${filename}" is missing required frontmatter (title, date).`);
  }

  return {
    slug,
    title: fm.title,
    date: fm.date,
    summary: fm.summary ?? "",
    tags: fm.tags ?? [],
    draft: fm.draft ?? false,
    readingTime: readingTime(content).text,
    content,
  };
}

/** All visible posts, newest first. Returns [] if the directory is missing. */
export async function getAllPosts(): Promise<PostMeta[]> {
  let files: string[];
  try {
    files = (await fs.readdir(BLOG_DIR)).filter((f) => /\.mdx?$/.test(f));
  } catch {
    return [];
  }

  const posts = await Promise.all(files.map(readPostFile));
  return posts
    .filter(isVisible)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
    .map((post) => {
      const { content: _content, ...meta } = post;
      void _content;
      return meta;
    });
}

/** A single post by slug, or null if it does not exist / is hidden. */
export async function getPost(slug: string): Promise<Post | null> {
  // Guard against path traversal from user-controlled slugs.
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;

  for (const ext of ["mdx", "md"]) {
    try {
      const post = await readPostFile(`${slug}.${ext}`);
      return isVisible(post) ? post : null;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") continue;
      throw err;
    }
  }
  return null;
}
