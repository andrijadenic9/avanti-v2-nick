import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know about our custom theme scales, otherwise e.g.
 * `text-display-xl` (a font size) would be mistaken for a text *color* and
 * dropped when merged with `text-fg`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-2xl",
        "display-xl",
        "display-lg",
        "display-md",
        "eyebrow",
        "headline-xl",
        "headline-lg",
        "headline-md",
      ],
      shadow: ["glass", "elevated", "brand", "glow"],
      "drop-shadow": ["logo"],
      ease: ["out-expo", "in-out-quart", "spring"],
      radius: ["card", "slot"],
      container: ["site"],
    },
    classGroups: {
      // `bg-hatch` is a background *image* (diagonal stripes), not a color, so
      // it must survive next to `bg-data-in` / `bg-brand` in the same cn().
      "bg-image": ["bg-hatch"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
