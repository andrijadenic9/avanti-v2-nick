/* ==========================================================================
   "Plates & Orbits" — SVG primitives for the Home illustrations.
   Pure, server-safe components. Every color comes from the `--illo-*` and
   brand tokens, so the art re-themes across all four palettes (and inside
   the `data-surface` scopes) with no branching.
   ========================================================================== */

import { useId, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { MARK_LOWER, MARK_UPPER } from "@/components/icons/avanti-logo";
import { orbit, plate, type PlateSpec, type Scene } from "./iso";

/** Stable, selector-safe id prefix for one SVG's gradients. */
export function useIlloId() {
  return `il${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

const stop = (token: string, opacity?: number): CSSProperties => ({
  stopColor: `var(${token})`,
  ...(opacity === undefined ? {} : { stopOpacity: opacity }),
});

/** Shared gradients: neutral face, brand face, soft glow. */
export function IlloDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0.35" y2="1.5">
        <stop style={stop("--illo-face")} />
        <stop offset="1" style={stop("--illo-face-2")} />
      </linearGradient>
      <linearGradient id={`${id}-brand`} x1="0" y1="0" x2="0.5" y2="1.25">
        <stop style={stop("--illo-brand-a")} />
        <stop offset="1" style={stop("--illo-brand-b")} />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop style={stop("--illo-glow")} />
        <stop offset="1" style={stop("--illo-glow", 0)} />
      </radialGradient>
    </defs>
  );
}

export type PlateTone = "face" | "brand" | "ghost";

type PlateProps = PlateSpec & {
  s: Scene;
  /** Gradient id prefix from `useIlloId()`. */
  g: string;
  tone?: PlateTone;
  className?: string;
  style?: CSSProperties;
  /** Content drawn on top (e.g. a <Printed> glyph). */
  children?: ReactNode;
};

/** A rounded, extruded iso plate — the basic building block of every scene. */
export function Plate({ s, g, tone = "face", className, style, children, ...spec }: PlateProps) {
  const geo = plate(s, spec);
  if (tone === "ghost") {
    return (
      <g className={className} style={style}>
        <path
          d={geo.top}
          className="fill-illo-face/20 stroke-illo-line"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        {children}
      </g>
    );
  }
  const brand = tone === "brand";
  return (
    <g className={className} style={style}>
      <path d={geo.side} className={brand ? "fill-illo-brand-c" : "fill-illo-face-2"} />
      <path
        d={geo.edge}
        fill="none"
        strokeWidth={1}
        className={brand ? "stroke-illo-brand-c" : "stroke-illo-edge"}
      />
      <path
        d={geo.top}
        fill={`url(#${g}-${brand ? "brand" : "face"})`}
        strokeWidth={1}
        className={brand ? "stroke-illo-brand-a" : "stroke-illo-edge"}
      />
      {children}
    </g>
  );
}

/**
 * A square app plate floating at height `z`, with a line glyph printed on its
 * top face and a soft contact shadow on the ground below.
 */
export function AppPlate({
  s,
  g,
  x,
  y,
  z = 14,
  size = 48,
  t = 8,
  glyph,
  tone = "face",
  shadow = true,
  glyphClassName,
  className,
}: {
  s: Scene;
  g: string;
  x: number;
  y: number;
  z?: number;
  size?: number;
  t?: number;
  glyph: GlyphName;
  tone?: PlateTone;
  shadow?: boolean;
  glyphClassName?: string;
  className?: string;
}) {
  const e = orbit(s, x, y, 0, size * 0.48);
  return (
    <g className={className}>
      {shadow ? <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} className="fill-illo-line/20" /> : null}
      <Plate s={s} g={g} x={x} y={y} z={z} w={size} d={size} t={t} r={size * 0.25} tone={tone}>
        <Printed s={s} x={x} y={y} z={z}>
          <g transform="rotate(-45)">
            <Glyph
              name={glyph}
              size={size * 0.5}
              flat
              strokeWidth={1.4}
              className={cn(
                "transition-colors duration-500",
                tone === "brand" ? "text-on-brand" : tone === "ghost" ? "text-fg-muted" : "text-fg-2",
                glyphClassName,
              )}
            />
          </g>
        </Printed>
      </Plate>
    </g>
  );
}

/** Content laid flat onto the plane at (x, y, z) — like an etched decal. */
export function Printed({
  s,
  x,
  y,
  z = 0,
  scale = 1,
  className,
  children,
}: {
  s: Scene;
  x: number;
  y: number;
  z?: number;
  scale?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <g transform={s.m(x, y, z, scale)} className={className}>
      {children}
    </g>
  );
}

type OrbitProps = {
  s: Scene;
  x?: number;
  y?: number;
  z?: number;
  radius: number;
  dashed?: boolean;
  /** Dashes drift slowly around the ring. */
  flowing?: boolean;
  /** Draw-on entrance (solid rings only). */
  draw?: boolean;
  drawDelay?: number;
  className?: string;
  style?: CSSProperties;
};

/** A plane circle seen in iso — concentric orbit rings around a hub. */
export function Orbit({
  s,
  x = 0,
  y = 0,
  z = 0,
  radius,
  dashed = true,
  flowing = false,
  draw = false,
  drawDelay = 0,
  className,
  style,
}: OrbitProps) {
  const e = orbit(s, x, y, z, radius);
  const drawOn = draw && !dashed;
  return (
    <ellipse
      cx={e.cx}
      cy={e.cy}
      rx={e.rx}
      ry={e.ry}
      fill="none"
      strokeWidth={1}
      pathLength={drawOn ? 1 : undefined}
      strokeDasharray={dashed ? "2 6" : undefined}
      className={cn(
        "stroke-illo-line",
        flowing && "animate-dash-flow",
        drawOn && "anim-draw",
        className,
      )}
      style={{
        ...cssVars({
          "--flow-distance": -32,
          "--flow-duration": "4s",
          "--draw-delay": `${drawDelay}s`,
          "--draw-duration": "1.4s",
        }),
        ...style,
      }}
    />
  );
}

type LinkProps = {
  d: string;
  active?: boolean;
  /** Travelling light pulse along the link. */
  pulse?: boolean;
  /** Pulse runs end → start. */
  reverse?: boolean;
  /** Seconds, staggers pulses so they don't march in lockstep. */
  delay?: number;
  dashed?: boolean;
  /** Draw-on entrance (CSS, gated by `data-reveal="inView"` when present). */
  draw?: boolean;
  drawDelay?: number;
  className?: string;
};

/** A connection between two plates, with an optional travelling pulse. */
export function Link({
  d,
  active = false,
  pulse = false,
  reverse = false,
  delay = 0,
  dashed = false,
  draw = true,
  drawDelay = 0,
  className,
}: LinkProps) {
  return (
    <g className={className}>
      <path
        d={d}
        fill="none"
        pathLength={1}
        strokeWidth={active ? 1.5 : 1}
        strokeLinecap="round"
        strokeDasharray={dashed && !draw ? "0.02 0.03" : undefined}
        className={cn(
          "transition-[stroke,stroke-width] duration-500",
          active ? "stroke-brand" : "stroke-illo-line",
          draw && "anim-draw",
        )}
        style={cssVars({ "--draw-delay": `${drawDelay}s`, "--draw-duration": "1s" })}
      />
      {pulse ? <Pulse d={d} active={active} reverse={reverse} delay={delay} /> : null}
    </g>
  );
}

/** A light pulse travelling along a path (loops; off under reduced motion). */
export function Pulse({
  d,
  active = false,
  reverse = false,
  delay = 0,
  duration = 2.6,
  className,
}: {
  d: string;
  active?: boolean;
  reverse?: boolean;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <path
      d={d}
      fill="none"
      pathLength={1}
      strokeWidth={active ? 2.4 : 1.8}
      strokeLinecap="round"
      strokeDasharray="0.14 1.2"
      className={cn(
        "animate-beam stroke-brand transition-opacity duration-500",
        active ? "opacity-100" : "opacity-70",
        className,
      )}
      style={{
        ...cssVars({ "--beam-duration": `${duration}s` }),
        animationDelay: `${delay}s`,
        animationDirection: reverse ? "reverse" : "normal",
      }}
    />
  );
}

/** Soft radial glow under a hub. */
export function Glow({
  g,
  cx,
  cy,
  rx,
  ry,
  className,
}: {
  g: string;
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  className?: string;
}) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${g}-glow)`} className={className} />;
}

/* --------------------------------------------------------------------------
   Line glyphs — authored on a 24×24 grid, centred at the origin. Usable
   upright (screen space) or flat via <Printed>. Strokes use currentColor.
   -------------------------------------------------------------------------- */

const GLYPHS = {
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13z",
  unlock: "M7 11V8a5 5 0 0 1 9.6-2M5.5 11h13v9.5h-13z",
  key: "M8 19a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM10.8 12.2 19 4M16 7l2.5 2.5M13.5 9.5 15.5 11.5",
  clock: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 7.5V12l3 2",
  person: "M12 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM5 20c0-3.9 3.1-6.2 7-6.2s7 2.3 7 6.2",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4",
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  mail: "M3.5 6h17v12h-17zM3.5 7l8.5 6 8.5-6",
  ledger: "M5 20V11M10 20V6M15 20v-6M20 20V9",
  sync: "M19.5 12a7.5 7.5 0 0 1-13.2 4.9M4.5 12a7.5 7.5 0 0 1 13.2-4.9M18 3.5v3.8h-3.8M6 20.5v-3.8h3.8",
  gauge: "M4 6h16v12H4zM7.5 14.5l3-3 2.5 2 3.5-3.5",
  pin: "M12 21s7-6 7-11.5a7 7 0 0 0-14 0C5 15 12 21 12 21zM12 7.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6z",
  board: "M4 4h16v16H4zM4 10h16M4 15h16M10 4v16",
  toggle: "M3 12a5 5 0 0 1 5-5h8a5 5 0 0 1 0 10H8a5 5 0 0 1-5-5zM16 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0",
  check: "M5 12.5l4.5 4.5L19 7.5",
  cross: "M7 7l10 10M17 7 7 17",
  truck: "M2.5 7h11v9h-11zM13.5 10h4l3 3.2V16h-7zM6 18.2a1.7 1.7 0 1 1 0-.01M17 18.2a1.7 1.7 0 1 1 0-.01",
  route: "M6 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM18 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM8 18h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8",
} as const;

export type GlyphName = keyof typeof GLYPHS;

/**
 * A line glyph centred on (x, y) in the current coordinate space. `size` is
 * the rendered size of the 24-unit grid.
 */
export function Glyph({
  name,
  x = 0,
  y = 0,
  size = 24,
  strokeWidth = 1.5,
  className,
  flat = false,
}: {
  name: GlyphName;
  x?: number;
  y?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** Inside a <Printed> matrix: keep the stroke crisp. */
  flat?: boolean;
}) {
  const k = size / 24;
  return (
    <path
      d={GLYPHS[name]}
      transform={`translate(${x - 12 * k} ${y - 12 * k}) scale(${k})`}
      fill="none"
      stroke="currentColor"
      strokeWidth={flat ? strokeWidth : strokeWidth / k}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect={flat ? "non-scaling-stroke" : undefined}
      className={className}
    />
  );
}

/**
 * A glyph as a standalone inline icon (HTML contexts: rows, chips, cards).
 * `redraw`: the strokes re-draw when the nearest `.group` is hovered.
 */
export function GlyphIcon({
  name,
  size = 20,
  strokeWidth = 1.6,
  redraw = false,
  className,
}: {
  name: GlyphName;
  size?: number;
  strokeWidth?: number;
  redraw?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={cn("shrink-0", className)}>
      <path
        d={GLYPHS[name]}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={redraw ? 1 : undefined}
        className={redraw ? "group-hover:animate-redraw" : undefined}
      />
    </svg>
  );
}

/** The Avanti "A", centred at the origin (≈ `size` units wide). */
export function AvantiMark({
  size = 24,
  outline = false,
  className,
  strokeClassName,
}: {
  size?: number;
  /** Stroke-only, for draw-on reveals (paths get pathLength=1). */
  outline?: boolean;
  className?: string;
  strokeClassName?: string;
}) {
  // Logo viewBox is 17 13 62 64 → centre (48, 45), ~60 units wide.
  const k = size / 60;
  return (
    <g transform={`scale(${k}) translate(-48 -45)`} className={className}>
      {[MARK_UPPER, MARK_LOWER].map((d, i) =>
        outline ? (
          <path
            key={i}
            d={d}
            pathLength={1}
            fill="none"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.2}
            className={strokeClassName}
          />
        ) : (
          <path key={i} d={d} fill="currentColor" />
        ),
      )}
    </g>
  );
}
