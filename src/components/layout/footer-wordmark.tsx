"use client";

import { useRef, type PointerEvent } from "react";
import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import { Container } from "@/components/ui/container";

const WORDMARK =
  "text-center text-[clamp(4.25rem,17.5vw,18.5rem)] leading-[0.82] font-semibold tracking-[-0.065em] whitespace-nowrap";

/**
 * Oversized wordmark that rises into view. A brand-colored copy is revealed
 * through a radial mask that follows the cursor (CSS variables, no re-renders).
 */
export function FooterWordmark() {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const node = stage.current;
    if (!node) return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--mx", `${clientX - rect.left}px`);
      node.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  }

  return (
    <div
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      className="group/wordmark relative select-none"
    >
      <Container className="overflow-hidden pt-4">
        <motion.div
          ref={stage}
          initial={{ y: "45%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 1.4, ease: ease.outExpo }}
          className="relative"
        >
          <p
            className={`${WORDMARK} bg-linear-to-b from-fg/14 via-fg/6 to-transparent bg-clip-text pb-[0.06em] text-transparent`}
          >
            Avanti Hub
          </p>
          <p
            className={`${WORDMARK} absolute inset-0 pb-[0.06em] text-brand opacity-0 transition-opacity duration-700 ease-out-expo [mask-image:radial-gradient(15rem_circle_at_var(--mx,50%)_var(--my,50%),var(--color-fg),transparent_72%)] group-hover/wordmark:opacity-100`}
          >
            Avanti Hub
          </p>
        </motion.div>
      </Container>
    </div>
  );
}
