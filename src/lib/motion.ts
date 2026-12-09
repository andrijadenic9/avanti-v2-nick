/**
 * Motion design tokens — the single vocabulary every animation draws from.
 * CSS counterparts live in `src/styles/globals.css` (`--ease-*`).
 */
import { stagger, type Transition, type Variants } from "motion/react";

export const ease = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuart: [0.25, 1, 0.5, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
  inOutSine: [0.37, 0, 0.63, 1],
} as const;

export const springs = {
  /** UI feedback: nav pill, toggles, tabs. */
  snappy: { type: "spring", stiffness: 520, damping: 40, mass: 0.8 },
  /** Larger surfaces: sheets, cards, layout morphs. */
  soft: { type: "spring", stiffness: 170, damping: 26, mass: 1 },
  /** Cursor-following magnetic elements. */
  magnetic: { type: "spring", stiffness: 240, damping: 18, mass: 0.45 },
  /** Playful pops: badges, nodes snapping into place. */
  bouncy: { type: "spring", stiffness: 420, damping: 18, mass: 0.7 },
} as const satisfies Record<string, Transition>;

export const durations = {
  fast: 0.2,
  base: 0.45,
  slow: 0.8,
  reveal: 1.1,
} as const;

export const staggers = {
  tight: 0.035,
  base: 0.07,
  loose: 0.12,
} as const;

/** Default viewport options for scroll-triggered reveals. */
export const viewportOnce = { once: true, margin: "0px 0px -12% 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: durations.slow, ease: ease.outExpo } },
};

/** Content rising out of an `overflow-hidden` mask — kinetic typography. */
export const maskReveal: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: durations.reveal, ease: ease.outExpo } },
};

/** Parent variants that cascade `hidden` → `visible` to children in sequence. */
export const staggerChildren = (each: number = staggers.base, startDelay = 0): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren: stagger(each, { startDelay }) } },
});
