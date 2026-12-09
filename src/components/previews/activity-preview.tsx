"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ease } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { TimerOffIcon } from "@/components/icons/concepts/concept-icons";
import { people, shortName } from "@/components/mock/demo-data";
import { Chip, MonoLabel } from "@/components/mock/mock-ui";
import { clock12s } from "@/lib/time";

/** System events only — automatic visibility, never personal surveillance. */
export const AUDIT_EVENTS = [
  { text: "Signed in via SSO + 2FA", who: shortName(people.hannah), tag: "Auth" },
  { text: "Role changed · Viewer → Editor", who: shortName(people.tyler), tag: "Access" },
  { text: "App access granted · Field Ops", who: shortName(people.marcus), tag: "Apps" },
  { text: "Shift started · Joliet DC", who: shortName(people.jordan), tag: "Shift" },
  { text: "Leave request submitted", who: shortName(people.emily), tag: "Leave" },
  { text: "Google Workspace sync · 3 profiles", who: "System", tag: "Sync" },
  { text: "Team moved · Sales → IT Operations", who: shortName(people.maya), tag: "Org" },
] as const;

/** "9:41:12 AM", advancing 23 s per event (US 12-hour clock). */
function stamp(seconds: number) {
  return clock12s(9 * 3600 + 41 * 60 + 12 + seconds * 23);
}

/** Work happens → activity is captured → a timestamped audit trail writes itself. */
export function ActivityPreview({ rows = 7 }: { rows?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = usePrefersReducedMotion();
  const tick = useTicker(2200, inView && !reduce);

  const entries = Array.from({ length: rows }, (_, offset) => {
    const index = tick - offset;
    const n = AUDIT_EVENTS.length;
    return { key: index, time: stamp(index), event: AUDIT_EVENTS[((index % n) + n) % n] };
  });

  return (
    <div ref={ref} className="flex h-full flex-col gap-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[0.6875rem] font-semibold">
          <TimerOffIcon trigger="static" size={14} className="text-brand" />
          No timers running
        </span>
        <Chip tone="brand">
          <span className="size-1.5 animate-pulse-soft rounded-full bg-brand" />
          Captured automatically
        </Chip>
      </div>
      <ul className="fade-b relative flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden [--fade-from:70%]">
        <AnimatePresence mode="popLayout" initial={false}>
          {entries.map(({ key, time, event }) =>
            event ? (
              <motion.li
                key={key}
                layout
                initial={{ opacity: 0, y: -14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, ease: ease.outExpo }}
                className="flex shrink-0 items-center gap-2.5 rounded-xl border border-line bg-elevated/80 px-2.5 py-2"
              >
                <span className="font-mono text-[0.625rem] text-fg-muted tabular-nums">{time}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.6875rem] font-medium">{event.text}</span>
                  <span className="block truncate text-[0.5625rem] text-fg-muted">{event.who}</span>
                </span>
                <Chip>{event.tag}</Chip>
              </motion.li>
            ) : null,
          )}
        </AnimatePresence>
      </ul>
      <div className="flex items-center justify-between">
        <MonoLabel>Audit trail · timestamped</MonoLabel>
        <span className="text-[0.625rem] font-medium text-brand">Export log →</span>
      </div>
    </div>
  );
}
