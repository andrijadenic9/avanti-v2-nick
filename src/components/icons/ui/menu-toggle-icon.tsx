"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";

/** Two-line menu glyph that springs into an X when `open`. */
export function MenuToggleIcon({ open, className }: { open: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={cn("overflow-visible", className)}
    >
      <motion.line
        x1={4}
        x2={20}
        y1={8.5}
        y2={8.5}
        initial={false}
        animate={open ? { y: 3.5, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={springs.snappy}
      />
      <motion.line
        x1={4}
        x2={20}
        y1={15.5}
        y2={15.5}
        initial={false}
        animate={open ? { y: -3.5, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={springs.snappy}
      />
    </svg>
  );
}
