"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { AccessIcon } from "@/components/icons/pillars/pillar-icons";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { apps, people, shortName } from "@/components/mock/demo-data";
import {
  AppMonogram,
  Avatar,
  Chip,
  MockCard,
  MonoLabel,
  StatusDot,
  TickMeter,
  statusLabel,
  type ShiftCode,
  type Status,
} from "@/components/mock/mock-ui";
import { hour12 } from "@/lib/time";

/* Shared entrance: rows cascade in when a tab panel mounts. */
const item = (index: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: ease.outExpo, delay: 0.12 + index * 0.06 },
});

/* HR ------------------------------------------------------------------------ */

const LIFECYCLE = [
  { label: "Profile created", meta: "Google Workspace sync", done: true },
  { label: "Department & manager", meta: `Logistics · ${people.sarah.name}`, done: true },
  { label: "Leave approved", meta: "Jun 10 – 12", done: true },
  { label: "Role change", meta: "Pending review", done: false },
  { label: "Offboarding", meta: "Access revoked from every app at once", done: false },
] as const;

const REPORTS = [
  { person: people.marcus, meta: "Fleet · Midwest" },
  { person: people.jordan, meta: "Joliet DC" },
] as const;

const HEADCOUNT = [
  { name: "Logistics", count: 24 },
  { name: "Sales", count: 12 },
  { name: "IT Operations", count: 8 },
  { name: "Human Resources", count: 5 },
] as const;
const HEADCOUNT_MAX = 24;

export function HrPreview() {
  return (
    <div className="grid h-full gap-3 p-4 @xl:grid-cols-[1.1fr_1fr]">
      <MockCard className="flex flex-col gap-3">
        <motion.div {...item(0)} className="flex items-center gap-3">
          <Avatar initials={people.marcus.initials} size="lg" status="online" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{people.marcus.name}</p>
            <p className="truncate text-[0.6875rem] text-fg-muted">Dispatcher · Logistics</p>
          </div>
        </motion.div>
        <motion.div {...item(1)}>
          <Chip tone="online">
            <CheckGlyph size={10} /> Synced from Google Workspace
          </Chip>
        </motion.div>
        <ol className="relative mt-1 flex flex-col gap-3 pl-5">
          <span
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 left-[0.3125rem] w-px bg-line-strong"
          />
          {LIFECYCLE.map((step, index) => (
            <motion.li key={step.label} {...item(index + 2)} className="relative">
              <span
                className={cn(
                  "absolute top-1 -left-5 size-2.5 rounded-full ring-4 ring-elevated",
                  step.done ? "bg-brand" : "border border-dashed border-fg-muted bg-elevated",
                )}
              />
              <p className="text-[0.75rem] font-medium">{step.label}</p>
              <p className="text-[0.625rem] text-fg-muted">{step.meta}</p>
            </motion.li>
          ))}
        </ol>
        <motion.div {...item(8)} className="mt-auto border-t border-line pt-3">
          <span className="flex items-center justify-between text-[0.6875rem]">
            <span className="font-medium">Leave balance</span>
            <span className="text-fg-muted tabular-nums">14 of 20 days left</span>
          </span>
          <TickMeter value={14 / 20} ticks={20} stretch className="mt-2 h-3" />
        </motion.div>
      </MockCard>
      <div className="hidden flex-col gap-3 @xl:flex">
        <MockCard className="flex flex-1 flex-col">
          <MonoLabel>Reporting lines</MonoLabel>
          <motion.div {...item(1)} className="mt-3 flex items-center gap-2">
            <Avatar initials={people.sarah.initials} size="sm" tone={1} status="online" />
            <span className="min-w-0">
              <span className="block truncate text-[0.6875rem] font-semibold">{people.sarah.name}</span>
              <span className="block truncate text-[0.5625rem] text-fg-muted">
                {people.sarah.role} · Logistics
              </span>
            </span>
          </motion.div>
          <ul className="relative mt-2 ml-3 flex flex-col gap-2 border-l border-line-strong pl-3">
            {REPORTS.map(({ person, meta }, index) => (
              <motion.li key={person.initials} {...item(index + 2)} className="flex items-center gap-2">
                <Avatar initials={person.initials} size="xs" tone={index + 2} status={person.status} />
                <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-medium">{person.name}</span>
                <span className="shrink-0 text-[0.5625rem] text-fg-muted">{meta}</span>
              </motion.li>
            ))}
            <motion.li {...item(4)} className="text-[0.5625rem] text-fg-muted">
              + 22 more in Logistics
            </motion.li>
          </ul>
          <div className="mt-auto border-t border-line pt-3">
            <MonoLabel>Headcount by department</MonoLabel>
            <ul className="mt-2.5 flex flex-col gap-2">
              {HEADCOUNT.map((dept, index) => (
                <motion.li
                  key={dept.name}
                  {...item(index + 4)}
                  className="grid grid-cols-[6.5rem_1fr_1.5rem] items-center gap-2 text-[0.625rem]"
                >
                  <span className="truncate text-fg-2">{dept.name}</span>
                  <TickMeter value={dept.count / HEADCOUNT_MAX} ticks={24} tone="data" stretch className="h-2.5" />
                  <span className="text-right font-medium tabular-nums">{dept.count}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </MockCard>
        <MockCard>
          <MonoLabel>Company holidays</MonoLabel>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <Chip>Fri · Jun 19</Chip>
            <Chip>Mon · Sep 7</Chip>
            <Chip tone="brand">Leave balance synced</Chip>
          </div>
        </MockCard>
      </div>
    </div>
  );
}

/* Operations ---------------------------------------------------------------- */

const CREW: readonly {
  person: (typeof people)[keyof typeof people];
  status: Status;
  code: ShiftCode;
  /** Planned window, hours after midnight. */
  from: number;
  to: number;
  /** Clock-in before the planned start (drawn hatched). */
  clockIn?: number;
}[] = [
  { person: people.marcus, status: "online", code: "D1", from: 7, to: 15 },
  { person: people.jordan, status: "idle", code: "D1", from: 6.5, to: 14.5, clockIn: 6 },
  { person: people.sarah, status: "online", code: "D1", from: 9, to: 17 },
  { person: people.emily, status: "offline", code: "D2", from: 15, to: 23 },
  { person: people.david, status: "absent", code: "V", from: 7, to: 15 },
];
const DAY = { from: 6, to: 23 };
const NOW = 11.5;

export function OperationsPreview() {
  const span = DAY.to - DAY.from;
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[0.75rem] font-semibold">Availability · Joliet DC</span>
        <span className="flex gap-1.5">
          <Chip tone="online">3 on shift</Chip>
          <Chip tone="absent">1 absent</Chip>
        </span>
      </div>
      <MockCard className="relative flex flex-1 flex-col justify-around gap-2 p-3">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-(--now) z-10 w-px bg-brand"
          style={cssVars({ "--now": `calc(8.25rem + (100% - 9rem) * ${(NOW - DAY.from) / span})` })}
        >
          <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand" />
        </span>
        {CREW.map((row, index) => (
          <motion.div
            key={row.person.initials}
            {...item(index)}
            className="flex items-center gap-2"
          >
            <span className="flex w-28 shrink-0 items-center gap-2">
              <Avatar initials={row.person.initials} size="xs" status={row.status} tone={index} />
              <span className="truncate text-[0.6875rem] font-medium">
                {row.person.name.split(" ")[0]}
              </span>
            </span>
            {/* hatched = clocked in outside the shift · dashed = planned window ·
                solid = worked so far · V = vacation */}
            <span className="relative h-5 flex-1 rounded-md bg-data-track/60">
              {row.clockIn !== undefined ? (
                <motion.span
                  title="Clocked in before the shift"
                  className="absolute inset-y-0 left-(--from) w-(--w) origin-right rounded-l-md bg-hatch ring-1 ring-data-hatch/50 ring-inset"
                  style={cssVars({
                    "--from": `${((row.clockIn - DAY.from) / span) * 100}%`,
                    "--w": `${((row.from - row.clockIn) / span) * 100}%`,
                  })}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, ease: ease.outExpo, delay: 0.5 + index * 0.06 }}
                />
              ) : null}
              <motion.span
                className={cn(
                  "absolute inset-y-0 left-(--from) w-(--w) origin-left overflow-hidden rounded-md border",
                  row.status === "absent"
                    ? "border-transparent bg-shift-v"
                    : "border-dashed border-data-plan",
                  row.clockIn !== undefined && "rounded-l-none border-l-0",
                )}
                style={cssVars({
                  "--from": `${((row.from - DAY.from) / span) * 100}%`,
                  "--w": `${((row.to - row.from) / span) * 100}%`,
                })}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: ease.outExpo, delay: 0.15 + index * 0.06 }}
              >
                {row.status === "online" || row.status === "idle" ? (
                  <span
                    className={cn(
                      "absolute inset-y-0 left-0 w-(--done)",
                      row.status === "online" ? "bg-brand/85" : "bg-data-in",
                    )}
                    style={cssVars({
                      "--done": `${(Math.min(1, Math.max(0, (NOW - row.from) / (row.to - row.from)))) * 100}%`,
                    })}
                  />
                ) : null}
                <span
                  className={cn(
                    "absolute top-1/2 right-1.5 -translate-y-1/2 font-mono text-[0.5rem] font-semibold",
                    row.status === "absent" ? "text-shift-v-ink" : "text-fg-muted",
                  )}
                >
                  {row.code}
                </span>
              </motion.span>
            </span>
          </motion.div>
        ))}
      </MockCard>
      <div className="flex items-center justify-between font-mono text-[0.5625rem] text-fg-muted">
        <span>{hour12(DAY.from)}</span>
        <span className="text-brand-ink">Now {hour12(NOW)} · 3h 30m left on Morning</span>
        <span>{hour12(DAY.to)}</span>
      </div>
    </div>
  );
}

/* IT & Administration ------------------------------------------------------- */

const POLICIES = [
  { label: "Single Sign-On enforced", on: true },
  { label: "2FA required for all roles", on: true },
  { label: "Auto-revoke on team change", on: true },
] as const;

const MATRIX = {
  roles: ["Admin", "Editor", "Viewer"],
  apps: [apps.console, apps.portal, apps.finance, apps.docs],
  grid: [
    [true, true, true, true],
    [false, true, true, true],
    [false, false, false, true],
  ],
} as const;

export function ItPreview() {
  const [policies, setPolicies] = useState<boolean[]>(POLICIES.map((policy) => policy.on));
  return (
    <div className="grid h-full grid-rows-[auto_1fr] gap-3 p-4 @xl:grid-cols-[1fr_1.15fr] @xl:grid-rows-1">
      <div className="flex flex-col gap-3">
        <motion.div
          {...item(0)}
          className="flex items-start gap-2.5 rounded-xl border border-line-accent bg-brand-tint p-2.5"
        >
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-brand text-on-brand">
            <AccessIcon trigger="static" size={13} strokeWidth={2} />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.6875rem] font-semibold">Security alert · now</span>
            <span className="block text-[0.625rem] text-fg-2">
              New device sign-in for {shortName(people.tyler)} — verified with 2FA
            </span>
          </span>
        </motion.div>
        <MockCard className="flex flex-col gap-3 @xl:flex-1 @xl:justify-around @xl:gap-2">
          {POLICIES.map((policy, index) => {
            const on = policies[index] ?? false;
            return (
              <motion.button
                key={policy.label}
                {...item(index + 1)}
                type="button"
                role="switch"
                aria-checked={on}
                onClick={() =>
                  setPolicies((current) =>
                    current.map((value, i) => (i === index ? !value : value)),
                  )
                }
                className="flex items-center justify-between gap-3 text-left"
              >
                <span className="text-[0.6875rem] font-medium">{policy.label}</span>
                <span
                  className={cn(
                    "flex h-4.5 w-8 shrink-0 items-center rounded-full p-0.5 transition-colors duration-300",
                    on ? "bg-brand" : "bg-fg/15",
                  )}
                >
                  <motion.span
                    className="size-3.5 rounded-full bg-elevated shadow-elevated"
                    animate={{ x: on ? 14 : 0 }}
                    transition={springs.snappy}
                  />
                </span>
              </motion.button>
            );
          })}
        </MockCard>
      </div>
      <MockCard className="flex flex-col">
        <div className="flex items-center justify-between">
          <MonoLabel>Role-based access</MonoLabel>
          <Chip mono>OAuth · OIDC · SAML</Chip>
        </div>
        <table className="mt-3 w-full flex-1 border-separate border-spacing-y-1 text-[0.625rem]">
          <thead>
            <tr>
              <th className="w-14" />
              {MATRIX.apps.map((app) => (
                <th key={app.name} className="pb-1 font-normal">
                  <AppMonogram label={app.monogram} className="mx-auto size-6 text-[0.5rem]" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MATRIX.roles.map((role, r) => (
              <tr key={role}>
                <td className="font-medium text-fg-2">{role}</td>
                {MATRIX.grid[r]?.map((allowed, c) => (
                  <td key={c} className="text-center">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ ...springs.bouncy, delay: 0.2 + (r * 4 + c) * 0.03 }}
                      className={cn(
                        "mx-auto grid size-5 place-items-center rounded-md",
                        allowed
                          ? "bg-status-online/15 text-status-online"
                          : "bg-fg/5 text-fg-muted",
                      )}
                    >
                      {allowed ? <CheckGlyph size={11} /> : "–"}
                    </motion.span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </MockCard>
    </div>
  );
}

/* Management ---------------------------------------------------------------- */

const KPIS = [
  { label: "Working now", value: "142", status: "online" as Status },
  { label: "Absent today", value: "6", status: "absent" as Status },
  { label: "Sensitive access", value: "9", status: "idle" as Status },
  { label: "Approvals today", value: "4", status: "offline" as Status },
] as const;

const USAGE = [
  { team: "Operations", value: 0.92 },
  { team: "Sales", value: 0.81 },
  { team: "Support", value: 0.74 },
  { team: "IT Operations", value: 0.97 },
] as const;

export function ManagementPreview() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="grid grid-cols-2 gap-2 @xl:grid-cols-4">
        {KPIS.map((kpi, index) => (
          <motion.div key={kpi.label} {...item(index)}>
            <MockCard className="p-2.5">
              <span className="flex items-center gap-1.5 text-[0.625rem] text-fg-muted">
                <StatusDot status={kpi.status} className="size-1.5" />
                {kpi.label}
              </span>
              <span className="mt-1 block text-[1.25rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                {kpi.value}
              </span>
              <span className="sr-only">{statusLabel[kpi.status]}</span>
            </MockCard>
          </motion.div>
        ))}
      </div>
      <MockCard className="flex flex-1 flex-col justify-around gap-2">
        <div className="flex items-center justify-between">
          <MonoLabel>Software usage by team</MonoLabel>
          <span className="text-[0.625rem] text-fg-muted">Active / assigned</span>
        </div>
        {USAGE.map((row, index) => (
          <motion.div
            key={row.team}
            {...item(index + 2)}
            className="grid grid-cols-[6rem_1fr_2.5rem] items-center gap-3"
          >
            <span className="truncate text-[0.6875rem] text-fg-2">{row.team}</span>
            <TickMeter value={row.value} ticks={28} stretch className="h-3" />
            <span className="text-right text-[0.6875rem] font-semibold tabular-nums">
              {Math.round(row.value * 100)}%
            </span>
          </motion.div>
        ))}
      </MockCard>
    </div>
  );
}
