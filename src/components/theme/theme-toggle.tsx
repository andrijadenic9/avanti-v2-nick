"use client";

import type { MouseEvent } from "react";
import { cn } from "@/lib/cn";
import { SunMoonIcon } from "@/components/icons/ui/sun-moon-icon";
import { SparkleIcon } from "@/components/icons/ui/glyphs";
import { useTheme } from "./theme-provider";

/**
 * Pill switch. Every visual state (thumb position, sun ⇄ moon morph, track
 * ornaments) is derived in CSS from <html data-theme>, so it is correct on the
 * first paint. Clicking reveals the new theme as a circle expanding from here.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark mode"
      title="Toggle light / dark"
      onClick={handleClick}
      className={cn(
        "group relative inline-flex h-8 w-15 shrink-0 cursor-pointer items-center rounded-full border border-line bg-glass-subtle p-[3px] transition-[background-color,border-color] duration-300 hover:border-line-strong dark:bg-brand-tint",
        className,
      )}
    >
      {/* Light: two warm sparks on the right of the track */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center gap-[3px] transition-[opacity,translate] duration-500 ease-out-expo dark:translate-x-1 dark:opacity-0"
      >
        <span className="size-[3px] rounded-full bg-brand/70" />
        <span className="size-[2px] rounded-full bg-brand/45" />
      </span>

      {/* Dark: a star appears on the left of the track */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-2 flex -translate-x-1 items-center text-brand-secondary opacity-0 transition-[opacity,translate] duration-500 ease-out-expo dark:translate-x-0 dark:opacity-100"
      >
        <SparkleIcon size={11} />
      </span>

      {/* Thumb */}
      <span
        aria-hidden="true"
        className="relative z-10 grid size-6 place-items-center rounded-full bg-elevated shadow-elevated ring-1 ring-line transition-[translate,scale] duration-700 ease-spring group-active:scale-90 dark:translate-x-7"
      >
        <SunMoonIcon className="size-4 text-brand" />
      </span>
    </button>
  );
}
