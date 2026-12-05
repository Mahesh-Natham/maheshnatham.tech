"use client";

/**
 * Page transition wrapper. Rendered from `app/template.tsx` so it
 * re-mounts on every route change, giving a soft fade/rise between pages.
 * Kept deliberately short (0.4s) so navigation never feels slow.
 */
import { m } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_OUT }}
      className="flex-1 flex flex-col"
    >
      {children}
    </m.div>
  );
}
