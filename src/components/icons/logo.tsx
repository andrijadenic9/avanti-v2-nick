"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { AvantiLogo } from "./avanti-logo";

type LogoProps = {
  className?: string;
  /** Render as plain lockup (no link) — e.g. inside another link. */
  asLink?: boolean;
  onNavigate?: () => void;
};

/** Brand tile + live-text wordmark. The tile lifts and brightens on hover, as in the app. */
export function Logo({ className, asLink = true, onNavigate }: LogoProps) {
  const lockup = (
    <span className="group/logo inline-flex items-center gap-2.5">
      <AvantiLogo
        animated
        className="size-8 transition-[translate,filter] duration-300 ease-out-expo group-hover/logo:-translate-y-px group-hover/logo:brightness-106"
      />
      <span className="text-[1.0625rem] leading-none font-semibold tracking-[-0.02em] text-fg">
        Avanti<span className="text-fg-2"> Hub</span>
      </span>
    </span>
  );

  if (!asLink) return <span className={cn("inline-flex", className)}>{lockup}</span>;

  return (
    <Link
      href="/"
      aria-label="Avanti Hub — home"
      onClick={onNavigate}
      className={cn("inline-flex rounded-lg", className)}
    >
      {lockup}
    </Link>
  );
}
