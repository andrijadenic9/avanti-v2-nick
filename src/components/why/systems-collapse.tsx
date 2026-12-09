"use client";

import { useRef } from "react";
import { useMotionValue, useScroll } from "motion/react";
import { mediaSlots } from "@/config/media-slots";
import { fragmentation } from "@/content/why";
import { cn } from "@/lib/cn";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { MediaSlot } from "@/components/media/media-slot";
import { Container } from "@/components/ui/container";
import { CollapseMock } from "./collapse-mock";

/**
 * Pinned scroll stage for the 5 → 1 collapse: a tall track with a sticky
 * viewport whose scroll progress drives the mock. With reduced motion (or a
 * real screenshot in the slot) there is no pinning — the final, unified
 * state is shown inline.
 */
export function SystemsCollapse() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const pinned = !mediaSlots["why-fragmentation-collapse"].src && !reduce;

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const settled = useMotionValue(1);

  return (
    <div ref={trackRef} className={cn("relative", pinned && "h-[300vh]")}>
      <div className={cn(pinned && "sticky top-0 flex h-svh items-center pt-16")}>
        <Container>
          <div className="mx-auto w-full lg:max-w-[calc((100svh-9rem)*16/9)]">
            {/* Screenshot slot: add /public/images/slots/why-fragmentation-collapse.png, then set its `src` in src/config/media-slots.ts */}
            <MediaSlot
              id="why-fragmentation-collapse"
              aspectRatio={{ base: "5/8", sm: "4/3", lg: "16/9" }}
              alt={`${fragmentation.oldModel.label}: ${fragmentation.oldModel.tools
                .map((tool) => `${tool.name} (${tool.role})`)
                .join(", ")} — compressing into ${fragmentation.newModel.label}: ${fragmentation.newModel.items.join(", ")}.`}
              fallbackComponent={<CollapseMock progress={pinned ? scrollYProgress : settled} />}
            />
          </div>
        </Container>
      </div>
    </div>
  );
}
