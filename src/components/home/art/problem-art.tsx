/* ==========================================================================
   Problem illustrations (Home · section 2). Server-safe SVG scenes.
   Storytelling rule: the problem scenes never use the brand color — they are
   neutral plates with warning tones. Brand light only appears once Avanti
   Hub enters the story (One platform section onward).
   ========================================================================== */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import type { ProblemKey } from "@/content/home";
import { ArtFrame, ArtPill } from "./art-frame";
import { lerp, line, orbit, scene, type Scene } from "./iso";
import { AppPlate, Glyph, IlloDefs, Plate, Printed, Pulse, type GlyphName } from "./primitives";

const W = 400;
const H = 280;

type Spot = { sx: number; sy: number; z: number; glyph: GlyphName };

/** Resolve a screen-space layout spot to plane coordinates + its ground point. */
function place(s: Scene, { sx, sy, z }: Spot) {
  const [x, y] = s.at(sx, sy, z);
  return { x, y, z, top: [sx, sy] as const, ground: [x, y] as const };
}

/** Entrance wrapper: plates settle in (CSS, gated by the parent InView). */
function Settle({ delay, children, className }: { delay: number; children: ReactNode; className?: string }) {
  return (
    <g className={cn("transition-[translate] duration-700 ease-out-expo", className)}>
      <g className="anim-lift" style={cssVars({ "--lift-delay": `${delay}s`, "--lift-y": "12px" })}>
        {children}
      </g>
    </g>
  );
}

/* --------------------------------------------------------------------------
   1 · No view of the work — every app is its own island.
   -------------------------------------------------------------------------- */

const silos = (() => {
  const s = scene(200, 110);
  const ghost = place(s, { sx: 200, sy: 92, z: 28, glyph: "clock" });
  const apps = [
    { ...place(s, { sx: 86, sy: 152, z: 14, glyph: "gauge" }), glyph: "gauge", label: "ELD", drift: "group-hover/card:-translate-x-2 group-hover/card:translate-y-0.5" },
    { ...place(s, { sx: 314, sy: 152, z: 14, glyph: "pin" }), glyph: "pin", label: "TMS", drift: "group-hover/card:translate-x-2 group-hover/card:translate-y-0.5" },
    { ...place(s, { sx: 200, sy: 214, z: 14, glyph: "ledger" }), glyph: "ledger", label: "Accounting", drift: "group-hover/card:translate-y-2" },
  ] as const;
  return {
    s,
    ghost,
    apps: apps.map((a) => {
      const from = lerp(a.ground, ghost.ground, 0.2);
      const to = lerp(a.ground, ghost.ground, 0.58);
      return {
        ...a,
        ring: orbit(s, a.x, a.y, 0, 46),
        link: line(s, from, to),
        end: s.p(to[0], to[1], 0),
      };
    }),
  };
})();

export function SilosArt() {
  const { s, ghost, apps } = silos;
  const g = "il-silos";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          {/* Broken links: each stops short of a shared view that doesn't exist */}
          {apps.map((a, i) => (
            <g key={a.label} className="anim-fade" style={cssVars({ "--fade-delay": `${0.55 + i * 0.08}s` })}>
              <path d={a.link} fill="none" strokeWidth={1} strokeDasharray="3 5" strokeLinecap="round" className="stroke-illo-line" />
              <circle cx={a.end[0]} cy={a.end[1]} r={2.2} className="fill-illo-line" />
            </g>
          ))}
          {/* The missing overview */}
          <Settle delay={0.1}>
            <Plate
              s={s}
              g={g}
              x={ghost.x}
              y={ghost.y}
              z={ghost.z}
              w={60}
              d={60}
              r={15}
              tone="ghost"
              className="animate-dash-flow"
              style={cssVars({ "--flow-distance": -12, "--flow-duration": "2.4s" })}
            >
              <Printed s={s} x={ghost.x} y={ghost.y} z={ghost.z}>
                <g transform="rotate(-45)">
                  <Glyph name="clock" size={26} flat strokeWidth={1.3} className="text-fg-muted" />
                </g>
              </Printed>
            </Plate>
          </Settle>
          {/* Three islands, each fenced in its own ring */}
          {apps.map((a, i) => (
            <Settle key={a.label} delay={0.2 + i * 0.1} className={a.drift}>
              <ellipse {...a.ring} fill="none" strokeWidth={1} strokeDasharray="2 5" className="stroke-illo-line" />
              <AppPlate s={s} g={g} x={a.x} y={a.y} z={a.z} size={54} glyph={a.glyph} />
            </Settle>
          ))}
        </>
      }
    >
      <ArtPill at={[200, 40]} width={W} height={H} tone="ghost" delay={0.5}>
        No shared view
      </ArtPill>
      {apps.map((a, i) => (
        <ArtPill key={a.label} at={[a.top[0], a.top[1] - 44]} width={W} height={H} delay={0.45 + i * 0.08}>
          {a.label}
        </ArtPill>
      ))}
    </ArtFrame>
  );
}

/* --------------------------------------------------------------------------
   2 · Access nobody is watching — a former employee is still signed in.
   -------------------------------------------------------------------------- */

const access = (() => {
  const s = scene(200, 120);
  const ghost = place(s, { sx: 104, sy: 146, z: 16, glyph: "person" });
  const apps = [
    place(s, { sx: 280, sy: 72, z: 14, glyph: "pin" }),
    place(s, { sx: 322, sy: 148, z: 14, glyph: "board" }),
    place(s, { sx: 268, sy: 220, z: 14, glyph: "gauge" }),
  ];
  const glyphs: GlyphName[] = ["pin", "board", "gauge"];
  return {
    s,
    ghost,
    rings: [orbit(s, ghost.x, ghost.y, 0, 44), orbit(s, ghost.x, ghost.y, 0, 64)],
    apps: apps.map((a, i) => ({ ...a, glyph: glyphs[i] ?? "pin", link: line(s, ghost.ground, a.ground) })),
  };
})();

export function AccessArt() {
  const { s, ghost, rings, apps } = access;
  const g = "il-access";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          {/* Warning rings around the account that should be closed */}
          <g className="opacity-60 transition-opacity duration-500 group-hover/card:opacity-100">
            {rings.map((r, i) => (
              <ellipse
                key={i}
                {...r}
                fill="none"
                strokeWidth={1}
                className="origin-center animate-pulse-soft stroke-status-idle [transform-box:fill-box]"
                style={{ animationDelay: `${i * 0.6}s` }}
              />
            ))}
          </g>
          {/* Live links into apps nobody remembers */}
          {apps.map((a, i) => (
            <g key={i}>
              <path
                d={a.link}
                fill="none"
                pathLength={1}
                strokeWidth={1}
                strokeLinecap="round"
                className="anim-draw stroke-illo-line"
                style={cssVars({ "--draw-delay": `${0.5 + i * 0.1}s` })}
              />
              <g
                className="anim-fade [--beam-duration:2.8s] group-hover/card:[--beam-duration:1.5s]"
                style={cssVars({ "--fade-delay": `${1.1 + i * 0.15}s` })}
              >
                <Pulse d={a.link} delay={i * 0.45} duration={2.8} active className="stroke-status-idle" />
              </g>
            </g>
          ))}
          {/* The former employee */}
          <Settle delay={0.1}>
            <AppPlate s={s} g={g} x={ghost.x} y={ghost.y} z={ghost.z} size={56} glyph="person" tone="ghost" />
          </Settle>
          {apps.map((a, i) => (
            <Settle key={i} delay={0.25 + i * 0.1}>
              <AppPlate s={s} g={g} x={a.x} y={a.y} z={a.z} size={48} glyph={a.glyph} />
            </Settle>
          ))}
        </>
      }
    >
      <ArtPill at={[ghost.top[0], ghost.top[1] - 50]} width={W} height={H} tone="ghost" delay={0.45}>
        Left 3 weeks ago
      </ArtPill>
      <ArtPill at={[128, 244]} width={W} height={H} tone="warn" delay={1.2}>
        Still signed in to 3 apps
      </ArtPill>
    </ArtFrame>
  );
}

/* --------------------------------------------------------------------------
   3 · Security left to chance — one shared password opens everything.
   -------------------------------------------------------------------------- */

const security = (() => {
  const s = scene(200, 112);
  const key = place(s, { sx: 200, sy: 118, z: 26, glyph: "key" });
  const apps = [
    place(s, { sx: 84, sy: 162, z: 12, glyph: "unlock" }),
    place(s, { sx: 316, sy: 162, z: 12, glyph: "unlock" }),
    place(s, { sx: 200, sy: 226, z: 12, glyph: "unlock" }),
  ];
  return {
    s,
    key,
    apps: apps.map((a) => ({ ...a, link: line(s, key.ground, a.ground) })),
  };
})();

export function SecurityArt() {
  const { s, key, apps } = security;
  const g = "il-security";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          {apps.map((a, i) => (
            <g key={i}>
              <path
                d={a.link}
                fill="none"
                pathLength={1}
                strokeWidth={1}
                strokeLinecap="round"
                className="anim-draw stroke-illo-line"
                style={cssVars({ "--draw-delay": `${0.5 + i * 0.1}s` })}
              />
              <g
                className="anim-fade [--beam-duration:2.6s] group-hover/card:[--beam-duration:1.4s]"
                style={cssVars({ "--fade-delay": `${1.1 + i * 0.15}s` })}
              >
                <Pulse d={a.link} delay={i * 0.4} duration={2.6} active className="stroke-status-absent" />
              </g>
            </g>
          ))}
          {apps.map((a, i) => (
            <Settle key={i} delay={0.25 + i * 0.1}>
              <AppPlate s={s} g={g} x={a.x} y={a.y} z={a.z} size={48} glyph="unlock" />
            </Settle>
          ))}
          {/* One shared password, on a sticky note of a plate */}
          <Settle delay={0.1} className="group-hover/card:-translate-y-1.5">
            <AppPlate s={s} g={g} x={key.x} y={key.y} z={key.z} size={58} t={10} glyph="key" />
          </Settle>
        </>
      }
    >
      <ArtPill at={[200, 52]} width={W} height={H} delay={0.45}>
        One shared password
      </ArtPill>
      <ArtPill at={[84, 112]} width={W} height={H} tone="alert" delay={1}>
        No 2FA
      </ArtPill>
      <ArtPill at={[316, 112]} width={W} height={H} tone="alert" delay={1.1}>
        No alert
      </ArtPill>
    </ArtFrame>
  );
}

export const problemArt: Record<ProblemKey, () => ReactNode> = {
  silos: SilosArt,
  access: AccessArt,
  security: SecurityArt,
};

