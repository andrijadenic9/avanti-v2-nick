"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion, useInView } from "motion/react";
import { consolidation } from "@/content/pricing";
import { cn } from "@/lib/cn";
import { springs } from "@/lib/motion";
import { AvantiLogo } from "@/components/icons/avanti-logo";
import { ArrowRightIcon, ReplayGlyph } from "@/components/icons/ui/glyphs";

const TOOLS = consolidation.tools;
const TOTAL = TOOLS.length;

/**
 * Consolidation strip: five separate subscriptions sit in a row, then fold
 * into a single stacked deck while the Avanti Hub pill lights up.
 * Auto-plays once in view; the toggle replays it either way and takes over.
 */
export function SavingsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const [auto, setAuto] = useState(false);
  const [override, setOverride] = useState<boolean | null>(null);
  const merged = override ?? auto;

  // Give readers a beat to take in the five separate tools before they fold.
  useEffect(() => {
    if (!seen) return;
    const timer = window.setTimeout(() => setAuto(true), 900);
    return () => window.clearTimeout(timer);
  }, [seen]);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-card glass px-5 pt-12 pb-6 md:px-10 md:pt-16">
      <LayoutGroup>
        <div className={cn("flex flex-col items-center gap-6", merged && "lg:flex-row lg:justify-center lg:gap-8")}>
          <motion.ul
            layout
            transition={springs.soft}
            aria-label="Separate subscriptions"
            className={cn(
              merged
                ? "grid place-items-center pt-7"
                : "flex max-w-4xl flex-wrap items-center justify-center gap-x-2 gap-y-3",
            )}
          >
            {TOOLS.map((tool, index) => (
              <motion.li
                key={tool}
                layout
                transition={springs.soft}
                style={{ zIndex: TOTAL - index }}
                className={cn("flex items-center gap-2", merged && "col-start-1 row-start-1")}
              >
                <motion.span
                  initial={false}
                  animate={merged ? { y: index * -7, scale: 1 - index * 0.07 } : { y: 0, scale: 1 }}
                  transition={{ ...springs.soft, delay: merged ? index * 0.04 : 0 }}
                  className="flex items-center gap-2 rounded-full border border-line bg-elevated px-4 py-2 text-sm font-medium whitespace-nowrap text-fg-2 shadow-elevated"
                >
                  <span className="size-1.5 rounded-full bg-fg-muted" />
                  <span
                    className={cn(
                      "transition-opacity duration-300",
                      merged && "line-through decoration-fg-muted",
                      merged && index > 0 && "opacity-0",
                    )}
                  >
                    {tool}
                  </span>
                  {merged && index === 0 ? (
                    <span className="rounded-full bg-fg/6 px-1.5 py-px font-mono text-[0.6875rem] text-fg-muted">
                      +{TOTAL - 1}
                    </span>
                  ) : null}
                </motion.span>
                {!merged && index < TOTAL - 1 ? (
                  <span className="text-fg-muted" aria-hidden="true">
                    +
                  </span>
                ) : null}
              </motion.li>
            ))}
          </motion.ul>

          <motion.span
            layout
            transition={springs.soft}
            className="flex items-center gap-3 font-mono text-xs whitespace-nowrap text-fg-muted tabular-nums"
          >
            {merged ? `${TOTAL} → 1` : `${TOTAL} tools`}
            <ArrowRightIcon size={18} className={cn("rotate-90 transition-transform duration-500", merged && "lg:rotate-0")} />
          </motion.span>

          <motion.p
            layout
            transition={springs.soft}
            animate={{ scale: merged ? 1.04 : 1 }}
            className={cn(
              "flex items-center gap-3 rounded-full border py-2.5 pr-5 pl-2.5 text-base font-semibold transition-[border-color,box-shadow,color] duration-500",
              merged ? "border-brand bg-elevated text-fg shadow-glow" : "border-line bg-glass-subtle text-fg-2",
            )}
          >
            <AvantiLogo className="size-8" />
            {consolidation.result}
          </motion.p>
        </div>
      </LayoutGroup>

      <div className="mt-10 flex justify-center md:mt-12">
        <button
          type="button"
          onClick={() => setOverride(!merged)}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
        >
          <ReplayGlyph size={12} />
          {merged ? "Show separately" : "Consolidate"}
        </button>
      </div>
    </div>
  );
}
