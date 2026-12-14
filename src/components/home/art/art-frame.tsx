import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { pct, type Pt } from "./iso";

/**
 * Responsive box for one illustration: an SVG authored on a `width × height`
 * viewBox plus HTML overlays (pills) positioned in the same coordinates.
 * Decorative — the surrounding card carries the meaning.
 */
export function ArtFrame({
  width,
  height,
  svg,
  children,
  className,
}: {
  width: number;
  height: number;
  /** SVG content (already inside the <svg>). */
  svg: ReactNode;
  /** HTML overlays (e.g. <ArtPill/>). */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative w-full select-none", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full overflow-visible">
        {svg}
      </svg>
      {children}
    </div>
  );
}

type PillTone = "neutral" | "ghost" | "warn" | "alert" | "ok" | "brand";

const dots: Partial<Record<PillTone, string>> = {
  warn: "bg-status-idle",
  alert: "bg-status-absent",
  ok: "bg-status-online",
  brand: "bg-brand",
};

/** Small label pill pinned to a screen point of the art. */
export function ArtPill({
  at,
  width,
  height,
  tone = "neutral",
  icon,
  delay = 0,
  className,
  children,
}: {
  at: Pt;
  width: number;
  height: number;
  tone?: PillTone;
  icon?: ReactNode;
  /** Seconds — entrance delay (anim-fade, in-view gated). */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const dot = dots[tone];
  return (
    <span className="absolute" style={pct(at, width, height)}>
      <span
        className="anim-fade absolute top-0 left-0 block -translate-1/2"
        style={cssVars({ "--fade-delay": `${delay}s` })}
      >
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] leading-none font-medium whitespace-nowrap",
            tone === "ghost"
              ? "border-dashed border-line-strong text-fg-muted"
              : "border-line bg-elevated text-fg shadow-elevated glass:bg-glass glass:backdrop-blur-md",
            className,
          )}
        >
          {dot ? <span className={cn("size-1.5 shrink-0 rounded-full", dot)} /> : null}
          {icon}
          {children}
        </span>
      </span>
    </span>
  );
}
