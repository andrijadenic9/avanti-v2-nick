"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { usePointerVars } from "@/hooks/use-pointer-vars";

type SpotlightCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: ReactNode;
  /** Diameter of the cursor glow in px. */
  size?: number;
};

/**
 * Glass card with a cursor-following radial border glow (plus a white sheen
 * when Glass is ON). The pointer position is written to CSS variables
 * (rAF-batched, see usePointerVars) — zero React re-renders.
 * Hovering also propagates the `active` variant, so child icons using
 * `trigger="parent"` animate when the card is hovered.
 */
export function SpotlightCard({
  children,
  size = 360,
  className,
  style,
  ...rest
}: SpotlightCardProps) {
  const pointer = usePointerVars<HTMLDivElement>();

  return (
    <motion.div
      initial={false}
      animate="rest"
      whileHover="active"
      {...pointer}
      className={cn("spotlight glass rounded-card", className)}
      style={{ ...cssVars({ "--spotlight-size": `${size}px` }), ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
