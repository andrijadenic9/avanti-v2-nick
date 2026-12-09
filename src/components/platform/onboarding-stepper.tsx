"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { onboarding } from "@/content/platform";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease, springs } from "@/lib/motion";
import { useTicker } from "@/hooks/use-ticker";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { AppMonogram, Avatar, Chip, MonoLabel } from "@/components/mock/mock-ui";
import { company, people } from "@/components/mock/demo-data";

const STEPS = onboarding.steps;

/**
 * 4-step horizontal stepper. Autoplays while in view (a progress rail fills
 * toward "Live"); clicking a step pins it. Each step shows a tiny mock of
 * what happens in that step.
 */
export function OnboardingStepper() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = usePrefersReducedMotion();
  const [pinned, setPinned] = useState<number | null>(null);
  const tick = useTicker(2800, inView && !reduce && pinned === null);
  const active = reduce ? STEPS.length - 1 : (pinned ?? tick % STEPS.length);
  const progress = (active + 1) / STEPS.length;

  return (
    <div ref={ref} className="relative">
      {/* Rail */}
      <div className="relative mb-8 hidden items-center gap-3 md:flex" aria-hidden="true">
        <div className="relative flex-1">
          <div className="h-px w-full bg-line-strong" />
          <div
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-(--v) bg-brand transition-transform duration-700 ease-out-expo"
            style={cssVars({ "--v": progress })}
          />
        </div>
        <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-fg-muted">
          <span className={cn("size-2 rounded-full", progress === 1 ? "bg-status-online" : "bg-line-strong")} />
          Live in under 10 minutes
        </div>
      </div>

      <ol className="grid gap-4 md:grid-cols-4">
        {STEPS.map((step, index) => {
          const isActive = index === active;
          const done = index < active;
          return (
            <li key={step.title}>
              <button
                type="button"
                onClick={() => setPinned(index)}
                aria-pressed={isActive}
                className={cn(
                  "group/step relative flex h-full w-full flex-col rounded-card border p-5 text-left transition-[border-color,background-color,box-shadow] duration-500",
                  isActive
                    ? "glass border-line-accent shadow-glow"
                    : "border-line bg-glass-subtle hover:border-line-strong",
                )}
              >
                <span className="flex items-center justify-between">
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-full font-mono text-xs font-semibold transition-colors duration-500",
                      isActive || done ? "bg-brand text-on-brand" : "bg-fg/6 text-fg-2",
                    )}
                  >
                    {done ? <CheckGlyph size={14} /> : String(index + 1).padStart(2, "0")}
                  </span>
                  {isActive && pinned === null && !reduce ? (
                    <span className="h-1 w-14 overflow-hidden rounded-full bg-fg/8">
                      <motion.span
                        key={tick}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 2.8, ease: "linear" }}
                        className="block h-full origin-left bg-brand"
                      />
                    </span>
                  ) : null}
                </span>
                <span className="mt-5 text-lg font-semibold tracking-[-0.02em] text-fg">{step.title}</span>
                <span className="mt-2 text-[0.9375rem] leading-relaxed text-pretty text-fg-2">{step.text}</span>
                <span className="mt-5 block min-h-24 rounded-2xl border border-line bg-page/60 p-3">
                  <motion.span
                    initial={false}
                    animate={{ opacity: isActive || done ? 1 : 0.45, y: isActive ? 0 : 2 }}
                    transition={{ duration: 0.5, ease: ease.outExpo }}
                    className="block"
                  >
                    {VISUALS[index]?.(isActive)}
                  </motion.span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {pinned !== null ? (
        <button
          type="button"
          onClick={() => setPinned(null)}
          className="mt-4 font-mono text-xs text-fg-muted uppercase hover:text-fg"
        >
          ↻ Resume autoplay
        </button>
      ) : null}
    </div>
  );
}

/* Tiny per-step mocks ------------------------------------------------------- */

const VISUALS: readonly ((active: boolean) => ReactNode)[] = [
  (active) => (
    <span className="flex flex-col gap-2">
      <MonoLabel>Company domain</MonoLabel>
      <span className="flex h-8 items-center rounded-lg border border-line bg-elevated px-2.5 font-mono text-[0.6875rem]">
        {company.domain}
        {active ? <span className="ml-0.5 h-3.5 w-px animate-pulse-soft bg-brand" /> : null}
      </span>
    </span>
  ),
  (active) => (
    <span className="flex flex-col gap-2">
      <span className="flex items-center gap-2">
        <AppMonogram label="GW" tone="neutral" className="size-6 text-[0.5rem]" />
        <span className="text-[0.6875rem] font-medium">Google Workspace</span>
      </span>
      <span className="flex items-center -space-x-1.5">
        {[people.hannah, people.marcus, people.maya, people.tyler, people.sarah].map((person, index) => (
          <motion.span
            key={person.initials}
            initial={false}
            animate={{ scale: active ? 1 : 0.9, opacity: active ? 1 : 0.6 }}
            transition={{ ...springs.bouncy, delay: active ? index * 0.06 : 0 }}
          >
            <Avatar initials={person.initials} size="xs" tone={index} />
          </motion.span>
        ))}
        <span className="pl-3 text-[0.625rem] text-fg-muted">users & groups</span>
      </span>
    </span>
  ),
  () => (
    <span className="flex flex-col items-center gap-1.5">
      <Chip>{company.hq}</Chip>
      <span className="h-2 w-px bg-line-strong" />
      <span className="flex gap-1.5">
        <Chip tone="brand">Sales</Chip>
        <Chip tone="brand">Operations</Chip>
        <Chip tone="brand">IT</Chip>
      </span>
    </span>
  ),
  (active) => (
    <span className="flex flex-col gap-2">
      <span className="flex flex-wrap gap-1">
        <Chip mono>OAuth 2.0</Chip>
        <Chip mono>OIDC</Chip>
        <Chip mono>SAML</Chip>
      </span>
      <span className="flex items-center justify-between text-[0.6875rem] font-medium">
        Enforce 2FA
        <span
          className={cn(
            "relative h-4 w-7 rounded-full transition-colors duration-500",
            active ? "bg-brand" : "bg-fg/15",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 size-3 rounded-full bg-elevated shadow-elevated transition-transform duration-500 ease-out-expo",
              active && "translate-x-3",
            )}
          />
        </span>
      </span>
    </span>
  ),
];
