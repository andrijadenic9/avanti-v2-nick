"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { videoSlots, type VideoSlotId } from "@/config/media-slots";
import type { SlotTone } from "./media-slot";

type VideoSlotProps = {
  /** Registered video id: see src/config/media-slots.ts. */
  id: VideoSlotId;
  /** Frame color while no poster is set (see MediaSlot `tone`). */
  tone?: SlotTone;
  className?: string;
};

/**
 * 16:9 video frame: the poster (or a clean frame) with one round play button.
 * Nothing plays on load. A click swaps in a native <video controls>. With no
 * video configured yet, the button is shown but disabled.
 */
export function VideoSlot({ id, tone = "surface", className }: VideoSlotProps) {
  const slot = videoSlots[id];
  const [playing, setPlaying] = useState(false);
  const ready = Boolean(slot.src);

  return (
    <div
      data-media-slot={id}
      data-tone={tone}
      className={cn("relative w-full overflow-hidden rounded-card bg-panel", className)}
      style={{ aspectRatio: slot.ratio }}
    >
      {playing && slot.src ? (
        <video
          src={slot.src}
          poster={slot.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label={slot.title}
          className="absolute inset-0 size-full bg-canvas object-cover"
        >
          {slot.captions ? (
            <track kind="captions" src={slot.captions} srcLang="en" label="English" default />
          ) : null}
        </video>
      ) : (
        <>
          {slot.poster ? (
            <Image
              src={slot.poster}
              alt=""
              fill
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="object-cover"
            />
          ) : null}
          <button
            type="button"
            disabled={!ready}
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 grid place-items-center outline-offset-[-4px]"
          >
            <span className="sr-only">
              {ready ? `Play: ${slot.title}` : `${slot.title}: coming soon`}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "grid size-16 place-items-center rounded-full bg-ink text-canvas transition-opacity duration-200 sm:size-[4.5rem]",
                ready && "group-hover:opacity-85",
              )}
            >
              <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-current sm:size-7">
                <path d="M7 4.9v14.2a1 1 0 0 0 1.52.85l11.36-7.1a1 1 0 0 0 0-1.7L8.52 4.05A1 1 0 0 0 7 4.9Z" />
              </svg>
            </span>
          </button>
        </>
      )}
    </div>
  );
}
