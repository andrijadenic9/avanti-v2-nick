"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";
import { mainNav } from "@/config/site";

/** Returns the nav href that owns the current path (exact or nested match). */
export function useActiveNavHref(): string | null {
  const pathname = usePathname();
  return (
    mainNav.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`))
      ?.href ?? null
  );
}

/**
 * Desktop primary links. A single shared-layout pill glides to whichever link
 * is hovered/focused and settles back on the active page when the pointer leaves.
 */
export function NavLinks() {
  const active = useActiveNavHref();
  const [hovered, setHovered] = useState<string | null>(null);
  const highlighted = hovered ?? active;

  return (
    <ul className="flex items-center gap-0.5" onPointerLeave={() => setHovered(null)}>
      {mainNav.map((item) => {
        const isActive = item.href === active;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onPointerEnter={() => setHovered(item.href)}
              onFocus={() => setHovered(item.href)}
              onBlur={() => setHovered(null)}
              className={cn(
                "relative isolate inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-300",
                isActive || hovered === item.href ? "text-fg" : "text-fg-2",
              )}
            >
              {highlighted === item.href ? (
                <motion.span
                  layoutId="nav-pill"
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rounded-full bg-fg/6 ring-1 ring-line"
                  transition={springs.snappy}
                />
              ) : null}
              {item.label}
              {isActive ? (
                <motion.span
                  layoutId="nav-active-dot"
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 mx-auto size-1 rounded-full bg-brand"
                  transition={springs.snappy}
                />
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
