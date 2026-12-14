"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { primaryCta } from "@/config/site";
import { homeCta } from "@/content/home";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { MARK_LOWER, MARK_UPPER } from "@/components/icons/avanti-logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HomeHeading } from "./home-heading";

/*
 * Curtain reveal. `--curtain` (written on the section) runs 1 → 0 while the
 * FAQ sheet above slides off: from this section's top meeting the viewport
 * bottom to its bottom settling on it. Every rule reads `var(--curtain,0)`,
 * so SSR, no-JS and reduced motion are the settled, static layout.
 *
 * - LAYER: everything visible lags the page (moves up ~45% as fast on md+,
 *   ~60% on mobile), so it reads as lying underneath and rising. The
 *   section's `overflow-hidden` clips it at the seam, so it can never show
 *   through the translucent glass `bg-band` above. Its bottom always stays
 *   at/below the viewport bottom, so no gap opens.
 * - CONTENT: a subtle 0.95 → 1 scale (kept off LAYER: the backdrop's
 *   `mask-edges` box would otherwise cut the ring strokes at the sides).
 * - SEAM: the FAQ sheet's cast shadow + hairline, fading out as it settles.
 */
const LAYER =
  "relative isolate py-28 md:py-40 [transform:translate3d(0,calc(var(--curtain,0)*-40%),0)] md:[transform:translate3d(0,calc(var(--curtain,0)*-55%),0)]";
const CONTENT = "[transform:scale(calc(1_-_var(--curtain,0)*0.05))]";
const SEAM = "pointer-events-none absolute inset-x-0 top-0 h-40 opacity-[var(--curtain,0)] md:h-56";

/**
 * 10 · Final CTA — the closing promise over a large Avanti mark. The FAQ
 * sheet glides off it (curtain reveal, see above) while the mark strokes
 * itself in on the same scroll progress, then gains a faint fill as the
 * section settles. Home-only (the shared <CtaBanner/> used by inner pages
 * is untouched).
 */
export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const draw = useTransform(scrollYProgress, [0.15, 0.95], [0, 1]);
  const fill = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
  const rings = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const drawn = useMotionValue(1);

  const paint = useCallback((p: number) => {
    ref.current?.style.setProperty("--curtain", (1 - p).toFixed(4));
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduce) paint(p);
  });

  // Sync on mount (e.g. a reload mid-reveal); reduced motion clears it.
  // (The mark's motion styles below get static end values under reduced
  // motion, never `undefined`: hydration renders the scroll-linked value
  // first, and dropping it would leave its stale attributes behind.)
  useEffect(() => {
    if (reduce) ref.current?.style.removeProperty("--curtain");
    else paint(scrollYProgress.get());
  }, [reduce, paint, scrollYProgress]);

  return (
    <section ref={ref} aria-labelledby="final-cta-title" className="relative isolate overflow-hidden">
      <div className={LAYER}>
        {/* Backdrop: orbit rings, glow and the Avanti mark. The glow is taller than
            the section, so the top and bottom edges fade out instead of being cut
            by `overflow-hidden` (no hard line right above the footer). */}
        <div
          aria-hidden="true"
          className="mask-edges pointer-events-none absolute inset-0 -z-10 grid place-items-center [--fade-b:24%] [--fade-l:0%] [--fade-r:0%] [--fade-t:12%]"
        >
          <div className="absolute size-[min(56rem,130vw)] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-tint),transparent)]" />
          <motion.svg
            viewBox="-500 -300 1000 600"
            className="absolute w-[min(78rem,180vw)] overflow-visible"
            style={{ scale: reduce ? 1 : rings }}
          >
            {[180, 270, 360, 450].map((r, i) => (
              <ellipse
                key={r}
                rx={r * 1.2247}
                ry={r * 0.7071 * 0.62}
                fill="none"
                strokeWidth={1}
                strokeDasharray={i % 2 ? "2 7" : undefined}
                className={i % 2 ? "animate-dash-flow stroke-illo-line" : "stroke-line"}
              />
            ))}
          </motion.svg>
          <svg viewBox="17 13 62 64" className="absolute h-[min(34rem,95vw)] overflow-visible">
            {[MARK_UPPER, MARK_LOWER].map((d) => (
              <g key={d.slice(0, 12)}>
                <motion.path
                  d={d}
                  className="fill-brand"
                  style={{ opacity: reduce ? 1 : fill }}
                  fillOpacity={0.05}
                />
                <motion.path
                  d={d}
                  fill="none"
                  strokeWidth={1.25}
                  vectorEffect="non-scaling-stroke"
                  className="stroke-brand/40"
                  style={{ pathLength: reduce ? drawn : draw }}
                />
              </g>
            ))}
          </svg>
        </div>

        <Container className={`relative flex flex-col items-center text-center ${CONTENT}`}>
          <HomeHeading
            id="final-cta-title"
            align="center"
            size="xl"
            title={homeCta.title}
            muted={homeCta.muted}
            description={homeCta.description}
            className="mx-auto"
            titleClassName="max-w-[14ch]"
          >
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href={primaryCta.href} size="lg" withArrow>
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={homeCta.secondaryCta.href} variant="secondary" size="lg">
                {homeCta.secondaryCta.label}
              </ButtonLink>
            </div>
          </HomeHeading>
        </Container>
      </div>

      {/* Seam: the FAQ sheet's edge and cast shadow, only while it slides off. */}
      <div aria-hidden="true" className={SEAM}>
        <div className="h-px bg-line" />
        <div className="h-full bg-linear-to-b from-shadow-strong to-transparent" />
      </div>
    </section>
  );
}
