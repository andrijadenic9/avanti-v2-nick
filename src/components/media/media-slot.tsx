import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { imageSlots, type ImageSlot, type ImageSlotId } from "@/config/media-slots";

type SlotTone = "surface" | "canvas";
type SlotFrame = "panel" | "bleed";
type SlotFit = NonNullable<ImageSlot["fit"]>;

/* `cover` fills and crops; `contain` shows the whole file on the bottom edge. */
const fitClass: Record<SlotFit, string> = {
  cover: "object-cover",
  contain: "object-contain object-bottom",
};

type MediaSlotProps = {
  /** Registered slot id: see src/config/media-slots.ts (ratio, fit, path, alt). */
  id: ImageSlotId;
  /** Minimal code-built visual shown until a screenshot is set. */
  fallback?: ReactNode;
  /** Per-instance override of the registry `src`. */
  imageSrc?: string;
  /**
   * Panel color: `surface` (default) when the slot sits on the canvas,
   * `canvas` when it sits inside a surface card or band.
   */
  tone?: SlotTone;
  /**
   * `panel` (default): a rounded panel in the tone color.
   * `bleed`: edge to edge inside a card that clips the corners, with no color
   * of its own, so a transparent cutout sits straight on the card. Until a
   * file is set it shows a soft tint with the picture glyph.
   */
  frame?: SlotFrame;
  /** Above-the-fold slots: preload the screenshot. */
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Every product image on the site goes through this frame, so screenshots
 * can be dropped in later without touching page code. In order it shows:
 * the screenshot (`src`) → the `fallback` visual → a calm placeholder.
 * The ratio is reserved up front, so swapping never shifts the layout.
 */
export function MediaSlot({
  id,
  fallback,
  imageSrc,
  tone = "surface",
  frame = "panel",
  priority = false,
  sizes = "(min-width: 1200px) 1136px, 100vw",
  className,
}: MediaSlotProps) {
  const slot = imageSlots[id];
  const src = imageSrc ?? slot.src;

  return (
    <figure
      data-media-slot={id}
      data-tone={tone}
      className={cn(
        "relative w-full overflow-hidden",
        frame === "panel" && "rounded-media bg-panel",
        frame === "bleed" && !src && "bg-scrim",
        className,
      )}
      style={{ aspectRatio: slot.ratio }}
    >
      {src ? (
        <Image
          src={src}
          alt={slot.alt}
          fill
          sizes={sizes}
          preload={priority}
          loading={priority ? "eager" : "lazy"}
          className={fitClass[slot.fit ?? "cover"]}
        />
      ) : (
        <>
          {/* Visuals size everything in em off this container (cqw / cqh). */}
          <div
            aria-hidden="true"
            className="@container-size absolute inset-0 grid place-items-center"
          >
            {fallback ?? <PlaceholderGlyph />}
          </div>
          {/* A bare placeholder shows nothing yet, so there is nothing to describe. */}
          {fallback ? <figcaption className="sr-only">{slot.alt}</figcaption> : null}
        </>
      )}
    </figure>
  );
}

/** A quiet picture glyph: the frame reads as "image goes here", nothing more. */
function PlaceholderGlyph() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="w-[clamp(2rem,5cqw,3rem)] fill-none stroke-line"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="9" width="36" height="30" rx="6" />
      <circle cx="17" cy="20" r="3.5" />
      <path d="m8 35 10.5-10.5a2.5 2.5 0 0 1 3.5 0L33 35.5" />
      <path d="m28 30 3.5-3.5a2.5 2.5 0 0 1 3.5 0l6 6" />
    </svg>
  );
}
