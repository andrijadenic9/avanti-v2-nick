"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { company, people, type DemoPerson } from "@/components/mock/demo-data";
import {
  Avatar,
  Chip,
  MockCard,
  MonoLabel,
  ShiftPill,
  statusBgClass,
  type ShiftCode,
  type Status,
} from "@/components/mock/mock-ui";
import { hour12 } from "@/lib/time";

/* Hardcoded crew and requests — a visual demo, no backend. ------------------ */

type Shift = {
  person: DemoPerson;
  status: Status;
  team: string;
  /** App shift code: D1 day · D2 late · N night · V vacation. */
  code: ShiftCode;
  /** Planned window, in hours after midnight. */
  from: number;
  to: number;
  /** Actual clock-in when it fell outside the planned window (hatched). */
  clockIn?: number;
};

const SHIFTS: readonly Shift[] = [
  { person: people.marcus, status: "online", team: "Fleet · Midwest", code: "D1", from: 7, to: 15 },
  {
    person: people.jordan,
    status: "idle",
    team: "Joliet DC",
    code: "D1",
    from: 6,
    to: 14,
    clockIn: 5 + 40 / 60,
  },
  { person: people.sarah, status: "online", team: "Operations", code: "D1", from: 9, to: 17 },
  { person: people.emily, status: "offline", team: "Support", code: "D2", from: 15, to: 23 },
  { person: people.david, status: "absent", team: "Sales", code: "V", from: 8, to: 16 },
];

type Request = {
  id: string;
  person: DemoPerson;
  dates: string;
  days: number;
  kind: string;
  code: ShiftCode;
};

const REQUESTS: readonly Request[] = [
  { id: "r1", person: people.jordan, dates: "Jun 22 – 26", days: 5, kind: "Vacation", code: "V" },
  { id: "r2", person: people.maya, dates: "Jul 2", days: 1, kind: "Personal day", code: "O" },
];

const COVERAGE: readonly { status: Status; label: string }[] = [
  { status: "online", label: "3 on shift" },
  { status: "offline", label: "1 upcoming" },
  { status: "absent", label: "1 on leave" },
];

/** Simulated clock: starts at 11:30 and advances one minute per second. */
const START = 11.5;

function hm(hours: number) {
  const total = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

/** 11.5 → "11:30 AM" (US 12-hour clock). */
const clock = hour12;

/** Platform · Module 4 — live shift progress and one-click leave approvals. */
export function ShiftBoard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = usePrefersReducedMotion();
  const tick = useTicker(1000, inView && !reduce);
  const now = START + tick / 60;

  const [decisions, setDecisions] = useState<Record<string, "approved" | "declined">>({});
  const pending = REQUESTS.filter((request) => !decisions[request.id]).length;

  return (
    <div ref={ref} className="@container flex h-full flex-col gap-3 bg-elevated/60 p-3 @2xl:p-4">
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="flex items-center gap-2 text-[0.8125rem] font-semibold">
          Workforce today
          <Chip tone="brand" mono>
            <span className="size-1.5 animate-pulse-soft rounded-full bg-brand" />
            {clock(now)} {company.timezone}
          </Chip>
        </span>
        <MonoLabel className="hidden @md:inline">Fri · Jun 19 is a company holiday</MonoLabel>
      </div>

      <div className="grid min-h-0 flex-1 gap-3 @2xl:grid-cols-[1.35fr_1fr]">
        {/* Live shifts -------------------------------------------------- */}
        <MockCard className="flex min-h-0 flex-col gap-1 overflow-hidden">
          <div className="flex items-center justify-between px-0.5 pb-1.5">
            <MonoLabel>Active shifts</MonoLabel>
            <MonoLabel>Remaining</MonoLabel>
          </div>
          <ul className="flex flex-col">
            {SHIFTS.map((shift, index) => {
              const span = shift.to - shift.from;
              const elapsed = Math.min(1, Math.max(0, (now - shift.from) / span));
              const upcoming = now < shift.from;
              const onLeave = shift.status === "absent";
              const early = shift.clockIn === undefined ? 0 : shift.from - shift.clockIn;
              return (
                <li
                  key={shift.person.initials}
                  className={cn(
                    "grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 border-t border-line py-2.5 first:border-t-0",
                    index < 3 ? "grid" : "hidden @2xl:grid",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Avatar initials={shift.person.initials} status={shift.status} size="xs" />
                    <span className="min-w-0">
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="truncate text-[0.6875rem] font-semibold">
                          {shift.person.name}
                        </span>
                        <ShiftPill code={shift.code} className="py-0 text-[0.5625rem]" />
                      </span>
                      <span className="block truncate text-[0.5625rem] text-fg-muted">
                        {shift.team} · {clock(shift.from)} – {clock(shift.to)}
                      </span>
                    </span>
                  </span>
                  <span className="text-right font-mono text-[0.625rem] tabular-nums">
                    {onLeave ? (
                      <Chip tone="absent">On leave</Chip>
                    ) : upcoming ? (
                      <span className="text-fg-muted">Starts {clock(shift.from)}</span>
                    ) : (
                      <span className="font-semibold">{hm(shift.to - now)}</span>
                    )}
                  </span>
                  {/* App chart language: hatched = clocked in outside the shift,
                      dashed = the planned window, solid = worked so far. */}
                  <span className="col-span-2 flex h-2 gap-0.5">
                    {early > 0 ? (
                      <span
                        title="Clocked in before the shift"
                        className="h-full grow-(--n) basis-0 rounded-full bg-hatch ring-1 ring-data-hatch/50 ring-inset"
                        style={cssVars({ "--n": early })}
                      />
                    ) : null}
                    <span
                      className={cn(
                        "relative h-full grow-(--n) basis-0 overflow-hidden rounded-full border border-dashed",
                        onLeave ? "border-transparent bg-shift-v" : "border-data-plan",
                      )}
                      style={cssVars({ "--n": span })}
                    >
                      <span
                        className="absolute inset-0 origin-left scale-x-(--v) rounded-full bg-brand transition-transform duration-1000 ease-linear"
                        style={cssVars({ "--v": onLeave || upcoming ? 0 : elapsed })}
                      />
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-2.5 text-[0.625rem] text-fg-2">
            <span className="font-medium text-fg">Coverage</span>
            {COVERAGE.map(({ status, label }) => (
              <span key={label} className="flex items-center gap-1">
                <span className={cn("size-1.5 rounded-full", statusBgClass(status))} />
                {label}
              </span>
            ))}
          </div>
        </MockCard>

        {/* Leave approvals ---------------------------------------------- */}
        <MockCard className="flex min-h-0 flex-col gap-2.5 overflow-hidden">
          <div className="flex items-center justify-between">
            <MonoLabel>Leave requests</MonoLabel>
            <span className="relative grid h-5 min-w-5 place-items-center overflow-hidden rounded-full bg-brand-tint px-1.5 text-[0.625rem] font-semibold text-brand tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={pending}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={springs.snappy}
                >
                  {pending}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <ul className="flex flex-col gap-2">
            {REQUESTS.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                decision={decisions[request.id]}
                onDecide={(decision) =>
                  setDecisions((current) => ({ ...current, [request.id]: decision }))
                }
              />
            ))}
          </ul>
          <div className="hidden flex-col gap-1.5 @md:flex">
            <MonoLabel>Recently approved</MonoLabel>
            <span className="flex items-center gap-2 rounded-xl bg-status-online/8 px-2.5 py-2">
              <Avatar initials={people.hannah.initials} size="xs" tone={2} />
              <span className="min-w-0 flex-1 truncate text-[0.625rem]">
                <span className="font-semibold">{people.hannah.name}</span>
                <span className="text-fg-muted"> · Jun 15 – 17</span>
              </span>
              <Chip tone="online">
                <CheckGlyph size={9} /> Approved
              </Chip>
            </span>
          </div>

          <div className="mt-auto hidden flex-col gap-2 border-t border-line pt-2.5 @md:flex">
            <span className="flex items-center justify-between text-[0.625rem]">
              <span className="font-medium">Company holidays</span>
              <span className="text-fg-muted">synced to leave balances</span>
            </span>
            <span className="flex flex-wrap gap-1">
              <Chip>Fri · Jun 19</Chip>
              <Chip>Mon · Sep 7</Chip>
            </span>
            {Object.keys(decisions).length > 0 ? (
              <button
                type="button"
                onClick={() => setDecisions({})}
                className="self-start text-[0.625rem] font-medium text-fg-muted underline-offset-2 hover:text-fg hover:underline"
              >
                Reset demo
              </button>
            ) : null}
          </div>
        </MockCard>
      </div>
    </div>
  );
}

function RequestCard({
  request,
  decision,
  onDecide,
}: {
  request: Request;
  decision: "approved" | "declined" | undefined;
  onDecide: (decision: "approved" | "declined") => void;
}) {
  return (
    <motion.li
      layout
      transition={springs.soft}
      className={cn(
        "rounded-xl border p-2.5 transition-colors duration-500",
        decision === "approved"
          ? "border-transparent bg-status-online/10"
          : decision === "declined"
            ? "border-line bg-page/40 opacity-70"
            : "border-line bg-elevated",
      )}
    >
      <div className="flex items-center gap-2">
        <Avatar initials={request.person.initials} size="xs" tone={1} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.6875rem] font-semibold">
            {request.person.name}
          </span>
          <span className="flex min-w-0 items-center gap-1 text-[0.5625rem] text-fg-muted">
            <ShiftPill code={request.code} className="py-0 text-[0.5625rem]" />
            <span className="truncate">
              {request.kind} · {request.dates} · {request.days}{" "}
              {request.days === 1 ? "day" : "days"}
            </span>
          </span>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={decision ?? "pending"}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={springs.bouncy}
          >
            {decision === "approved" ? (
              <Chip tone="online">
                <CheckGlyph size={9} /> Approved
              </Chip>
            ) : decision === "declined" ? (
              <Chip>Declined</Chip>
            ) : (
              <Chip tone="idle">Pending</Chip>
            )}
          </motion.span>
        </AnimatePresence>
      </div>
      <AnimatePresence initial={false}>
        {decision ? null : (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: ease.outExpo }}
            className="overflow-hidden"
          >
            <div className="flex gap-1.5 pt-2.5">
              <button
                type="button"
                onClick={() => onDecide("approved")}
                className="flex-1 rounded-full bg-linear-to-b from-btn-from to-btn-to px-2 py-1.5 text-[0.6875rem] font-semibold text-on-brand shadow-brand transition-[filter] hover:brightness-106"
              >
                Approve
              </button>
              <button
                type="button"
                onClick={() => onDecide("declined")}
                className="rounded-full border border-line px-2.5 py-1.5 text-[0.6875rem] font-medium text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
              >
                Decline
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
