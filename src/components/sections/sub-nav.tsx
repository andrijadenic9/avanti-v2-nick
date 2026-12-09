"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { useSectionNav } from "@/hooks/use-section-nav";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";

export type SubNavItem = {
  readonly id: string;
  readonly label: string;
  readonly icon?: ReactNode;
};

type SubNavProps = {
  items: readonly SubNavItem[];
  /** Accessible name of the navigation landmark. */
  label: string;
  className?: string;
};

/**
 * Sticky jump-navigation pills with scroll-spy. The active pill is a shared
 * `layoutId` highlight that glides between items; the bar slides up into
 * the navbar's place while the navbar is tucked away (`.follow-nav`).
 * Place it as a sibling *before* the sections it tracks, inside a common
 * wrapper, so it stays pinned for exactly that stretch of the page.
 * Spy and mid-scroll-safe jumps come from `useSectionNav`.
 */
export function SubNav({ items, label, className }: SubNavProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const { active, jumpTo } = useSectionNav(items.map((item) => item.id));

  // Keep the active pill visible in the horizontally scrolling bar (mobile).
  useEffect(() => {
    const list = listRef.current;
    if (!list || !active) return;
    const pill = list.querySelector<HTMLElement>(`[data-target="${active}"]`);
    if (!pill) return;
    const left = pill.offsetLeft - (list.clientWidth - pill.offsetWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label={label}
      className={cn("follow-nav sticky z-40 mx-auto w-fit max-w-full px-3", className)}
    >
      <ul
        ref={listRef}
        className="flex max-w-full scrollbar-none items-center gap-1 overflow-x-auto rounded-full glass p-1.5"
      >
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                data-target={item.id}
                aria-current={isActive ? "location" : undefined}
                onClick={(event) => jumpTo(event, item.id)}
                className={cn(
                  "relative isolate flex h-9 items-center gap-2 rounded-full px-3.5 text-[0.8125rem] font-medium whitespace-nowrap transition-colors duration-300",
                  isActive ? "text-on-brand" : "text-fg-2 hover:text-fg",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId={`subnav-pill-${label}`}
                    transition={springs.snappy}
                    className="absolute inset-0 -z-10 rounded-full bg-brand shadow-brand"
                  />
                ) : null}
                {item.icon ? <span className="relative -ml-0.5 flex">{item.icon}</span> : null}
                <span className="relative">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
