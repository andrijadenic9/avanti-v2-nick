"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { durations, ease, fadeUp, staggerChildren, staggers, viewportOnce } from "@/lib/motion";

const tags = {
  div: motion.div,
  p: motion.p,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
  span: motion.span,
  dl: motion.dl,
} as const;

type Tag = keyof typeof tags;

type FadeInProps = {
  children: ReactNode;
  as?: Tag;
  /** Seconds. */
  delay?: number;
  /** Rise distance in px. */
  y?: number;
  className?: string;
};

/** Fades and rises into place the first time it scrolls into view. */
export function FadeIn({ children, as = "div", delay = 0, y = 24, className }: FadeInProps) {
  const Component = tags[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: durations.slow, ease: ease.outExpo, delay }}
    >
      {children}
    </Component>
  );
}

type StaggerProps = {
  children: ReactNode;
  as?: Tag;
  /** Seconds between children. */
  each?: number;
  delay?: number;
  className?: string;
};

/** Parent that cascades its <StaggerItem/> children into view in sequence. */
export function Stagger({
  children,
  as = "div",
  each = staggers.base,
  delay = 0,
  className,
}: StaggerProps) {
  const Component = tags[as];
  return (
    <Component
      className={className}
      variants={staggerChildren(each, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  as?: Tag;
  variants?: Variants;
  className?: string;
};

export function StaggerItem({
  children,
  as = "div",
  variants = fadeUp,
  className,
}: StaggerItemProps) {
  const Component = tags[as];
  return (
    <Component className={className} variants={variants}>
      {children}
    </Component>
  );
}
