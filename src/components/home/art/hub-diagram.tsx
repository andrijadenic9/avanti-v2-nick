"use client";

import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { tools, type ToolKey } from "@/content/home";
import { CheckGlyph } from "@/components/icons/ui/glyphs";
import { InView } from "../in-view";
import { line, orbit, pct, polar, scene, type PlateSpec } from "./iso";
import {
  AppPlate,
  AvantiMark,
  Glow,
  IlloDefs,
  Link,
  Orbit,
  Plate,
  Printed,
  Pulse,
  type GlyphName,
  type PlateTone,
} from "./primitives";

/* --------------------------------------------------------------------------
   Geometry (static)
   -------------------------------------------------------------------------- */

export const HUB_W = 560;
export const HUB_H = 420;
const s = scene(280, 232, 1);
const OUTER = 190;
const INNER = 128;
const NODE_Z = 18;

/** Eight tools evenly spaced on the outer orbit (φ on the screen ellipse: 90° = front). */
const NODE_DEFS: readonly { key: ToolKey; glyph: GlyphName; phi: number }[] = [
  { key: "eld", glyph: "gauge", phi: 247.5 },
  { key: "tms", glyph: "pin", phi: 292.5 },
  { key: "loads", glyph: "board", phi: 337.5 },
  { key: "acct", glyph: "ledger", phi: 22.5 },
  { key: "docs", glyph: "doc", phi: 67.5 },
  { key: "mail", glyph: "mail", phi: 112.5 },
  { key: "chat", glyph: "chat", phi: 157.5 },
  { key: "google", glyph: "sync", phi: 202.5 },
];

const NODES = NODE_DEFS.map((n, i) => {
  const [x, y] = polar(0, 0, OUTER, n.phi - 45);
  return {
    ...n,
    i,
    x,
    y,
    front: n.phi < 180,
    /** Edge nodes lean their label inward so it never leaves the frame on phones. */
    side: Math.cos((n.phi * Math.PI) / 180) < -0.8 ? "l" : Math.cos((n.phi * Math.PI) / 180) > 0.8 ? "r" : "c",
    label: tools.find((t) => t.key === n.key)?.label ?? n.key,
    top: s.p(x, y, NODE_Z),
    link: line(s, [0, 0, 0], [x, y, 0]),
  };
});
const DRAW_ORDER = [...NODES].sort((a, b) => a.top[1] - b.top[1]);

const CORE: readonly (PlateSpec & { tone: PlateTone; i: number })[] = [
  { x: 0, y: 0, z: 0, w: 104, d: 104, t: 10, r: 22, tone: "face", i: 0 },
  { x: 0, y: 0, z: 26, w: 88, d: 88, t: 7, r: 19, tone: "face", i: 1 },
  { x: 0, y: 0, z: 50, w: 72, d: 72, t: 10, r: 16, tone: "brand", i: 2 },
];
const GROUND = s.p(0, 0, 0);
const SHIELD = orbit(s, 0, 0, 0, 82);

/**
 * "One platform" diagram: the Avanti Hub core inside two orbits, with the
 * office's eight tools on the outer ring. The active USP lights its tools
 * (brand plates, bright links, inward sign-in pulses) and dims the rest.
 */
export function HubDiagram({ highlight, shield = false }: { highlight: readonly ToolKey[]; shield?: boolean }) {
  const g = "il-hub";
  const lit = (key: ToolKey) => highlight.includes(key);

  return (
    <InView className="absolute inset-0" rootMargin="0px 0px -20% 0px">
      <svg viewBox={`0 0 ${HUB_W} ${HUB_H}`} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        <IlloDefs id={g} />
        <Glow g={g} cx={GROUND[0]} cy={GROUND[1] - 24} rx={230} ry={150} className="anim-fade" />

        <Orbit s={s} radius={INNER} dashed={false} draw drawDelay={0.2} className="opacity-70" />
        <Orbit
          s={s}
          radius={OUTER}
          flowing
          className="anim-fade"
          style={cssVars({ "--fade-delay": "0.4s" })}
        />

        {/* Security ring around the core (SSO · 2FA · alerts) */}
        <ellipse
          {...SHIELD}
          fill="none"
          strokeWidth={1.5}
          className={cn(
            "stroke-brand transition-opacity duration-700",
            shield ? "opacity-70" : "opacity-0",
          )}
        />

        {NODES.map((n) => (
          <Link key={n.key} d={n.link} active={lit(n.key)} drawDelay={0.5 + n.i * 0.05} />
        ))}
        {/* Inward sign-in pulses (always mounted; only lit tools show theirs) */}
        <g className="anim-fade" style={cssVars({ "--fade-delay": "1.2s" })}>
          {NODES.map((n) => (
            <g
              key={n.key}
              className={cn("transition-opacity duration-500", lit(n.key) ? "opacity-100" : "opacity-0")}
            >
              <Pulse d={n.link} active reverse delay={n.i * 0.21} duration={2.4} />
            </g>
          ))}
        </g>

        {DRAW_ORDER.map((n) => (
          <g
            key={n.key}
            className="anim-pop"
            style={cssVars({ "--pop-delay": `${0.55 + n.i * 0.06}s` })}
          >
            <g className={cn("transition-opacity duration-500", lit(n.key) ? "opacity-100" : "opacity-55")}>
              <AppPlate
                s={s}
                g={g}
                x={n.x}
                y={n.y}
                z={NODE_Z}
                size={44}
                glyph={n.glyph}
                tone={lit(n.key) ? "brand" : "face"}
              />
            </g>
          </g>
        ))}

        {CORE.map((spec) => (
          <g
            key={spec.i}
            className="anim-lift"
            style={cssVars({ "--lift-delay": `${0.1 + spec.i * 0.12}s`, "--lift-y": `${14 + spec.i * 8}px` })}
          >
            <Plate s={s} g={g} {...spec}>
              {spec.tone === "brand" ? (
                <Printed s={s} x={0} y={0} z={spec.z}>
                  <g transform="rotate(-45)" className="text-on-brand">
                    <AvantiMark size={40} />
                  </g>
                </Printed>
              ) : null}
            </Plate>
          </g>
        ))}
      </svg>

      {/* Tool labels (HTML, so they stay crisp at any scale) */}
      {NODES.map((n) => {
        const on = lit(n.key);
        return (
          <div key={n.key} aria-hidden="true" className="absolute" style={pct(n.top, HUB_W, HUB_H)}>
            <span
              className={cn(
                "anim-fade absolute block",
                n.side === "l" ? "left-0 -translate-x-[28%]" : n.side === "r" ? "right-0 translate-x-[28%]" : "left-1/2 -translate-x-1/2",
                n.front ? "top-[calc(100%+1.9rem)] max-sm:top-[calc(100%+1.2rem)]" : "bottom-[calc(100%+1.7rem)] max-sm:bottom-[calc(100%+1.1rem)]",
              )}
              style={cssVars({ "--fade-delay": `${0.8 + n.i * 0.05}s` })}
            >
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] leading-none font-medium whitespace-nowrap backdrop-blur-md transition-[color,border-color,background-color] duration-500 max-sm:px-2 max-sm:text-[0.625rem]",
                  on ? "border-line-accent bg-elevated text-fg" : "border-line bg-glass/70 text-fg-2",
                )}
              >
                {on ? <CheckGlyph size={11} className="text-brand-ink" /> : null}
                {n.label}
              </span>
            </span>
          </div>
        );
      })}
    </InView>
  );
}
