"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/use-media-query";

type MagneticProps = {
  children: ReactNode;
  /** Fraction of the cursor offset the element follows (0–1). */
  strength?: number;
  /** Extra hit area (px) around the child where the pull already applies. */
  field?: number;
  className?: string;
};

/**
 * Spring-based magnetic pull toward the cursor. The wrapper's padding extends
 * the "field" slightly beyond the child so the pull starts just before hover.
 * Disabled for touch/coarse pointers and reduced motion.
 */
export function Magnetic({ children, strength = 0.32, field = 12, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const reduceMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const x = useSpring(useMotionValue(0), springs.magnetic);
  const y = useSpring(useMotionValue(0), springs.magnetic);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!enabled || !node) return;
    const rect = node.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={{ x, y, margin: -field, padding: field }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}
