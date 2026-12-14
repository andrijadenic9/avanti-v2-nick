"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  cancelFrame,
  frame,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type FrameData,
} from "motion/react";
import { cn } from "@/lib/cn";
import { showcase } from "@/content/home";
import { useFinePointer, useMediaQuery, usePrefersReducedMotion } from "@/hooks/use-media-query";
import { MediaSlot } from "@/components/media/media-slot";
import { Container } from "@/components/ui/container";
import { HomeHeading } from "./home-heading";

const TABS = showcase.tabs;
/** Seconds each tab stays before auto-advancing. */
const DWELL = 6;

/** True when focus arrived by keyboard (Tab / arrows), not by a mouse click
    or the window regaining focus on an element a click had focused. */
function isKeyboardFocus(el: Element) {
  try {
    return el.matches(":focus-visible");
  } catch {
    return true; // No :focus-visible support: treat focus as keyboard focus (safe: pauses).
  }
}

/**
 * 5 · Product glimpse — the ONLY screenshots on Home. Five real (dark-mode)
 * screens on a dark "stage" sheet, tilted in perspective and cropped with
 * soft edge fades.
 *
 * Auto-advance (lg+ only, where the dwell bar is visible; never under reduced
 * motion) is one JS timer: a motion value fills the bar on the frameloop and
 * advances the tab at 1. It pauses while the pointer hovers the section, while
 * KEYBOARD focus is inside it (mouse-click focus never pauses, so a clicked tab
 * can't freeze it), and while the section is off-screen. Any tab click —
 * including the active one — restarts a clean cycle.
 */
export function Showcase() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const reduce = usePrefersReducedMotion();
  const fine = useFinePointer();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const running = desktop && !reduce && inView && !hover && !keyboardFocus;

  /* Dwell progress 0 → 1 of the active tab; drives the bar's scaleX. */
  const dwell = useMotionValue(0);

  useEffect(() => {
    if (!running) return;
    // The frameloop clamps `delta` (≤ 40ms), so a backgrounded tab can't jump ahead.
    const tick = ({ delta }: FrameData) => {
      const next = dwell.get() + delta / (DWELL * 1000);
      if (next < 1) {
        dwell.set(next);
        return;
      }
      dwell.set(0);
      setActive((current) => (current + 1) % TABS.length);
    };
    frame.update(tick, true);
    return () => cancelFrame(tick);
  }, [running, dwell]);

  /* Gentle pointer drift on top of the fixed perspective tilt. */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(sx, [-1, 1], [-13, -7]);
  const rotateX = useTransform(sy, [-1, 1], [7.5, 4.5]);

  const select = (index: number, focus = false) => {
    const next = (index + TABS.length) % TABS.length;
    dwell.set(0); // every selection (re-clicking the active tab too) restarts the dwell
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: TABS.length - 1,
    };
    const target = keys[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(target, true);
  };

  const current = TABS[active] ?? TABS[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="showcase-title"
      className="relative py-16 md:py-24"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setHover(true);
      }}
      onPointerLeave={() => {
        setHover(false);
        px.set(0);
        py.set(0);
      }}
      // Pointer input means the user left keyboard mode: a click never holds the timer.
      onPointerDown={() => setKeyboardFocus(false)}
      onFocus={(e) => setKeyboardFocus(isKeyboardFocus(e.target))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setKeyboardFocus(false);
      }}
    >
      <Container>
        <div
          data-surface="stage"
          className="surface-sheet relative isolate overflow-hidden rounded-[2rem] md:rounded-[2.5rem]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[10%] right-[-15%] -z-10 size-[min(60rem,120vw)] rounded-full bg-[radial-gradient(closest-side,var(--illo-glow),transparent)] blur-2xl"
          />

          <div className="grid grid-cols-1 gap-10 px-5 pt-14 pb-10 sm:px-8 md:px-12 md:pt-20 lg:grid-cols-12 lg:gap-6 lg:py-20 lg:pr-0 lg:pl-16">
            {/* Copy + tabs */}
            <div className="relative z-10 flex flex-col lg:col-span-4">
              <HomeHeading
                id="showcase-title"
                title={showcase.title}
                muted={showcase.muted}
                size="md"
                titleClassName="max-w-[16ch]"
              />

              <div
                role="tablist"
                aria-label="Avanti Hub screens"
                className="-mx-5 mt-9 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:-mx-12 md:px-12 lg:mx-0 lg:mt-12 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
              >
                {TABS.map((tab, index) => {
                  const on = index === active;
                  return (
                    <button
                      key={tab.key}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      id={`${baseId}-tab-${tab.key}`}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls={`${baseId}-panel-${tab.key}`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => select(index)}
                      onKeyDown={onKeyDown}
                      className={cn(
                        "group relative shrink-0 rounded-full border px-4 py-2 text-left text-sm font-medium transition-[background-color,border-color,color] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                        "lg:rounded-2xl lg:border-transparent lg:px-4 lg:py-3.5",
                        on
                          ? "border-line-strong bg-glass-subtle text-fg"
                          : "border-line text-fg-muted hover:text-fg-2 lg:hover:bg-glass",
                      )}
                    >
                      <span className="block lg:text-base">{tab.label}</span>
                      <span
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo max-lg:hidden",
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-1.5 text-sm leading-relaxed font-normal text-fg-2">{tab.text}</span>
                        </span>
                      </span>
                      {/* Dwell progress (desktop) */}
                      {on && !reduce ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-4 bottom-1.5 h-px overflow-hidden rounded-full bg-line max-lg:hidden"
                        >
                          <motion.span
                            className="absolute inset-0 origin-left bg-brand-ink"
                            style={{ scaleX: dwell }}
                          />
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {/* Active description (mobile — on desktop it opens inside the tab) */}
              <p className="mt-5 min-h-[3lh] text-[0.9375rem] leading-relaxed text-fg-2 lg:hidden" aria-live="polite">
                {current.text}
              </p>

              <p className="mt-auto hidden items-center gap-2 pt-10 text-xs text-fg-muted lg:flex">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-line-strong" />
                {showcase.note}
              </p>
            </div>

            {/* Perspective stage */}
            <div
              className="relative lg:col-span-8 [perspective:1800px]"
              onPointerMove={(e) => {
                if (!fine || reduce || e.pointerType === "touch") return;
                const r = e.currentTarget.getBoundingClientRect();
                px.set(((e.clientX - r.left) / r.width) * 2 - 1);
                py.set(((e.clientY - r.top) / r.height) * 2 - 1);
              }}
            >
              <motion.div
                className="relative w-[118%] origin-left [transform-style:preserve-3d] lg:mt-4 lg:w-[112%]"
                style={reduce ? { rotateY: -10, rotateX: 6 } : { rotateY, rotateX }}
              >
                <div className="mask-edges relative aspect-[16/10] [--fade-b:26%] [--fade-l:0%] [--fade-r:22%] [--fade-t:0%]">
                  {TABS.map((tab, index) => {
                    const on = index === active;
                    return (
                      <div
                        key={tab.key}
                        id={`${baseId}-panel-${tab.key}`}
                        role="tabpanel"
                        aria-labelledby={`${baseId}-tab-${tab.key}`}
                        aria-hidden={!on}
                        inert={!on}
                        className={cn(
                          "absolute inset-0 overflow-hidden rounded-tl-2xl border-t border-l border-line-strong transition-[opacity,filter,scale] duration-700 ease-out-expo md:rounded-tl-[1.25rem]",
                          on ? "opacity-100 blur-0" : "pointer-events-none scale-[1.015] opacity-0 blur-md",
                        )}
                      >
                        <MediaSlot
                          id={tab.slot}
                          frame="bare"
                          aspectRatio="16/10"
                          alt={tab.alt}
                          sizes="(min-width: 1024px) 66vw, 110vw"
                          fallbackComponent={null}
                          className="absolute inset-0"
                        />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <p className="flex items-center gap-2 text-xs text-fg-muted lg:hidden">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-line-strong" />
              {showcase.note}
            </p>
          </div>
        </div>
      </Container>
      <span className="sr-only">
        Screens change every {DWELL} seconds; hover or focus to pause.
      </span>
    </section>
  );
}
