"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { breakingPoint } from "@/content/home";
import { cn } from "@/lib/cn";
import { ease, springs, staggers, viewportOnce } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/motion/fade-in";

/** Section 2 — The Breaking Point. */
export function BreakingPoint() {
  return (
    <Section id="problem" aria-labelledby="problem-title" className="overflow-x-clip">
      <Container>
        <SectionHeading
          id="problem-title"
          eyebrow={breakingPoint.eyebrow}
          title={breakingPoint.title}
          size="xl"
        />

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <FadeIn as="p" className="max-w-md text-xl leading-relaxed text-pretty text-fg-2">
                {breakingPoint.lead}
              </FadeIn>
              <FadeIn delay={0.1} className="mt-10">
                <GrowthChart />
              </FadeIn>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Ticker />
          </div>
        </div>

        <FragmentedRealities />
        <ClosingLine />
      </Container>
    </Section>
  );
}

/* Kinetic ticker ---------------------------------------------------------- */

/** "More employees. More departments. …" — each line lights up as it passes,
 *  and the stack grows visibly more disordered toward "More confusion." */
function Ticker() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const lines = breakingPoint.ticker;

  return (
    <ol ref={ref} className="flex flex-col gap-1 md:gap-2">
      {lines.map((line, index) => (
        <TickerLine
          key={line}
          text={line}
          index={index}
          total={lines.length}
          progress={scrollYProgress}
          reduce={reduce}
        />
      ))}
    </ol>
  );
}

function TickerLine({
  text,
  index,
  total,
  progress,
  reduce,
}: {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const last = index === total - 1;
  // Below lg the ticker spans the full width, so lines zig-zag left / right.
  const mirrored = index % 2 === 1;
  // Disorder grows with every line: drift and tilt increase toward the end.
  const chaos = index / (total - 1);
  const drift = (index % 2 === 0 ? 1 : -1) * chaos * 28;
  const tilt = (index % 2 === 0 ? -1 : 1) * chaos * 2.2;

  const opacity = useTransform(progress, [start - 0.06, end], [reduce ? 1 : 0.14, 1]);
  const x = useTransform(
    progress,
    [start - 0.06, end],
    [reduce ? 0 : drift * 2.4, reduce ? 0 : drift],
  );
  const rotate = useTransform(progress, [start - 0.06, end], [0, reduce ? 0 : tilt]);

  const [word, ...rest] = text.split(" ");
  return (
    <motion.li
      style={{ opacity, x, rotate }}
      className={cn(
        "text-display-md font-semibold whitespace-nowrap will-change-transform sm:text-display-lg",
        // Drift points inward on both sides (even → right, odd → left), so nothing leaves the column.
        mirrored
          ? "origin-right self-end text-right lg:origin-left lg:self-start lg:text-left"
          : "origin-left self-start",
        last ? "text-brand" : "text-fg",
      )}
    >
      <span className="text-fg-muted">{word}</span>{" "}
      <span className={cn(last && "font-display font-normal italic")}>{rest.join(" ")}</span>
    </motion.li>
  );
}

/* Growth vs. complexity chart --------------------------------------------- */

const GROWTH = "M8 132 C 60 118, 120 104, 180 90 S 280 64, 312 56";
const COMPLEXITY = "M8 134 C 90 130, 150 120, 200 96 S 280 30, 312 8";

/** "Complexity grows even faster": headcount rises linearly, complexity bends upward. */
function GrowthChart() {
  return (
    <figure className="rounded-card glass p-6">
      <figcaption className="flex items-center justify-between gap-4">
        <span className="font-mono text-eyebrow text-fg-muted uppercase">As you grow</span>
        <span className="flex items-center gap-4 text-xs text-fg-2">
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded-full bg-fg-muted" /> Headcount
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-4 rounded-full bg-brand" /> Complexity
          </span>
        </span>
      </figcaption>
      <svg
        viewBox="0 0 320 142"
        className="mt-6 w-full overflow-visible"
        role="img"
        aria-label="Line chart: headcount grows steadily while complexity grows much faster."
      >
        {[34, 70, 106].map((y) => (
          <line
            key={y}
            x1={8}
            x2={312}
            y1={y}
            y2={y}
            className="stroke-line"
            strokeDasharray="2 5"
          />
        ))}
        <line x1={8} x2={312} y1={138} y2={138} className="stroke-line-strong" />
        <motion.path
          d={GROWTH}
          fill="none"
          className="stroke-fg-muted"
          strokeWidth={2}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.6, ease: ease.outExpo }}
        />
        <motion.path
          d={COMPLEXITY}
          fill="none"
          className="stroke-brand"
          strokeWidth={2.5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.9, ease: ease.inOutQuart, delay: 0.3 }}
        />
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ ...springs.bouncy, delay: 1.9 }}
        >
          <circle cx={312} cy={8} r={9} className="fill-brand-tint" />
          <circle cx={312} cy={8} r={4} className="fill-brand" />
        </motion.g>
      </svg>
      <div className="mt-3 flex justify-between font-mono text-[0.6875rem] text-fg-muted">
        <span>10 people</span>
        <span>100</span>
        <span>500+</span>
      </div>
    </figure>
  );
}

/* Five fragmented realities ----------------------------------------------- */

const SCATTER = [
  { rotate: -3, y: 10 },
  { rotate: 2.5, y: -14 },
  { rotate: -1.5, y: 22 },
  { rotate: 3, y: -6 },
  { rotate: -2.5, y: 14 },
] as const;

function FragmentedRealities() {
  return (
    <div className="relative mt-28 lg:mt-36">
      {/* The broken connection running behind the cards */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-6 w-full -translate-y-1/2 lg:block"
        preserveAspectRatio="none"
        viewBox="0 0 1000 24"
      >
        <path
          d="M0 12H1000"
          className="stroke-line-strong"
          strokeDasharray="6 10"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <motion.ul
        className="relative grid gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-5 lg:gap-5"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: staggers.loose } } }}
      >
        {breakingPoint.realities.map((reality, index) => {
          const scatter = SCATTER[index] ?? SCATTER[0];
          return (
            <motion.li
              key={reality.team}
              variants={{
                hidden: { opacity: 0, y: 80, rotate: scatter.rotate * 4 },
                visible: {
                  opacity: 1,
                  y: 0,
                  rotate: 0,
                  transition: { ...springs.soft },
                },
              }}
              className={cn(index === 4 && "sm:col-span-2 lg:col-span-1")}
            >
              <motion.article
                style={{ rotate: scatter.rotate, y: scatter.y }}
                whileHover={{ rotate: 0, y: scatter.y - 8, scale: 1.02 }}
                transition={springs.soft}
                className="group/reality flex h-full flex-col rounded-card glass p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[0.6875rem] tracking-wide text-fg-muted uppercase">
                    {reality.tool}
                  </span>
                  <DisconnectedBadge />
                </div>
                <RealitySketch index={index} />
                <p className="mt-5 text-[0.9375rem] leading-snug text-fg-2">
                  <strong className="font-semibold text-fg">{reality.team}</strong> {reality.text}
                </p>
              </motion.article>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}

function DisconnectedBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-status-absent/10 whitespace-nowrap px-2 py-0.5 text-[0.625rem] font-medium text-status-absent">
      <span className="size-1.5 rounded-full bg-status-absent" />
      Not synced
    </span>
  );
}

/** Planner sketch cells → app shift codes (D1 day · D2 late · N night · V vacation). */
const shiftBgClass = {
  D1: "bg-shift-d1",
  D2: "bg-shift-d2",
  N: "bg-shift-n",
  V: "bg-shift-v",
} as const;
const PLANNER_CELLS: Partial<Record<number, keyof typeof shiftBgClass>> = {
  1: "D1",
  2: "D1",
  5: "D2",
  7: "N",
  11: "D1",
  13: "V",
  14: "V",
};

/** A tiny abstract sketch of each disconnected tool. */
function RealitySketch({ index }: { index: number }) {
  const shell = "mt-4 h-24 overflow-hidden rounded-xl border border-line bg-page/60 p-2.5";
  switch (index) {
    case 0: // HR system — record rows
      return (
        <div aria-hidden="true" className={cn(shell, "flex flex-col gap-1.5")}>
          {[0.8, 0.6, 0.72, 0.5].map((w, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-fg/10" />
              <span className="h-1.5 rounded-full bg-fg/10" style={{ width: `${w * 100}%` }} />
            </span>
          ))}
        </div>
      );
    case 1: // Shift planner — blocks in the app's shift colours, one planned (dashed)
      return (
        <div aria-hidden="true" className={cn(shell, "grid grid-cols-5 gap-1")}>
          {Array.from({ length: 15 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "rounded-[0.2rem]",
                PLANNER_CELLS[i] ? shiftBgClass[PLANNER_CELLS[i]] : "bg-fg/6",
                i === 9 && "border border-dashed border-data-plan bg-transparent",
              )}
            />
          ))}
        </div>
      );
    case 2: // Spreadsheets & email — cells + envelope
      return (
        <div
          aria-hidden="true"
          className={cn(shell, "relative grid grid-cols-4 grid-rows-4 gap-px bg-line p-0")}
        >
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i} className="bg-page/90" />
          ))}
          <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-lg border border-line bg-elevated shadow-elevated">
            <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-fg-2" strokeWidth={1.5}>
              <rect x={3.5} y={6} width={17} height={12} rx={2} />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </span>
        </div>
      );
    case 3: // Access console — keys
      return (
        <div aria-hidden="true" className={cn(shell, "flex flex-col gap-1.5")}>
          {["ON", "ON", "??", "ON"].map((state, i) => (
            <span key={i} className="flex items-center justify-between gap-2">
              <span className="h-1.5 w-1/2 rounded-full bg-fg/10" />
              <span
                className={cn(
                  "rounded px-1 font-mono text-[0.5625rem]",
                  state === "??"
                    ? "bg-status-idle/15 text-status-idle"
                    : "bg-fg/6 text-fg-muted",
                )}
              >
                {state}
              </span>
            </span>
          ))}
        </div>
      );
    default: // No single view
      return (
        <div aria-hidden="true" className={cn(shell, "grid place-items-center")}>
          <span className="font-display text-5xl text-fg-muted italic">?</span>
        </div>
      );
  }
}

/* Closing impact line ------------------------------------------------------ */

function ClosingLine() {
  const { lead, pains } = breakingPoint.closing;
  return (
    <div className="mt-28 max-w-5xl lg:mt-36">
      <FadeIn as="p" className="font-mono text-eyebrow text-fg-muted uppercase">
        {lead}
      </FadeIn>
      <motion.p
        className="mt-6 text-display-md leading-[1.3] font-semibold text-fg"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
      >
        {pains.map((pain, index) => (
          <span key={pain}>
            {index === pains.length - 1 ? "and " : null}
            <motion.span
              variants={{
                hidden: { opacity: 0.15, filter: "blur(6px)" },
                visible: {
                  opacity: 1,
                  filter: "blur(0px)",
                  transition: { duration: 0.7, ease: ease.outExpo },
                },
              }}
              className="relative inline-block whitespace-nowrap"
            >
              <span className="relative z-10">{pain}</span>
              <motion.span
                aria-hidden="true"
                variants={{
                  hidden: { scaleX: 0 },
                  visible: {
                    scaleX: 1,
                    transition: { duration: 0.6, ease: ease.outExpo, delay: 0.2 },
                  },
                }}
                className="absolute inset-x-0 bottom-[0.12em] h-[0.32em] origin-left rounded-sm bg-brand-tint"
              />
            </motion.span>
            {index < pains.length - 1 ? ", " : "."}
          </span>
        ))}
      </motion.p>
    </div>
  );
}
