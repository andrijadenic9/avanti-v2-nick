"use client";

import { createContext, useContext, type ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** The six fragmented tools that converge into the unified dashboard. */
export type FragmentId = "hr" | "sso" | "shift" | "leave" | "apps" | "activity";

/** pending → dimmed, waiting · docked → just snapped in (flash) · static → lit, no flash. */
export type DockState = "pending" | "docked" | "static";

type ConvergenceValue = {
  stateOf: (id: FragmentId) => DockState;
  complete: boolean;
};

export const ConvergenceContext = createContext<ConvergenceValue | null>(null);

type DockPanelProps = ComponentPropsWithoutRef<"div"> & { dock: FragmentId };

/**
 * A dashboard region that a Convergence fragment docks into. Outside the hero
 * stage (no provider) it simply renders lit.
 */
export function DockPanel({ dock, className, ...rest }: DockPanelProps) {
  const context = useContext(ConvergenceContext);
  const state: DockState = context ? context.stateOf(dock) : "static";
  return (
    <div
      data-dock={dock}
      data-dock-state={state}
      className={cn("dock-panel", className)}
      {...rest}
    />
  );
}

/** True once every fragment has docked (or when rendered outside the stage). */
export function useConvergenceComplete(): boolean {
  return useContext(ConvergenceContext)?.complete ?? true;
}
