"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { departments, type DepartmentKey } from "@/content/home";
import { cn } from "@/lib/cn";
import { ease, springs } from "@/lib/motion";
import type { MediaSlotId } from "@/config/media-slots";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { MediaSlot } from "@/components/media/media-slot";
import {
  HrPreview,
  ItPreview,
  ManagementPreview,
  OperationsPreview,
} from "@/components/previews/department-previews";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const AUTO_ADVANCE_MS = 7000;

const PANELS: Record<DepartmentKey, { slot: MediaSlotId; preview: ReactNode; alt: string }> = {
  hr: {
    slot: "home-dept-hr",
    preview: <HrPreview />,
    alt: "HR view: employee profile synced from Google Workspace, lifecycle timeline, reporting lines and company holidays.",
  },
  operations: {
    slot: "home-dept-operations",
    preview: <OperationsPreview />,
    alt: "Operations view: live availability board with active shifts and remaining work time.",
  },
  it: {
    slot: "home-dept-it",
    preview: <ItPreview />,
    alt: "IT view: SSO and 2FA policies, a security alert and a role-based access matrix.",
  },
  management: {
    slot: "home-dept-management",
    preview: <ManagementPreview />,
    alt: "Management view: who is working, absences, sensitive access holders, approvals and software usage by team.",
  },
};

/** Section 6 — One Platform. Every Department. (animated tabbed switcher) */
export function DepartmentSwitcher() {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(rootRef, { amount: 0.35 });
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const tabs = departments.tabs;
  const active = tabs[index] ?? tabs[0];
  const playing = auto && inView && !reduce;

  // Gently cycle through departments until the visitor takes over.
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(
      () => setIndex((value) => (value + 1) % tabs.length),
      AUTO_ADVANCE_MS,
    );
    return () => window.clearTimeout(id);
  }, [playing, index, tabs.length]);

  function select(next: number, focus = false) {
    setAuto(false);
    setIndex(next);
    if (focus) tabRefs.current[next]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next, true);
  }

  const panel = PANELS[active.key];

  return (
    <Section id="departments" aria-labelledby="departments-title">
      <Container>
        <SectionHeading
          id="departments-title"
          eyebrow={departments.eyebrow}
          title={departments.title}
        />

        <div ref={rootRef} className="mt-14 lg:mt-20" onPointerEnter={() => setAuto(false)}>
          <div
            role="tablist"
            aria-label="Departments"
            onKeyDown={handleKeyDown}
            className="relative grid grid-cols-2 gap-1 rounded-[1.25rem] glass p-1.5 md:flex md:rounded-full"
          >
            {tabs.map((tab, i) => {
              const selected = i === index;
              return (
                <button
                  key={tab.key}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  id={`${baseId}-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={cn(
                    "relative flex-1 overflow-hidden rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 md:py-3",
                    selected ? "text-on-brand" : "text-fg-2 hover:text-fg",
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId={`${baseId}-indicator`}
                      transition={springs.snappy}
                      className="absolute inset-0 rounded-full bg-brand shadow-brand"
                    />
                  ) : null}
                  {selected && playing ? (
                    <motion.span
                      key={`progress-${index}`}
                      aria-hidden="true"
                      className="absolute inset-x-5 bottom-1 h-0.5 origin-left rounded-full bg-on-brand/50"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }}
                    />
                  ) : null}
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.key}`}
            className="mt-6 lg:mt-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: ease.outExpo }}
                className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14"
              >
                <div>
                  <h3 className="text-display-md font-semibold text-balance text-fg">
                    <span className="font-display font-normal text-brand italic">
                      {active.tagline}
                    </span>
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed text-pretty text-fg-2">
                    {active.text}
                  </p>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {active.points.map((point, i) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease: ease.outExpo }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-glass-subtle px-3 py-1.5 text-[0.8125rem] text-fg-2"
                      >
                        <CheckGlyph size={13} className="text-brand" />
                        {point}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                {/* Screenshot slot: add /public/images/slots/<slot-id>.png (see src/config/media-slots.ts) */}
                <MediaSlot
                  id={panel.slot}
                  aspectRatio={{ base: "4/5", sm: "16/11" }}
                  alt={panel.alt}
                  fallbackComponent={<div className="@container h-full">{panel.preview}</div>}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}
