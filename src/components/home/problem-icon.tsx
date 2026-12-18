import type { ReactNode } from "react";
import type { problems } from "@/content/home";
import { cn } from "@/lib/cn";

type ProblemKey = (typeof problems.items)[number]["key"];

/* One thin line drawing per Home problem card, on a 24px grid.
   Stroke only, in currentColor, so the card sets the color. Static. */
const drawings: Record<ProblemKey, ReactNode> = {
  // Too many passwords → one key.
  passwords: (
    <>
      <circle cx="8" cy="16" r="5" />
      <circle cx="8" cy="16" r="1.25" />
      <path d="M11.55 12.45 20.5 3.5M18 6l2.75 2.75M15 9l2.25 2.25" />
    </>
  ),
  // Former employees keep access → a person, removed.
  offboarding: (
    <>
      <circle cx="9" cy="7.75" r="4" />
      <path d="M2 20.5c.55-3.9 3.45-6.25 7-6.25s6.45 2.35 7 6.25M17 12.25h5" />
    </>
  ),
  // Who has access to what → a shield with a check (security you can see).
  visibility: (
    <>
      <path d="M12 3 4.75 5.75v5.5c0 4.5 3 8.1 7.25 9.75 4.25-1.65 7.25-5.25 7.25-9.75v-5.5L12 3Z" />
      <path d="m8.75 12 2.25 2.25 4.25-4.5" />
    </>
  ),
  // The office team → one box over three, like the hero's org map.
  team: (
    <>
      <rect x="8.5" y="3.5" width="7" height="5" rx="1.5" />
      <path d="M12 8.5v7M4.5 15.5v-2A1.5 1.5 0 0 1 6 12h12a1.5 1.5 0 0 1 1.5 1.5v2" />
      <rect x="2" y="15.5" width="5" height="5" rx="1.25" />
      <rect x="9.5" y="15.5" width="5" height="5" rx="1.25" />
      <rect x="17" y="15.5" width="5" height="5" rx="1.25" />
    </>
  ),
};

/** Decorative line icon for a Home problem card. */
export function ProblemIcon({ name, className }: { name: ProblemKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("shrink-0 fill-none stroke-current", className)}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[name]}
    </svg>
  );
}
