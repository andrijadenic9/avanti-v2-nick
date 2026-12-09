"use client";

import { useLenis } from "lenis/react";
import { ArrowUpIcon } from "@/components/icons/ui/glyphs";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";

export function BackToTop() {
  const lenis = useLenis();
  const reduceMotion = usePrefersReducedMotion();

  function scrollToTop() {
    if (lenis) lenis.scrollTo(0, { duration: 1.4, immediate: reduceMotion });
    else window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="group cursor-pointer inline-flex items-center gap-1.5 text-fg-2 transition-colors duration-300 hover:text-fg"
    >
      Back to top
      <ArrowUpIcon
        size={14}
        className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5"
      />
    </button>
  );
}
