import { PageTransition } from "@/components/motion/page-transition";

/**
 * `template.tsx` re-mounts on every navigation (unlike `layout.tsx`),
 * which is what lets the page transition run between routes.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
