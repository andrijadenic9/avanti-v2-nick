/* ==========================================================================
   Static UI glyphs (server-safe, zero JS). Their motion is CSS-driven by the
   parent, e.g. `group-hover/button:animate-arrow-through` on <ArrowRightIcon/>.
   ========================================================================== */

import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/cn";

type GlyphProps = Omit<SVGProps<SVGSVGElement>, "children"> & { size?: number | string };

function Glyph({
  size = 24,
  className,
  strokeWidth = 1.75,
  children,
  ...rest
}: GlyphProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function ArrowRightIcon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Glyph>
  );
}

export function ArrowUpIcon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </Glyph>
  );
}

export function ChevronDownIcon(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M6 9l6 6 6-6" />
    </Glyph>
  );
}

export function CheckGlyph(props: GlyphProps) {
  return (
    <Glyph strokeWidth={2} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Glyph>
  );
}

export function PlusGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 5v14M5 12h14" />
    </Glyph>
  );
}

export function ReplayGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v3.75h3.75" />
    </Glyph>
  );
}

export function GripGlyph(props: GlyphProps) {
  return (
    <Glyph strokeWidth={0} {...props}>
      {[8, 12, 16].flatMap((y) =>
        [9.5, 14.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r={1.25} fill="currentColor" />),
      )}
    </Glyph>
  );
}

/** Four-point sparkle used as a star in the dark-mode toggle track. */
export function SparkleIcon(props: GlyphProps) {
  return (
    <Glyph strokeWidth={0} {...props}>
      <path
        d="M12 3.5l1.9 5.6c.2.6.7 1.1 1.3 1.3l5.3 1.6-5.3 1.6c-.6.2-1.1.7-1.3 1.3L12 20.5l-1.9-5.6c-.2-.6-.7-1.1-1.3-1.3L3.5 12l5.3-1.6c.6-.2 1.1-.7 1.3-1.3z"
        fill="currentColor"
      />
    </Glyph>
  );
}
