"use client";

import { useCallback, type ComponentPropsWithoutRef } from "react";

/**
 * One-shot in-view flag for CSS-driven art: renders `data-reveal="inView"`
 * and sets `data-inview` the first time the element scrolls into view.
 * Entrance classes inside (`anim-draw`, `anim-pop`, `anim-fade`, `anim-lift`)
 * stay paused until then (see globals.css). Server components can be children.
 */
export function useInViewAttr<T extends Element>(rootMargin = "0px 0px -12% 0px") {
  return useCallback(
    (node: T | null) => {
      if (!node) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          node.setAttribute("data-inview", "");
          observer.disconnect();
        },
        { rootMargin },
      );
      observer.observe(node);
      return () => observer.disconnect();
    },
    [rootMargin],
  );
}

export function InView({ rootMargin, ...rest }: ComponentPropsWithoutRef<"div"> & { rootMargin?: string }) {
  const ref = useInViewAttr<HTMLDivElement>(rootMargin);
  return <div ref={ref} data-reveal="inView" {...rest} />;
}
