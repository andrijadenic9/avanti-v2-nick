"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/cn";
import { cssVars } from "@/lib/css";
import { ease } from "@/lib/motion";
import { primaryCta } from "@/config/site";
import { hero } from "@/content/home";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import { MARK_LOWER, MARK_UPPER } from "@/components/icons/avanti-logo";
import { Magnetic } from "@/components/motion/magnetic";
import { RevealText } from "@/components/motion/reveal-text";
import { ButtonLink } from "@/components/ui/button";

/* --------------------------------------------------------------------------
   Story timeline — p = progress through the sticky section (0 → 1)
   -------------------------------------------------------------------------- */

const T = {
  /** Phase 1 copy holds for the first notch, then fades and scales away. */
  introOut: [0.04, 0.2],
  /** The A mask zooms exponentially (see `maskSize`) until it clears the viewport. */
  maskGrow: [0, 0.34],
  /** The dark cover lifts, revealing the reel around the growing A. */
  coverOut: [0.2, 0.32],
  /** The masked hero clip fades into the reel. */
  maskOut: [0.26, 0.35],
  /** Phase 2 headline + pill + dots fade in. */
  storyIn: [0.32, 0.38],
  /** Phase 2 words share this span evenly (Connect → Control → Protect → Track). */
  words: [0.34, 0.84],
  /** Edge UI (pill, dots) clears out before the inset would crop it. */
  chromeOut: [0.82, 0.88],
  /** Phase 3: the frame insets into a rounded sheet. */
  inset: [0.84, 1],
} as const;

/** Word / clip boundaries: 4 equal slices of `T.words` → [.465, .59, .715]. */
const WORD_AT = [1, 2, 3].map((i) => T.words[0] + ((T.words[1] - T.words[0]) * i) / 4);
/** Reel playback warms up just before the cover begins to lift. */
const REEL_ON_AT = 0.17;
/** Hero clip stops once it has fully faded. */
const HERO_OFF_AT = T.maskOut[1];

/** Bottom edge of the floating navbar bar (header padding + bar height). */
const NAV_BOTTOM = { desktop: 80, mobile: 68 } as const;

/* The A mark as a CSS mask: a data-URI SVG without any fill (SVG paints black
   by default, and `mask-mode: alpha` only reads opacity), so no color literal. */
const MASK_URL = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="17 13 62 64"><path d="${MARK_UPPER}"/><path d="${MARK_LOWER}"/></svg>`,
)}")`;

const maskStyle = {
  maskImage: MASK_URL,
  WebkitMaskImage: MASK_URL,
  maskSize: "var(--ms)",
  WebkitMaskSize: "var(--ms)",
  maskPosition: "center",
  WebkitMaskPosition: "center",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
} as const;

/** Phones: both CTAs fit side by side. */
const CTA_MOBILE = "max-sm:h-12 max-sm:px-5 max-sm:text-[0.9375rem]";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const progress = (v: number, [a, b]: readonly [number, number]) => clamp((v - a) / (b - a), 0, 1);
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Exponential zoom: `base · ratio^t`. Each scroll notch multiplies the A by the
 * same factor, so the first ticks read as gentle, visible growth (≈1.5× at
 * t .15, ≈3× at t .4) and the mark only races past the viewport near t .8–1.
 * The ratio scales with the viewport so the final size always clears it.
 * Written per frame from the scroll handler: never a CSS transition.
 */
function maskSize(t: number, base: number, vw: number, vh: number) {
  const ratio = clamp((7 * Math.max(vw, vh)) / base, 16, 20);
  return base * ratio ** t;
}

/** Container gutter (max-w-site 84rem + px-5 / sm:px-8 / lg:px-10), so the
    inset frame lines up with the Home sheets below it. */
function gutter(vw: number) {
  const pad = vw >= 1024 ? 40 : vw >= 640 ? 32 : 20;
  return Math.max(0, (vw - 1344) / 2) + pad;
}

function safePlay(video: HTMLVideoElement | null | undefined) {
  if (!video) return;
  video.muted = true;
  // Autoplay can be refused (low-power mode, data saver): the poster stays.
  void video.play().catch(() => {});
}

/**
 * 1 · Hero — a cinematic scroll story on a dark stage (all four themes).
 *  Phase 1: the Avanti "A" masks the hero clip behind the H1 and CTAs.
 *  Phase 2: the A expands into a full-bleed reel; one word per clip
 *           ("Connect / Control / Protect / Track your trucking office").
 *  Phase 3: the frame insets into a rounded sheet, revealing the canvas.
 * Scroll drives styles directly on refs (no React renders per frame); state
 * only changes when a threshold is crossed. Reduced motion: one static
 * viewport with posters. The navbar re-themes light-on-dark while it floats
 * over the stage via `data-nav-over` (see theme.css, hero scope).
 */
export function Hero() {
  const reduce = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const maskFadeRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const edgeRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const reelVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const [active, setActive] = useState(0);
  const [heroOn, setHeroOn] = useState(true);
  const [reelOn, setReelOn] = useState(false);
  const [navOver, setNavOver] = useState(true);
  const [inView, setInView] = useState(true);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const { scrollY } = useScroll();

  const update = useCallback((p: number) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const desktop = vw >= 768;

    // Phase 1 → 2: the A grows past the viewport while the copy lifts away.
    // Base sizes match the CSS first-paint default ([--ms:18.75rem] md:[--ms:32.5rem]).
    const ms = maskSize(progress(p, T.maskGrow), desktop ? 520 : 300, vw, vh);
    maskRef.current?.style.setProperty("--ms", `${ms}px`);
    if (maskFadeRef.current) maskFadeRef.current.style.opacity = `${1 - progress(p, T.maskOut)}`;
    if (coverRef.current) coverRef.current.style.opacity = `${1 - progress(p, T.coverOut)}`;

    const intro = introRef.current;
    if (intro) {
      const out = progress(p, T.introOut);
      intro.style.opacity = `${1 - out}`;
      intro.style.transform = out > 0 ? `scale(${1 + out * 0.08})` : "";
      // Hidden CTAs leave the tab order (and pointer hit-testing).
      const hidden = out > 0.95;
      if (intro.inert !== hidden) intro.inert = hidden;
    }
    if (storyRef.current) storyRef.current.style.opacity = `${progress(p, T.storyIn)}`;
    if (chromeRef.current) chromeRef.current.style.opacity = `${1 - progress(p, T.chromeOut)}`;

    // Phase 3: inset into a rounded sheet + a gentle desaturation.
    const s = easeOut(progress(p, T.inset));
    const iy = s * (desktop ? 96 : 72);
    const ix = s * gutter(vw);
    const r = s * (desktop ? 40 : 32);
    if (frameRef.current) {
      frameRef.current.style.clipPath =
        s > 0 ? `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${r}px)` : "";
    }
    // A hairline that rides the clip edge, so the sheet reads on dark canvases too.
    const edge = edgeRef.current;
    if (edge) {
      edge.style.opacity = `${s}`;
      edge.style.inset = s > 0 ? `${iy}px ${ix}px` : "";
      edge.style.borderRadius = s > 0 ? `${r}px` : "";
    }
    if (reelRef.current) {
      reelRef.current.style.filter =
        s > 0 ? `saturate(${1 - 0.35 * s}) brightness(${1 - 0.1 * s})` : "";
    }

    // Threshold state (no-ops when unchanged).
    const word = WORD_AT.findIndex((bound) => p < bound);
    setActive(word === -1 ? WORD_AT.length : word);
    setHeroOn(p < HERO_OFF_AT);
    setReelOn(p > REEL_ON_AT);
    setNavOver(iy < (desktop ? NAV_BOTTOM.desktop : NAV_BOTTOM.mobile));
  }, []);

  /** Undo every inline style the story writes (reduced motion turned on live). */
  const reset = useCallback(() => {
    maskRef.current?.style.removeProperty("--ms");
    for (const el of [maskFadeRef, coverRef, introRef, storyRef, chromeRef]) {
      if (el.current) el.current.style.opacity = "";
    }
    if (introRef.current) {
      introRef.current.style.transform = "";
      introRef.current.inert = false;
    }
    if (frameRef.current) frameRef.current.style.clipPath = "";
    if (reelRef.current) reelRef.current.style.filter = "";
    if (edgeRef.current) {
      edgeRef.current.style.opacity = "";
      edgeRef.current.style.inset = "";
      edgeRef.current.style.borderRadius = "";
    }
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduce) update(p);
  });

  // Reduced motion: a single static viewport — the navbar stays light-on-dark
  // until the hero's bottom edge passes beneath it.
  useMotionValueEvent(scrollY, "change", () => {
    const section = sectionRef.current;
    if (!reduce || !section) return;
    const bar = window.innerWidth >= 768 ? NAV_BOTTOM.desktop : NAV_BOTTOM.mobile;
    setNavOver(section.getBoundingClientRect().bottom > bar);
  });

  // Sync once on mount / mode change (e.g. a reload mid-story) and on resize.
  useEffect(() => {
    if (reduce) {
      reset();
      setNavOver((sectionRef.current?.getBoundingClientRect().bottom ?? 1) > NAV_BOTTOM.mobile);
      return;
    }
    update(scrollYProgress.get());
    const onResize = () => update(scrollYProgress.get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [reduce, reset, update, scrollYProgress]);

  // Pause every clip while the hero is off-screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Hero clip: plays only while the masked A is visible.
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (!reduce && inView && heroOn) safePlay(video);
    else video.pause();
  }, [reduce, inView, heroOn]);

  // Reel: only the active clip plays; the previous one pauses after its crossfade.
  useEffect(() => {
    const timers: number[] = [];
    reelVideoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === active && !reduce && inView && reelOn) safePlay(video);
      else if (index === active) video.pause();
      else timers.push(window.setTimeout(() => video.pause(), 950));
    });
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [active, reduce, inView, reelOn]);

  const word = hero.story.words[active] ?? hero.story.words[0];

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-title"
      data-surface="hero"
      data-nav-over={navOver ? "true" : "false"}
      className="relative text-fg motion-safe:h-[280svh] motion-safe:md:h-[420vh]"
    >
      <p className="sr-only">{hero.story.srText}</p>

      {/* Sticky stage. Transparent, so the Phase 3 inset reveals the real
          canvas / ambient backdrop. `lvh` + bottom offsets keep mobile URL
          bars from covering the bottom UI. The story sizes are `motion-safe:`
          only: reduced motion gets one static viewport (breakpoint variants
          would otherwise out-order a `motion-reduce:` reset). */}
      <div className="relative h-svh min-h-[38rem] motion-safe:sticky motion-safe:top-0 motion-safe:h-lvh motion-safe:min-h-0">
        <div ref={frameRef} className="absolute inset-0 overflow-hidden bg-surface">
          {/* 1 · Reel — one clip per word, crossfading. */}
          <div ref={reelRef} aria-hidden="true" className="absolute inset-0 motion-reduce:hidden">
            {hero.media.reel.map((clip, index) => (
              <video
                key={clip.video}
                ref={(node) => {
                  reelVideoRefs.current[index] = node;
                }}
                src={clip.video}
                poster={clip.poster}
                muted
                loop
                playsInline
                disablePictureInPicture
                preload={index === 0 ? "auto" : "metadata"}
                className={cn(
                  "absolute inset-0 size-full object-cover transition-opacity duration-900 ease-out",
                  index === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
            <div className="absolute inset-0 bg-linear-to-b from-hero-shade-1 to-hero-shade-2" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--color-hero-shade-2))]" />
          </div>

          {/* 2 · Cover — the deep stage around the A, with a soft brand glow. */}
          <div ref={coverRef} aria-hidden="true" className="absolute inset-0 bg-surface">
            <div className="anim-fade absolute top-1/2 left-1/2 size-[min(56rem,140vw)] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-hero-glow),transparent)] blur-2xl" />
          </div>

          {/* 3 · The A mask over the hero clip. Outer layer = scroll fade;
              inner layer = mask size (scroll) + entrance scale (CSS). */}
          <div ref={maskFadeRef} aria-hidden="true" className="absolute inset-0">
            <div
              ref={maskRef}
              style={maskStyle}
              className="anim-hero-mark absolute inset-0 [--ms:18.75rem] md:[--ms:32.5rem]"
            >
              <video
                ref={heroVideoRef}
                src={hero.media.hero.video}
                poster={hero.media.hero.poster}
                muted
                loop
                playsInline
                disablePictureInPicture
                preload="auto"
                className="absolute inset-0 size-full object-cover"
              />
              <div className="absolute inset-0 bg-hero-shade-1" />
            </div>
          </div>

          {/* 4 · Phase 2 — swapping word, glass pill, progress dots. */}
          <div
            ref={storyRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 motion-reduce:hidden"
          >
            <div className="absolute inset-0 grid place-items-center px-5 text-center">
              <p className="text-[2.375rem] leading-[0.98] font-medium tracking-[-0.045em] text-fg [text-shadow:0_4px_40px_var(--color-hero-text-shadow)] sm:text-headline-xl">
                <span className="relative block overflow-hidden pb-[0.06em]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={word}
                      className="block text-brand-ink"
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.7, ease: ease.outExpo }}
                    >
                      {word}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="block">{hero.story.tail}</span>
              </p>
            </div>

            <div ref={chromeRef} className="absolute inset-0">
              <div className="absolute inset-x-0 bottom-[calc(100lvh-100svh+3rem)] flex justify-center px-5">
                <span className="glass rounded-full px-5 py-2.5 text-sm font-medium text-fg md:text-base">
                  {hero.story.pill}
                </span>
              </div>

              <div className="absolute top-1/2 right-4 flex -translate-y-1/2 flex-col gap-2.5 md:right-9">
                {hero.story.words.map((item, index) => (
                  <span
                    key={item}
                    className={cn(
                      "w-1.5 rounded-full transition-[height,background-color] duration-500 ease-out-expo",
                      index === active ? "h-5.5 bg-fg" : "h-1.5 bg-fg/35",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Phase 3 edge hairline (inside the clip, on its boundary). */}
          <div
            ref={edgeRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-line-strong opacity-0"
          />

          {/* 5 · Phase 1 copy — CSS entrance from first paint. */}
          <div
            ref={introRef}
            className="absolute inset-0 grid place-items-center px-5 pt-16 text-center sm:px-8"
          >
            <div className="flex flex-col items-center">
              <RevealText
                as="h1"
                id="hero-title"
                trigger="mount"
                stagger={70}
                text={`${hero.title} *${hero.accent}*`}
                accentClassName="text-brand-ink"
                className="max-w-[12ch] text-headline-xl font-medium text-balance text-fg [text-shadow:0_4px_40px_var(--color-hero-text-shadow)] sm:max-w-none"
              />
              <p
                className="anim-rise mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-pretty text-fg-2 [text-shadow:0_2px_20px_var(--color-hero-text-shadow)] md:text-lg"
                style={cssVars({ "--rise-delay": "380ms" })}
              >
                {hero.description}
              </p>
              <div
                className="anim-rise mt-9 flex flex-wrap items-center justify-center gap-3"
                style={cssVars({ "--rise-delay": "500ms" })}
              >
                <Magnetic>
                  <ButtonLink href={primaryCta.href} size="lg" withArrow className={CTA_MOBILE}>
                    {primaryCta.label}
                  </ButtonLink>
                </Magnetic>
                <ButtonLink
                  href={hero.secondaryCta.href}
                  variant="secondary"
                  size="lg"
                  className={CTA_MOBILE}
                >
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>
              {/* Reduced motion: no story, so the promise sits under the CTAs. */}
              <span className="glass mt-10 hidden rounded-full px-5 py-2.5 text-sm font-medium text-fg motion-reduce:inline-flex">
                {hero.story.pill}
              </span>
            </div>

            <div
              aria-hidden="true"
              className="anim-fade absolute inset-x-0 bottom-[calc(100lvh-100svh+2rem)] flex flex-col items-center gap-2 text-[0.8125rem] text-fg-muted motion-reduce:hidden"
              style={cssVars({ "--fade-delay": "900ms" })}
            >
              <span className="block h-9 w-px animate-scroll-cue bg-linear-to-b from-fg to-transparent" />
              {hero.scrollCue}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
