"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useSectionNav } from "@/hooks/use-section-nav";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";

export type LegalTocItem = {
  readonly id: string;
  readonly label: string;
  /** Display number, e.g. "01". */
  readonly number: string;
};

/**
 * Sticky "On this page" list for long legal documents. A thin brand marker
 * glides along the rail to the section being read. Jumps use the same
 * mid-scroll-safe logic as the page sub-navigation (`useSectionNav`).
 *
 * On short screens the list can be taller than the space it has. Then it
 * scrolls on its own: the wheel scrolls the list rather than the page
 * (`data-lenis-prevent`, only while it overflows), and the list keeps the
 * active item in view.
 */
export function LegalToc({ items }: { items: readonly LegalTocItem[] }) {
  // Legal sections are short: cap the spy line so the next one doesn't steal the highlight.
  const { active, jumpTo } = useSectionNav(
    items.map((item) => item.id),
    { maxSpyLine: 220 },
  );
  const navRef = useRef<HTMLElement>(null);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new ResizeObserver(() =>
      setOverflowing(nav.scrollHeight > nav.clientHeight + 1),
    );
    observer.observe(nav); // its available height (viewport)
    const list = nav.querySelector("ol");
    if (list) observer.observe(list); // its content height (wrapping labels)
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav || !active || nav.scrollHeight <= nav.clientHeight + 1) return;
    const link = nav.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (!link) return;
    nav.scrollTo({
      top: link.offsetTop - (nav.clientHeight - link.offsetHeight) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <nav
      ref={navRef}
      aria-label="On this page"
      data-lenis-prevent={overflowing || undefined}
      className="sticky top-28 max-h-[calc(100svh-8rem)] scrollbar-none overflow-y-auto overscroll-y-contain pb-6"
    >
      <p className="font-mono text-eyebrow text-fg-muted uppercase">On this page</p>
      <ol className="mt-5 border-l border-line">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => jumpTo(event, item.id)}
                className={cn(
                  "relative flex gap-3 py-1.5 pl-5 text-[0.8125rem] leading-5 transition-colors duration-300",
                  isActive ? "text-fg" : "text-fg-muted hover:text-fg-2",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="legal-toc-marker"
                    transition={springs.snappy}
                    aria-hidden="true"
                    className="absolute inset-y-1 -left-px w-0.5 rounded-full bg-brand"
                  />
                ) : null}
                <span
                  className={cn(
                    "w-5 shrink-0 font-mono text-[0.6875rem] tabular-nums transition-colors duration-300",
                    isActive && "text-brand-ink",
                  )}
                >
                  {item.number}
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
