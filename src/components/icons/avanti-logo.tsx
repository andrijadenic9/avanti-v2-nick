import { useId, type CSSProperties } from "react";
import { cn } from "@/lib/cn";

/* The Avanti "A" — two strokes (exported for outline/printed variants, e.g. the Home art), from the product's logo (avanti-hub-glass-v79b.html,
   symbol `logoMk`, viewBox 17 13 62 64). */
export const MARK_UPPER =
  "M22.5396 49.1447C23.6338 47.3364 24.7174 44.7028 25.77 42.8757C28.1202 38.7358 30.5336 34.6316 33.0093 30.5645C34.83 27.6138 36.7954 24.4399 39.0785 21.8378C40.4127 20.3664 42.1958 18.6636 44.1872 18.1661C45.888 17.7413 48.0674 18.1626 49.5398 19.0722C52.3921 20.8344 54.0012 24.1444 55.6502 26.941C57.8537 30.7181 60.0017 34.5267 62.0938 38.3659L64.608 42.9097C65.077 43.746 69.4749 51.9943 70 52.7737C69.1734 52.3074 67.2302 52.0405 66.3492 51.7953C66.3492 61.9907 61.7616 54.8899 54.3537 50.0563C56.3482 55.6505 53.1124 50.1997 52.2675 50.4238C51.8141 49.4412 49.0896 43.9331 48.5544 43.0234C46.1286 38.9003 43.6098 38.5378 40.9453 42.7436C39.8086 44.5377 38.9871 46.6263 38.0689 48.5623C37.1241 50.6064 35.9131 52.9899 35.0566 55.0579C34.2214 55.4808 32.327 55.849 31.3649 55.9932C29.0822 56.3353 26.4792 56.4318 24.4882 55.0579C22.838 53.9616 21.8525 52.2116 22.018 50.3278C22.0558 49.8979 22.6317 49.5228 22.5396 49.1447Z";
export const MARK_LOWER =
  "M38.0529 53.4041C40.1801 52.3858 42.4271 51.5176 44.535 50.4808C50.6507 47.4728 57.4029 45.0531 64.1034 47.7244C67.8668 49.213 70.9111 52.2343 72.5564 56.114C73.9813 59.4566 74.2683 63.1599 73.733 66.7524C73.5879 67.7238 73.4217 68.6795 73.0908 69.6023C72.6339 70.8786 71.8425 71.8293 70.6608 72.3877C68.8348 73.251 66.6056 73.2198 64.7538 72.4658C63.4689 71.943 62.3068 71.1026 61.2387 70.1951C56.7964 66.421 55.7076 63.7902 49.3232 63.7087C48.196 63.6943 46.2839 63.6998 45.249 64.1849C44.2281 64.6635 43.272 65.4736 42.3024 66.0732C39.0672 68.0741 35.8009 69.8902 32.2822 71.2693C31.8631 71.4337 31.3295 71.7321 30.8883 71.761C30.0898 72.1025 28.638 72.3724 27.776 72.5112C25.2279 72.9215 22.5004 72.7472 20.3797 71.042C18.5737 69.5897 17.6189 67.3944 17.3264 65.0445C16.7473 60.3918 18.9836 55.3576 21.116 51.3983C21.6891 50.3343 22.4408 48.9666 23.1247 48.001C23.0504 48.555 23.0504 50.055 23.0504 50.555C23.0504 52.555 23.5504 53.555 24.9185 54.8897C26.8273 56.294 29.3228 56.1954 31.5112 55.8457C32.4335 55.6983 34.4106 55.0423 35.2112 54.61C35.4823 54.6527 37.612 53.5936 38.0529 53.4041Z";

const stop = (token: string): CSSProperties => ({ stopColor: `var(${token})` });

type AvantiLogoProps = {
  className?: string;
  /**
   * `tile` (default): the app's brand tile — a rounded square whose colors
   * follow the active palette (--lg-t1/--lg-t2 tile, --lg-m1/--lg-m2 mark).
   * `mark`: the bare "A", e.g. for watermarks.
   */
  variant?: "tile" | "mark";
  /** `mark` only: paint with `currentColor` instead of the logo gradient. */
  tone?: "brand" | "current";
  /** Pop-in on first paint (CSS-driven, runs before hydration). */
  animated?: boolean;
  title?: string;
};

/** The Avanti Hub logo, colored per theme exactly like the product UI. */
export function AvantiLogo({
  className,
  variant = "tile",
  tone = "brand",
  animated = false,
  title,
}: AvantiLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ids = { tile: `lg-t-${uid}`, upper: `lg-m1-${uid}`, lower: `lg-m2-${uid}` };
  const current = variant === "mark" && tone === "current";

  const mark = (
    <>
      {current ? null : (
        <defs>
          <linearGradient
            id={ids.upper}
            x1="44.2896"
            y1="18.6131"
            x2="45.5737"
            y2="55.7152"
            gradientUnits="userSpaceOnUse"
          >
            <stop style={stop("--lg-m1")} />
            <stop offset="1" style={stop("--lg-m2")} />
          </linearGradient>
          <linearGradient
            id={ids.lower}
            x1="45.609"
            y1="46.5731"
            x2="45.609"
            y2="73.0334"
            gradientUnits="userSpaceOnUse"
          >
            <stop style={stop("--lg-m1")} />
            <stop offset="1" style={stop("--lg-m2")} />
          </linearGradient>
        </defs>
      )}
      <path d={MARK_UPPER} fill={current ? "currentColor" : `url(#${ids.upper})`} />
      <path d={MARK_LOWER} fill={current ? "currentColor" : `url(#${ids.lower})`} />
    </>
  );

  const a11y = title
    ? ({ role: "img", "aria-label": title } as const)
    : ({ "aria-hidden": true } as const);

  if (variant === "mark") {
    return (
      <svg
        viewBox="17 13 62 64"
        fill="none"
        focusable="false"
        {...a11y}
        className={cn("shrink-0", animated && "anim-pop", className)}
      >
        {mark}
      </svg>
    );
  }

  // Tile: 40×40 with a 13px radius and a 24px mark, as in the app's top bar.
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      focusable="false"
      {...a11y}
      className={cn("shrink-0 overflow-visible drop-shadow-logo", animated && "anim-pop", className)}
    >
      <defs>
        <linearGradient id={ids.tile} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop style={stop("--lg-t1")} />
          <stop offset="1" style={stop("--lg-t2")} />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="13" fill={`url(#${ids.tile})`} />
      {/* Inner top highlight, like the app's inset 0 1px 0 rim */}
      <rect
        x=".5"
        y=".5"
        width="39"
        height="39"
        rx="12.5"
        fill="none"
        strokeWidth="1"
        style={{ stroke: "var(--sheen)", strokeOpacity: 0.6 }}
      />
      <svg x="8" y="8" width="24" height="24" viewBox="17 13 62 64">
        <g className={cn(animated && "anim-logo-mark")}>{mark}</g>
      </svg>
    </svg>
  );
}
