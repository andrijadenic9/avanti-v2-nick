import type { Transition, Variants } from "motion/react";
import { ease, springs } from "@/lib/motion";
import type { IconMotion } from "./icon-base";

const LOOP_REPEAT_DELAY = 1.4;
const INSTANT: Transition = { duration: 0 };

/** Adapts a transition to the icon's mode: instant (reduced motion) or looping. */
export function iconTransition(m: IconMotion, transition: Transition): Transition {
  if (m.reduce) return INSTANT;
  if (m.loop) return { ...transition, repeat: Infinity, repeatDelay: LOOP_REPEAT_DELAY };
  return transition;
}

type Timing = { delay?: number; duration?: number };

/** Stroke draws on (pathLength 0 → 1). Replays from zero when `active`. */
export function draw(m: IconMotion, { delay = 0, duration = 0.8 }: Timing = {}): Variants {
  const timing: Transition = { duration, delay, ease: ease.outExpo };
  return {
    hidden: { pathLength: 0, opacity: 0 },
    rest: {
      pathLength: 1,
      opacity: 1,
      transition: m.reduce ? INSTANT : { ...timing, opacity: { duration: 0.01, delay } },
    },
    active: { pathLength: [0, 1], opacity: 1, transition: iconTransition(m, timing) },
  };
}

/** Node pops in with a spring; pulses when `active`. */
export function pop(m: IconMotion, { delay = 0, duration = 0.6 }: Timing = {}): Variants {
  return {
    hidden: { scale: 0, opacity: 0 },
    rest: { scale: 1, opacity: 1, transition: m.reduce ? INSTANT : { ...springs.bouncy, delay } },
    active: {
      scale: [1, 1.32, 1],
      opacity: 1,
      transition: iconTransition(m, { duration, delay, ease: ease.outExpo }),
    },
  };
}

/** Full rotation when `active` (rests at 360° so returning never spins back). */
export function spin(m: IconMotion, { delay = 0, duration = 1.2 }: Timing = {}): Variants {
  return {
    hidden: { rotate: 270, opacity: 0 },
    rest: {
      rotate: 360,
      opacity: 1,
      transition: m.reduce ? INSTANT : { duration: 0.9, delay, ease: ease.outExpo },
    },
    active: {
      rotate: [0, 360],
      opacity: 1,
      transition: iconTransition(m, { duration, delay, ease: ease.inOutQuart }),
    },
  };
}

/** Quarter-turn flip with spring settle (e.g. the "connected app" tile). */
export function flip(m: IconMotion, { delay = 0 }: Timing = {}): Variants {
  return {
    hidden: { rotate: -45, scale: 0, opacity: 0 },
    rest: {
      rotate: 0,
      scale: 1,
      opacity: 1,
      transition: m.reduce ? INSTANT : { ...springs.bouncy, delay },
    },
    active: {
      rotate: [0, 90],
      scale: [1, 0.82, 1],
      opacity: 1,
      transition: iconTransition(m, { duration: 0.7, delay, ease: ease.outExpo }),
    },
  };
}
