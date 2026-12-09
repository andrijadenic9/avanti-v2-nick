"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import { shouldSwallowWheel } from "@/lib/scroll-jump";

/**
 * Static options (defined once, so the Lenis instance is never re-created).
 * - Drives the browser's native scroll position, so `position: sticky` and
 *   Motion's `useScroll` keep working unchanged.
 * - Touch devices keep native scrolling (`syncTouch: false`).
 * - `respectReducedMotion`: with "reduce motion" on, smoothing is disabled
 *   (scroll tracks the input 1:1) and programmatic scrolls become instant.
 * - In-page anchor jumps land below the floating navbar.
 * - `virtualScroll`: wheel input left over from the gesture a sub-nav jump
 *   interrupted is dropped, so it can't cancel the jump (`lib/scroll-jump`).
 *   Ctrl + wheel (zoom) always passes through.
 */
const LENIS_OPTIONS: LenisOptions = {
  autoRaf: true,
  lerp: 0.1,
  smoothWheel: true,
  syncTouch: false,
  anchors: { offset: -96 },
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
  virtualScroll: ({ event }) => {
    if (event.type !== "wheel" || event.ctrlKey || !shouldSwallowWheel()) return true;
    if (event.cancelable) event.preventDefault();
    return false;
  },
};

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <LenisRouteSync />
      {children}
    </ReactLenis>
  );
}

/**
 * After a client-side navigation, Next.js sets the scroll position (top for
 * links, restored for back/forward). Re-sync Lenis to it so an in-flight
 * smooth scroll from the previous page never carries over.
 */
function LenisRouteSync() {
  const lenis = useLenis();
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    if (!lenis || previous.current === pathname) return;
    previous.current = pathname;
    lenis.resize();
    lenis.reset();
  }, [lenis, pathname]);

  return null;
}
