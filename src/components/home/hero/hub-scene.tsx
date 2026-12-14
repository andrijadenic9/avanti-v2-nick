"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease } from "@/lib/motion";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/use-media-query";
import { hero, tools, type ToolKey } from "@/content/home";
import { people, shortName } from "@/components/mock/demo-data";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { line, orbit, pct, polar, scene, type PlateSpec } from "../art/iso";
import {
  AvantiMark,
  Glow,
  Glyph,
  IlloDefs,
  Link,
  Orbit,
  Plate,
  Printed,
  Pulse,
  useIlloId,
  type GlyphName,
  type PlateTone,
} from "../art/primitives";

/* --------------------------------------------------------------------------
   Static geometry (computed once)
   -------------------------------------------------------------------------- */

const W = 720;
const H = 600;
const s = scene(360, 318, 1);
const OUTER = 228;
const INNER = 150;
const NODE_Z = 18;

/** `phi` = position on the screen ellipse (0° right, 90° front, 270° back). */
const NODE_DEFS: readonly { key: ToolKey; glyph: GlyphName; phi: number; mobile: boolean }[] = [
  { key: "eld", glyph: "gauge", phi: 198, mobile: true },
  { key: "tms", glyph: "pin", phi: 246, mobile: true },
  { key: "loads", glyph: "board", phi: 294, mobile: false },
  { key: "google", glyph: "sync", phi: 338, mobile: true },
  { key: "acct", glyph: "ledger", phi: 24, mobile: false },
  { key: "docs", glyph: "doc", phi: 92, mobile: true },
  { key: "chat", glyph: "chat", phi: 148, mobile: false },
];

const NODES = NODE_DEFS.map((n, i) => {
  const [x, y] = polar(0, 0, OUTER, n.phi - 45);
  return {
    ...n,
    i,
    x,
    y,
    label: tools.find((t) => t.key === n.key)?.label ?? n.key,
    top: s.p(x, y, NODE_Z),
    shadow: orbit(s, x, y, 0, 21),
    link: line(s, [0, 0, 0], [x, y, 0]),
  };
});
/** Back-to-front, so nearer plates overlap farther ones. */
const DRAW_ORDER = [...NODES].sort((a, b) => a.top[1] - b.top[1]);

const CORE: readonly (PlateSpec & { tone: PlateTone; lift: number })[] = [
  { x: 0, y: 0, z: 0, w: 132, d: 132, t: 12, r: 26, tone: "face", lift: 0 },
  { x: 0, y: 0, z: 30, w: 114, d: 114, t: 8, r: 22, tone: "face", lift: 1 },
  { x: 0, y: 0, z: 60, w: 96, d: 96, t: 12, r: 19, tone: "brand", lift: 2 },
];

const GRID: string[] = [];
for (let v = -330; v <= 330; v += 33) {
  GRID.push(line(s, [v, -330], [v, 330]), line(s, [-330, v], [330, v]));
}

/** A lane in front of the hub, with a line-art truck driving along it. */
const LANE_Y = 286;
const LANE = {
  center: line(s, [-470, LANE_Y], [320, LANE_Y]),
  edgeA: line(s, [-470, LANE_Y - 17], [320, LANE_Y - 17]),
  edgeB: line(s, [-470, LANE_Y + 17], [320, LANE_Y + 17]),
};
const TRUCK_X = 170;
const TRUCK: readonly PlateSpec[] = [
  { x: TRUCK_X - 16, y: LANE_Y, z: 25, w: 56, d: 20, t: 22, r: 3 },
  { x: TRUCK_X + 27, y: LANE_Y, z: 20, w: 20, d: 20, t: 17, r: 4 },
];
const TRUCK_SHADOW = orbit(s, TRUCK_X, LANE_Y, 0, 22);
/** Drive from far left (off-canvas) to just past the parked spot, along plane +x. */
const DRIVE = { from: -560, to: 70 };
const driveOffset = (dx: number) => `${Math.round(dx * 0.866)}px ${Math.round(dx * 0.5)}px`;

const CORE_GROUND = s.p(0, 0, 0);
const marcus = people.marcus;

/* --------------------------------------------------------------------------
   Scene
   -------------------------------------------------------------------------- */

/**
 * Hero illustration — the Avanti Hub core (three stacked plates) with the
 * office's trucking apps on orbit rings and sign-in pulses flowing out.
 * Entrance is CSS (plays before hydration); depth parallax, hover and the
 * idle auto-cycle are layered on after hydration. Decorative: the MediaSlot
 * around it carries the accessible description.
 */
export function HubScene() {
  const g = useIlloId();
  const reduce = usePrefersReducedMotion();
  const fine = useFinePointer();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.3 });
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  /* Pointer depth (fine pointers only), spring-smoothed. */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 17, mass: 0.9 });
  const sy = useSpring(py, { stiffness: 55, damping: 17, mass: 0.9 });
  const spread = useSpring(0, { stiffness: 140, damping: 20 });

  useEffect(() => {
    if (!fine || reduce) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || window.scrollY > window.innerHeight) return;
      px.set((event.clientX / window.innerWidth) * 2 - 1);
      py.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine, reduce, px, py]);

  /* Idle auto-cycle: one app at a time "signs in". */
  useEffect(() => {
    if (reduce || hovering || !inView) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % NODES.length), 2600);
    return () => window.clearInterval(id);
  }, [reduce, hovering, inView]);

  /* Scroll: layers drift apart and the scene fades as IT leaves the viewport
     (keyed to the scene, not the page, so on phones — where the scene sits
     below the copy — it is fully composed while you look at it). */
  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end start"] });
  const range = [0, 1];
  const drift = [
    useTransform(scrollYProgress, range, [0, 20]),
    useTransform(scrollYProgress, range, [0, 50]),
    useTransform(scrollYProgress, range, [0, 90]),
    useTransform(scrollYProgress, range, [0, 125]),
  ] as const;
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const tiltX = useTransform(sy, [-1, 1], [4, -4]);
  const tiltY = useTransform(sx, [-1, 1], [-5, 5]);
  const midLift = useTransform(spread, [0, 1], [0, -7]);
  const topLift = useTransform(spread, [0, 1], [0, -15]);

  const current = NODES[active] ?? NODES[0];

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 [perspective:1400px]"
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") spread.set(1);
      }}
      onPointerLeave={() => spread.set(0)}
    >
      <motion.div
        className="absolute inset-0 [transform-style:preserve-3d]"
        style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY, opacity: fade }}
      >
        {/* L0 — ground plane, glow, lane + truck */}
        <Layer depth={3} sx={sx} sy={sy} drift={drift[0]} reduce={reduce}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
            <IlloDefs id={g} />
            <defs>
              <radialGradient id={`${g}-fade`}>
                <stop offset="0.35" style={{ stopColor: "var(--illo-line)", stopOpacity: 1 }} />
                <stop offset="1" style={{ stopColor: "var(--illo-line)", stopOpacity: 0 }} />
              </radialGradient>
              <mask id={`${g}-plane`} maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }}>
                <ellipse cx={CORE_GROUND[0]} cy={CORE_GROUND[1]} rx={350} ry={235} fill={`url(#${g}-fade)`} />
              </mask>
            </defs>
            <g mask={`url(#${g}-plane)`} className="anim-fade" style={cssVars({ "--fade-duration": "1.4s" })}>
              <g className="stroke-grid" strokeWidth={1}>
                {GRID.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>
              <g className="stroke-illo-line" fill="none" strokeWidth={1}>
                <path d={LANE.edgeA} opacity={0.5} />
                <path d={LANE.edgeB} opacity={0.5} />
                <path d={LANE.center} strokeDasharray="10 12" className="animate-dash-flow" style={cssVars({ "--flow-distance": -44, "--flow-duration": "2.2s" })} />
              </g>
              <g
                className="animate-drive"
                style={cssVars({
                  "--drive-from": driveOffset(DRIVE.from),
                  "--drive-to": driveOffset(DRIVE.to),
                  "--drive-duration": "16s",
                })}
              >
                <ellipse {...TRUCK_SHADOW} className="fill-illo-line/30" />
                {TRUCK.map((spec, i) => (
                  <Plate key={i} s={s} g={g} {...spec} />
                ))}
              </g>
            </g>
            <Glow
              g={g}
              cx={CORE_GROUND[0]}
              cy={CORE_GROUND[1] - 30}
              rx={250}
              ry={170}
              className="anim-fade"
            />
          </svg>
        </Layer>

        {/* L1 — orbits, links, app plates */}
        <Layer depth={8} sx={sx} sy={sy} drift={drift[1]} reduce={reduce}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
            <IlloDefs id={`${g}b`} />
            <Orbit s={s} radius={INNER} dashed={false} draw drawDelay={0.5} className="opacity-60" />
            <Orbit s={s} radius={OUTER} flowing className="anim-fade" style={cssVars({ "--fade-delay": "0.7s" })} />
            {NODES.map((n) => (
              <Link
                key={n.key}
                d={n.link}
                active={n.i === active}
                drawDelay={0.85 + n.i * 0.05}
              />
            ))}
            {/* Pulses: core → app (sign-in granted), staggered */}
            {NODES.map((n) => (
              <g key={n.key} className="anim-fade" style={cssVars({ "--fade-delay": `${1.6 + n.i * 0.3}s` })}>
                <Pulse d={n.link} active={n.i === active} delay={n.i * 0.37} />
              </g>
            ))}
            {DRAW_ORDER.map((n) => (
              <g
                key={n.key}
                className={cn("anim-pop", !n.mobile && "max-sm:hidden")}
                style={cssVars({ "--pop-delay": `${0.95 + n.i * 0.06}s` })}
              >
                <ellipse {...n.shadow} className="fill-illo-line/25" />
                <g
                  className="animate-float"
                  style={cssVars({ "--float-duration": `${5 + (n.i % 3)}s`, "--float-y": "-5px" })}
                >
                  <Plate s={s} g={`${g}b`} x={n.x} y={n.y} z={NODE_Z} w={44} d={44} t={8} r={11} tone={n.i === active ? "brand" : "face"}>
                    <Printed s={s} x={n.x} y={n.y} z={NODE_Z}>
                      <g transform="rotate(-45)">
                        <Glyph
                          name={n.glyph}
                          size={24}
                          flat
                          strokeWidth={1.4}
                          className={cn(
                            "transition-colors duration-500",
                            n.i === active ? "text-on-brand" : "text-fg-2",
                          )}
                        />
                      </g>
                    </Printed>
                  </Plate>
                </g>
              </g>
            ))}
          </svg>
        </Layer>

        {/* L2 — the Avanti Hub core */}
        <Layer depth={14} sx={sx} sy={sy} drift={drift[2]} reduce={reduce}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible">
            <IlloDefs id={`${g}c`} />
            {CORE.map((spec) => (
              <motion.g key={spec.lift} style={reduce ? undefined : { y: spec.lift === 2 ? topLift : spec.lift === 1 ? midLift : 0 }}>
                <g
                  className="anim-lift"
                  style={cssVars({ "--lift-delay": `${0.15 + spec.lift * 0.15}s`, "--lift-y": `${16 + spec.lift * 10}px` })}
                >
                  <Plate s={s} g={`${g}c`} {...spec}>
                    {spec.tone === "brand" ? (
                      <Printed s={s} x={0} y={0} z={spec.z}>
                        <g transform="rotate(-45)" className="text-on-brand">
                          <AvantiMark
                            size={52}
                            outline
                            strokeClassName="anim-draw"
                            className="[--draw-delay:0.6s] [--draw-duration:0.9s]"
                          />
                          <g className="anim-fade" style={cssVars({ "--fade-delay": "1.15s", "--fade-duration": "0.6s" })}>
                            <AvantiMark size={52} />
                          </g>
                        </g>
                      </Printed>
                    ) : null}
                  </Plate>
                </g>
              </motion.g>
            ))}
          </svg>
        </Layer>

        {/* L3 — labels, hit areas, signed-in card */}
        <Layer depth={22} sx={sx} sy={sy} drift={drift[3]} reduce={reduce}>
          {NODES.map((n) => {
            const on = n.i === active;
            return (
              <div
                key={n.key}
                className={cn("absolute", !n.mobile && "max-sm:hidden")}
                style={pct(n.top, W, H)}
              >
                <span
                  className="anim-fade absolute bottom-[calc(100%+1.6rem)] left-1/2 block -translate-x-1/2 max-sm:bottom-[calc(100%+1rem)]"
                  style={cssVars({ "--fade-delay": `${1.15 + n.i * 0.05}s` })}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] leading-none font-medium whitespace-nowrap backdrop-blur-md transition-[color,border-color,background-color] duration-500 max-sm:px-2 max-sm:text-[0.625rem]",
                      on
                        ? "border-line-accent bg-elevated text-fg"
                        : "border-line bg-glass/70 text-fg-2",
                    )}
                  >
                    {on ? <CheckGlyph size={11} className="text-brand-ink" /> : null}
                    {n.label}
                  </span>
                </span>
                {/* Hover target (decorative; the scene is aria-hidden) */}
                <span
                  className="absolute top-1/2 left-1/2 size-20 -translate-1/2 rounded-full"
                  onPointerEnter={(e) => {
                    if (e.pointerType === "touch") return;
                    setActive(n.i);
                    setHovering(true);
                  }}
                  onPointerLeave={() => setHovering(false)}
                />
              </div>
            );
          })}

          <div
            className="anim-rise absolute top-[80%] left-[62%] w-[15.5rem] max-sm:hidden"
            style={cssVars({ "--rise-delay": "1.5s" })}
          >
            <div className="flex items-center gap-3 rounded-2xl glass px-3.5 py-3 shadow-elevated">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-b from-btn-from to-btn-to text-[0.6875rem] font-semibold text-on-brand">
                {marcus.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center justify-between gap-2 text-[0.8125rem] font-medium text-fg">
                  {shortName(marcus)}
                  <span className="rounded-full bg-status-online/15 px-1.5 py-0.5 text-[0.625rem] font-semibold text-status-online">
                    2FA ✓
                  </span>
                </p>
                <div className="relative mt-0.5 h-4 overflow-hidden text-[0.75rem] text-fg-2">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={current?.key}
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.45, ease: ease.outExpo }}
                      className="truncate"
                    >
                      Signed in to {current?.label}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </Layer>
      </motion.div>
      <span className="sr-only">{hero.signedIn}</span>
    </div>
  );
}

/** One parallax plane: scroll drift (outer) × pointer depth (inner). */
function Layer({
  depth,
  sx,
  sy,
  drift,
  reduce,
  children,
}: {
  depth: number;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  drift: MotionValue<number>;
  reduce: boolean;
  children: ReactNode;
}) {
  const x = useTransform(sx, [-1, 1], [-depth, depth]);
  const y = useTransform(sy, [-1, 1], [-depth * 0.7, depth * 0.7]);
  return (
    <motion.div className="absolute inset-0" style={reduce ? undefined : { y: drift }}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { x, y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
