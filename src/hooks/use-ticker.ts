"use client";

import { useEffect, useState } from "react";

/**
 * A counter that increments every `interval` ms while `enabled` — drives the
 * "live" feel of mockups (rotating log rows, fluctuating counts). Pause it
 * off-screen and under reduced motion.
 */
export function useTicker(interval: number, enabled: boolean): number {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => setTick((value) => value + 1), interval);
    return () => window.clearInterval(id);
  }, [interval, enabled]);

  return tick;
}
