import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know about our custom theme scales, otherwise e.g.
 * `text-hero` (a font size) would be mistaken for a text *color* and dropped
 * when merged with `text-ink`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["hero", "title", "headline", "lead", "body"],
      radius: ["card", "media"],
      container: ["wide", "narrow", "prose"],
      ease: ["apple"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
