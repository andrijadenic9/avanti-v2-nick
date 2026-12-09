"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType, type PointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { cn } from "@/lib/cn";
import { hourRange } from "@/lib/time";
import { springs } from "@/lib/motion";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/use-media-query";
import type { IconProps } from "@/components/icons/icon-base";
import { CalendarIcon, IdCardIcon } from "@/components/icons/concepts/concept-icons";
import {
  AccessIcon,
  ActivityIcon,
  AppsIcon,
  WorkforceIcon,
} from "@/components/icons/pillars/pillar-icons";
import { ReplayGlyph } from "@/components/icons/ui/glyphs";
import { MediaSlot } from "@/components/media/media-slot";
import {
  ScaledCanvas,
  canvasAspect,
  canvasScale,
  isScaledCanvas,
  type CanvasSizes,
} from "@/components/media/scaled-canvas";
import { ConvergenceContext, type DockState, type FragmentId } from "./convergence-context";
import { HeroDashboardMock } from "./hero-dashboard-mock";

/**
 * Design-size artboards for the dashboard, one per breakpoint. It is laid out
 * at exactly this size and scaled to the frame (like a screenshot), so cards
 * never squeeze into each other or leave empty space at in-between widths.
 * Heights match the layout's natural content height at each width:
 * base = compact 2-column · sm = 12-column · md/lg = full layout with sidebar.
 */
const DASHBOARD_CANVAS = {
  base: { w: 350, h: 590 },
  sm: { w: 760, h: 400 },
  md: { w: 960, h: 800 },
  lg: { w: 1200, h: 800 },
} as const satisfies CanvasSizes;

type Fragment = {
  id: FragmentId;
  label: string;
  meta: string;
  Icon: ComponentType<IconProps>;
  /** Position on the orbit ellipse, in degrees (0° = right, clockwise). */
  angle: number;
};

const FRAGMENTS: readonly Fragment[] = [
  { id: "hr", label: "HR Record", meta: "Profile · Department", Icon: IdCardIcon, angle: 200 },
  { id: "sso", label: "SSO Login", meta: "2FA verified", Icon: AccessIcon, angle: 292 },
  { id: "apps", label: "App License", meta: "Assigned · Active", Icon: AppsIcon, angle: 338 },
  { id: "leave", label: "Leave Request", meta: "Pending approval", Icon: CalendarIcon, angle: 28 },
  {
    id: "activity",
    label: "Activity Log",
    meta: "Captured automatically",
    Icon: ActivityIcon,
    angle: 82,
  },
  { id: "shift", label: "Shift Schedule", meta: hourRange(7, 15), Icon: WorkforceIcon, angle: 148 },
];

type Phase = "idle" | "orbit" | "dock";
type Point = { x: number; y: number };
type Geometry = {
  compact: boolean;
  orbit: Record<FragmentId, { xs: number[]; ys: number[] }>;
  targets: Record<FragmentId, Point>;
};

/** How far (radians) each fragment travels along the orbit before docking. */
const ORBIT_SWEEP = 0.42;
const ORBIT_SAMPLES = 9;
const ORBIT_DURATION = 1.9;

/**
 * Center of `el` in the layout box of `root`. Ignores the stage's 3D tilt
 * (unlike getBoundingClientRect), but maps through the dashboard artboard's
 * scale, since offsets inside it are in design px.
 */
function centerWithin(el: HTMLElement, root: HTMLElement): Point | null {
  if (el.offsetParent === null) return null; // hidden at this breakpoint
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    if (node !== el && isScaledCanvas(node)) {
      const scale = canvasScale(node);
      x *= scale;
      y *= scale;
    }
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return node === root ? { x, y } : null;
}

function measure(stage: HTMLElement): Geometry {
  const w = stage.offsetWidth;
  const h = stage.offsetHeight;
  const compact = w < 640;
  const cx = w / 2;
  const cy = h * 0.47;
  const rx = w * (compact ? 0.4 : 0.535);
  const ry = h * (compact ? 0.56 : 0.5);

  const orbit = {} as Geometry["orbit"];
  const targets = {} as Geometry["targets"];
  for (const fragment of FRAGMENTS) {
    const start = (fragment.angle * Math.PI) / 180;
    const xs: number[] = [];
    const ys: number[] = [];
    for (let i = 0; i < ORBIT_SAMPLES; i += 1) {
      const theta = start + (ORBIT_SWEEP * i) / (ORBIT_SAMPLES - 1);
      xs.push(cx + rx * Math.cos(theta));
      ys.push(cy + ry * Math.sin(theta));
    }
    orbit[fragment.id] = { xs, ys };
    const target = stage.querySelector<HTMLElement>(`[data-dock="${fragment.id}"]`);
    targets[fragment.id] = (target && centerWithin(target, stage)) ?? { x: cx, y: h / 2 };
  }
  return { compact, orbit, targets };
}

/**
 * Signature Animation #1 — The Convergence Hero.
 * Six fragments of a disconnected stack orbit the product, then magnetically
 * snap into their place in one unified dashboard. The stage tilts in 3D and
 * flattens as you scroll; on fine pointers it also leans toward the cursor.
 */
export function ConvergenceStage() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const inView = useInView(stageRef, { once: true, amount: 0.22 });

  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [docked, setDocked] = useState<ReadonlySet<FragmentId>>(() => new Set());
  const [run, setRun] = useState(0);

  // Measure orbit + dock targets (and again whenever the stage resizes).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(() => setGeometry(measure(stage)));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Timeline: idle → orbit → dock. Replays bump `run`.
  const ready = geometry !== null;
  useEffect(() => {
    if (reduce || !inView || !ready) return;
    const orbitAt = run === 0 ? 450 : 80;
    const toOrbit = window.setTimeout(() => setPhase("orbit"), orbitAt);
    const toDock = window.setTimeout(() => setPhase("dock"), orbitAt + ORBIT_DURATION * 1000 - 250);
    return () => {
      window.clearTimeout(toOrbit);
      window.clearTimeout(toDock);
    };
  }, [reduce, inView, ready, run]);

  const complete = reduce || docked.size === FRAGMENTS.length;
  const context = useMemo(
    () => ({
      complete,
      stateOf: (id: FragmentId): DockState =>
        reduce ? "static" : docked.has(id) ? "docked" : "pending",
    }),
    [complete, docked, reduce],
  );

  function handleDocked(id: FragmentId) {
    setDocked((previous) => {
      if (previous.has(id)) return previous;
      const next = new Set(previous);
      next.add(id);
      return next;
    });
  }

  function replay() {
    setDocked(new Set());
    setPhase("idle");
    setRun((value) => value + 1);
  }

  /* 3D tilt: flattens with scroll, leans toward the pointer. */
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "start start"],
  });
  const scrollTilt = useTransform(scrollYProgress, [0, 0.72], [reduce ? 0 : 16, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.72], [reduce ? 1 : 0.9, 1]);
  const pointerX = useSpring(useMotionValue(0), springs.soft);
  const pointerY = useSpring(useMotionValue(0), springs.soft);
  const rotateX = useTransform(() => scrollTilt.get() + pointerY.get() * -4);
  const rotateY = useTransform(() => pointerX.get() * 6);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!finePointer || reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const showOrbit = !reduce && (phase === "orbit" || (phase === "dock" && !complete));

  return (
    <div
      ref={wrapperRef}
      className="relative [perspective:2200px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Luminous floor glow beneath the dashboard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] top-[18%] -bottom-[8%] -z-10 rounded-[50%] bg-brand-glow opacity-70 blur-[90px]"
      />

      <motion.div
        ref={stageRef}
        style={{ rotateX, rotateY, scale, transformOrigin: "50% 0%" }}
        className="relative will-change-transform"
      >
        <OrbitRings visible={showOrbit} />

        <ConvergenceContext value={context}>
          {/* Screenshot slot: add /public/images/slots/home-hero-dashboard.png, then set its `src` in src/config/media-slots.ts */}
          <MediaSlot
            id="home-hero-dashboard"
            aspectRatio={canvasAspect(DASHBOARD_CANVAS)}
            alt="Avanti Hub dashboard unifying live org status, the SSO app launcher, current shift, leave approvals and an automatic activity feed."
            fallbackComponent={
              <ScaledCanvas sizes={DASHBOARD_CANVAS}>
                <HeroDashboardMock />
              </ScaledCanvas>
            }
            priority
            sizes="(min-width: 1344px) 1264px, 92vw"
            className="shadow-[0_40px_120px_-40px_var(--color-shadow-strong)]"
          />
        </ConvergenceContext>

        {geometry && !reduce ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
            {FRAGMENTS.map((fragment, index) => (
              <FragmentChip
                key={`${fragment.id}-${run}`}
                fragment={fragment}
                index={index}
                phase={phase}
                geometry={geometry}
                onDocked={handleDocked}
              />
            ))}
          </div>
        ) : null}
      </motion.div>

      <AnimatePresence>
        {complete && !reduce && run < 8 ? (
          <motion.button
            key="replay"
            type="button"
            onClick={replay}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.5 } }}
            exit={{ opacity: 0 }}
            className="group/replay absolute -bottom-14 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-glass px-3.5 py-1.5 text-xs font-medium text-fg-2 backdrop-blur-md transition-colors hover:border-line-accent hover:text-fg"
          >
            <ReplayGlyph
              size={14}
              className="transition-transform duration-500 ease-out-expo group-hover/replay:-rotate-180"
            />
            Replay convergence
          </motion.button>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function OrbitRings({ visible }: { visible: boolean }) {
  return (
    <motion.svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.86 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <ellipse
        cx="50%"
        cy="47%"
        rx="53.5%"
        ry="50%"
        fill="none"
        className="stroke-line-accent"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />
      <ellipse cx="50%" cy="47%" rx="44%" ry="40%" fill="none" className="stroke-line" />
    </motion.svg>
  );
}

function FragmentChip({
  fragment,
  index,
  phase,
  geometry,
  onDocked,
}: {
  fragment: Fragment;
  index: number;
  phase: Phase;
  geometry: Geometry;
  onDocked: (id: FragmentId) => void;
}) {
  const { xs, ys } = geometry.orbit[fragment.id];
  const target = geometry.targets[fragment.id];
  const startX = xs[0] ?? 0;
  const startY = ys[0] ?? 0;
  const appearDelay = index * 0.09;

  const variants: Variants = {
    idle: { x: startX, y: startY, opacity: 0, scale: 0.5, transition: { duration: 0.25 } },
    orbit: {
      x: xs,
      y: ys,
      opacity: 1,
      scale: 1,
      transition: {
        x: { duration: ORBIT_DURATION, ease: "linear" },
        y: { duration: ORBIT_DURATION, ease: "linear" },
        opacity: { duration: 0.45, delay: appearDelay },
        scale: { ...springs.bouncy, delay: appearDelay },
      },
    },
    dock: {
      x: target.x,
      y: target.y,
      scale: 0.32,
      opacity: [1, 1, 0],
      transition: {
        // "backIn" pulls away slightly, then accelerates into place: a magnetic snap.
        x: { duration: 0.85, ease: "backIn", delay: index * 0.11 },
        y: { duration: 0.85, ease: "backIn", delay: index * 0.11 },
        scale: { duration: 0.85, ease: [0.7, 0, 0.84, 0], delay: index * 0.11 },
        opacity: { duration: 0.85, times: [0, 0.82, 1], delay: index * 0.11 },
      },
    },
  };

  const { Icon } = fragment;
  return (
    <motion.div
      className="absolute top-0 left-0"
      variants={variants}
      initial="idle"
      animate={phase}
      onAnimationComplete={(definition) => {
        if (definition === "dock") onDocked(fragment.id);
      }}
    >
      <div
        className={cn(
          "flex -translate-1/2 items-center gap-2.5 rounded-2xl glass shadow-elevated",
          geometry.compact ? "py-1.5 pr-2.5 pl-1.5" : "py-2 pr-4 pl-2",
        )}
      >
        <span
          className={cn(
            "grid shrink-0 place-items-center rounded-xl bg-brand-tint text-brand",
            geometry.compact ? "size-6" : "size-9",
          )}
        >
          <Icon trigger="static" size={geometry.compact ? 14 : 18} />
        </span>
        <span className="text-left whitespace-nowrap">
          <span
            className={cn(
              "block font-semibold tracking-[-0.01em] text-fg",
              geometry.compact ? "text-[0.6875rem]" : "text-[0.8125rem]",
            )}
          >
            {fragment.label}
          </span>
          {geometry.compact ? null : (
            <span className="block text-[0.6875rem] text-fg-muted">{fragment.meta}</span>
          )}
        </span>
      </div>
    </motion.div>
  );
}
