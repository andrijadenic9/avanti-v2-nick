/* ==========================================================================
   Benefit illustrations (Home · section 4, on the contrast sheet).
   Server-safe SVG scenes; entrances are CSS, gated by the card's <InView>.
   These are the "solution" scenes, so Avanti Hub's brand light is present.
   ========================================================================== */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import type { BenefitKey } from "@/content/home";
import { ArtFrame, ArtPill } from "./art-frame";
import { arc, elbow, line, orbit, scene, type Scene } from "./iso";
import {
  AppPlate,
  AvantiMark,
  Glow,
  Glyph,
  IlloDefs,
  Link,
  Plate,
  Printed,
  Pulse,
  type GlyphName,
} from "./primitives";

const W = 440;
const H = 260;

function place(s: Scene, sx: number, sy: number, z: number) {
  const [x, y] = s.at(sx, sy, z);
  return { x, y, z, top: [sx, sy] as const, ground: [x, y] as const };
}

function Lift({
  delay,
  y = 12,
  children,
  className,
}: {
  delay: number;
  y?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <g className={cn("anim-lift", className)} style={cssVars({ "--lift-delay": `${delay}s`, "--lift-y": `${y}px` })}>
      {children}
    </g>
  );
}

/* --------------------------------------------------------------------------
   1 · Every hour accounted for — apps feed one clock; its ring closes.
   -------------------------------------------------------------------------- */

const hours = (() => {
  const s = scene(220, 120);
  const clock = place(s, 220, 156, 18);
  const glyphs: GlyphName[] = ["gauge", "pin", "board"];
  const apps = [place(s, 104, 72, 14), place(s, 220, 44, 14), place(s, 336, 72, 14)].map((a, i) => ({
    ...a,
    glyph: glyphs[i] ?? "pin",
    link: line(s, a.ground, clock.ground),
  }));
  return {
    s,
    clock,
    apps,
    base: orbit(s, clock.x, clock.y, 0, 58),
    ring: arc(s, clock.x, clock.y, 0, 58, -135, 225, 48),
    glow: s.p(clock.x, clock.y, 0),
  };
})();

export function HoursArt() {
  const { s, clock, apps, base, ring, glow } = hours;
  const g = "il-hours";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          <Glow g={g} cx={glow[0]} cy={glow[1]} rx={150} ry={86} className="anim-fade" />
          {apps.map((a, i) => (
            <g key={i}>
              <Link d={a.link} active drawDelay={0.35 + i * 0.08} />
              <g className="anim-fade" style={cssVars({ "--fade-delay": `${1 + i * 0.2}s` })}>
                <Pulse d={a.link} active delay={i * 0.5} duration={2.4} />
              </g>
            </g>
          ))}
          <ellipse {...base} fill="none" strokeWidth={1} className="stroke-illo-line" />
          <path
            d={ring}
            fill="none"
            pathLength={1}
            strokeWidth={2.5}
            strokeLinecap="round"
            className="anim-draw stroke-brand"
            style={cssVars({ "--draw-delay": "0.8s", "--draw-duration": "2.4s" })}
          />
          {apps.map((a, i) => (
            <Lift key={i} delay={0.15 + i * 0.08}>
              <AppPlate s={s} g={g} x={a.x} y={a.y} z={a.z} size={42} glyph={a.glyph} />
            </Lift>
          ))}
          <Lift delay={0.05} y={16}>
            <AppPlate s={s} g={g} x={clock.x} y={clock.y} z={clock.z} size={62} t={10} glyph="clock" tone="brand" />
          </Lift>
        </>
      }
    >
      <ArtPill at={[220, 236]} width={W} height={H} tone="ok" delay={2.6}>
        Shift logged automatically
      </ArtPill>
    </ArtFrame>
  );
}

/* --------------------------------------------------------------------------
   2 · Access off in one click — one switch, every link retracts.
   -------------------------------------------------------------------------- */

const offboard = (() => {
  const s = scene(220, 120);
  const person = place(s, 116, 146, 16);
  const apps = [place(s, 264, 50, 12), place(s, 342, 104, 12), place(s, 346, 176, 12), place(s, 268, 218, 12)].map(
    (a) => ({ ...a, link: line(s, person.ground, a.ground) }),
  );
  return { s, person, apps };
})();

/** Seconds: when the switch flips and access is removed. */
const FLIP = 1.7;

export function OffboardArt() {
  const { s, person, apps } = offboard;
  const g = "il-offboard";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          {apps.map((a, i) => (
            <g key={i}>
              {/* What's left: a faint trace */}
              <path d={a.link} fill="none" strokeWidth={1} strokeDasharray="2 5" strokeLinecap="round" className="stroke-illo-line" />
              {/* Live access: draws in, then retracts when the switch flips */}
              <path
                d={a.link}
                fill="none"
                pathLength={1}
                strokeWidth={1.5}
                strokeLinecap="round"
                className="anim-draw-erase stroke-brand"
                style={cssVars({ "--erase-delay": `${0.3 + i * 0.06}s`, "--erase-duration": `${FLIP + 1.1}s` })}
              />
            </g>
          ))}
          <Lift delay={0.05}>
            <AppPlate s={s} g={g} x={person.x} y={person.y} z={person.z} size={54} glyph="person" />
          </Lift>
          {apps.map((a, i) => (
            <Lift key={i} delay={0.15 + i * 0.07}>
              <AppPlate s={s} g={g} x={a.x} y={a.y} z={a.z} size={40} glyph="lock" glyphClassName="opacity-0" />
              <Printed s={s} x={a.x} y={a.y} z={a.z}>
                <g transform="rotate(-45)">
                  <g className="anim-out" style={cssVars({ "--out-delay": `${FLIP + 0.3 + i * 0.08}s` })}>
                    <Glyph name="unlock" size={20} flat strokeWidth={1.4} className="text-fg-2" />
                  </g>
                  <g className="anim-fade" style={cssVars({ "--fade-delay": `${FLIP + 0.45 + i * 0.08}s` })}>
                    <Glyph name="lock" size={20} flat strokeWidth={1.4} className="text-brand-ink" />
                  </g>
                </g>
              </Printed>
            </Lift>
          ))}
        </>
      }
    >
      {/* The one switch */}
      <span className="absolute" style={{ left: `${(person.top[0] / W) * 100}%`, top: `${((person.top[1] - 58) / H) * 100}%` }}>
        <span className="anim-fade absolute top-0 left-0 block -translate-1/2" style={cssVars({ "--fade-delay": "0.4s" })}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-elevated py-1 pr-1.5 pl-2.5 text-[0.6875rem] leading-none font-medium whitespace-nowrap text-fg shadow-elevated">
            Access
            <span className="relative h-3.5 w-6 rounded-full bg-line-strong">
              <span
                className="anim-out absolute inset-0 rounded-full bg-brand"
                style={cssVars({ "--out-delay": `${FLIP}s`, "--out-duration": "0.4s" })}
              />
              <span
                className="anim-slide absolute top-0.5 left-0.5 size-2.5 rounded-full bg-elevated shadow-elevated"
                style={cssVars({ "--slide-from": "10px 0", "--slide-delay": `${FLIP}s`, "--slide-duration": "0.45s" })}
              />
            </span>
          </span>
        </span>
      </span>
      <ArtPill at={[150, 238]} width={W} height={H} tone="ok" delay={FLIP + 0.9}>
        Removed from 4 apps
      </ArtPill>
    </ArtFrame>
  );
}

/* --------------------------------------------------------------------------
   3 · Clear lines of responsibility — a tidy three-tier tree.
   -------------------------------------------------------------------------- */

const lines = (() => {
  const s = scene(220, 70);
  const root = place(s, 220, 58, 14);
  const managers = [place(s, 138, 132, 12), place(s, 302, 132, 12)];
  const users = [place(s, 72, 204, 10), place(s, 172, 214, 10), place(s, 268, 214, 10), place(s, 368, 204, 10)];
  const kids = [users.slice(0, 2), users.slice(2)];
  return {
    s,
    root,
    managers,
    users,
    links: [
      ...managers.map((m) => ({ d: elbow(s, root.ground, m.ground, 0, 14), tier: 0 })),
      ...managers.flatMap((m, i) => (kids[i] ?? []).map((u) => ({ d: elbow(s, m.ground, u.ground, 0, 12), tier: 1 }))),
    ],
  };
})();

export function LinesArt() {
  const { s, root, managers, users, links } = lines;
  const g = "il-lines";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          {links.map((l, i) => (
            <Link key={i} d={l.d} active={l.tier === 0} drawDelay={0.45 + l.tier * 0.4 + i * 0.04} />
          ))}
          <Lift delay={0.05} y={-14}>
            <AppPlate s={s} g={g} x={root.x} y={root.y} z={root.z} size={46} glyph="shield" tone="brand" />
          </Lift>
          {managers.map((m, i) => (
            <Lift key={i} delay={0.4 + i * 0.08} y={-14}>
              <AppPlate s={s} g={g} x={m.x} y={m.y} z={m.z} size={40} glyph="person" />
            </Lift>
          ))}
          {users.map((u, i) => (
            <Lift key={i} delay={0.8 + i * 0.06} y={-14}>
              <AppPlate s={s} g={g} x={u.x} y={u.y} z={u.z} size={32} glyph="person" />
            </Lift>
          ))}
        </>
      }
    >
      <ArtPill at={[root.top[0] + 74, root.top[1] - 4]} width={W} height={H} tone="brand" delay={0.5}>
        Admin
      </ArtPill>
      <ArtPill at={[managers[1]?.top[0] ?? 302, (managers[1]?.top[1] ?? 132) - 42]} width={W} height={H} delay={0.9}>
        Manager
      </ArtPill>
      <ArtPill at={[220, 252]} width={W} height={H} delay={1.3}>
        Users
      </ArtPill>
    </ArtFrame>
  );
}

/* --------------------------------------------------------------------------
   4 · Set up in about 10 minutes — ten segments fill as the pieces arrive.
   -------------------------------------------------------------------------- */

const SEGMENTS = 10;

const setup = (() => {
  const s = scene(220, 132);
  const core = place(s, 220, 112, 20);
  const steps: { at: readonly [number, number]; glyph: GlyphName }[] = [
    { at: [84, 92], glyph: "person" },
    { at: [356, 92], glyph: "sync" },
    { at: [220, 220], glyph: "board" },
  ];
  const parts = steps.map((st) => {
    const p = place(s, st.at[0], st.at[1], 12);
    return { ...p, glyph: st.glyph, link: line(s, p.ground, core.ground) };
  });
  const segments = Array.from({ length: SEGMENTS }, (_, i) => {
    const from = -135 + i * (360 / SEGMENTS) + 4;
    return arc(s, core.x, core.y, 0, 72, from, from + 360 / SEGMENTS - 8, 6);
  });
  return { s, core, parts, segments, glow: s.p(core.x, core.y, 0) };
})();

export function SetupArt() {
  const { s, core, parts, segments, glow } = setup;
  const g = "il-setup";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          <Glow g={g} cx={glow[0]} cy={glow[1]} rx={150} ry={90} className="anim-fade" />
          {segments.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" strokeWidth={3} strokeLinecap="round" className="stroke-illo-line opacity-60" />
              <path
                d={d}
                fill="none"
                strokeWidth={3}
                strokeLinecap="round"
                className="anim-fade stroke-brand"
                style={cssVars({ "--fade-delay": `${0.7 + i * 0.17}s`, "--fade-duration": "0.4s" })}
              />
            </g>
          ))}
          {parts.map((p, i) => (
            <g key={i}>
              <Link d={p.link} active drawDelay={0.75 + i * 0.5} />
            </g>
          ))}
          <Lift delay={0.05} y={14}>
            <Plate s={s} g={g} x={core.x} y={core.y} z={core.z} w={60} d={60} t={10} r={15} tone="brand">
              <Printed s={s} x={core.x} y={core.y} z={core.z}>
                <g transform="rotate(-45)" className="text-on-brand">
                  <AvantiMark size={30} />
                </g>
              </Printed>
            </Plate>
          </Lift>
          {parts.map((p, i) => (
            <Lift key={i} delay={0.55 + i * 0.5} y={-26}>
              <AppPlate s={s} g={g} x={p.x} y={p.y} z={p.z} size={40} glyph={p.glyph} />
            </Lift>
          ))}
        </>
      }
    >
      <ArtPill at={[220, 34]} width={W} height={H} tone="ok" delay={2.5}>
        Ready in about 10 minutes
      </ArtPill>
    </ArtFrame>
  );
}

export const benefitArt: Record<BenefitKey, () => ReactNode> = {
  hours: HoursArt,
  offboard: OffboardArt,
  lines: LinesArt,
  setup: SetupArt,
};
