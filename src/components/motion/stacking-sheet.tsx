"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/cn";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/use-media-query";

type StackingSheetProps = {
  /** The section that pins in place and recedes underneath. */
  under: ReactNode;
  /** The section that rises over it as a foreground sheet. */
  children: ReactNode;
  /** The sheet's own surface with Glass OFF (Glass ON: the frosted `--sheet-bg`). */
  surface: "band" | "canvas";
  /** The last sheet on the page: its surface continues into the Footer (see globals.css). */
  intoFooter?: boolean;
};

/**
 * Stacking sheet: `under` scrolls naturally to its own bottom, then pins and
 * recedes (scale 1 → 0.96 + a fade scrim) while `children` glides up over it
 * as a foreground sheet (rounded top, hairline, upward shadow).
 *
 * - Tall sections: a ResizeObserver keeps `--pin-h` current (FAQ accordions
 *   included), and the pin's sticky top is `min(0px, 100vh − height)`. A
 *   taller-than-viewport section therefore locks only once its bottom meets
 *   the viewport bottom; a shorter one pins at top 0. Sticky is bounded by
 *   this wrapper, whose bottom is the sheet's bottom, so `under` can never
 *   peek out below the sheet, and whatever follows in flow (the Footer) sits
 *   right under the sheet.
 * - `data-pinned` is set only after the first measurement, so SSR / no-JS is
 *   plain flow (never a naive `top: 0` that would clip a tall section).
 * - The fade is a scrim over `under`, not `opacity` on it: opacity < 1 would
 *   make it a backdrop root and switch off the blur of the glass cards inside.
 * - md+ and motion-safe only. Phones and reduced motion get normal flow with
 *   static values; the sheet chrome stays.
 * - Glass themes: the frosted sheet is near-opaque over a see-through room, so
 *   a sheet that does NOT run into the Footer also rounds, outlines and shadows
 *   its bottom (a deliberate slab, never a square full-width cut). Its scrim
 *   then stops 2.5rem short: once the pin releases, the pin's bottom IS the
 *   sheet's bottom, and a full-height scrim would fill the rounded corners.
 *   While the scrim is visible that strip is always behind the sheet body.
 */
export function StackingSheet({ under, children, surface, intoFooter = false }: StackingSheetProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 48rem)");
  const reduce = usePrefersReducedMotion();
  const active = desktop && !reduce;

  // c: the sheet's top edge travelling from the viewport bottom to its top.
  const { scrollYProgress: cover } = useScroll({ target: sheetRef, offset: ["start end", "start start"] });
  const scale = useTransform(cover, [0, 1], [1, 0.96]);
  const scrim = useTransform(cover, [0, 1], [0, 0.65]);

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;
    const observer = new ResizeObserver(() => {
      pin.style.setProperty("--pin-h", `${pin.offsetHeight}px`);
      pin.setAttribute("data-pinned", "");
    });
    observer.observe(pin);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      <div
        ref={pinRef}
        className="relative md:motion-safe:data-pinned:sticky md:motion-safe:data-pinned:top-[min(0px,calc(100vh_-_var(--pin-h)))]"
      >
        {/* Recede about the centre of the part still in view. */}
        <motion.div
          className="origin-[50%_max(50%,calc(100%_-_50vh))]"
          style={{ scale: active ? scale : 1 }}
        >
          {under}
        </motion.div>
        <motion.div
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0 bg-sheet", !intoFooter && "glass:bottom-10")}
          style={{ opacity: active ? scrim : 0 }}
        />
      </div>

      <div
        ref={sheetRef}
        data-sheet-footer={intoFooter ? "" : undefined}
        className={cn(
          "relative z-20 -mt-10 overflow-clip rounded-t-[2.5rem] border-t border-line shadow-[0_-24px_56px_-28px_var(--color-shadow-strong)] glass:sheet-frost",
          surface === "band" ? "bg-band" : "bg-canvas",
          !intoFooter &&
            "glass:rounded-b-[2.5rem] glass:border-b glass:shadow-[0_-24px_56px_-28px_var(--color-shadow-strong),0_28px_56px_-28px_var(--color-shadow-strong)]",
        )}
      >
        {children}
      </div>
    </div>
  );
}
