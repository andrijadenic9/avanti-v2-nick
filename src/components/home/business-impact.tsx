"use client";

import type { ComponentType } from "react";
import { motion } from "motion/react";
import { impact } from "@/content/home";
import { cn } from "@/lib/cn";
import { fadeUp, staggerChildren, viewportOnce } from "@/lib/motion";
import type { IconProps } from "@/components/icons/icon-base";
import {
  AuditIcon,
  GaugeIcon,
  LayersIcon,
  StopwatchIcon,
  TimerOffIcon,
} from "@/components/icons/concepts/concept-icons";
import { AccessIcon, PeopleIcon, ReportsIcon } from "@/components/icons/pillars/pillar-icons";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const ICONS: Record<(typeof impact.outcomes)[number]["key"], ComponentType<IconProps>> = {
  onboarding: StopwatchIcon,
  workload: LayersIcon,
  collaboration: PeopleIcon,
  compliance: AuditIcon,
  visibility: GaugeIcon,
  security: AccessIcon,
  productivity: TimerOffIcon,
  decisions: ReportsIcon,
};

/** Section 8 — Business Impact (2 × 4 outcomes strip). */
export function BusinessImpact() {
  return (
    <Section id="impact" aria-labelledby="impact-title">
      <Container>
        <SectionHeading id="impact-title" eyebrow={impact.eyebrow} title={impact.title} />

        <motion.ul
          className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 glass:gap-3 glass:overflow-visible glass:rounded-none glass:border-0 glass:bg-transparent"
          variants={staggerChildren(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {impact.outcomes.map((outcome, index) => {
            const Icon = ICONS[outcome.key];
            const featured = "stat" in outcome;
            return (
              <motion.li
                key={outcome.key}
                variants={fadeUp}
                className={cn(
                  // Flat themes: hairline grid. Glass: separate frosted tiles.
                  "group/outcome relative bg-page transition-colors duration-500 hover:bg-elevated glass:rounded-card glass:border glass:border-glass-stroke glass:bg-glass glass:shadow-glass glass:glass-sm",
                  featured && "bg-brand-tint hover:bg-brand-tint glass:border-line-accent glass:bg-brand-tint",
                )}
              >
                {/* Own variant controller: icons draw in on view and replay on hover. */}
                <motion.div
                  initial="hidden"
                  whileInView="rest"
                  whileHover="active"
                  viewport={viewportOnce}
                  className="flex h-full flex-col p-6 sm:min-h-56 sm:p-7"
                >
                  <span className="flex items-start justify-between">
                    <span
                      className={cn(
                        "grid size-11 place-items-center rounded-2xl",
                        featured ? "bg-brand text-on-brand" : "bg-brand-tint text-brand",
                      )}
                    >
                      <Icon trigger="parent" size={24} />
                    </span>
                    <span className="font-mono text-xs text-fg-muted">0{index + 1}</span>
                  </span>

                  <div className="mt-auto pt-6 sm:pt-10">
                    {featured ? (
                      <p className="text-display-md leading-none font-semibold tracking-[-0.04em] text-brand">
                        {outcome.stat}
                        <span className="mt-2 block text-xs font-normal tracking-normal text-fg-2">
                          {outcome.note}
                        </span>
                      </p>
                    ) : null}
                    <p
                      className={cn(
                        "text-lg leading-snug font-semibold tracking-[-0.015em] text-balance text-fg",
                        featured && "mt-4",
                      )}
                    >
                      {outcome.text}
                      {!featured && "note" in outcome ? (
                        <span className="ml-2 inline-flex translate-y-[-0.1em] rounded-full border border-line-accent px-2 py-0.5 align-middle font-mono text-[0.6875rem] font-medium text-brand">
                          {outcome.note}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </motion.div>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-700 ease-out-expo group-hover/outcome:scale-x-100"
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </Section>
  );
}
