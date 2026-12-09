"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, viewportOnce } from "@/lib/motion";
import { MonoLabel, TickMeter } from "@/components/mock/mock-ui";

const WEEK = [
  { day: "Mon", value: 84 },
  { day: "Tue", value: 88 },
  { day: "Wed", value: 91 },
  { day: "Thu", value: 87 },
  { day: "Fri", value: 95 },
] as const;

const SCORE = 92;
/** Planned daily score, drawn as a dashed line. */
const TARGET = 85;
const RING = 2 * Math.PI * 26;

/** Weekly performance score, daily breakdown (hover a bar) and application reach. */
export function ReportsPreview() {
  const [active, setActive] = useState<number | null>(null);
  const focus = active === null ? null : WEEK[active];

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex items-center gap-4">
        <div className="relative size-16 shrink-0">
          <svg viewBox="0 0 64 64" className="size-full -rotate-90" aria-hidden="true">
            <circle
              cx={32}
              cy={32}
              r={26}
              fill="none"
              strokeWidth={6}
              className="stroke-data-track"
            />
            <motion.circle
              cx={32}
              cy={32}
              r={26}
              fill="none"
              strokeWidth={6}
              strokeLinecap="round"
              className="stroke-brand"
              strokeDasharray={RING}
              initial={{ strokeDashoffset: RING }}
              whileInView={{ strokeDashoffset: RING * (1 - SCORE / 100) }}
              viewport={viewportOnce}
              transition={{ duration: 1.4, ease: ease.outExpo }}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[1.0625rem] font-semibold tabular-nums">
            {SCORE}
          </span>
        </div>
        <div className="min-w-0">
          <MonoLabel>Weekly performance</MonoLabel>
          <p className="mt-1 text-[0.75rem] text-fg-2">
            <span className="font-semibold text-status-online">+4</span> vs. last week
          </p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex h-4 items-center justify-between text-[0.625rem]">
          <span className="flex items-center gap-2 text-fg-muted">
            Daily score
            <span className="flex items-center gap-1 font-mono text-[0.5625rem]">
              <span aria-hidden="true" className="w-3 border-t border-dashed border-data-plan" />
              Target {TARGET}
            </span>
          </span>
          <span className="font-medium tabular-nums">
            {focus ? `${focus.day} · ${focus.value}` : "Hover a day"}
          </span>
        </div>
        <div
          className="relative mt-2 flex min-h-16 flex-1 items-end gap-2 border-b border-line-strong"
          onPointerLeave={() => setActive(null)}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-(--y) z-10 border-t border-dashed border-data-plan"
            style={cssVars({ "--y": `${TARGET}%` })}
          />
          {WEEK.map((entry, index) => (
            <button
              key={entry.day}
              type="button"
              aria-label={`${entry.day}: score ${entry.value}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className="group/bar relative flex h-full flex-1 items-end"
            >
              <motion.span
                className={cn(
                  "block w-full origin-bottom rounded-t-[4px] transition-colors duration-300",
                  (active ?? WEEK.length - 1) === index ? "bg-brand" : "bg-data-in",
                )}
                style={{ height: `${entry.value}%` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 0.9, ease: ease.outExpo, delay: index * 0.07 }}
              />
            </button>
          ))}
        </div>
        <div className="mt-1.5 flex gap-2">
          {WEEK.map((entry) => (
            <span
              key={entry.day}
              className="flex-1 text-center font-mono text-[0.5625rem] text-fg-muted"
            >
              {entry.day}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between text-[0.625rem]">
          <span className="text-fg-muted">Application reach</span>
          <span className="font-semibold tabular-nums">87%</span>
        </div>
        <TickMeter value={0.87} ticks={30} stretch className="h-3" />
      </div>
    </div>
  );
}
