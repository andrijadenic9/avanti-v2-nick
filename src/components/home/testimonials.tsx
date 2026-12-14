"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { testimonials } from "@/content/home";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { ArrowRightIcon } from "@/components/icons/ui/glyphs";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HomeHeading } from "./home-heading";

const ITEMS = testimonials.items;

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2);

/** Snap stops the track can actually reach: each card's start, clamped to the
    max scroll and de-duplicated (3 visible → 5 stops, 2 → 6, 1 → 7).
    Measured with rects, not `offsetLeft`: while the stagger entrance runs,
    each <li> carries a transform and becomes the card's offsetParent. */
function measureStops(track: HTMLElement): number[] {
  const max = track.scrollWidth - track.clientWidth;
  const origin = track.getBoundingClientRect().left - track.scrollLeft;
  const stops: number[] = [];
  for (const card of track.querySelectorAll<HTMLElement>("[data-slide]")) {
    const left = Math.max(0, Math.min(Math.round(card.getBoundingClientRect().left - origin), max));
    const last = stops[stops.length - 1];
    if (last === undefined || left - last > 2) stops.push(left);
  }
  return stops.length > 0 ? stops : [0];
}

const nearest = (stops: number[], left: number) =>
  stops.reduce(
    (best, stop, index) => (Math.abs(stop - left) < Math.abs((stops[best] ?? 0) - left) ? index : best),
    0,
  );

const navButton =
  "size-11 px-0 disabled:opacity-35 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out-expo";

/**
 * 8 · Testimonials — PLACEHOLDER sample quotes (owner decision), shown with a
 * visible "sample" note. Replace in src/content/home.ts before launch.
 *
 * A calm scroll-snap carousel: 3 cards + a peek on desktop, 2 on tablet, 1 on
 * phones. Arrow buttons, dots, ←/→/Home/End on the focused track and native
 * touch/trackpad swipes. Never auto-advances.
 */
export function Testimonials() {
  const trackId = useId();
  const reduce = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [stops, setStops] = useState<number[]>([0]);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const left = track.scrollLeft;
    const next = measureStops(track);
    setStops((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next));
    setIndex(nearest(next, left));
    setEdges((prev) => {
      const start = left <= 2;
      const end = left >= max - 2;
      return prev.start === start && prev.end === end ? prev : { start, end };
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    const resize = new ResizeObserver(onScroll);
    resize.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      track.removeEventListener("scroll", onScroll);
    };
  }, [sync]);

  const go = (target: number) => {
    const track = trackRef.current;
    const clamped = Math.max(0, Math.min(stops.length - 1, target));
    const left = stops[clamped];
    if (!track || left === undefined) return;
    track.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: stops.length - 1,
    };
    const target = keys[event.key];
    if (target === undefined) return;
    event.preventDefault();
    go(target);
  };

  return (
    <section aria-labelledby="testimonials-title" className="relative py-28 md:py-40">
      <Container>
        <HomeHeading
          id="testimonials-title"
          layout="split"
          title={testimonials.title}
          muted={testimonials.muted}
        >
          <div className="flex items-center gap-2.5">
            <Button
              variant="secondary"
              aria-label={testimonials.prev}
              aria-controls={trackId}
              disabled={edges.start}
              onClick={() => go(index - 1)}
              className={cn(navButton, "hover:[&_svg]:-translate-x-0.5")}
            >
              <ArrowRightIcon size="1.15em" className="rotate-180" />
            </Button>
            <Button
              variant="secondary"
              aria-label={testimonials.next}
              aria-controls={trackId}
              disabled={edges.end}
              onClick={() => go(index + 1)}
              className={cn(navButton, "hover:[&_svg]:translate-x-0.5")}
            >
              <ArrowRightIcon size="1.15em" />
            </Button>
          </div>
        </HomeHeading>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={testimonials.label}
          className="mt-14 md:mt-20"
        >
          {/* The track: native scroll-snap. Horizontal trackpad gestures bypass
              Lenis (vertical wheel stays smoothed). `py-6 -my-6` gives card
              shadows room inside the clip; edge fades show what's off-screen. */}
          <div
            ref={trackRef}
            id={trackId}
            tabIndex={0}
            onKeyDown={onKeyDown}
            data-lenis-prevent-horizontal=""
            data-end={edges.end}
            className={cn(
              "relative -my-6 snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-[1.75rem] py-6 scrollbar-none",
              // Snapped stops start on a clean card edge, so only the end stop
              // (a partial card on the left) needs a left fade.
              "mask-edges [--fade-b:0%] [--fade-l:0%] [--fade-r:3.5%] [--fade-t:0%] data-[end=true]:[--fade-l:3.5%] data-[end=true]:[--fade-r:0%]",
              "focus-visible:outline-offset-2",
            )}
          >
            <Stagger
              as="ul"
              each={0.08}
              className="flex gap-(--gap) [--gap:1rem] md:[--gap:1.25rem]"
            >
              {ITEMS.map((item, i) => (
                <StaggerItem
                  key={item.name}
                  as="li"
                  className="min-w-0 shrink-0 basis-[84%] snap-start md:basis-[calc((100%-var(--gap))/2.2)] lg:basis-[calc((100%-2*var(--gap))/3.25)]"
                >
                  <figure
                    data-slide=""
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${ITEMS.length}`}
                    className="glass flex h-full flex-col rounded-[1.75rem] p-7 md:p-8"
                  >
                    <span aria-hidden="true" className="text-5xl leading-none font-medium text-brand-ink">
                      &ldquo;
                    </span>
                    <blockquote className="mt-2 flex-1 text-[1.1875rem] leading-snug font-medium tracking-[-0.015em] text-pretty text-fg md:text-xl">
                      {item.quote}
                    </blockquote>
                    <figcaption className="mt-10 flex items-start gap-3.5 border-t border-line pt-6">
                      <span
                        aria-hidden="true"
                        className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-page text-sm font-semibold text-fg-2"
                      >
                        {initials(item.name)}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium text-fg">{item.name}</span>
                        <span className="block min-h-[2lh] text-sm leading-snug text-pretty text-fg-muted">
                          {item.role} · {item.org}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {stops.length > 1 ? (
            <div className="mt-9 flex justify-center gap-1">
              {stops.map((stop, i) => (
                <button
                  key={stop}
                  type="button"
                  aria-label={`Go to slide ${i + 1} of ${stops.length}`}
                  aria-controls={trackId}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                  className="group/dot grid h-6 min-w-6 cursor-pointer place-items-center rounded-full"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-[width,background-color] duration-500 ease-out-expo",
                      i === index ? "w-6 bg-fg" : "w-1.5 bg-fg/25 group-hover/dot:bg-fg/50",
                    )}
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-fg-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-status-idle" />
          {testimonials.note}
        </p> */}
      </Container>
    </section>
  );
}
