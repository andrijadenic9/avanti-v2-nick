"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { HubIcon } from "@/components/icons/concepts/concept-icons";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { initialLast, people } from "@/components/mock/demo-data";
import { Avatar, Chip, MonoLabel, ShiftPill } from "@/components/mock/mock-ui";
import { hourRange } from "@/lib/time";

type View = "tools" | "hub";

/** Offsets are % of each card’s own size (so they animate cleanly to 0). */
const COPIES = [
  { tool: "HR system", field: "Department", value: "Logistics", x: -62, y: -150, rotate: -7 },
  { tool: "Shift planner", field: "Shift", value: "Morning", x: 58, y: -105, rotate: 5 },
  {
    tool: "Access list",
    field: "Apps",
    value: "2 of 4 assigned",
    x: -58,
    y: 105,
    rotate: 4,
    stale: true,
  },
  { tool: "Spreadsheet", field: "Manager", value: initialLast(people.sarah), x: 62, y: 150, rotate: -5 },
  {
    tool: "Email thread",
    field: "Leave",
    value: "Approved… maybe?",
    x: 0,
    y: 0,
    rotate: 1.5,
    stale: true,
  },
] as const;

const RECORD: readonly (readonly [label: string, value: ReactNode])[] = [
  ["Department", "Logistics"],
  ["Team", "Fleet · Midwest"],
  ["Manager", people.sarah.name],
  ["Role", "Dispatcher · Standard"],
  ["Apps", "4 connected via SSO"],
  [
    "Shift",
    <span key="shift" className="flex items-center gap-1 overflow-hidden">
      <ShiftPill code="D1" className="py-0 text-[0.5625rem]" />
      <span className="truncate">{hourRange(7, 15)}</span>
    </span>,
  ],
];

/**
 * "The same employee appears in five different tools." Five drifting,
 * inconsistent copies of one person collapse into a single Avanti Hub record.
 * Plays once in view; the toggle lets visitors flip between both worlds.
 */
export function SingleRecordMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = usePrefersReducedMotion();
  const [view, setView] = useState<View>("tools");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched) return;
    const id = window.setTimeout(() => setView("hub"), reduce ? 0 : 1400);
    return () => window.clearTimeout(id);
  }, [inView, touched, reduce]);

  function choose(next: View) {
    setTouched(true);
    setView(next);
  }

  const merged = view === "hub";

  return (
    <div ref={ref} className="@container relative flex h-full flex-col bg-elevated/50">
      <div className="relative z-20 flex justify-center pt-4">
        <div
          role="group"
          aria-label="Compare"
          className="flex rounded-full glass p-1 text-xs font-medium"
        >
          {(
            [
              ["tools", "Five tools"],
              ["hub", "Avanti Hub"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => choose(key)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 transition-colors duration-300",
                view === key ? "text-on-brand" : "text-fg-2 hover:text-fg",
              )}
            >
              {view === key ? (
                <motion.span
                  layoutId="single-record-pill"
                  transition={springs.snappy}
                  className="absolute inset-0 rounded-full bg-brand"
                />
              ) : null}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex-1">
        {COPIES.map((copy, index) => (
          <div
            key={copy.tool}
            aria-hidden={merged}
            className="absolute top-1/2 left-1/2 w-[60%] max-w-64 -translate-1/2 @md:w-[44%]"
            style={{ zIndex: index }}
          >
            <motion.div
              initial={false}
              animate={
                merged
                  ? { x: "0%", y: "0%", rotate: 0, scale: 0.86, opacity: 0 }
                  : { x: `${copy.x}%`, y: `${copy.y}%`, rotate: copy.rotate, scale: 1, opacity: 1 }
              }
              transition={{ ...springs.soft, delay: merged ? index * 0.05 : (4 - index) * 0.04 }}
            >
              <div className="rounded-2xl border border-line bg-elevated p-3 shadow-elevated">
                <div className="flex items-center justify-between gap-2">
                  <MonoLabel>{copy.tool}</MonoLabel>
                  {"stale" in copy ? <Chip tone="idle">Out of date</Chip> : null}
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <Avatar initials={people.marcus.initials} tone={1} />
                  <span className="min-w-0">
                    <span className="block truncate text-[0.75rem] font-semibold">
                      {people.marcus.name}
                    </span>
                    <span className="block truncate text-[0.625rem] text-fg-muted">
                      {copy.field}: {copy.value}
                    </span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        ))}

        <AnimatePresence>
          {merged ? (
            <motion.div
              key="record"
              className="absolute inset-0 z-10 m-auto h-fit w-[86%] max-w-sm"
              initial={{ y: 16, scale: 0.8, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 0, scale: 0.9, opacity: 0 }}
              transition={{ ...springs.soft, delay: 0.25 }}
            >
              <div className="relative rounded-[1.25rem] border border-line-accent bg-elevated p-4 shadow-[0_24px_60px_-24px_var(--color-brand-glow)]">
                <div className="flex items-center gap-3">
                  <Avatar initials={people.marcus.initials} size="md" tone={0} status="online" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {people.marcus.name}
                    </span>
                    <span className="block truncate text-xs text-fg-muted">
                      One record · every system
                    </span>
                  </span>
                  <span className="grid size-8 place-items-center rounded-full bg-brand-tint text-brand">
                    <HubIcon trigger="static" size={18} />
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-line pt-3.5">
                  {RECORD.map(([label, value], index) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 + index * 0.06, duration: 0.4 }}
                      className="min-w-0"
                    >
                      <dt className="text-[0.625rem] text-fg-muted">{label}</dt>
                      <dd className="truncate text-[0.75rem] font-medium">{value}</dd>
                    </motion.div>
                  ))}
                </dl>
                <div className="mt-4 flex items-center justify-between">
                  <Chip tone="online">
                    <CheckGlyph size={10} /> Single source of truth
                  </Chip>
                  <MonoLabel>Synced</MonoLabel>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
