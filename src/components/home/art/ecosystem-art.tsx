/* Small header scenes for the "growing ecosystem" teaser cards (Home · 7). */

import type { ReactNode } from "react";
import { cssVars } from "@/lib/css";
import type { EcosystemKey } from "@/content/home";
import { ArtFrame } from "./art-frame";
import { line, scene } from "./iso";
import { AppPlate, IlloDefs, Link, Orbit, Plate } from "./primitives";

const W = 320;
const H = 150;

/** Trucking Ops Insights — an iso bar chart rising. */
function InsightsArt() {
  const s = scene(160, 100);
  const g = "il-eco-insights";
  const bars = [
    { x: -48, h: 16 },
    { x: -16, h: 28 },
    { x: 16, h: 22 },
    { x: 48, h: 42 },
  ];
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          <Orbit s={s} radius={96} flowing />
          {bars.map((b, i) => (
            <g
              key={b.x}
              className="anim-lift"
              style={cssVars({ "--lift-delay": `${0.1 + i * 0.1}s`, "--lift-y": "10px" })}
            >
              <Plate
                s={s}
                g={g}
                x={b.x}
                y={-b.x}
                z={b.h}
                w={24}
                d={24}
                t={b.h}
                r={5}
                tone={i === bars.length - 1 ? "brand" : "face"}
              />
            </g>
          ))}
        </>
      }
    />
  );
}

/** Tips & Tricks — one spark plate with a small satellite on its orbit. */
function TipsArt() {
  const s = scene(160, 84);
  const g = "il-eco-tips";
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          <Orbit s={s} radius={74} flowing />
          <Orbit s={s} radius={48} dashed={false} draw className="opacity-60" />
          <g className="anim-lift" style={cssVars({ "--lift-delay": "0.1s" })}>
            <AppPlate s={s} g={g} x={0} y={0} z={16} size={46} glyph="spark" tone="brand" />
          </g>
          <g className="anim-lift" style={cssVars({ "--lift-delay": "0.3s" })}>
            <AppPlate s={s} g={g} x={70} y={-24} z={10} size={26} glyph="check" />
          </g>
          <g className="anim-lift" style={cssVars({ "--lift-delay": "0.4s" })}>
            <AppPlate s={s} g={g} x={-40} y={60} z={10} size={26} glyph="doc" />
          </g>
        </>
      }
    />
  );
}

/** Service Hub & Community — offices linked around a shared hub. */
function HubArt() {
  const s = scene(160, 80);
  const g = "il-eco-hub";
  const peers: readonly [number, number, "truck" | "person" | "route"][] = [
    [-78, -6, "truck"],
    [8, 76, "person"],
    [70, -40, "route"],
  ];
  return (
    <ArtFrame
      width={W}
      height={H}
      svg={
        <>
          <IlloDefs id={g} />
          {peers.map(([x, y], i) => (
            <Link key={i} d={line(s, [0, 0], [x, y])} active drawDelay={0.3 + i * 0.1} pulse delay={i * 0.6} />
          ))}
          <g className="anim-lift" style={cssVars({ "--lift-delay": "0.1s" })}>
            <AppPlate s={s} g={g} x={0} y={0} z={14} size={40} glyph="board" tone="brand" />
          </g>
          {peers.map(([x, y, glyph], i) => (
            <g key={i} className="anim-lift" style={cssVars({ "--lift-delay": `${0.2 + i * 0.1}s` })}>
              <AppPlate s={s} g={g} x={x} y={y} z={10} size={30} glyph={glyph} />
            </g>
          ))}
        </>
      }
    />
  );
}

export const ecosystemArt: Record<EcosystemKey, () => ReactNode> = {
  insights: InsightsArt,
  tips: TipsArt,
  hub: HubArt,
};
