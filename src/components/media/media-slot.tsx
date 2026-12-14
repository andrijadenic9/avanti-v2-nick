"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, viewportOnce } from "@/lib/motion";
import { mediaSlots, type MediaSlotId } from "@/config/media-slots";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { usePointerVars } from "@/hooks/use-pointer-vars";

/** One ratio everywhere ("16/10"), or per breakpoint ({ base: "4/5", md: "16/10" }). */
export type AspectRatio = string | { base: string; sm?: string; md?: string; lg?: string };

export type MediaSlotProps = {
  /** Registered slot id — see src/config/media-slots.ts. */
  id: MediaSlotId;
  /** CSS aspect-ratio, e.g. "16/10". Space is reserved up-front (no layout shift). */
  aspectRatio: AspectRatio;
  /** Real screenshot. Overrides the registry; omit to use it (or the fallback). */
  imageSrc?: string;
  /** Describes the visual: image alt text, or a screen-reader caption for the mockup. */
  alt: string;
  /** Rich, interactive code-built UI rendered when no screenshot is set. */
  fallbackComponent: ReactNode;
  /** Above-the-fold slots: preload the image and skip the reveal. */
  priority?: boolean;
  sizes?: string;
  /**
   * `glass` (default) for standalone showcases; `inset` when nested in a card;
   * `bare` for art-directed visuals that bring their own framing (no chrome,
   * overflow visible, no reveal/parallax — the screenshot is cropped top-left).
   */
  frame?: "glass" | "inset" | "bare";
  className?: string;
};

function aspectVars(ratio: AspectRatio) {
  const r = typeof ratio === "string" ? { base: ratio } : ratio;
  const sm = r.sm ?? r.base;
  const md = r.md ?? sm;
  const lg = r.lg ?? md;
  return cssVars({ "--ar": r.base, "--ar-sm": sm, "--ar-md": md, "--ar-lg": lg });
}

/** Parallax travel (in % of the slot height) across the viewport. */
const PARALLAX = 6;

/**
 * Every product visual on the site goes through this frame, so the owner can
 * keep the code-built mockups or drop in real screenshots later without
 * touching page code.
 *
 *  • screenshot → glass frame + clip/scale reveal + subtle scroll parallax
 *  • no screenshot (default) → the interactive `fallbackComponent`
 */
export function MediaSlot({
  id,
  aspectRatio,
  imageSrc,
  alt,
  fallbackComponent,
  priority = false,
  sizes = "(min-width: 1024px) 64vw, 100vw",
  frame = "glass",
  className,
}: MediaSlotProps) {
  const entry = mediaSlots[id];
  const src = imageSrc ?? entry.src;
  // Glass ON: a soft light follows the cursor across the frame (no-op otherwise).
  const pointer = usePointerVars<HTMLElement>();

  return (
    <figure
      {...(frame === "glass" ? pointer : {})}
      data-media-slot={id}
      data-replace-with={entry.path}
      className={cn(
        "group/slot relative isolate aspect-(--ar) w-full sm:aspect-(--ar-sm) md:aspect-(--ar-md) lg:aspect-(--ar-lg)",
        frame === "bare" ? "overflow-visible" : "overflow-hidden",
        frame === "glass" && "glass sheen rounded-slot",
        frame === "inset" && "rounded-2xl border border-line bg-page/50",
        className,
      )}
      style={aspectVars(aspectRatio)}
    >
      {src ? (
        frame === "bare" ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={priority}
            loading={priority ? "eager" : "lazy"}
            className="object-cover object-left-top"
          />
        ) : (
          <SlotImage src={src} alt={alt} sizes={sizes} priority={priority} />
        )
      ) : (
        <>
          <div className="absolute inset-0 tabular-nums">{fallbackComponent}</div>
          <figcaption className="sr-only">{alt}</figcaption>
          {/* Currently disabled */}
          {/* {process.env.NODE_ENV !== "production" ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-3 z-20 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-line bg-glass px-2.5 py-1 font-mono text-[0.6875rem] text-fg-muted opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/slot:opacity-100"
            >
              slot: {id} → {entry.path}
            </span>
          ) : null} */}
        </>
      )}

      {/* Inner highlight edge — sits above the content for a glassy rim */}
      {frame === "bare" ? null : (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] ring-1 ring-highlight ring-inset"
        />
      )}
    </figure>
  );
}

function SlotImage({
  src,
  alt,
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // Start centred (matches SSR); only drift once the user actually scrolls.
  const y = useMotionValue("0%");
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    y.set(reduceMotion ? "0%" : `${(0.5 - progress) * PARALLAX}%`);
  });

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0"
      initial={priority ? false : { clipPath: "inset(9% 7% 9% 7% round 1.75rem)", scale: 1.06 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0rem)", scale: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 1.3, ease: ease.outExpo }}
    >
      <motion.div className="absolute -inset-y-[4%] inset-x-0" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}
