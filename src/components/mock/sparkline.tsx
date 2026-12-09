import { useId } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";

type SparklineProps = {
  /** Values (any scale) — normalized to the box. */
  points: readonly number[];
  className?: string;
  /** Soft brand area under the line. */
  area?: boolean;
  /** Draw the line on with CSS (`anim-draw`) when it first paints. */
  draw?: boolean;
  /** Live pulse at the last point. */
  live?: boolean;
};

const W = 120;
const H = 36;

/** Decorative trend line for mockups (aria-hidden). */
export function Sparkline({
  points,
  className,
  area = true,
  draw = true,
  live = true,
}: SparklineProps) {
  const gradientId = useId().replace(/:/g, "");
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const coords = points.map((value, index) => ({
    x: (index / Math.max(1, points.length - 1)) * W,
    y: H - 4 - ((value - min) / span) * (H - 8),
  }));
  const line = coords
    .map((p, index) => `${index === 0 ? "M" : "L"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(" ");
  const last = coords.at(-1) ?? { x: W, y: H / 2 };

  return (
    <div aria-hidden="true" className={cn("relative h-9 w-full", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" className="[stop-color:var(--color-brand)] [stop-opacity:0.22]" />
            <stop offset="100%" className="[stop-color:var(--color-brand)] [stop-opacity:0]" />
          </linearGradient>
        </defs>
        {area ? <path d={`${line} L${W} ${H} L0 ${H} Z`} fill={`url(#${gradientId})`} /> : null}
        <path
          d={line}
          pathLength={1}
          fill="none"
          className={cn("stroke-brand", draw && "anim-draw")}
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {live ? (
        <span
          className="absolute top-(--y) left-(--x) size-2 -translate-1/2 rounded-full bg-brand"
          style={cssVars({ "--x": `${(last.x / W) * 100}%`, "--y": `${(last.y / H) * 100}%` })}
        >
          <span className="absolute -inset-1.5 animate-ping rounded-full bg-brand/30 motion-reduce:animate-none" />
        </span>
      ) : null}
    </div>
  );
}
