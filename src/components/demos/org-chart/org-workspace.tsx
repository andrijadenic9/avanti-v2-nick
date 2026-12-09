"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import { people, type DemoPerson } from "@/components/mock/demo-data";
import { Avatar, Chip, MonoLabel, statusBgClass, statusLabel, type Status } from "@/components/mock/mock-ui";
import { OrgChartDemo } from "./org-chart-demo";

type View = "chart" | "departments";

const VIEWS: readonly { id: View; label: string }[] = [
  { id: "chart", label: "Org chart" },
  { id: "departments", label: "Departments" },
];

/**
 * Platform · Module 1 showcase: the live drag-and-drop org chart, plus a
 * Departments view (leader on top, full team below). Mock data only.
 */
export function OrgWorkspace() {
  const [view, setView] = useState<View>("chart");
  const toggle = <ViewToggle view={view} onChange={setView} />;

  return view === "chart" ? (
    <OrgChartDemo title={toggle} />
  ) : (
    <div className="@container flex h-full flex-col bg-elevated/40">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        {toggle}
        <MonoLabel className="hidden @sm:inline">3 departments · 15 people</MonoLabel>
      </div>
      <DepartmentsView />
    </div>
  );
}

function ViewToggle({ view, onChange }: { view: View; onChange: (view: View) => void }) {
  return (
    <div role="group" aria-label="Organization view" className="flex rounded-full bg-fg/6 p-0.5">
      {VIEWS.map((item) => {
        const active = item.id === view;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative isolate rounded-full px-3 py-1 text-[0.6875rem] font-semibold transition-colors duration-300",
              active ? "text-fg" : "text-fg-muted hover:text-fg-2",
            )}
          >
            {active ? (
              <motion.span
                layoutId="org-view-pill"
                transition={springs.snappy}
                className="absolute inset-0 -z-10 rounded-full bg-elevated shadow-elevated"
              />
            ) : null}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/* Departments view ---------------------------------------------------------- */

type Department = {
  name: string;
  lead: DemoPerson;
  members: readonly DemoPerson[];
  /** People beyond the visible members. */
  more: number;
  subteams: readonly string[];
};

const DEPARTMENTS: readonly Department[] = [
  {
    name: "Sales",
    lead: people.rachel,
    members: [people.maya, people.david, people.nina],
    more: 2,
    subteams: ["Enterprise", "Mid-market"],
  },
  {
    name: "IT Operations",
    lead: people.ethan,
    members: [people.tyler, people.emily],
    more: 1,
    subteams: ["Infrastructure", "Support"],
  },
  {
    name: "Operations",
    lead: people.sarah,
    members: [people.marcus, people.jordan, people.hannah],
    more: 1,
    subteams: ["Fleet · Midwest", "Joliet DC"],
  },
];

const STATUSES: readonly Status[] = ["online", "idle", "offline", "absent"];

function DepartmentsView() {
  return (
    <div className="grid min-h-0 flex-1 auto-rows-fr gap-3 overflow-hidden bg-dots p-3 @2xl:grid-cols-3 @2xl:p-4">
      {DEPARTMENTS.map((dept, index) => {
        const all = [dept.lead, ...dept.members];
        const counts = STATUSES.map((status) => ({
          status,
          count: all.filter((person) => person.status === status).length,
        })).filter((entry) => entry.count > 0);
        return (
          <motion.article
            key={dept.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: ease.outExpo, delay: index * 0.08 }}
            className={cn(
              "flex min-h-0 flex-col rounded-2xl border border-line bg-elevated p-3 shadow-elevated",
              index > 0 && "hidden @2xl:flex",
            )}
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[0.8125rem] font-semibold tracking-[-0.01em]">{dept.name}</span>
              <Chip>{all.length + dept.more} people</Chip>
            </header>

            {/* Leader on top */}
            <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-line-accent bg-brand-tint/60 p-2.5">
              <Avatar initials={dept.lead.initials} status={dept.lead.status} tone={2} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.75rem] font-semibold">{dept.lead.name}</span>
                <span className="block truncate text-[0.625rem] text-fg-muted">Team lead</span>
              </span>
              <MonoLabel className="text-brand">Lead</MonoLabel>
            </div>

            <ul className="relative mt-2 ml-4 flex flex-col gap-1.5 border-l border-line-strong pl-3">
              {dept.members.map((person) => (
                <li key={person.initials} className="flex items-center gap-2 py-0.5">
                  <Avatar initials={person.initials} status={person.status} size="xs" />
                  <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-medium">
                    {person.name}
                  </span>
                  <span className="hidden shrink-0 text-[0.5625rem] text-fg-muted @4xl:inline">
                    {person.role}
                  </span>
                </li>
              ))}
              <li className="text-[0.5625rem] text-fg-muted">+ {dept.more} more</li>
            </ul>

            <div className="mt-auto flex flex-col gap-2 border-t border-line pt-2.5">
              <span className="flex flex-wrap gap-1">
                {dept.subteams.map((team) => (
                  <Chip key={team}>{team}</Chip>
                ))}
              </span>
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                {counts.map(({ status, count }) => (
                  <span key={status} className="flex items-center gap-1 text-[0.5625rem] text-fg-2">
                    <span className={cn("size-1.5 rounded-full", statusBgClass(status))} />
                    {statusLabel[status]} {count}
                  </span>
                ))}
              </span>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

