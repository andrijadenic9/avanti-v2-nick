"use client";

import type { MouseEvent } from "react";
import { cn } from "@/lib/cn";
import { GlassPaneIcon } from "@/components/icons/ui/glass-pane-icon";
import { useTheme } from "./theme-provider";

/**
 * Glass material switch, independent of Light/Dark. Every visual state is
 * derived in CSS from <html data-glass> (the `glass:` variant), so it is
 * correct on first paint. Clicking reveals the new material as a circle
 * expanding from here, the same gesture as the theme toggle.
 */
export function GlassToggle({ className }: { className?: string }) {
  const { glass, toggleGlass } = useTheme();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    toggleGlass({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={glass === "on"}
      aria-label="Glass effect"
      title="Toggle glass effect"
      onClick={handleClick}
      className={cn(
        "group relative grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-glass-subtle text-fg-2 transition-[background-color,border-color,color,box-shadow,scale] duration-300 hover:border-line-strong hover:text-fg active:scale-90",
        "glass:border-line-accent glass:bg-brand-tint glass:text-brand glass:shadow-[0_0_0_3px_var(--color-brand-tint)]",
        className,
      )}
    >
      <GlassPaneIcon className="size-[1.125rem]" />
    </button>
  );
}
