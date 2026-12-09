"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { CalendarIcon } from "@/components/icons/concepts/concept-icons";
import {
  AccessIcon,
  ActivityIcon,
  AppsIcon,
  PeopleIcon,
  ReportsIcon,
  WorkforceIcon,
} from "@/components/icons/pillars/pillar-icons";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { apps, company, firstName, people, shortName } from "@/components/mock/demo-data";
import { clock12, hourRange, hourTick } from "@/lib/time";
import {
  AppMonogram,
  Avatar,
  Chip,
  MockCard,
  MockCardHeader,
  MockWindow,
  MonoLabel,
  ShiftPill,
  StatusDot,
  TickMeter,
  shiftFillClass,
  type ShiftCode,
  type Status,
} from "@/components/mock/mock-ui";
import { Sparkline } from "@/components/mock/sparkline";
import { DockPanel, useConvergenceComplete } from "./convergence-context";

/* Live data ---------------------------------------------------------------- */

const STATUS_DRIFT = [
  [0, 0, 0, 0],
  [1, -1, 0, 0],
  [2, -1, -1, 0],
  [1, 0, -1, 0],
  [-1, 1, 0, 0],
  [0, 1, -1, 0],
] as const;

const ACTIVITY_LOG = [
  { text: `${people.hannah.name} signed in via SSO`, tag: "SSO" },
  { text: "Shift started · Joliet DC", tag: "Shift" },
  { text: "Google Workspace sync · 3 profiles updated", tag: "Sync" },
  { text: `Leave approved · ${people.marcus.name}`, tag: "Leave" },
  { text: "Role updated · IT Operations", tag: "Access" },
  { text: "Weekly performance report generated", tag: "Report" },
] as const;

const DEPARTMENTS = [
  { name: "Operations", count: 58 },
  { name: "Sales", count: 34 },
  { name: "Customer Support", count: 26 },
  { name: "IT Operations", count: 14 },
] as const;

const ADOPTION = [0.96, 0.88, 0.74, 0.91, 0.62, 0.8] as const;

/** The day's shift rotation in the app's codes: Night · Day · Late. */
const SHIFT_BLOCKS: readonly { code: ShiftCode; from: number; to: number }[] = [
  { code: "N", from: 0, to: 7 },
  { code: "D1", from: 7, to: 15 },
  { code: "D2", from: 15, to: 23 },
];

const SITES = [
  { name: "Joliet DC", count: 18 },
  { name: "Dallas Hub", count: 14 },
  { name: company.hq, count: 10 },
] as const;

const SPARK = [12, 15, 13, 18, 17, 22, 19, 24, 23, 28, 26, 31, 29, 34] as const;

const LAUNCHER = [
  apps.workspace,
  apps.portal,
  apps.fieldOps,
  apps.finance,
  apps.docs,
  apps.analytics,
];

const NAV = [
  { label: "Overview", Icon: ReportsIcon, active: true },
  { label: "People", Icon: PeopleIcon },
  { label: "Access", Icon: AccessIcon },
  { label: "Apps", Icon: AppsIcon },
  { label: "Workforce", Icon: WorkforceIcon },
  { label: "Activity", Icon: ActivityIcon },
] as const;

function clock(tick: number) {
  return clock12(9 * 60 + 41 + tick);
}

/**
 * The unified Avanti Hub dashboard — the destination of the Convergence Hero.
 * Every region is a <DockPanel/> that a fragment snaps into. Live details
 * (status counts, activity log, launching app) tick while visible.
 */
export function HeroDashboardMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const reduce = usePrefersReducedMotion();
  const complete = useConvergenceComplete();
  const tick = useTicker(2800, inView && complete && !reduce);

  return (
    <div ref={ref} className="@container h-full">
      <MockWindow
        title={
          <span className="flex items-center gap-1.5">
            <span className="text-fg">Avanti Hub</span>
            <span className="text-fg-muted">/</span>
            <span>Overview</span>
          </span>
        }
        right={
          <span className="flex items-center gap-2">
            <AnimatePresence initial={false}>
              {complete ? (
                <motion.span
                  key="unified"
                  initial={{ opacity: 0, scale: 0.6, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={springs.bouncy}
                >
                  <Chip tone="solid">
                    <CheckGlyph size={10} />
                    <span className="hidden @md:inline">All systems</span> unified
                  </Chip>
                </motion.span>
              ) : null}
            </AnimatePresence>
            <Avatar initials={people.sarah.initials} size="xs" tone={2} />
          </span>
        }
      >
        <div className="flex h-full">
          <Sidebar />
          {/* Rows stretch to fill the artboard (see DASHBOARD_CANVAS in convergence-stage). */}
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-2 p-2 @2xl:grid-cols-12 @2xl:gap-2.5 @2xl:p-3 @4xl:grid-rows-[auto_minmax(0,1fr)_minmax(0,1fr)] @4xl:gap-3 @4xl:p-4">
            <OverviewHeader tick={tick} />
            <OrgPanel tick={tick} />
            <LauncherPanel tick={tick} />
            <ShiftPanel />
            <LeavePanel complete={complete} />
            <ActivityPanel tick={tick} />
          </div>
        </div>
      </MockWindow>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="hidden w-44 shrink-0 flex-col border-r border-line p-3 @4xl:flex">
      <div className="flex items-center gap-2 px-2 pt-1 pb-4">
        <AvantiLogo className="size-5" />
        <span className="text-[0.75rem] font-semibold tracking-[-0.01em]">Avanti Hub</span>
      </div>
      <nav aria-hidden="true" className="flex flex-col gap-0.5">
        {NAV.map(({ label, Icon, ...item }) => (
          <span
            key={label}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[0.6875rem] font-medium",
              "active" in item ? "bg-brand-tint text-brand" : "text-fg-2",
            )}
          >
            <Icon trigger="static" size={14} />
            {label}
          </span>
        ))}
      </nav>
      <div className="mt-auto rounded-xl border border-line bg-page/60 p-2.5">
        <span className="flex items-center gap-1.5 text-[0.625rem] font-medium text-fg">
          <StatusDot status="online" live />
          Google Workspace
        </span>
        <span className="mt-1 block text-[0.625rem] text-fg-muted">Auto-sync · 2 min ago</span>
      </div>
    </aside>
  );
}

function OverviewHeader({ tick }: { tick: number }) {
  return (
    <div className="col-span-12 hidden items-end justify-between gap-4 @4xl:flex">
      <div>
        <MonoLabel>
          Tuesday · {clock(tick)} {company.timezone}
        </MonoLabel>
        <p className="mt-1 text-[1.0625rem] font-semibold tracking-[-0.02em] text-fg">
          Good morning, {firstName(people.sarah)}
        </p>
      </div>
      <div className="flex items-center gap-1.5">
        <Chip>4 approvals today</Chip>
        <Chip tone="brand">0 manual timers</Chip>
      </div>
    </div>
  );
}

function OrgPanel({ tick }: { tick: number }) {
  const drift = STATUS_DRIFT[tick % STATUS_DRIFT.length] ?? STATUS_DRIFT[0];
  const counts: Record<Status, number> = {
    online: 128 + drift[0],
    idle: 14 + drift[1],
    offline: 22 + drift[2],
    absent: 6 + drift[3],
  };
  const total = 170;
  const order: Status[] = ["online", "idle", "offline", "absent"];
  const team = [people.maya, people.marcus, people.tyler, people.hannah, people.david];

  return (
    <DockPanel dock="hr" className="col-span-2 rounded-[0.875rem] @2xl:col-span-5">
      <MockCard className="flex h-full flex-col gap-2.5 @4xl:gap-3.5">
        <MockCardHeader
          icon={<PeopleIcon trigger="static" size={13} />}
          title="Organization"
          right={
            <Chip tone="online">
              <StatusDot status="online" live className="size-1.5" />
              Live
            </Chip>
          }
        />
        <div className="flex items-baseline gap-2">
          <span className="text-[1.375rem] leading-none font-semibold tracking-[-0.03em] tabular-nums @4xl:text-[1.75rem]">
            {total}
          </span>
          <span className="text-[0.6875rem] text-fg-muted">people · 12 teams · 3 sites</span>
        </div>
        <div className="flex h-2 gap-0.5 overflow-hidden rounded-full">
          {order.map((status) => (
            <span
              key={status}
              className={cn(
                "h-full grow-(--n) basis-0 rounded-full transition-[flex-grow] duration-700 ease-out-expo",
                status === "online" && "bg-status-online",
                status === "idle" && "bg-status-idle",
                status === "offline" && "bg-status-offline",
                status === "absent" && "bg-status-absent",
              )}
              style={cssVars({ "--n": counts[status] })}
            />
          ))}
        </div>
        <dl className="grid grid-cols-4 gap-1">
          {order.map((status) => (
            <div key={status} className="min-w-0">
              <dt className="flex items-center gap-1 truncate text-[0.5625rem] text-fg-muted @md:text-[0.625rem]">
                <StatusDot status={status} className="size-1.5" />
                {status[0]?.toUpperCase()}
                {status.slice(1)}
              </dt>
              <dd className="mt-0.5 text-[0.8125rem] font-semibold tabular-nums">
                {counts[status]}
              </dd>
            </div>
          ))}
        </dl>
        <ul className="hidden flex-col gap-2 border-t border-line pt-3 @4xl:flex">
          {DEPARTMENTS.map((department) => (
            <li
              key={department.name}
              className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-3"
            >
              <span className="truncate text-[0.6875rem] text-fg-2">{department.name}</span>
              <TickMeter value={department.count / 64} ticks={22} tone="data" stretch />
              <span className="text-right text-[0.6875rem] font-medium tabular-nums">
                {department.count}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-auto hidden items-center justify-between @4xl:flex">
          <span className="flex -space-x-1.5">
            {team.map((person, index) => (
              <Avatar
                key={person.initials}
                initials={person.initials}
                status={person.status}
                tone={index}
              />
            ))}
          </span>
          <MonoLabel>+165 more</MonoLabel>
        </div>
      </MockCard>
    </DockPanel>
  );
}

function LauncherPanel({ tick }: { tick: number }) {
  const launching = tick % LAUNCHER.length;
  return (
    <DockPanel dock="apps" className="col-span-2 rounded-[0.875rem] @2xl:col-span-7">
      <MockCard className="flex h-full flex-col gap-2.5 @4xl:gap-3">
        <MockCardHeader
          icon={<AppsIcon trigger="static" size={13} />}
          title="App launcher"
          right={
            <DockPanel dock="sso" className="rounded-full">
              <Chip tone="brand">
                <AccessIcon trigger="static" size={10} strokeWidth={2.25} />
                SSO · 2FA
              </Chip>
            </DockPanel>
          }
        />
        <ul className="grid flex-1 grid-cols-3 gap-1.5 @4xl:gap-2">
          {LAUNCHER.map((app, index) => (
            <li
              key={app.name}
              className={cn(
                "relative flex min-w-0 items-center gap-2 rounded-[0.625rem] border border-line bg-elevated/70 p-1.5 transition-[border-color,box-shadow] duration-500 @4xl:items-start @4xl:p-2.5",
                index >= 3 && "hidden @2xl:flex",
                index === launching &&
                  "border-line-accent shadow-[0_0_0_3px_var(--color-brand-tint)]",
              )}
            >
              <AppMonogram label={app.monogram} tone={index === launching ? "solid" : "brand"} />
              <span className="hidden min-w-0 flex-1 @md:block">
                <span className="block truncate text-[0.6875rem] font-medium text-fg">
                  {app.name}
                </span>
                <span className="block truncate text-[0.5625rem] text-fg-muted">
                  {index === launching ? "Signing in…" : app.kind}
                </span>
                <span className="mt-2.5 hidden items-center gap-2 @4xl:flex">
                  <TickMeter
                    value={ADOPTION[index] ?? 0.8}
                    ticks={16}
                    tone={index === launching ? "brand" : "data"}
                    stretch
                    className="h-2.5 flex-1"
                  />
                  <span className="text-[0.5625rem] text-fg-muted tabular-nums">
                    {Math.round((ADOPTION[index] ?? 0.8) * 100)}%
                  </span>
                </span>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-2">
          <MonoLabel>OAuth 2.0 · OIDC · SAML</MonoLabel>
          <span className="hidden text-[0.625rem] text-fg-muted @lg:inline">
            Access vs. actual use · one login
          </span>
        </div>
      </MockCard>
    </DockPanel>
  );
}

function ShiftPanel() {
  return (
    <DockPanel dock="shift" className="col-span-1 rounded-[0.875rem] @2xl:col-span-4">
      <MockCard className="flex h-full flex-col gap-2 @4xl:gap-3">
        <MockCardHeader
          icon={<WorkforceIcon trigger="static" size={13} />}
          title="Current shift"
          right={<ShiftPill code="D1" label="Morning" className="hidden @lg:inline-flex" />}
        />
        <p className="font-mono text-[0.75rem] font-medium tracking-tight whitespace-nowrap tabular-nums @4xl:text-[0.9375rem]">
          {hourRange(7, 15)}
        </p>
        <div className="hidden space-y-1.5 @4xl:block">
          <div className="relative flex h-5 gap-0.5">
            {SHIFT_BLOCKS.map((block) => (
              <span
                key={block.code}
                className={cn(
                  "grid h-full grow-(--n) basis-0 place-items-center rounded-[0.3rem] font-mono text-[0.5rem] font-semibold",
                  shiftFillClass(block.code),
                )}
                style={cssVars({ "--n": block.to - block.from })}
              >
                {block.code}
              </span>
            ))}
            <span className="absolute -inset-y-1 left-[40%] w-px bg-fg">
              <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-fg" />
            </span>
          </div>
          <div className="flex justify-between font-mono text-[0.5625rem] text-fg-muted">
            {[0, 7, 15, 23].map((hour) => (
              <span key={hour}>{hourTick(hour)}</span>
            ))}
          </div>
        </div>
        <ul className="hidden flex-col gap-1.5 border-t border-line pt-2.5 @4xl:flex">
          {SITES.map((site) => (
            <li key={site.name} className="flex items-center gap-2 text-[0.625rem]">
              <StatusDot status="online" className="size-1.5" />
              <span className="flex-1 truncate text-fg-2">{site.name}</span>
              <span className="font-medium tabular-nums">{site.count} on shift</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-1.5">
          <TickMeter value={0.34} ticks={24} stretch />
          <div className="flex justify-between text-[0.5625rem] text-fg-muted @md:text-[0.625rem]">
            <span>
              <span className="font-semibold text-fg">5h 19m</span> left
            </span>
            <span className="hidden @lg:inline">42 on shift</span>
          </div>
        </div>
      </MockCard>
    </DockPanel>
  );
}

function LeavePanel({ complete }: { complete: boolean }) {
  return (
    <DockPanel dock="leave" className="col-span-1 rounded-[0.875rem] @2xl:col-span-3">
      <MockCard className="flex h-full flex-col gap-2 @4xl:gap-3">
        <MockCardHeader
          icon={<CalendarIcon trigger="static" size={13} />}
          title="Leave"
          right={<Chip tone="brand">{complete ? "1" : "2"} pending</Chip>}
        />
        <div className="flex items-center gap-2">
          <Avatar initials={people.marcus.initials} tone={1} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.6875rem] font-medium">
              {shortName(people.marcus)}
            </span>
            <span className="block truncate text-[0.5625rem] text-fg-muted">Jun 10 – 12</span>
          </span>
          <ShiftPill code="V" className="hidden @lg:inline-flex" />
        </div>
        <div className="hidden items-center gap-2 @4xl:flex">
          <Avatar initials={people.emily.initials} tone={2} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.6875rem] font-medium">
              {shortName(people.emily)}
            </span>
            <span className="block truncate text-[0.5625rem] text-fg-muted">Jul 9 · 1 day</span>
          </span>
          <Chip tone="idle">Review</Chip>
        </div>
        <div className="hidden items-center justify-between rounded-lg border border-dashed border-data-plan px-2 py-1.5 @4xl:flex">
          <span className="text-[0.5625rem] text-fg-muted">Company holiday</span>
          <span className="text-[0.625rem] font-medium">Fri · Jun 19</span>
        </div>
        <div className="mt-auto">
          <AnimatePresence mode="popLayout" initial={false}>
            {complete ? (
              <motion.span
                key="approved"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: ease.outExpo, delay: 0.5 }}
                className="flex h-6 items-center justify-center gap-1 rounded-md bg-status-online/12 text-[0.625rem] font-semibold text-status-online"
              >
                <CheckGlyph size={11} /> Approved
              </motion.span>
            ) : (
              <motion.span
                key="approve"
                exit={{ opacity: 0, y: -6 }}
                className="flex h-6 items-center justify-center rounded-md bg-brand text-[0.625rem] font-semibold text-on-brand"
              >
                Approve
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </MockCard>
    </DockPanel>
  );
}

function ActivityPanel({ tick }: { tick: number }) {
  const rows = [0, 1, 2, 3, 4].map((offset) => {
    const index = tick - offset;
    const entry =
      ACTIVITY_LOG[((index % ACTIVITY_LOG.length) + ACTIVITY_LOG.length) % ACTIVITY_LOG.length];
    return { key: index, time: clock(index), entry };
  });

  return (
    <DockPanel dock="activity" className="col-span-2 rounded-[0.875rem] @2xl:col-span-5">
      <MockCard className="flex h-full flex-col gap-2 @4xl:gap-2.5">
        <MockCardHeader
          icon={<ActivityIcon trigger="static" size={13} />}
          title="Activity"
          right={<MonoLabel>Captured automatically</MonoLabel>}
        />
        <Sparkline points={SPARK} className="h-7 @4xl:h-10" />
        <ul className="relative flex flex-col gap-1 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            {rows.map(({ key, time, entry }, index) =>
              entry ? (
                <motion.li
                  key={key}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: ease.outExpo }}
                  className={cn(
                    "flex items-center gap-2 text-[0.625rem]",
                    index >= 2 && "hidden @4xl:flex",
                    index === 1 && "hidden @2xl:flex",
                  )}
                >
                  <span className="font-mono text-fg-muted tabular-nums">{time}</span>
                  <span className="min-w-0 flex-1 truncate text-fg-2">{entry.text}</span>
                  <Chip className="hidden @md:inline-flex">{entry.tag}</Chip>
                </motion.li>
              ) : null,
            )}
          </AnimatePresence>
        </ul>
      </MockCard>
    </DockPanel>
  );
}
