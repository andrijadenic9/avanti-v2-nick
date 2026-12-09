import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import type { AspectRatio } from "./media-slot";

/** A design-size artboard in CSS px. */
export type CanvasSize = { readonly w: number; readonly h: number };

/** One artboard per breakpoint (same breakpoints as MediaSlot's `aspectRatio`). */
export type CanvasSizes = {
  readonly base: CanvasSize;
  readonly sm?: CanvasSize;
  readonly md?: CanvasSize;
  readonly lg?: CanvasSize;
};

function cascade(sizes: CanvasSizes) {
  const sm = sizes.sm ?? sizes.base;
  const md = sizes.md ?? sm;
  const lg = sizes.lg ?? md;
  return { base: sizes.base, sm, md, lg };
}

/** The MediaSlot `aspectRatio` matching a canvas, breakpoint by breakpoint. */
export function canvasAspect(sizes: CanvasSizes): AspectRatio {
  const c = cascade(sizes);
  const ratio = ({ w, h }: CanvasSize) => `${w}/${h}`;
  return { base: ratio(c.base), sm: ratio(c.sm), md: ratio(c.md), lg: ratio(c.lg) };
}

/** Is `el` an artboard (`data-scaled-canvas`)? Layout offsets inside it are in design px. */
export function isScaledCanvas(el: HTMLElement): boolean {
  return el.hasAttribute("data-scaled-canvas");
}

/** Current scale of an artboard: frame width ÷ design width. */
export function canvasScale(canvas: HTMLElement): number {
  const frame = canvas.parentElement;
  return frame && canvas.offsetWidth > 0 ? frame.clientWidth / canvas.offsetWidth : 1;
}

/**
 * Lays a mockup out on a fixed design-size artboard (one per breakpoint) and
 * scales it uniformly to the frame's width, exactly like a screenshot would.
 * Because the layout only ever exists at these few sizes, the content can't
 * overflow at in-between widths or leave empty space under it.
 *
 * Pair it with `aspectRatio={canvasAspect(sizes)}` on the MediaSlot so the
 * frame has the artboard's proportions. The scale is pure CSS
 * (`tan(atan2(100cqw, W))` turns "frame width ÷ W" into a number), so it is
 * correct on first paint, before hydration.
 */
export function ScaledCanvas({
  sizes,
  className,
  children,
}: {
  sizes: CanvasSizes;
  className?: string;
  children: ReactNode;
}) {
  const c = cascade(sizes);
  return (
    <div className="@container absolute inset-0 overflow-hidden">
      <div
        data-scaled-canvas=""
        className={cn(
          "absolute top-0 left-0 h-(--h) w-(--w) origin-top-left scale-[tan(atan2(100cqw,var(--w)))]",
          "[--h:var(--h-base)] [--w:var(--w-base)]",
          "sm:[--h:var(--h-sm)] sm:[--w:var(--w-sm)]",
          "md:[--h:var(--h-md)] md:[--w:var(--w-md)]",
          "lg:[--h:var(--h-lg)] lg:[--w:var(--w-lg)]",
          className,
        )}
        style={cssVars({
          "--w-base": `${c.base.w}px`,
          "--h-base": `${c.base.h}px`,
          "--w-sm": `${c.sm.w}px`,
          "--h-sm": `${c.sm.h}px`,
          "--w-md": `${c.md.w}px`,
          "--h-md": `${c.md.h}px`,
          "--w-lg": `${c.lg.w}px`,
          "--h-lg": `${c.lg.h}px`,
        })}
      >
        {children}
      </div>
    </div>
  );
}
