"use client";

import { cn } from "@/lib/cn";
import { useTheme } from "./use-theme";

/**
 * Round 32px icon button. Which icon shows (sun in Light, moon in Dark) is
 * decided in CSS from <html data-theme>, so it is right on the first paint.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Dark mode"
      aria-pressed={theme === undefined ? undefined : theme === "dark"}
      title="Switch between light and dark"
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full text-ink-2 transition-colors duration-200 hover:bg-surface hover:text-ink",
        className,
      )}
    >
      {/* Sun: shown in Light */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="size-[18px] fill-none stroke-current dark:hidden"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <circle cx="10" cy="10" r="3.5" />
        <path d="M10 1.75v1.5M10 16.75v1.5M1.75 10h1.5M16.75 10h1.5M4.17 4.17l1.06 1.06M14.77 14.77l1.06 1.06M4.17 15.83l1.06-1.06M14.77 5.23l1.06-1.06" />
      </svg>
      {/* Moon: shown in Dark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="hidden size-[18px] fill-none stroke-current dark:block"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <path d="M16.5 12.1A6.75 6.75 0 0 1 7.9 3.5a6.75 6.75 0 1 0 8.6 8.6Z" />
      </svg>
    </button>
  );
}
