"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { people, shortName } from "@/components/mock/demo-data";
import {
  Avatar,
  Chip,
  ShiftPill,
  TickMeter,
  shiftFillClass,
  type ShiftCode,
} from "@/components/mock/mock-ui";
import { hourRange } from "@/lib/time";

type Day = {
  day: string;
  code?: ShiftCode;
  from?: number;
  to?: number;
  /** Hours worked past the planned end (hatched). */
  over?: number;
  today?: boolean;
  /** Not worked yet: drawn as a dashed planned outline. */
  planned?: boolean;
  holiday?: boolean;
};

const WEEK: readonly Day[] = [
  { day: "Mon", code: "D1", from: 7, to: 15 },
  { day: "Tue", code: "D1", from: 7, to: 15, over: 0.75 },
  { day: "Wed", code: "D1", from: 7, to: 15, today: true },
  { day: "Thu", code: "D2", from: 15, to: 23, planned: true },
  { day: "Fri", holiday: true },
  { day: "Sat", code: "O" },
  { day: "Sun", code: "O" },
];

/** Seconds left in today's shift when the preview first appears. */
const REMAINING = 3 * 3600 + 12 * 60 + 40;
const SHIFT_LENGTH = 8 * 3600;

function format(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

/** Shifts, remaining work time, company holidays and a one-click leave approval. */
export function WorkforcePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = usePrefersReducedMotion();
  const tick = useTicker(1000, inView && !reduce);
  const [approved, setApproved] = useState(false);
  const remaining = Math.max(0, REMAINING - tick);

  return (
    <div ref={ref} className="flex h-full flex-col gap-3 p-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <span className="flex items-center gap-1.5 text-[0.625rem] text-fg-muted">
            <ShiftPill code="D1" className="py-0" />
            Morning · {hourRange(7, 15)}
          </span>
          <span className="mt-0.5 block font-mono text-[1rem] font-semibold tracking-tight tabular-nums">
            {format(remaining)}
          </span>
        </div>
        <Chip tone="online">On shift</Chip>
      </div>
      <TickMeter value={1 - remaining / SHIFT_LENGTH} ticks={32} stretch />

      <ol className="grid max-h-40 min-h-24 flex-1 grid-cols-7 gap-1">
        {WEEK.map((day) => (
          <li key={day.day} className="flex min-h-16 flex-col items-center gap-1">
            <span
              className={cn(
                "text-[0.5625rem] font-medium",
                day.today ? "text-brand-ink" : "text-fg-muted",
              )}
            >
              {day.day}
            </span>
            <span
              className={cn(
                "relative w-full flex-1 overflow-hidden rounded-md",
                day.holiday
                  ? "border border-dashed border-data-plan"
                  : day.code === "O"
                    ? "bg-shift-o"
                    : "bg-data-track/60",
                day.today && "ring-1 ring-line-accent",
              )}
            >
              {day.from !== undefined && day.to !== undefined && day.code ? (
                <>
                  {/* solid = worked · brand = today · dashed = planned */}
                  <span
                    className={cn(
                      "absolute inset-x-0.5 top-(--top) h-(--h) rounded-[0.3rem]",
                      day.today
                        ? "bg-brand"
                        : day.planned
                          ? "border border-dashed border-data-plan"
                          : shiftFillClass(day.code),
                    )}
                    style={cssVars({
                      "--top": `${(day.from / 24) * 100}%`,
                      "--h": `${((day.to - day.from) / 24) * 100}%`,
                    })}
                  />
                  {day.over ? (
                    <span
                      title="Overtime"
                      className="absolute inset-x-0.5 top-(--top) h-(--h) rounded-b-[0.3rem] bg-hatch"
                      style={cssVars({
                        "--top": `${(day.to / 24) * 100}%`,
                        "--h": `${(day.over / 24) * 100}%`,
                      })}
                    />
                  ) : null}
                </>
              ) : null}
              {day.holiday ? (
                <span className="absolute inset-0 grid place-items-center font-mono text-[0.5rem] text-fg-muted [writing-mode:vertical-rl]">
                  Holiday
                </span>
              ) : null}
              {day.code === "O" ? (
                <span className="absolute inset-0 grid place-items-center font-mono text-[0.5rem] text-shift-o-ink [writing-mode:vertical-rl]">
                  Off
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap gap-1.5">
        <Chip>32h scheduled</Chip>
        <Chip>1 company holiday</Chip>
        <Chip tone="brand">1 leave request</Chip>
      </div>
      <div className="mt-auto flex items-center gap-2 rounded-xl border border-line bg-elevated/80 p-2">
        <Avatar initials={people.emily.initials} tone={2} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.6875rem] font-medium">
            Vacation · {shortName(people.emily)}
          </span>
          <span className="block truncate text-[0.5625rem] text-fg-muted">
            Jul 9 · 1 day · 14 days left
          </span>
        </span>
        <button
          type="button"
          onClick={() => setApproved((value) => !value)}
          aria-pressed={approved}
          className={cn(
            "relative h-7 w-[4.75rem] shrink-0 overflow-hidden rounded-full text-[0.625rem] font-semibold transition-[background-color,color,filter] duration-300",
            approved
              ? "bg-status-online/12 text-status-online"
              : "bg-linear-to-b from-btn-from to-btn-to text-on-brand hover:brightness-106",
          )}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={approved ? "done" : "todo"}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ ...springs.snappy, opacity: { duration: 0.2, ease: ease.outExpo } }}
              className="absolute inset-0 flex items-center justify-center gap-1"
            >
              {approved ? (
                <>
                  <CheckGlyph size={11} /> Approved
                </>
              ) : (
                "Approve"
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
    </div>
  );
}
