"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

/**
 * Client-side app providers.
 * `reducedMotion="user"` makes every Motion transform/layout animation honor
 * the OS "reduce motion" setting automatically.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>{children}</SmoothScroll>
      </MotionConfig>
    </ThemeProvider>
  );
}
