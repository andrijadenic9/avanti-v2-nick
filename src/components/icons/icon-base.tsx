"use client";

import { useId, type ReactNode } from "react";
import { motion, useReducedMotion, type SVGMotionProps } from "motion/react";
import { cn } from "@/lib/cn";
import { viewportOnce } from "@/lib/motion";

/**
 * How an animated icon is triggered:
 * - `hover`  — complete at rest, replays its animation while hovered.
 * - `inView` — draws itself once when scrolled into view.
 * - `loop`   — plays continuously (status indicators, live pulses).
 * - `static` — always rendered in its final pose.
 * - `parent` — inherits variants from a parent motion element, e.g. a
 *              <SpotlightCard/> or a link with `whileHover="active"`.
 */
export type IconTrigger = "hover" | "inView" | "loop" | "static" | "parent";

/** Passed to every glyph so its variants can honor loop & reduced motion. */
export type IconMotion = { readonly loop: boolean; readonly reduce: boolean };

export type IconProps = Omit<
  SVGMotionProps<SVGSVGElement>,
  "children" | "initial" | "animate" | "whileHover" | "whileInView" | "viewport"
> & {
  size?: number | string;
  /** Accessible label. Omit for decorative icons (rendered aria-hidden). */
  title?: string;
  trigger?: IconTrigger;
};

type IconBaseProps = IconProps & {
  children: (motionConfig: IconMotion) => ReactNode;
};

type TriggerProps = Pick<
  SVGMotionProps<SVGSVGElement>,
  "initial" | "animate" | "whileHover" | "whileInView" | "viewport"
>;

function triggerProps(trigger: IconTrigger, reduce: boolean): TriggerProps {
  switch (trigger) {
    case "hover":
      return { initial: false, animate: "rest", whileHover: reduce ? undefined : "active" };
    case "inView":
      return { initial: "hidden", whileInView: "rest", viewport: viewportOnce };
    case "loop":
      return { initial: false, animate: reduce ? "rest" : "active" };
    case "static":
      return { initial: false, animate: "rest" };
    case "parent":
      return {};
  }
}

/**
 * Shared primitive for every bespoke animated icon: 24px grid, 1.5 stroke,
 * `currentColor`, round caps. Glyph variants use the labels
 * `hidden` → `rest` → `active` (see `icon-variants.ts`).
 */
export function IconBase({
  size = 24,
  title,
  trigger = "hover",
  strokeWidth = 1.5,
  viewBox = "0 0 24 24",
  className,
  children,
  ...rest
}: IconBaseProps) {
  const reduce = useReducedMotion() ?? false;
  const titleId = useId();
  const motionConfig: IconMotion = { loop: trigger === "loop" && !reduce, reduce };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-labelledby={title ? titleId : undefined}
      className={cn("shrink-0 overflow-visible", className)}
      {...triggerProps(trigger, reduce)}
      {...rest}
    >
      {title ? <title id={titleId}>{title}</title> : null}
      {children(motionConfig)}
    </motion.svg>
  );
}
