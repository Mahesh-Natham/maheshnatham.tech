"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";

/** All client-side context providers, composed once. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionProvider>{children}</MotionProvider>
    </ThemeProvider>
  );
}
