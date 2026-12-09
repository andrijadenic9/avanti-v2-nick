"use client";

import { useState, type ComponentType } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { industryShowcase, type IndustryGroupKey } from "@/content/solutions";
import { primaryCta } from "@/config/site";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import type { IconProps } from "@/components/icons/icon-base";
import { BuildingIcon, FactoryIcon, TruckIcon } from "@/components/icons/concepts/concept-icons";
import { AccessIcon } from "@/components/icons/pillars/pillar-icons";
import { ArrowRightIcon } from "@/components/icons/ui/glyphs";
import { ButtonLink } from "@/components/ui/button";

const ICONS: Record<IndustryGroupKey, ComponentType<IconProps>> = {
  enterprise: BuildingIcon,
  logistics: TruckIcon,
  industrial: FactoryIcon,
  services: AccessIcon,
};

const GROUPS = industryShowcase.groups;
type Filter = IndustryGroupKey | "all";

const SECTORS = GROUPS.flatMap((group) =>
  group.sectors.map((sector) => ({ sector, group: group.key, short: group.short })),
);

/**
 * Solutions by Industry — filter pills over all 13 sectors. Picking a group
 * reflows the grid (shared layout animation) and swaps the detail panel.
 */
export function IndustryExplorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? SECTORS : SECTORS.filter((item) => item.group === filter);
  const group = GROUPS.find((item) => item.key === filter);

  return (
    <LayoutGroup>
      <div role="group" aria-label="Filter industries" className="flex flex-wrap gap-2">
        {([{ key: "all", short: `All sectors · ${SECTORS.length}` }, ...GROUPS] as const).map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.key)}
              className={cn(
                "relative isolate rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300",
                active ? "border-transparent text-on-brand" : "border-line text-fg-2 hover:border-line-strong hover:text-fg",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="industry-filter-pill"
                  transition={springs.snappy}
                  className="absolute inset-0 -z-10 rounded-full bg-brand shadow-brand"
                />
              ) : null}
              {item.short}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Detail panel --------------------------------------------------- */}
        <div className="lg:col-span-5">
          <div className="relative h-full min-h-72 overflow-hidden rounded-card glass p-7 md:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {group ? (
                <motion.div
                  key={group.key}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: ease.outExpo }}
                  className="flex h-full flex-col"
                >
                  <GroupIcon groupKey={group.key} />
                  <h3 className="mt-6 text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance text-fg">
                    {group.title}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-pretty text-fg-2">{group.text}</p>
                  <div className="mt-auto pt-8">
                    <ButtonLink href={primaryCta.href} size="md" withArrow>
                      {primaryCta.label}
                    </ButtonLink>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="all"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: ease.outExpo }}
                  className="flex h-full flex-col"
                >
                  <p className="font-mono text-eyebrow text-fg-muted uppercase">
                    {SECTORS.length} sectors · {GROUPS.length} operational profiles
                  </p>
                  <ul className="mt-6 flex flex-col">
                    {GROUPS.map((item) => (
                      <li key={item.key} className="border-t border-line first:border-t-0">
                        <button
                          type="button"
                          onClick={() => setFilter(item.key)}
                          className="group/row flex w-full items-center gap-4 py-4 text-left"
                        >
                          <GroupIcon groupKey={item.key} small />
                          <span className="min-w-0 flex-1 font-medium text-fg">{item.short}</span>
                          <span className="font-mono text-xs text-fg-muted">{item.sectors.length}</span>
                          <ArrowRightIcon
                            size={16}
                            className="text-fg-muted transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:text-brand"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-line pt-6">
                    <ButtonLink href={primaryCta.href} size="md" withArrow>
                      {primaryCta.label}
                    </ButtonLink>
                    <span className="text-sm text-fg-muted">Pick a profile to see how it fits.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sector tiles ----------------------------------------------------- */}
        <motion.ul layout className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((item, index) => {
              const Icon = ICONS[item.group];
              return (
                <motion.li
                  key={item.sector}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ ...springs.soft, delay: filter === "all" ? 0 : index * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => setFilter(item.group)}
                    aria-label={`${item.sector} — show ${item.short}`}
                    className={cn(
                      "group/tile flex w-full items-center gap-4 rounded-2xl border bg-glass-subtle p-4 text-left transition-[border-color,background-color] duration-300 hover:border-line-accent",
                      filter === item.group ? "border-line-accent" : "border-line",
                    )}
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand">
                      <Icon trigger="hover" size={22} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold tracking-[-0.01em] text-fg">{item.sector}</span>
                      <span className="block text-[0.8125rem] text-fg-muted">{item.short}</span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </LayoutGroup>
  );
}

function GroupIcon({ groupKey, small = false }: { groupKey: IndustryGroupKey; small?: boolean }) {
  const Icon = ICONS[groupKey];
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center bg-brand-tint text-brand",
        small ? "size-10 rounded-xl" : "size-14 rounded-2xl",
      )}
    >
      <Icon trigger="inView" size={small ? 20 : 28} />
    </span>
  );
}
