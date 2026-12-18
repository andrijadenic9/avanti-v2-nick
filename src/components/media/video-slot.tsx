"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import {
  videoSlots,
  type VideoSlot as VideoSlotConfig,
  type VideoSlotId,
} from "@/config/media-slots";

type VideoSlotProps = {
  /** Registered video id: see src/config/media-slots.ts. */
  id: VideoSlotId;
  className?: string;
};

/**
 * 16:9 video frame: a dark "cinema" screen in both themes (theme.css §3c),
 * so it reads as a player before the poster paints or while no video is set.
 * Two modes, set per slot in media-slots.ts:
 * - `autoplay`: plays muted, once, when half the frame scrolls into view,
 *   with a small pause / play / replay button in the corner.
 * - default: the poster with one round play button. A click swaps in a native
 *   <video controls>. With no video configured yet, the button is disabled.
 */
export function VideoSlot({ id, className }: VideoSlotProps) {
  const slot = videoSlots[id];

  return (
    <div
      data-media-slot={id}
      className={cn(
        "relative w-full overflow-hidden rounded-card bg-cinema ring-1 ring-cinema-line",
        className,
      )}
      style={{ aspectRatio: slot.ratio }}
    >
      {slot.src && slot.autoplay ? (
        <InViewVideo slot={slot} src={slot.src} />
      ) : (
        <ClickToPlayVideo slot={slot} />
      )}
    </div>
  );
}

/* --- Autoplay in view ----------------------------------------------------- */

type Status = "idle" | "playing" | "paused" | "ended";

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (onChange: () => void) => {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const readReduce = () => window.matchMedia(REDUCE).matches;

/** Muted play that reports only a real autoplay refusal (not an interrupted play). */
function startMuted(video: HTMLVideoElement, onRefused: () => void) {
  video.muted = true;
  video.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === "NotAllowedError") onRefused();
  });
}

function InViewVideo({ slot, src }: { slot: VideoSlotConfig; src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  /** Set once the visitor pauses: from then on the video never starts by itself. */
  const heldRef = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [refused, setRefused] = useState(false);
  // Server HTML assumes reduced motion, so it always carries the play button.
  const reduced = useSyncExternalStore(subscribeReduce, readReduce, () => true);
  const auto = !reduced;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !auto) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.intersectionRatio >= 0.5) {
          if (!heldRef.current && video.paused && !video.ended) {
            startMuted(video, () => setRefused(true));
          }
        } else if (!entry.isIntersecting && !video.paused) {
          video.pause(); // fully out of view; resumes when it comes back
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [auto]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      heldRef.current = false;
      if (video.ended) video.currentTime = 0;
      startMuted(video, () => setRefused(true));
    } else {
      heldRef.current = true;
      video.pause();
    }
  };

  const cornerLabel =
    status === "playing" ? "Pause video" : status === "ended" ? "Replay video" : "Play video";

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        poster={slot.poster}
        muted
        playsInline
        preload="metadata"
        aria-label={slot.title}
        onPlay={() => setStatus("playing")}
        onPause={(event) => {
          if (!event.currentTarget.ended) setStatus("paused");
        }}
        onEnded={() => setStatus("ended")}
        className="absolute inset-0 size-full object-cover"
      >
        {slot.captions ? (
          <track kind="captions" src={slot.captions} srcLang="en" label="English" default />
        ) : null}
      </video>

      {status === "idle" && (!auto || refused) ? (
        <PlayButton label={`Play: ${slot.title}`} onClick={toggle} />
      ) : null}

      {status === "idle" ? null : (
        <button
          type="button"
          onClick={toggle}
          aria-label={cornerLabel}
          className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-cinema text-cinema-control transition-opacity duration-200 hover:opacity-85 sm:right-5 sm:bottom-5 sm:size-11"
        >
          {status === "playing" ? (
            <PauseGlyph />
          ) : status === "ended" ? (
            <ReplayGlyph />
          ) : (
            <PlayGlyph className="ml-0.5 size-4 sm:size-[1.125rem]" />
          )}
        </button>
      )}
    </>
  );
}

/* --- Click to play (native controls) -------------------------------------- */

function ClickToPlayVideo({ slot }: { slot: VideoSlotConfig }) {
  const [playing, setPlaying] = useState(false);
  const ready = Boolean(slot.src);

  if (playing && slot.src) {
    return (
      <video
        src={slot.src}
        poster={slot.poster}
        controls
        autoPlay
        playsInline
        preload="metadata"
        aria-label={slot.title}
        className="absolute inset-0 size-full bg-cinema object-cover"
      >
        {slot.captions ? (
          <track kind="captions" src={slot.captions} srcLang="en" label="English" default />
        ) : null}
      </video>
    );
  }

  return (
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
      <PlayButton
        label={ready ? `Play: ${slot.title}` : `${slot.title}: coming soon`}
        disabled={!ready}
        onClick={() => setPlaying(true)}
      />
    </>
  );
}

/* --- Shared pieces ---------------------------------------------------------- */

/** The large white round play button, centered over the whole frame. */
function PlayButton({
  label,
  disabled = false,
  onClick,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="group absolute inset-0 grid place-items-center outline-offset-[-4px]"
    >
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-16 place-items-center rounded-full bg-cinema-control text-cinema-control-ink transition-opacity duration-200 sm:size-[4.5rem]",
          !disabled && "group-hover:opacity-85",
        )}
      >
        <PlayGlyph className="ml-1 size-6 sm:size-7" />
      </span>
    </button>
  );
}

function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("fill-current", className)}>
      <path d="M7 4.9v14.2a1 1 0 0 0 1.52.85l11.36-7.1a1 1 0 0 0 0-1.7L8.52 4.05A1 1 0 0 0 7 4.9Z" />
    </svg>
  );
}

function PauseGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current sm:size-[1.125rem]">
      <rect x="5.5" y="4" width="4.5" height="16" rx="1.2" />
      <rect x="14" y="4" width="4.5" height="16" rx="1.2" />
    </svg>
  );
}

function ReplayGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[1.125rem] fill-none stroke-current sm:size-5"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
      <path d="M4.5 4.5V9H9" />
    </svg>
  );
}
