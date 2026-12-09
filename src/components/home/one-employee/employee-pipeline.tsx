"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { mediaSlots } from "@/config/media-slots";
import { oneEmployee } from "@/content/home";
import { cn } from "@/lib/cn";
import { MediaSlot } from "@/components/media/media-slot";
import { Container } from "@/components/ui/container";
import { PipelineMock } from "./pipeline-mock";

const STEP_COUNT = oneEmployee.steps.length;

/**
 * Pinned scroll stage for the One Employee circuit: a tall track with a
 * sticky viewport. Scroll progress maps to the active step — the only React
 * state that changes (at most 11 times per pass). If a real screenshot is set
 * for the slot, pinning is skipped and the image is shown inline.
 */
export function EmployeePipeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinned = !mediaSlots["home-one-employee-pipeline"].src;
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    // Hold the final state for the last ~8% of the track.
    const step = Math.min(STEP_COUNT - 1, Math.floor((progress / 0.92) * STEP_COUNT));
    setActive(Math.max(0, step));
  });

  return (
    <div ref={trackRef} className={cn("relative", pinned && "h-[440vh]")}>
      <div className={cn(pinned && "sticky top-0 flex h-svh items-center pt-16")}>
        <Container>
          <div className="mx-auto w-full lg:max-w-[calc((100svh-8rem)*16/9)]">
            {/* Screenshot slot: add /public/images/slots/home-one-employee-pipeline.png, then set its `src` in src/config/media-slots.ts */}
            <MediaSlot
              id="home-one-employee-pipeline"
              aspectRatio={{ base: "3/4", sm: "4/3", lg: "16/9" }}
              alt={`One employee profile connected step by step: ${oneEmployee.steps.join(" → ")}.`}
              fallbackComponent={<PipelineMock active={active} />}
              sizes="(min-width: 1344px) 1264px, 92vw"
              // The phone checklist is ~466px tall at any width: on narrow phones the
              // 3/4 frame would be shorter than that, so it grows instead of clipping.
              className="max-sm:min-h-117"
            />
            <div className="mt-4 flex items-center justify-between gap-4 font-mono text-xs text-fg-muted">
              <span className="tabular-nums">
                {String(active + 1).padStart(2, "0")} / {STEP_COUNT}
              </span>
              <span className="truncate text-right text-fg-2">{oneEmployee.steps[active]}</span>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
