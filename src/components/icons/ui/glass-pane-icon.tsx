import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Frosted pane, driven entirely by CSS from `<html data-glass>` (via the
 * `glass:` variant), so the right state paints on the very first frame.
 *
 *  off: an outlined pane
 *  on:  the pane frosts over, two glints sweep in diagonally, frost sparkles pop
 *  hover: the pane tilts a touch and the sparkles twinkle
 */
export function GlassPaneIcon({ className }: { className?: string }) {
  const clipId = `glass-pane-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("overflow-visible", className)}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={4} y={4} width={16} height={16} rx={5} />
        </clipPath>
      </defs>

      <g className="origin-center transition-[rotate] duration-500 ease-spring [transform-box:fill-box] group-hover:-rotate-6">
        {/* Frost fill */}
        <rect
          x={4}
          y={4}
          width={16}
          height={16}
          rx={5}
          fill="currentColor"
          className="opacity-0 transition-opacity duration-500 ease-out-expo glass:opacity-20"
        />

        {/* Glints, clipped to the pane */}
        <g clipPath={`url(#${clipId})`} stroke="currentColor" strokeLinecap="round">
          <path
            d="M3 15 15 3"
            strokeWidth={2.4}
            className="-translate-x-2 translate-y-2 opacity-0 transition-[translate,opacity] duration-700 ease-out-expo glass:translate-x-0 glass:translate-y-0 glass:opacity-90"
          />
          <path
            d="M9 21 21 9"
            strokeWidth={1.4}
            className="-translate-x-2 translate-y-2 opacity-0 transition-[translate,opacity] delay-100 duration-700 ease-out-expo glass:translate-x-0 glass:translate-y-0 glass:opacity-55"
          />
        </g>

        {/* Rim */}
        <rect x={4} y={4} width={16} height={16} rx={5} stroke="currentColor" strokeWidth={1.75} />
      </g>

      {/* Frost sparkles */}
      <g fill="currentColor">
        <circle
          cx={20.5}
          cy={3.5}
          r={1.3}
          className="origin-center scale-0 transition-[scale] delay-200 duration-500 ease-spring [transform-box:fill-box] glass:scale-100 glass:group-hover:scale-125"
        />
        <circle
          cx={22.6}
          cy={7}
          r={0.8}
          className="origin-center scale-0 transition-[scale] delay-300 duration-500 ease-spring [transform-box:fill-box] glass:scale-100"
        />
      </g>
    </svg>
  );
}
