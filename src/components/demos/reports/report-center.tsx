"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { apps } from "@/components/mock/demo-data";
import { Chip, MockCard, MonoLabel, TickMeter } from "@/components/mock/mock-ui";
import { Sparkline } from "@/components/mock/sparkline";

/* Hardcoded mock analytics per period. --------------------------------------- */
type Period = "week" | "month";

const DATA = {
  week: {
    label: "Jun 15 – 21",
    kpis: [
      { label: "Active employees", value: 248, suffix: "", delta: "+6" },
      { label: "Avg. weekly score", value: 86, suffix: "", delta: "+3" },
      { label: "Application reach", value: 92, suffix: "%", delta: "+4%" },
      { label: "Approvals due", value: 7, suffix: "", delta: "−5" },
    ],
    teams: [
      { team: "Sales", score: 88 },
      { team: "Operations", score: 82 },
      { team: "IT", score: 91 },
      { team: "Finance", score: 79 },
      { team: "HR", score: 86 },
    ],
    reach: [96, 88, 84, 71, 63, 58],
    trend: [71, 74, 73, 78, 80, 79, 83, 86],
  },
  month: {
    label: "Last 4 weeks",
    kpis: [
      { label: "Active employees", value: 252, suffix: "", delta: "+14" },
      { label: "Avg. weekly score", value: 84, suffix: "", delta: "+5" },
      { label: "Application reach", value: 89, suffix: "%", delta: "+7%" },
      { label: "Approvals due", value: 21, suffix: "", delta: "−9" },
    ],
    teams: [
      { team: "Sales", score: 85 },
      { team: "Operations", score: 80 },
      { team: "IT", score: 89 },
      { team: "Finance", score: 81 },
      { team: "HR", score: 84 },
    ],
    reach: [94, 85, 80, 66, 60, 61],
    trend: [64, 66, 70, 69, 73, 77, 80, 84],
  },
} as const;

/** Planned score per team (same order as `teams`), drawn as a dashed outline. */
const TARGETS = [85, 85, 90, 82, 85] as const;

const REACH_APPS = [
  apps.workspace,
  apps.salesDesk,
  apps.fieldOps,
  apps.analytics,
  apps.finance,
  apps.assets,
] as const;

/** Platform · Module 6 — executive Report Center with animated counters. */
export function ReportCenter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [period, setPeriod] = useState<Period>("week");
  const [hover, setHover] = useState<number | null>(null);
  const data = DATA[period];
  const focusTeam = hover === null ? null : data.teams[hover];
  const focusTarget = hover === null ? null : TARGETS[hover];
  /* With nothing hovered, the top-scoring team carries the accent. */
  const lead = data.teams.reduce(
    (best, entry, index, all) => (entry.score > (all[best]?.score ?? 0) ? index : best),
    0,
  );
  const active = hover ?? lead;

  return (
    <div ref={ref} className="@container flex h-full flex-col gap-3 bg-elevated/60 p-3 @2xl:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="flex items-center gap-2 text-[0.8125rem] font-semibold">
          Report Center
          <MonoLabel>· {data.label}</MonoLabel>
        </span>
        <div role="group" aria-label="Reporting period" className="flex rounded-full bg-fg/6 p-0.5">
          {(["week", "month"] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={period === id}
              onClick={() => setPeriod(id)}
              className={cn(
                "relative isolate rounded-full px-3 py-1 text-[0.6875rem] font-semibold transition-colors",
                period === id ? "text-fg" : "text-fg-muted hover:text-fg-2",
              )}
            >
              {period === id ? (
                <motion.span
                  layoutId="report-period-pill"
                  transition={springs.snappy}
                  className="absolute inset-0 -z-10 rounded-full bg-elevated shadow-elevated"
                />
              ) : null}
              {id === "week" ? "This week" : "4 weeks"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI tiles ----------------------------------------------------- */}
      <div className="grid grid-cols-2 gap-2 @3xl:grid-cols-4">
        {data.kpis.map((kpi) => (
          <MockCard key={kpi.label} className="flex flex-col gap-1">
            <MonoLabel>{kpi.label}</MonoLabel>
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-[1.5rem] leading-none font-semibold tracking-[-0.03em] tabular-nums @2xl:text-[1.75rem]">
                <Counter value={kpi.value} start={inView} />
                {kpi.suffix}
              </span>
              <span className="text-[0.625rem] font-semibold text-status-online">{kpi.delta}</span>
            </span>
          </MockCard>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 gap-2 @3xl:grid-cols-[1.4fr_1fr]">
        {/* Weekly performance by team — zero-baseline bars ------------- */}
        <MockCard className="flex min-h-44 flex-col">
          <div className="flex items-center justify-between">
            <MonoLabel>Weekly performance by team</MonoLabel>
            <span className="text-[0.625rem] text-fg-2" aria-live="polite">
              {focusTeam ? (
                <>
                  <span className="font-semibold text-fg">{focusTeam.team}</span> · score{" "}
                  {focusTeam.score} / target {focusTarget}
                </>
              ) : (
                "Score out of 100"
              )}
            </span>
          </div>
          <div className="relative mt-3 flex flex-1 items-end gap-2 border-b border-line-strong pb-px">
            {[25, 50, 75].map((line) => (
              <span
                key={line}
                aria-hidden="true"
                className="absolute inset-x-0 bottom-(--y) border-t border-dashed border-line"
                style={cssVars({ "--y": `${line}%` })}
              />
            ))}
            {data.teams.map((entry, index) => (
              <button
                key={entry.team}
                type="button"
                onMouseEnter={() => setHover(index)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(index)}
                onBlur={() => setHover(null)}
                aria-label={`${entry.team}: score ${entry.score}, target ${TARGETS[index] ?? 0}`}
                className="group/bar relative flex h-full flex-1 flex-col items-center justify-end"
              >
                {/* dashed = planned target · solid = actual score */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 h-(--t) w-full max-w-10 -translate-x-1/2 rounded-t-md border border-b-0 border-dashed border-data-plan"
                  style={cssVars({ "--t": `${TARGETS[index] ?? 0}%` })}
                />
                <motion.span
                  initial={false}
                  animate={{ scaleY: inView ? entry.score / 100 : 0 }}
                  transition={{ duration: 1, ease: ease.outExpo, delay: inView ? index * 0.06 : 0 }}
                  className={cn(
                    "block h-full w-[calc(100%-6px)] max-w-[calc(2.5rem-6px)] origin-bottom rounded-t-[0.3rem] transition-colors",
                    active === index ? "bg-brand" : "bg-data-in group-hover/bar:bg-brand",
                  )}
                />
              </button>
            ))}
          </div>
          <div className="mt-1.5 flex gap-2">
            {data.teams.map((entry) => (
              <span key={entry.team} className="flex-1 truncate text-center text-[0.5625rem] text-fg-muted">
                {entry.team}
              </span>
            ))}
          </div>
        </MockCard>

        {/* Application reach + trend ------------------------------------ */}
        <MockCard className="flex flex-col gap-2.5">
          <MonoLabel>Application reach</MonoLabel>
          <ul className="flex flex-col gap-2 @2xl:flex-1 @2xl:justify-around">
            {REACH_APPS.map((app, index) => {
              const value = data.reach[index] ?? 0;
              return (
                <li key={app.name} className="grid grid-cols-[5.5rem_1fr_2.25rem] items-center gap-2 text-[0.625rem]">
                  <span className="truncate text-fg-2">{app.name}</span>
                  <TickMeter
                    value={inView ? value / 100 : 0}
                    ticks={20}
                    tone={index === 0 ? "brand" : "data"}
                    stretch
                    className="h-3"
                  />
                  <span className="text-right font-medium tabular-nums">{value}%</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto hidden border-t border-line pt-2.5 @md:block">
            <span className="flex items-center justify-between">
              <MonoLabel>Organization score trend</MonoLabel>
              <Chip tone="online">Improving</Chip>
            </span>
            <Sparkline key={period} points={data.trend} className="mt-2 h-10 w-full" />
          </div>
        </MockCard>
      </div>
    </div>
  );
}

/** Counts up to `value` once `start` is true; re-tweens when the value changes. Writes text directly — no re-renders. */
function Counter({ value, start }: { value: number; start: boolean }) {
  const node = useRef<HTMLSpanElement>(null);
  const current = useRef(0);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = node.current;
    if (!el || !start) return;
    if (reduce) {
      current.current = value;
      el.textContent = String(value);
      return;
    }
    const controls = animate(current.current, value, {
      duration: 1.4,
      ease: ease.outExpo,
      onUpdate: (latest) => {
        current.current = latest;
        el.textContent = String(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [value, start, reduce]);

  return (
    <span ref={node}>0</span>
  );
}
