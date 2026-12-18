import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* Shared building blocks for the minimal product visuals.
   Everything is sized in `em` off VisualRoot's font-size, so a visual scales
   like an image. The size is "contain" fit: 3% of the slot's width, capped at
   4% of its height. In a 4:3 slot both are equal; in a wider 16:10 slot the
   height wins, so the tallest visual keeps the same breathing room.
   Colors: `panel` is the slot background, `tile` the cards on it (both flip
   with the slot's tone, see theme.css §3b). Static: no animation. */

export function VisualRoot({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "text-[min(3cqw,4cqh)] leading-[1.35] tracking-[-0.01em] text-ink select-none",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function VisualCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[1.1em] bg-tile p-[1.2em] shadow-[0_0.35em_1.75em_var(--shadow)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Avatar({ initials }: { initials: string }) {
  return (
    <span className="grid size-[2.2em] shrink-0 place-items-center rounded-full bg-panel">
      <span className="text-[0.8em] font-semibold text-ink-2">{initials}</span>
    </span>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "rounded-full bg-panel px-[0.75em] py-[0.3em] text-[0.8em] whitespace-nowrap text-ink-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

type Status = "on" | "late" | "off";

const dot: Record<Status, string> = {
  on: "bg-positive",
  late: "bg-caution",
  off: "bg-line",
};

/** Status dot + label (the label stays in a text color for contrast). */
export function StatusLabel({ status, children }: { status: Status; children: ReactNode }) {
  return (
    <span className="flex items-center gap-[0.45em] text-[0.85em] whitespace-nowrap text-ink-2">
      <span className={cn("size-[0.6em] rounded-full", dot[status])} />
      {children}
    </span>
  );
}
