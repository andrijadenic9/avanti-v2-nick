"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { company, people } from "@/components/mock/demo-data";
import { Avatar, StatusDot, statusLabel, type Status } from "@/components/mock/mock-ui";

type Dept = "Sales" | "Operations" | "IT";

const DEPTS: readonly { name: Dept; x: number }[] = [
  { name: "Sales", x: 18 },
  { name: "Operations", x: 50 },
  { name: "IT", x: 82 },
];

const MEMBERS: readonly { initials: string; dept: Dept; x: number; base: Status }[] = [
  { initials: people.maya.initials, dept: "Sales", x: 9, base: "online" },
  { initials: people.david.initials, dept: "Sales", x: 27, base: "absent" },
  { initials: people.marcus.initials, dept: "Operations", x: 41, base: "online" },
  { initials: people.jordan.initials, dept: "Operations", x: 59, base: "idle" },
  { initials: people.tyler.initials, dept: "IT", x: 73, base: "online" },
  { initials: people.emily.initials, dept: "IT", x: 91, base: "offline" },
];

const CYCLE: readonly Status[] = ["online", "idle", "offline", "online", "absent", "online"];
const ROOT = { x: 50, y: 14 };
const DEPT_Y = 46;
const MEMBER_Y = 80;

function statusAt(index: number, tick: number): Status {
  const member = MEMBERS[index];
  if (!member) return "online";
  // One member changes state per tick, round-robin — availability feels live.
  const turns = Math.floor((tick + (MEMBERS.length - 1 - index)) / MEMBERS.length);
  return turns === 0 ? member.base : (CYCLE[(turns + index) % CYCLE.length] ?? member.base);
}

/** Living org chart: a mini hierarchy with live availability and a department filter. */
export function PeoplePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = usePrefersReducedMotion();
  const tick = useTicker(1600, inView && !reduce);
  const [focus, setFocus] = useState<Dept | null>(null);

  const statuses = MEMBERS.map((_, index) => statusAt(index, tick));
  const counts = (["online", "idle", "offline", "absent"] as const).map((status) => ({
    status,
    count: statuses.filter((value) => value === status).length,
  }));

  return (
    <div ref={ref} className="flex h-full flex-col gap-3 p-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by department">
        {[null, ...DEPTS.map((d) => d.name)].map((name) => (
          <button
            key={name ?? "all"}
            type="button"
            aria-pressed={focus === name}
            onClick={() => setFocus(name)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium transition-colors duration-300",
              focus === name
                ? "border-line-accent bg-brand-tint text-brand"
                : "border-line text-fg-2 hover:text-fg",
            )}
          >
            {name ?? "All teams"}
          </button>
        ))}
      </div>

      <div className="relative min-h-0 flex-1">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          {DEPTS.map((dept) => (
            <path
              key={dept.name}
              d={`M${ROOT.x} ${ROOT.y + 7} C ${ROOT.x} ${DEPT_Y - 10}, ${dept.x} ${ROOT.y + 14}, ${dept.x} ${DEPT_Y - 7}`}
              fill="none"
              vectorEffect="non-scaling-stroke"
              className={cn(
                "transition-[stroke,opacity] duration-500",
                focus === dept.name ? "stroke-brand" : "stroke-line-strong",
                focus && focus !== dept.name && "opacity-30",
              )}
              strokeWidth={1.25}
            />
          ))}
          {MEMBERS.map((member) => {
            const dept = DEPTS.find((d) => d.name === member.dept);
            if (!dept) return null;
            return (
              <path
                key={member.initials}
                d={`M${dept.x} ${DEPT_Y + 6} C ${dept.x} ${MEMBER_Y - 12}, ${member.x} ${DEPT_Y + 12}, ${member.x} ${MEMBER_Y - 8}`}
                fill="none"
                vectorEffect="non-scaling-stroke"
                className={cn(
                  "transition-[stroke,opacity] duration-500",
                  focus === member.dept ? "stroke-brand" : "stroke-line-strong",
                  focus && focus !== member.dept && "opacity-30",
                )}
                strokeWidth={1.25}
              />
            );
          })}
        </svg>

        <Node x={ROOT.x} y={ROOT.y}>
          <span className="rounded-full border border-line bg-elevated px-2.5 py-1 text-[0.6875rem] font-semibold shadow-elevated">
            {company.hq}
          </span>
        </Node>

        {DEPTS.map((dept) => (
          <Node key={dept.name} x={dept.x} y={DEPT_Y}>
            <motion.span
              animate={{
                scale: focus === dept.name ? 1.08 : 1,
                opacity: focus && focus !== dept.name ? 0.4 : 1,
              }}
              transition={springs.snappy}
              className={cn(
                "block rounded-lg border px-2 py-1 text-[0.625rem] font-semibold whitespace-nowrap shadow-elevated transition-colors",
                focus === dept.name
                  ? "border-line-accent bg-brand-tint text-brand"
                  : "border-line bg-elevated",
              )}
            >
              {dept.name}
            </motion.span>
          </Node>
        ))}

        {MEMBERS.map((member, index) => {
          const status = statuses[index] ?? member.base;
          return (
            <Node key={member.initials} x={member.x} y={MEMBER_Y}>
              <motion.span
                animate={{ opacity: focus && focus !== member.dept ? 0.35 : 1 }}
                className="flex flex-col items-center gap-1"
              >
                <Avatar initials={member.initials} status={status} tone={index} />
                <span className="sr-only">{statusLabel[status]}</span>
              </motion.span>
            </Node>
          );
        })}
      </div>

      <dl className="grid grid-cols-4 gap-1 border-t border-line pt-2.5">
        {counts.map(({ status, count }) => (
          <div key={status} className="flex items-center gap-1.5 text-[0.625rem]">
            <StatusDot status={status} className="size-1.5" />
            <dt className="truncate text-fg-muted">{statusLabel[status]}</dt>
            <dd className="font-semibold tabular-nums">{count}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Node({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <div
      className="absolute top-(--y) left-(--x) -translate-1/2"
      style={cssVars({ "--x": `${x}%`, "--y": `${y}%` })}
    >
      {children}
    </div>
  );
}
