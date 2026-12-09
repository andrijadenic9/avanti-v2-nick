"use client";

import type { ComponentType, ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { oneEmployee } from "@/content/home";
import type { IconProps } from "@/components/icons/icon-base";
import {
  BuildingIcon,
  CalendarIcon,
  GaugeIcon,
  IdCardIcon,
  KeyIcon,
  ManagerIcon,
} from "@/components/icons/concepts/concept-icons";
import {
  ActivityIcon,
  AppsIcon,
  PeopleIcon,
  ReportsIcon,
  WorkforceIcon,
} from "@/components/icons/pillars/pillar-icons";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { apps, people } from "@/components/mock/demo-data";
import { AppMonogram, Avatar, Chip, MonoLabel, ShiftPill } from "@/components/mock/mock-ui";
import { hourRange } from "@/lib/time";
import { Sparkline } from "@/components/mock/sparkline";

type Step = {
  Icon: ComponentType<IconProps>;
  /** What the employee record gains at this step. */
  field: string;
  value: ReactNode;
};

const ICONS: readonly ComponentType<IconProps>[] = [
  IdCardIcon,
  BuildingIcon,
  PeopleIcon,
  ManagerIcon,
  KeyIcon,
  AppsIcon,
  WorkforceIcon,
  CalendarIcon,
  ActivityIcon,
  GaugeIcon,
  ReportsIcon,
];

const VALUES: readonly { field: string; value: ReactNode }[] = [
  { field: "Profile", value: "Joined Mar 2024 · Google Workspace" },
  { field: "Department", value: "Logistics" },
  { field: "Team", value: "Fleet · Midwest" },
  { field: "Manager", value: people.sarah.name },
  { field: "Role", value: "Dispatcher · Standard access" },
  {
    field: "SSO apps",
    value: (
      <span className="flex gap-1">
        {[apps.workspace, apps.fieldOps, apps.portal, apps.docs].map((app) => (
          <AppMonogram
            key={app.name}
            label={app.monogram}
            className="size-5 rounded-md text-[0.5rem]"
          />
        ))}
      </span>
    ),
  },
  {
    field: "Shift",
    value: (
      <span className="inline-flex items-center gap-1.5">
        <ShiftPill code="D1" className="py-0" />
        {hourRange(7, 15)}
      </span>
    ),
  },
  { field: "Leave", value: "1 approved · 14 days left" },
  {
    field: "Activity",
    value: <Sparkline points={[3, 5, 4, 7, 6, 8, 9]} className="h-4 w-20" area={false} />,
  },
  { field: "Performance", value: "94 this week" },
  { field: "Reports", value: "Included in Ops Weekly" },
];

const STEPS: readonly Step[] = oneEmployee.steps.map((_, index) => ({
  Icon: ICONS[index] ?? IdCardIcon,
  field: VALUES[index]?.field ?? "",
  value: VALUES[index]?.value ?? null,
}));

/* Geometry (in % of the 16:9 stage) — shared by the HTML nodes and SVG wires. */
const CARD = { left: 35, right: 65, top: 7, height: 86, header: 0.15 };
const ROW_H = (CARD.height * (1 - CARD.header)) / 10;
const HEADER_Y = CARD.top + (CARD.height * CARD.header) / 2;
const rowY = (row: number) => CARD.top + CARD.height * CARD.header + ROW_H * (row + 0.5);
const LEFT = 6; // steps 0–5 on the left column, 6–10 on the right
const NODE_X = { left: 14, right: 86 };
const NODE_HALF = 10;

function nodeY(index: number) {
  if (index < LEFT) return 12 + (index * 76) / (LEFT - 1);
  const k = index - LEFT;
  return 16 + (k * 68) / (STEPS.length - LEFT - 1);
}

/** Where step `index` plugs into the profile card. */
function socket(index: number) {
  return {
    x: index < LEFT ? CARD.left : CARD.right,
    y: index === 0 ? HEADER_Y : rowY(index - 1),
  };
}

function wire(index: number) {
  const left = index < LEFT;
  const sx = left ? NODE_X.left + NODE_HALF : NODE_X.right - NODE_HALF;
  const sy = nodeY(index);
  const { x: ex, y: ey } = socket(index);
  const mid = (sx + ex) / 2;
  return `M${sx} ${sy} C ${mid} ${sy}, ${mid} ${ey}, ${ex} ${ey}`;
}

/**
 * Signature Animation #3 — the "One Employee" circuit. One profile card stays
 * anchored while each scroll step lights the next connection, and the record
 * fills in: no re-entry, no second system.
 */
export function PipelineMock({ active }: { active: number }) {
  return (
    <div className="@container relative h-full bg-elevated/40">
      <DesktopCircuit active={active} />
      <CompactCircuit active={active} />
    </div>
  );
}

function DesktopCircuit({ active }: { active: number }) {
  return (
    <div className="absolute inset-0 hidden @4xl:block">
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-60" />
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {STEPS.map((_, index) => {
          const d = wire(index);
          const state = index < active ? "done" : index === active ? "active" : "todo";
          return (
            <g key={index}>
              <path
                d={d}
                fill="none"
                vectorEffect="non-scaling-stroke"
                strokeWidth={1.25}
                strokeDasharray={state === "todo" ? "3 4" : undefined}
                className={cn(
                  "transition-[stroke] duration-500",
                  state === "todo" ? "stroke-line-strong" : "stroke-brand",
                )}
              />
              {state === "active" ? (
                <path
                  d={d}
                  fill="none"
                  pathLength={1}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeDasharray="0.16 1"
                  className="animate-beam stroke-brand [filter:drop-shadow(0_0_4px_var(--color-brand))]"
                  style={cssVars({ "--beam-duration": "1.6s" })}
                />
              ) : null}
            </g>
          );
        })}
      </svg>

      {STEPS.map((step, index) => (
        <StepNode
          key={index}
          index={index}
          label={oneEmployee.steps[index] ?? ""}
          Icon={step.Icon}
          state={index < active ? "done" : index === active ? "active" : "todo"}
          x={index < LEFT ? NODE_X.left : NODE_X.right}
          y={nodeY(index)}
        />
      ))}

      <ProfileCard active={active} />
    </div>
  );
}

function StepNode({
  index,
  label,
  Icon,
  state,
  x,
  y,
}: {
  index: number;
  label: string;
  Icon: ComponentType<IconProps>;
  state: "done" | "active" | "todo";
  x: number;
  y: number;
}) {
  return (
    <div
      className="absolute top-(--y) left-(--x) w-[20%] -translate-1/2"
      style={cssVars({ "--x": `${x}%`, "--y": `${y}%` })}
    >
      <motion.div
        animate={{ scale: state === "active" ? 1.06 : 1 }}
        transition={springs.snappy}
        className={cn(
          "flex items-center gap-2.5 rounded-2xl border p-1.5 pr-3 transition-[background-color,border-color,box-shadow,opacity] duration-500",
          state === "todo" && "border-line bg-elevated/60 opacity-55",
          state === "done" && "border-line-accent bg-elevated",
          state === "active" &&
            "border-brand bg-elevated shadow-[0_0_0_4px_var(--color-brand-tint),0_12px_30px_-12px_var(--color-brand-glow)]",
        )}
      >
        <span
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-xl transition-colors duration-500",
            state === "todo" ? "bg-fg/5 text-fg-muted" : "bg-brand text-on-brand",
          )}
        >
          {state === "done" ? <CheckGlyph size={14} /> : <Icon trigger="static" size={16} />}
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[0.5625rem] text-fg-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="block truncate text-[0.75rem] leading-tight font-semibold text-fg">
            {label}
          </span>
        </span>
      </motion.div>
    </div>
  );
}

function ProfileCard({ active }: { active: number }) {
  return (
    <div
      className="absolute top-(--top) left-(--left) grid h-(--h) w-(--w) grid-rows-[15%_repeat(10,minmax(0,1fr))] rounded-[1.25rem] border border-line bg-elevated px-4 shadow-[0_30px_80px_-30px_var(--color-shadow-strong)]"
      style={cssVars({
        "--top": `${CARD.top}%`,
        "--left": `${CARD.left}%`,
        "--h": `${CARD.height}%`,
        "--w": `${CARD.right - CARD.left}%`,
      })}
    >
      <div className="flex items-center gap-3 border-b border-line">
        <Avatar initials={people.marcus.initials} size="md" status="online" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{people.marcus.name}</span>
          <span className="block truncate text-[0.6875rem] text-fg-muted">
            One employee · one record
          </span>
        </span>
        <ProgressRing value={(active + 1) / STEPS.length} />
      </div>
      {STEPS.slice(1).map((step, row) => {
        const index = row + 1;
        const filled = index <= active;
        return (
          <div
            key={step.field}
            className={cn(
              "flex items-center justify-between gap-3 border-b border-line last:border-b-0",
              index === active && "-mx-4 bg-brand-tint px-4",
            )}
          >
            <span className={cn("text-[0.6875rem]", filled ? "text-fg-2" : "text-fg-muted/60")}>
              {step.field}
            </span>
            <AnimatePresence mode="wait" initial={false}>
              {filled ? (
                <motion.span
                  key="value"
                  initial={{ opacity: 0, x: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.45, ease: ease.outExpo }}
                  className="truncate text-right text-[0.75rem] font-medium text-fg"
                >
                  {step.value}
                </motion.span>
              ) : (
                <motion.span
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-1.5 w-16 rounded-full bg-data-track"
                />
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function ProgressRing({ value }: { value: number }) {
  const r = 14;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid size-9 shrink-0 place-items-center">
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx={18} cy={18} r={r} fill="none" strokeWidth={3} className="stroke-data-track" />
        <motion.circle
          cx={18}
          cy={18}
          r={r}
          fill="none"
          strokeWidth={3}
          strokeLinecap="round"
          className="stroke-brand"
          strokeDasharray={c}
          animate={{ strokeDashoffset: c * (1 - value) }}
          transition={springs.soft}
        />
      </svg>
      <span className="font-mono text-[0.5625rem] font-semibold tabular-nums">
        {Math.round(value * 100)}%
      </span>
    </span>
  );
}

/** Below the wide breakpoint: the card on top, the circuit as a 2-column checklist. */
function CompactCircuit({ active }: { active: number }) {
  const current = STEPS[active];
  return (
    <div className="flex h-full flex-col gap-3 p-4 @4xl:hidden">
      <div className="rounded-2xl border border-line bg-elevated p-3.5 shadow-elevated">
        <div className="flex items-center gap-3">
          <Avatar initials={people.marcus.initials} size="md" status="online" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{people.marcus.name}</span>
            <span className="block truncate text-[0.6875rem] text-fg-muted">
              One employee · one record
            </span>
          </span>
          <ProgressRing value={(active + 1) / STEPS.length} />
        </div>
        <div className="mt-3 flex h-10 items-center justify-between gap-3 rounded-xl bg-brand-tint px-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: ease.outExpo }}
              className="flex w-full items-center justify-between gap-3"
            >
              <MonoLabel className="text-brand">{current?.field}</MonoLabel>
              <span className="truncate text-[0.75rem] font-medium">{current?.value}</span>
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      {/* Two columns from 272px, so even 320px phones fit all 11 steps. */}
      <ol className="grid flex-1 grid-cols-1 content-center gap-1.5 @[17rem]:grid-cols-2">
        {STEPS.map((step, index) => {
          const state = index < active ? "done" : index === active ? "active" : "todo";
          const { Icon } = step;
          return (
            <li
              key={index}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-2 py-1.5 text-[0.6875rem] font-medium transition-colors duration-300",
                state === "todo" && "border-line text-fg-muted",
                state === "done" && "border-line-accent text-fg",
                state === "active" && "border-brand bg-brand-tint text-fg",
              )}
            >
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-md",
                  state === "todo" ? "bg-fg/5" : "bg-brand text-on-brand",
                )}
              >
                {state === "done" ? <CheckGlyph size={11} /> : <Icon trigger="static" size={12} />}
              </span>
              <span className="truncate">{oneEmployee.steps[index]}</span>
            </li>
          );
        })}
      </ol>
      <Chip tone="brand" className="self-center">
        Every change follows the employee automatically
      </Chip>
    </div>
  );
}
