import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Sun ⇄ Moon morph, driven entirely by CSS from `<html data-theme>` (via the
 * `dark:` variant). Because no JS state is involved, the correct icon paints
 * on the very first frame — no flash, no hydration flip.
 *
 *  light: sun core (r=5) + 8 rays; the mask "bite" waits off-canvas (top-right)
 *  dark:  core scales up, rays retract & spin away, the bite slides in → crescent
 */
export function SunMoonIcon({ className }: { className?: string }) {
  const maskId = `sun-moon-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("overflow-visible", className)}
    >
      <defs>
        {/* Alpha mask: an evenodd rect-with-hole — the hole carves the crescent. */}
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x={-24}
          y={-24}
          width={72}
          height={72}
          style={{ maskType: "alpha" }}
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M-30-30H54V54H-30zM32.5 0a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0z"
            className="transition-[translate] duration-700 ease-out-expo dark:translate-x-[-10px] dark:translate-y-[8px]"
          />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <circle
          cx={12}
          cy={12}
          r={5}
          fill="currentColor"
          className="origin-center transition-[scale] duration-700 ease-spring [transform-box:fill-box] dark:scale-[1.55]"
        />
      </g>

      <g
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        className="origin-center transition-[scale,rotate,opacity] duration-500 ease-out-expo [transform-box:fill-box] group-hover:rotate-45 dark:scale-50 dark:-rotate-90 dark:opacity-0"
      >
        <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.58 4.58l1.41 1.41M18.01 18.01l1.41 1.41M4.58 19.42l1.41-1.41M18.01 5.99l1.41-1.41" />
      </g>
    </svg>
  );
}
