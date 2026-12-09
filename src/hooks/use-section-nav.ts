"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { endScrollJump, startScrollJump } from "@/lib/scroll-jump";

/** Distance from the viewport top (share of its height) where a section counts as "current". */
const SPY_LINE = 0.38;

const spyLine = (max: number) => Math.min(window.innerHeight * SPY_LINE, max);

type SectionNavOptions = {
  /**
   * Upper bound for the spy line, in px. Use it for short sections: on a
   * tall screen a 38% line would already reach the next section after a jump.
   */
  maxSpyLine?: number;
};

/** Jump length in seconds: short hops stay quick, long ones are capped. */
const jumpDuration = (distance: number) => Math.min(1.1, Math.max(0.55, 0.35 + distance / 4000));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

type Jump = { id: string; timer: number };

/**
 * Scroll-spy plus smooth in-page jumps for section navigation (the `SubNav`
 * pills, the legal table of contents).
 *
 * - `active` is the last section whose top has crossed the spy line (38% of
 *   the viewport height, optionally capped by `maxSpyLine`).
 * - `jumpTo` works mid-scroll: the jump has a fixed duration, ignores the
 *   wheel gesture it interrupted (`lib/scroll-jump`), and lands where the
 *   section's `scroll-margin-top` (`scroll-mt-*`) puts it, the same as a
 *   native hash jump.
 * - The clicked item stays active for the whole jump instead of flickering
 *   through every section it passes. It also stays active after landing when
 *   the page end stops a short closing section before the spy line, until
 *   the user scrolls away.
 */
export function useSectionNav(
  ids: readonly string[],
  { maxSpyLine = Infinity }: SectionNavOptions = {},
) {
  const [active, setActive] = useState<string | null>(null);
  const jumpRef = useRef<Jump | null>(null);
  /** scrollY where a clicked item is being held after landing short. */
  const heldAtRef = useRef<number | null>(null);
  const spyRef = useRef<() => void>(() => {});
  const lenis = useLenis();
  const idKey = ids.join(" ");

  useEffect(() => {
    const sections = idKey
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (jumpRef.current) return;
        if (heldAtRef.current !== null) {
          if (Math.abs(window.scrollY - heldAtRef.current) < 4) return;
          heldAtRef.current = null;
        }
        const limit = spyLine(maxSpyLine);
        let current: string | null = null;
        for (const section of sections) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= limit && rect.bottom > 0) current = section.id;
        }
        setActive(current);
      });
    };
    spyRef.current = update;
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [idKey, maxSpyLine]);

  // Leaving the page mid-jump must still release the navbar and the wheel.
  useEffect(
    () => () => {
      const jump = jumpRef.current;
      if (!jump) return;
      window.clearTimeout(jump.timer);
      jumpRef.current = null;
      endScrollJump();
    },
    [],
  );

  function finishJump(jump: Jump) {
    if (jumpRef.current !== jump) return; // a newer click took over
    window.clearTimeout(jump.timer);
    jumpRef.current = null;
    endScrollJump();
    const target = document.getElementById(jump.id);
    if (target && target.getBoundingClientRect().top > spyLine(maxSpyLine)) {
      heldAtRef.current = window.scrollY;
    }
    spyRef.current();
  }

  function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    // Lenis' own `anchors` click handler (on window) would start a second,
    // competing scroll to the same hash. This jump replaces it.
    event.stopPropagation();
    history.replaceState(null, "", `#${id}`);
    heldAtRef.current = null;
    setActive(id);

    if (!lenis) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const duration = jumpDuration(Math.abs(target.getBoundingClientRect().top - margin));

    if (jumpRef.current) window.clearTimeout(jumpRef.current.timer);
    const jump: Jump = { id, timer: 0 };
    // Safety net: a touch pan can stop the jump without `onComplete` firing.
    jump.timer = window.setTimeout(() => finishJump(jump), duration * 1000 + 300);
    jumpRef.current = jump;
    startScrollJump();
    lenis.scrollTo(target, {
      duration,
      easing: easeInOutCubic,
      onComplete: () => finishJump(jump),
    });
  }

  return { active, jumpTo };
}
