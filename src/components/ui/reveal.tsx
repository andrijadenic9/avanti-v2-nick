"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type ElementType } from "react";
import { cssVars } from "@/lib/css";

/* One IntersectionObserver for the whole page. Each element is revealed once
   (it gets `data-shown`) and then unobserved. The fade itself is pure CSS in
   globals.css, gated on html[data-js], and off for reduced motion. */
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries, self) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-shown", "");
        self.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  return observer;
}

type RevealProps<T extends ElementType> = {
  as?: T;
  /** Stagger siblings by a few tens of ms (keep it under ~200ms). */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Gentle fade with a 10px rise when the element first scrolls into view. */
export function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  style,
  ...rest
}: RevealProps<T>) {
  const ref = useRef<HTMLElement>(null);
  const Component: ElementType = as ?? "div";

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = getObserver();
    io.observe(node);
    return () => io.unobserve(node);
  }, []);

  return (
    <Component
      ref={ref}
      data-reveal=""
      style={delay ? { ...cssVars({ "--reveal-delay": `${delay}ms` }), ...style } : style}
      {...rest}
    />
  );
}
