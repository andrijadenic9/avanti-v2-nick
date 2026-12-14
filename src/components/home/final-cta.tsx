"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { primaryCta } from "@/config/site";
import { homeCta } from "@/content/home";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { MARK_LOWER, MARK_UPPER } from "@/components/icons/avanti-logo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HomeHeading } from "./home-heading";

/**
 * 10 · Final CTA — the closing promise over a large Avanti mark. On Home it
 * is the last <StackingSheet/>: it rises over the pinned FAQ (page.tsx), and
 * the mark strokes itself in as it comes up, gaining a faint fill as it
 * lands. Home-only (the shared <CtaBanner/> used by inner pages is untouched).
 */
export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const draw = useTransform(scrollYProgress, [0.15, 0.95], [0, 1]);
  const fill = useTransform(scrollYProgress, [0.8, 1], [0, 1]);
  const rings = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  // Reduced motion gets static end values, never `undefined`: hydration
  // renders the scroll-linked value first, and dropping it would leave its
  // stale attributes behind (an undrawn outline, rings stuck at 0.92).
  const drawn = useMotionValue(1);

  return (
    <section ref={ref} aria-labelledby="final-cta-title" className="relative isolate overflow-hidden py-28 md:py-40">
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

      <Container className="relative flex flex-col items-center text-center">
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
    </section>
  );
}
