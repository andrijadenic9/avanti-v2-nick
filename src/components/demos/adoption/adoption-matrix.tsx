"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { apps } from "@/components/mock/demo-data";
import { AppMonogram, Chip, MonoLabel } from "@/components/mock/mock-ui";

/* Mock adoption data: [assigned seats, active users] per app × team. `null`
   means the app is not assigned to that team. Hardcoded — no backend. */
const TEAMS = ["Sales", "Operations", "IT", "Finance"] as const;
type Seat = readonly [assigned: number, active: number] | null;

const ROWS: readonly { app: { name: string; monogram: string }; seats: readonly Seat[] }[] = [
  {
    app: apps.workspace,
    seats: [
      [24, 23],
      [38, 36],
      [12, 12],
      [10, 10],
    ],
  },
  { app: apps.salesDesk, seats: [[24, 21], null, [2, 1], [4, 2]] },
  {
    app: apps.finance,
    seats: [
      [6, 2],
      [8, 3],
      [2, 1],
      [10, 9],
    ],
  },
  { app: apps.fieldOps, seats: [null, [38, 33], [4, 2], null] },
  {
    app: apps.analytics,
    seats: [
      [10, 6],
      [12, 4],
      [6, 5],
      [10, 8],
    ],
  },
  { app: apps.assets, seats: [[6, 1], [20, 12], [12, 11], null] },
];

/** Sequential scale: one hue, light → dark (5 steps). */
const STEPS = [
  { min: 0, cell: "bg-brand/12", text: "text-fg" },
  { min: 0.25, cell: "bg-brand/28", text: "text-fg" },
  { min: 0.5, cell: "bg-brand/48", text: "text-fg" },
  { min: 0.7, cell: "bg-brand/72", text: "text-on-brand" },
  { min: 0.85, cell: "bg-brand", text: "text-on-brand" },
] as const;

function step(rate: number) {
  return [...STEPS].reverse().find((entry) => rate >= entry.min) ?? STEPS[0];
}

const pct = (rate: number) => `${Math.round(rate * 100)}%`;

type Cell = { app: string; team: string; assigned: number; active: number };

const CELLS: readonly Cell[] = ROWS.flatMap((row) =>
  row.seats.flatMap((seat, index) =>
    seat
      ? [{ app: row.app.name, team: TEAMS[index] ?? "", assigned: seat[0], active: seat[1] }]
      : [],
  ),
);
const byRate = [...CELLS].sort((a, b) => a.active / a.assigned - b.active / b.assigned);
const UNDERUSED = byRate[0];
const TOP = byRate[byRate.length - 1];

const TEAM_TOTALS = TEAMS.map((team, index) => {
  const seats = ROWS.map((row) => row.seats[index]).filter(
    (seat): seat is NonNullable<Seat> => !!seat,
  );
  return {
    team,
    assigned: seats.reduce((sum, seat) => sum + seat[0], 0),
    active: seats.reduce((sum, seat) => sum + seat[1], 0),
  };
});
const UNUSED_SEATS = CELLS.reduce((sum, cell) => sum + cell.assigned - cell.active, 0);
const MAX_ASSIGNED = Math.max(...TEAM_TOTALS.map((entry) => entry.assigned));

type View = "heatmap" | "bars";

/** Platform · Module 3 — assigned seats vs. active adoption across teams. */
export function AdoptionMatrix() {
  const [view, setView] = useState<View>("heatmap");
  const [focus, setFocus] = useState<Cell | null>(null);

  return (
    <div className="@container flex h-full flex-col bg-elevated/60 p-4 @2xl:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[0.8125rem] font-semibold">Application adoption</p>
          <MonoLabel>Assigned seats vs. active use · last 30 days</MonoLabel>
        </div>
        <div role="group" aria-label="Chart view" className="flex rounded-full bg-fg/6 p-0.5">
          {(["heatmap", "bars"] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={cn(
                "relative isolate rounded-full px-3 py-1 text-[0.6875rem] font-semibold transition-colors",
                view === id ? "text-fg" : "text-fg-muted hover:text-fg-2",
              )}
            >
              {view === id ? (
                <motion.span
                  layoutId="adoption-view-pill"
                  transition={springs.snappy}
                  className="absolute inset-0 -z-10 rounded-full bg-elevated shadow-elevated"
                />
              ) : null}
              {id === "heatmap" ? "Heatmap" : "Seats vs. active"}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-4 min-h-0 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: ease.outExpo }}
            className="h-full"
          >
            {view === "heatmap" ? <Heatmap focus={focus} onFocus={setFocus} /> : <Bars />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
        {TOP ? (
          <Chip tone="online">
            Heavily adopted · {TOP.app} in {TOP.team} {pct(TOP.active / TOP.assigned)}
          </Chip>
        ) : null}
        {UNDERUSED ? (
          <Chip tone="idle">
            Underused · {UNDERUSED.app} in {UNDERUSED.team}{" "}
            {pct(UNDERUSED.active / UNDERUSED.assigned)}
          </Chip>
        ) : null}
        <Chip tone="brand">Rationalize · {UNUSED_SEATS} unused seats</Chip>
      </div>
    </div>
  );
}

function Heatmap({ focus, onFocus }: { focus: Cell | null; onFocus: (cell: Cell | null) => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1">
        <table className="h-full w-full table-fixed border-separate border-spacing-1 text-left">
          <caption className="sr-only">Active adoption rate per application and team</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[38%] @2xl:w-[32%]">
                <span className="sr-only">Application</span>
              </th>
              {TEAMS.map((team) => (
                <th
                  key={team}
                  scope="col"
                  className="pb-1 text-center text-[0.5625rem] font-medium text-fg-muted @2xl:text-[0.625rem]"
                >
                  {team}
                </th>
              ))}
            </tr>
          </thead>
          <tbody onMouseLeave={() => onFocus(null)}>
            {ROWS.map((row, rowIndex) => (
              <tr key={row.app.name}>
                <th scope="row" className="pr-1 font-normal">
                  <span className="flex items-center gap-2">
                    <AppMonogram
                      label={row.app.monogram}
                      tone="neutral"
                      className="size-6 rounded-md text-[0.5rem]"
                    />
                    <span className="truncate text-[0.6875rem] font-medium">{row.app.name}</span>
                  </span>
                </th>
                {row.seats.map((seat, index) => {
                  const team = TEAMS[index] ?? "";
                  if (!seat) {
                    return (
                      <td
                        key={team}
                        className="h-9 rounded-lg border border-dashed border-line text-center text-[0.625rem] text-fg-muted"
                      >
                        <span aria-label="Not assigned">—</span>
                      </td>
                    );
                  }
                  const rate = seat[1] / seat[0];
                  const tone = step(rate);
                  const cell: Cell = {
                    app: row.app.name,
                    team,
                    assigned: seat[0],
                    active: seat[1],
                  };
                  const isFocus = focus?.app === cell.app && focus.team === team;
                  return (
                    <td key={team} className="h-9 p-0">
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.45,
                          ease: ease.outExpo,
                          delay: rowIndex * 0.05 + index * 0.03,
                        }}
                        onMouseEnter={() => onFocus(cell)}
                        onFocus={() => onFocus(cell)}
                        onBlur={() => onFocus(null)}
                        aria-label={`${cell.app}, ${team}: ${seat[1]} of ${seat[0]} seats active (${pct(rate)})`}
                        className={cn(
                          "grid size-full place-items-center rounded-lg font-mono text-[0.625rem] font-semibold tabular-nums ring-offset-2 ring-offset-elevated transition-shadow",
                          tone.cell,
                          tone.text,
                          isFocus && "ring-2 ring-fg",
                        )}
                      >
                        {pct(rate)}
                      </motion.button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
        <p className="min-h-4 text-[0.6875rem] text-fg-2" aria-live="polite">
          {focus ? (
            <>
              <span className="font-semibold text-fg">
                {focus.app} · {focus.team}
              </span>{" "}
              — {focus.active} of {focus.assigned} seats active
            </>
          ) : (
            "Hover a cell to compare seats with active use"
          )}
        </p>
        <span className="flex items-center gap-2" aria-hidden="true">
          <span className="font-mono text-[0.5625rem] text-fg-muted">0%</span>
          <span className="flex gap-0.5">
            {STEPS.map((entry) => (
              <span key={entry.min} className={cn("h-2 w-5 rounded-sm", entry.cell)} />
            ))}
          </span>
          <span className="font-mono text-[0.5625rem] text-fg-muted">100%</span>
        </span>
      </div>
    </div>
  );
}

function Bars() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-4 text-[0.625rem] text-fg-2">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm border border-dashed border-data-plan" /> Assigned seats
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-brand" /> Active users
        </span>
      </div>
      <ul className="mt-4 flex flex-1 flex-col justify-around gap-3">
        {TEAM_TOTALS.map((entry, index) => {
          const assigned = entry.assigned / MAX_ASSIGNED;
          const active = entry.active / MAX_ASSIGNED;
          return (
            <li key={entry.team} className="grid grid-cols-[5rem_1fr_4.5rem] items-center gap-3">
              <span className="text-[0.75rem] font-medium">{entry.team}</span>
              <span className="relative h-5">
                {/* dashed = assigned (planned) seats · solid = active users.
                    Width is set up front so the dashes never stretch. */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, ease: ease.outExpo, delay: index * 0.06 }}
                  className="absolute inset-y-0 left-0 w-(--w) origin-left rounded-r-md border border-l-0 border-dashed border-data-plan bg-data-track/40"
                  style={cssVars({ "--w": `${assigned * 100}%` })}
                />
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: active }}
                  transition={{ duration: 0.9, ease: ease.outExpo, delay: 0.15 + index * 0.06 }}
                  className="absolute inset-y-1 left-0 w-full origin-left rounded-r-md bg-brand"
                />
                <span className="absolute inset-y-0 left-0 w-px bg-fg/30" aria-hidden="true" />
              </span>
              <span className="text-right font-mono text-[0.6875rem] tabular-nums">
                <span className="font-semibold">{entry.active}</span>
                <span className="text-fg-muted"> / {entry.assigned}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
