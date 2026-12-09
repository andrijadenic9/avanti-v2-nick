"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { PlusGlyph } from "@/components/icons/ui/glyphs";

type FaqItem = { readonly q: string; readonly a: string };

/**
 * Smooth accordion: panels open by animating `grid-template-rows` 0fr → 1fr
 * (content height without measuring); the plus glyph turns into a cross.
 * Several items may be open at once.
 */
export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));

  function toggle(index: number) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  return (
    <ul className="divide-y divide-line rounded-card glass">
      {items.map((item, index) => {
        const expanded = open.has(index);
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="group/faq flex w-full items-center gap-6 px-6 py-6 text-left md:px-8"
              >
                <span className="flex-1 text-lg font-semibold tracking-[-0.015em] text-fg">{item.q}</span>
                <span
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,rotate] duration-500 ease-out-expo",
                    expanded
                      ? "rotate-45 border-transparent bg-brand text-on-brand"
                      : "border-line text-fg-2 group-hover/faq:border-line-strong",
                  )}
                >
                  <PlusGlyph size={16} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo motion-reduce:transition-none",
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden" inert={!expanded}>
                <p className="max-w-3xl px-6 pb-7 text-[1.0625rem] leading-relaxed text-pretty text-fg-2 md:px-8">
                  {item.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
