import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: ReactNode;
  /** Live "ping" dot (hero badges) vs. a static brand tick (section eyebrows). */
  live?: boolean;
  className?: string;
};

/** Mono, uppercase kicker above headlines. */
export function Eyebrow({ children, live = false, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-eyebrow text-fg-muted uppercase",
        className,
      )}
    >
      {live ? (
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-brand/60 motion-reduce:animate-none" />
          <span className="relative size-2 rounded-full bg-brand" />
        </span>
      ) : (
        <span aria-hidden="true" className="h-px w-6 bg-brand" />
      )}
      {children}
    </p>
  );
}
