/* ==========================================================================
   Mock UI kit — tiny, server-safe building blocks for the code-built product
   previews rendered inside <MediaSlot/> fallbacks. Everything is token-based,
   so every mockup re-themes with the site.
   ========================================================================== */

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";

export type Status = "online" | "idle" | "offline" | "absent";

export const statusLabel: Record<Status, string> = {
  online: "Online",
  idle: "Idle",
  offline: "Offline",
  absent: "Absent",
};

const statusBg: Record<Status, string> = {
  online: "bg-status-online",
  idle: "bg-status-idle",
  offline: "bg-status-offline",
  absent: "bg-status-absent",
};

export function StatusDot({
  status,
  live = false,
  className,
}: {
  status: Status;
  live?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex size-2 shrink-0", className)}>
      {live ? (
        <span
          className={cn(
            "absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none",
            statusBg[status],
          )}
        />
      ) : null}
      <span className={cn("relative size-full rounded-full", statusBg[status])} />
    </span>
  );
}

export function statusBgClass(status: Status) {
  return statusBg[status];
}

/** Window chrome for full-dashboard mockups. */
export function MockWindow({
  title,
  right,
  children,
  className,
}: {
  title: ReactNode;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex h-full flex-col bg-elevated/70 text-fg", className)}>
      <div className="flex h-10 shrink-0 items-center gap-3 border-b border-line px-3.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <div className="min-w-0 flex-1 truncate text-[0.6875rem] font-medium text-fg-2">{title}</div>
        {right}
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function MockCard({ className, ...rest }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "rounded-[0.875rem] border border-line bg-page/70 p-3 shadow-[0_1px_2px_0_var(--color-shadow)]",
        className,
      )}
      {...rest}
    />
  );
}

export function MockCardHeader({
  icon,
  title,
  right,
  className,
}: {
  icon?: ReactNode;
  title: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {icon ? (
        <span className="grid size-6 shrink-0 place-items-center rounded-md bg-brand-tint text-brand">
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate text-[0.75rem] font-semibold tracking-[-0.01em] text-fg">
        {title}
      </span>
      {right}
    </div>
  );
}

export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "font-mono text-[0.625rem] tracking-[0.08em] text-fg-muted uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}

type ChipTone = "neutral" | "brand" | "solid" | Status;

const chipTones: Record<ChipTone, string> = {
  neutral: "border-line bg-page/60 text-fg-2",
  brand: "border-line-accent bg-brand-tint text-brand-ink",
  solid: "border-transparent bg-brand text-on-brand",
  online: "border-transparent bg-status-online/12 text-status-online",
  idle: "border-transparent bg-status-idle/12 text-status-idle",
  offline: "border-transparent bg-status-offline/12 text-status-offline",
  absent: "border-transparent bg-status-absent/12 text-status-absent",
};

export function Chip({
  children,
  tone = "neutral",
  mono = false,
  className,
}: {
  children: ReactNode;
  tone?: ChipTone;
  mono?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[0.625rem] leading-4 font-medium whitespace-nowrap",
        mono && "font-mono tracking-wide",
        chipTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

const avatarSizes = {
  xs: "size-5 text-[0.5rem]",
  sm: "size-7 text-[0.625rem]",
  md: "size-9 text-[0.75rem]",
  lg: "size-12 text-[0.9375rem]",
} as const;

const statusDotSizes = {
  xs: "size-2 -right-px -bottom-px ring-[1.5px]",
  sm: "size-2.5 -right-0.5 -bottom-0.5 ring-2",
  md: "size-2.5 -right-0.5 -bottom-0.5 ring-2",
  lg: "size-3 -right-0.5 -bottom-0.5 ring-2",
} as const;

const avatarTones = [
  "bg-brand-tint text-brand",
  "bg-fg/7 text-fg-2",
  "bg-brand-secondary/45 text-fg",
] as const;

export function Avatar({
  initials,
  size = "sm",
  tone = 0,
  status,
  className,
}: {
  initials: string;
  size?: keyof typeof avatarSizes;
  tone?: number;
  status?: Status;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center rounded-full font-semibold ring-2 ring-elevated",
        avatarSizes[size],
        avatarTones[tone % avatarTones.length],
        className,
      )}
    >
      {initials}
      {status ? (
        <span
          className={cn(
            "absolute rounded-full ring-elevated",
            statusDotSizes[size],
            statusBg[status],
          )}
        />
      ) : null}
    </span>
  );
}

/** Horizontal progress meter (value 0–1). Animates its fill with CSS. */
export function Meter({
  value,
  className,
  barClassName,
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  return (
    <span className={cn("block h-1.5 overflow-hidden rounded-full bg-data-track", className)}>
      <span
        className={cn(
          "block h-full origin-left scale-x-(--v) rounded-full bg-brand transition-transform duration-1000 ease-out-expo",
          barClassName,
        )}
        style={cssVars({ "--v": Math.max(0, Math.min(1, value)) })}
      />
    </span>
  );
}

/* --------------------------------------------------------------------------
   App chart language (mirrors the Avanti Hub product UI)
   • solid fill   = worked / in shift / actual
   • bg-hatch     = outside shift / overtime
   • dashed line  = planned
   • brand        = today, now, hovered
   -------------------------------------------------------------------------- */

/** Shift codes used across the product: Day 1, Day 2 (late), Night, Vacation, Off. */
export type ShiftCode = "D1" | "D2" | "N" | "V" | "O";

export const shiftName: Record<ShiftCode, string> = {
  D1: "Day",
  D2: "Late",
  N: "Night",
  V: "Vacation",
  O: "Off",
};

const shiftPillTones: Record<ShiftCode, string> = {
  D1: "bg-shift-d1 text-shift-d1-ink",
  D2: "bg-shift-d2 text-shift-d2-ink",
  N: "bg-shift-n text-shift-n-ink",
  V: "bg-shift-v text-shift-v-ink",
  O: "bg-shift-o text-shift-o-ink",
};

/** Timeline blocks for a shift: the pill's tint + ink, with an inset ink edge. */
const shiftFills: Record<ShiftCode, string> = {
  D1: "bg-shift-d1 text-shift-d1-ink ring-1 ring-shift-d1-ink/30 ring-inset",
  D2: "bg-shift-d2 text-shift-d2-ink ring-1 ring-shift-d2-ink/30 ring-inset",
  N: "bg-shift-n text-shift-n-ink ring-1 ring-shift-n-ink/30 ring-inset",
  V: "bg-shift-v text-shift-v-ink ring-1 ring-shift-v-ink/30 ring-inset",
  O: "bg-shift-o text-shift-o-ink ring-1 ring-shift-o-ink/20 ring-inset",
};

export function shiftFillClass(code: ShiftCode) {
  return shiftFills[code];
}

/** The app's shift pill: a mono code, optionally followed by a label. */
export function ShiftPill({
  code,
  label,
  className,
}: {
  code: ShiftCode;
  /** Shown after the code; `true` uses the default shift name. */
  label?: ReactNode | true;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[0.625rem] leading-3.5 font-semibold whitespace-nowrap",
        shiftPillTones[code],
        className,
      )}
    >
      <span className="tracking-tight">{code}</span>
      {label ? (
        <span className="font-medium opacity-85">{label === true ? shiftName[code] : label}</span>
      ) : null}
    </span>
  );
}

type TickTone = "brand" | "data" | Status;

const tickTones: Record<TickTone, string> = {
  brand: "bg-brand",
  data: "bg-data-in",
  online: "bg-status-online",
  idle: "bg-status-idle",
  offline: "bg-status-offline",
  absent: "bg-status-absent",
};

/**
 * Segmented vertical tick meter (value 0–1), the product's signature gauge.
 * Ticks light up left → right with a short CSS stagger whenever `value`
 * changes (pass 0 first, then the real value, to animate on view).
 */
export function TickMeter({
  value,
  ticks = 24,
  tone = "brand",
  stretch = false,
  className,
}: {
  value: number;
  ticks?: number;
  tone?: TickTone;
  /** Ticks share the full width instead of staying hairline-thin. */
  stretch?: boolean;
  className?: string;
}) {
  const filled = Math.round(Math.max(0, Math.min(1, value)) * ticks);
  return (
    <span aria-hidden="true" className={cn("flex h-3.5 items-stretch gap-[2px]", className)}>
      {Array.from({ length: ticks }, (_, i) => (
        <span
          key={i}
          className={cn(
            "min-w-[2px] flex-1 rounded-[2px] transition-colors duration-300 [transition-delay:calc(var(--i)*14ms)] motion-reduce:transition-none",
            !stretch && "max-w-1",
            i < filled ? tickTones[tone] : "bg-data-track",
          )}
          style={cssVars({ "--i": i })}
        />
      ))}
    </span>
  );
}

/** Square monogram used for app tiles (no third-party logos, by design). */
export function AppMonogram({
  label,
  tone = "brand",
  className,
}: {
  label: string;
  tone?: "brand" | "neutral" | "solid";
  className?: string;
}) {
  const tones = {
    brand: "bg-brand-tint text-brand",
    neutral: "bg-fg/7 text-fg-2",
    solid: "bg-brand text-on-brand",
  } as const;
  return (
    <span
      className={cn(
        "grid size-7 shrink-0 place-items-center rounded-lg text-[0.625rem] font-bold tracking-tight",
        tones[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
