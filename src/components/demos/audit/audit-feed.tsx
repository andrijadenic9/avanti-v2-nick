"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { AccessIcon } from "@/components/icons/pillars/pillar-icons";
import { TimerOffIcon } from "@/components/icons/concepts/concept-icons";
import { people } from "@/components/mock/demo-data";
import { Chip, MonoLabel } from "@/components/mock/mock-ui";
import { clock12s } from "@/lib/time";

/* System & access events only — automatic visibility, never personal
   surveillance (brand guardrail). Hardcoded mock data. */
type Group = "Auth" | "Access" | "Apps" | "Org";

const EVENTS: readonly { text: string; who: string; tag: string; group: Group }[] = [
  { text: "Signed in via SSO + 2FA", who: people.hannah.name, tag: "Auth", group: "Auth" },
  { text: "Role changed · Viewer → Editor", who: people.tyler.name, tag: "Role", group: "Access" },
  { text: "App access granted · Field Ops", who: people.marcus.name, tag: "Apps", group: "Apps" },
  { text: "Shift started · Joliet DC", who: people.jordan.name, tag: "Shift", group: "Org" },
  { text: "Leave request approved", who: people.sarah.name, tag: "Leave", group: "Org" },
  { text: "Google Workspace sync · 3 profiles", who: "System", tag: "Sync", group: "Org" },
  { text: "2FA enforced for IT Operations", who: people.ethan.name, tag: "Policy", group: "Access" },
  { text: "Team moved · Sales → IT Operations", who: people.maya.name, tag: "Org", group: "Org" },
  { text: "App connected via SAML · Finance Suite", who: people.ethan.name, tag: "Apps", group: "Apps" },
  { text: "Signed in via SSO + 2FA", who: people.emily.name, tag: "Auth", group: "Auth" },
];

const ALERTS = [
  { title: "Unusual sign-in attempt", detail: "New device · 2FA challenge sent", who: people.tyler.name },
  { title: "Role elevated to Admin", detail: "Permission change · review suggested", who: people.emily.name },
] as const;

const FILTERS = ["All", "Auth", "Access", "Apps", "Org"] as const;
type Filter = (typeof FILTERS)[number];

const WINDOW = 24;
const SHOWN = 6;

/** "9:14:05 AM", advancing 37 s per event (US 12-hour clock). */
function stamp(index: number) {
  return clock12s(9 * 3600 + 14 * 60 + 5 + index * 37);
}

/** Platform · Module 5 / Security — live, searchable, timestamped audit trail. */
export function AuditFeed({ title = "Activity log & history" }: { title?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = usePrefersReducedMotion();
  const tick = useTicker(2300, inView && !reduce);
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [dismissed, setDismissed] = useState(-1);

  const head = tick + WINDOW;
  const needle = query.trim().toLowerCase();
  const entries = Array.from({ length: WINDOW }, (_, offset) => {
    const index = head - offset;
    const event = EVENTS[((index % EVENTS.length) + EVENTS.length) % EVENTS.length];
    return event ? { key: index, time: stamp(index), ...event } : null;
  })
    .filter((entry) => entry !== null)
    .filter((entry) => filter === "All" || entry.group === filter)
    .filter((entry) => !needle || `${entry.text} ${entry.who}`.toLowerCase().includes(needle))
    .slice(0, SHOWN);

  // A security alert surfaces every few events; dismissing hides only that one.
  const alertIndex = Math.floor(tick / 4);
  const alert = ALERTS[alertIndex % ALERTS.length];
  const showAlert = !reduce && tick > 0 && tick % 4 < 3 && dismissed !== alertIndex;

  return (
    <div ref={ref} className="@container relative flex h-full flex-col bg-elevated/60 p-3 @2xl:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-auto text-[0.8125rem] font-semibold">{title}</span>
        <label className="relative flex w-full items-center @md:w-52">
          <span className="sr-only">Search the activity log</span>
          <svg aria-hidden="true" viewBox="0 0 16 16" className="pointer-events-none absolute left-2.5 size-3.5 text-fg-muted" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <circle cx={7} cy={7} r={4.5} />
            <path d="m10.5 10.5 3 3" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search events or people"
            className="h-8 w-full rounded-full border border-line bg-page/70 pr-3 pl-8 text-[0.6875rem] text-fg placeholder:text-fg-muted focus:border-line-accent focus:outline-none"
          />
        </label>
      </div>

      <div role="group" aria-label="Filter events" className="mt-3 flex flex-wrap gap-1">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={cn(
              "relative isolate rounded-full px-2.5 py-1 text-[0.625rem] font-semibold transition-colors",
              filter === item ? "text-on-brand" : "text-fg-2 hover:text-fg",
            )}
          >
            {filter === item ? (
              <motion.span
                layoutId="audit-filter-pill"
                transition={springs.snappy}
                className="absolute inset-0 -z-10 rounded-full bg-brand"
              />
            ) : null}
            {item}
          </button>
        ))}
      </div>

      <ul className="fade-b relative mt-3 flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden [--fade-from:75%]">
        <AnimatePresence mode="popLayout" initial={false}>
          {entries.map((entry) => (
            <motion.li
              key={entry.key}
              layout
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.55, ease: ease.outExpo }}
              className="grid shrink-0 grid-cols-[auto_1fr_auto] items-center gap-2.5 rounded-xl border border-line bg-elevated/90 px-2.5 py-2"
            >
              <span className="font-mono text-[0.625rem] text-fg-muted tabular-nums">{entry.time}</span>
              <span className="min-w-0">
                <span className="block truncate text-[0.6875rem] font-medium">{entry.text}</span>
                <span className="block truncate text-[0.5625rem] text-fg-muted">{entry.who}</span>
              </span>
              <Chip>{entry.tag}</Chip>
            </motion.li>
          ))}
        </AnimatePresence>
        {entries.length === 0 ? (
          <li className="grid flex-1 place-items-center text-[0.6875rem] text-fg-muted">No matching events</li>
        ) : null}
      </ul>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5">
        <span className="flex items-center gap-1.5 text-[0.625rem] font-medium text-fg-2">
          <TimerOffIcon trigger="static" size={13} className="text-brand" />
          No manual timers · captured automatically
        </span>
        <MonoLabel className="hidden @md:inline">Timestamped · exportable</MonoLabel>
      </div>

      {/* Security alert toast ------------------------------------------- */}
      <AnimatePresence>
        {showAlert && alert ? (
          <motion.div
            key={alertIndex}
            role="status"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={springs.soft}
            className="absolute right-3 bottom-14 left-3 z-10 flex items-start gap-2.5 rounded-2xl border border-status-absent/40 bg-elevated p-3 shadow-[0_18px_40px_-18px_var(--color-shadow-strong)] @md:left-auto @md:w-72"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-status-absent/12 text-status-absent">
              <AccessIcon trigger="static" size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[0.6875rem] font-semibold">
                <span className="size-1.5 animate-pulse-soft rounded-full bg-status-absent" />
                Security alert · {alert.title}
              </span>
              <span className="mt-0.5 block text-[0.625rem] text-fg-2">
                {alert.who} · {alert.detail}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setDismissed(alertIndex)}
              className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[0.625rem] font-medium text-fg-2 hover:text-fg"
            >
              Dismiss
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
