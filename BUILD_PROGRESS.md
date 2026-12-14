# Avanti Hub — Build Progress Checkpoint

> Resume point for any new session. Updated after every finished page, so work
> survives token or context exhaustion.

**Last updated:** 2026-12-14 · ✅ Phases 1–5 complete, plus Phase 6 (**Home iteration: video scroll-story hero + 7-quote testimonials carousel**), Phase 7 (**typographic Benefits, Showcase auto-advance fix, Footer gap**), Phase 8 (**stationary Get Started Free CTAs**), Phase 9 (**stacking-sheet rise: AppsGrid → UseCases, FAQ → FinalCta → Footer**) Phase 10 (**Hero frame border, Showcase progress bar, Chrome glass blur**) and Phase 11 (**seamless glass/darkglass section joins, flat Dark default**) (`pnpm check` passed). Inner pages are unchanged and still follow the Phase 1–4 copy.

---

## ▶ How to resume: paste this prompt into a new session

```
Nastavi rad na Avanti Hub sajtu tačno od mesta gde si stao.
Pre bilo kakvog koda pročitaj, ovim redom:
  1. BUILD_PROGRESS.md: status, sekcija "WHERE I STOPPED" i "Files to read before continuing"
  2. CLAUDE.md: pravila projekta
  3. Samo onu sekciju AVANTI_HUB_SPEC.md koja je navedena za sledeći korak
  4. Fajlove iz tabele "Files to read before continuing" za taj korak
Zatim nastavi sa prvom nečekiranom stavkom, proveri (typecheck + screenshot),
i ažuriraj BUILD_PROGRESS.md posle svake završene stranice.
```

(Shorter version, which works the same way: **"Nastavi od BUILD_PROGRESS.md"**.)

---

## ⏸ WHERE I STOPPED

**✅ Phase 11: seamless glass section joins + flat Dark default (2026-12-14).** Branch `landing-trucking-redesign`, on top of `c133c54` (the owner's own video commit). The plan is archived at `C:\Users\Andrija\.claude\plans\buzzing-whistling-quiche.md` (overwritten from Phase 9). Each commit can be reverted alone with `git revert <hash>`.

| Piece | Commit | Message |
|---|---|---|
| 11a · No hard horizontal seams between Home sections in glass / darkglass | `3dd2387` | `fix(styles): eliminate visible section seams in glass and darkglass modes` |
| 11b · First visit = flat Dark, Glass OFF | `470e5e8` | `feat(theme): set flat Dark (Glass off) as default theme` |

**11a · Seam audit.** Each of the 10 Home joins was placed at the viewport centre, in both glass themes at 1440×900 and 390×844. Gutter columns were scanned for a hard luma step.

| Join | Before | Fix |
|---|---|---|
| 1→2 Hero → Problem, 4→5, 5→6 | clean | none |
| 2→3 Problem → SsoHub, 3→4 SsoHub → Benefits, 8→9 Testimonials → FAQ | band edge: glass ±8–11 luma; darkglass 6 ↔ 12 (brightness doubles) | `--bg-band: transparent` in glass + darkglass (`theme.css`) |
| 6→7, 9→10 (rising sheet tops) | intentional rounded top + shadow | kept |
| 7→8 UseCases → Testimonials | square full-width cut of the 94/96% `sheet-frost`: glass 231 → 199, darkglass 12 → 6, ribbons sliced | sheet bottom rounded + outlined + shadowed in Glass; scrim inset |
| 10→Footer | full-width hairline, plus the Footer glow starting at full strength on the border (darkglass 12 → 17.5) | on Home in Glass: transparent border, glow fades in |

How each fix works:
- **Band.** Only Home uses `bg-band` (SsoHub, HomeFaq, and the UseCases sheet in flat themes). With it transparent in Glass, the frosted cards carry the separation, and the receding pinned FAQ no longer shows band edges.
- **Sheet bottom** (`stacking-sheet.tsx`). Sheets without `intoFooter` get `glass:rounded-b-[2.5rem] glass:border-b` and a two-sided shadow.
  - Their scrim gets `glass:bottom-10`. Once the pin releases, the pin's bottom IS the sheet's bottom, and a full-height scrim would fill the rounded corners as square patches.
  - While the scrim is visible, that 2.5rem strip is always behind the sheet body.
- **Footer** (`globals.css`, plus a `data-footer-glow` hook in `footer.tsx`):
  - `html[data-glass="on"]:has([data-sheet-footer]) #site-footer` gets `border-top-color: transparent` (its own sheet fill paints under it).
  - The glow gets `mask-image: linear-gradient(to bottom, transparent, var(--color-fg) 16rem)`.
  - Inner pages and the flat themes keep both.

Verified for 11a:
- **Glass themes:** after the fix, every join is clean except the intentional sheet tops and the new rounded UseCases bottom. Rows that still register in darkglass are the fixed backdrop ribbons, which appear identically at every join.
- **Overlaps:** mid-overlap shots (sheet top at 65% and 30%) of both stacks show zero bleed-through, and the stack-1 end and release states show no square scrim corners.
- **Flat light and dark:** gutter luma before and after is identical at all 40 frames, except FinalCta's animated dashed ring.

**11b:**
- `DEFAULT_GLASS = "off"` in `src/lib/theme.ts` (`DEFAULT_THEME` was already `"dark"`).
- Everything else reads those constants: SSR `<html>` in `layout.tsx`, the inline `theme-script.tsx` (which never reads `prefers-color-scheme`), and the `ThemeProvider` fallbacks. Only comments changed there.
- `CLAUDE.MD` rule 1 records the decision.
- **Verified** with fresh contexts (empty storage, OS light and OS dark) on `/` and `/platform`:
  - JS-blocked first paint and the SSR `<html>` are `dark`/`off`, with canvas `#0d0f13` and the ambient backdrop hidden.
  - After hydration: the same attributes, the switches read dark=on and glass=off, nothing is stored, and there are no console or hydration errors.
  - The toggles then walk all 4 states, and each survives a reload.
  - `out/*.html` ships `data-glass="off"`.
  - `check-showcase.mjs` passed 15/15 on the new default.

**✅ Phase 10: three focused fixes (2026-12-14).** Branch `landing-trucking-redesign`, on top of `307579e`. No plan file. Each commit can be reverted alone with `git revert <hash>`.

| Piece | Commit | Message |
|---|---|---|
| 10a · No light border on the Hero Phase 3 frame | `2afee14` | `fix(home): remove light border on Hero Phase 3 shrinking frame` |
| 10b · Showcase progress bar never stalls or shows empty | `3040d2e` | `fix(home): keep Showcase tab progress bar animating reliably across switches and scroll` |
| 10c · Glass blur works in Chrome site-wide | `1c4d9d2` | `fix(styles): restore Chrome backdrop-filter blur on glass utilities` |

**10a** (`hero/hero.tsx`):
- The Phase 3 edge hairline was removed: the `border-line-strong` overlay (`edgeRef`) faded in as the frame shrank, and its update and reset code went with it.
- The rounded `clip-path` now sits directly on the canvas, with no border, ring or shadow in any theme.
- A Playwright probe at p ≈ .92 and 1 found no frame-sized element in `#hero` with a border, box-shadow or outline, in all 4 states.

**10b** (`showcase.tsx`): root cause.
- Each tab mounts its own bar, but all of them were `motion.span`s bound to one shared `dwell` MotionValue. A freshly mounted bar could show empty or stall after a switch.
- Separately, the `inView` gate and the hover pause froze the bar while the page scrolled or the pointer rested on the section.

**10b** fix:
- **One `requestAnimationFrame` loop.** Progress lives in `progressRef`, and each frame writes `scaleX(p)` onto whichever bar is mounted (`barRef`). The bar's ref callback starts a new node from the live progress. The step per frame is clamped to 50ms. At 1 the loop wraps to 0 and advances the tab.
- **Clicks.** Any tab click, including the active one, sets progress to 0 and repaints at once. The new bar then fills 0 → 1 over 6s.
- **Pauses.** Only these three:
  - keyboard `:focus-visible` inside the tablist (the focus handlers moved from the section to the tablist, and `pointerdown` clears keyboard mode);
  - `document.visibilityState === "hidden"` (`useSyncExternalStore` on `visibilitychange`);
  - reduced motion (no bar, no auto-advance).
- **No longer pauses** for hover or off-screen. Auto-advance is still lg+ only.
- `check-showcase.mjs` now has 15 scenarios. New ones:
  - a newly mounted bar grows >0.1 then >0.8 on tabs 0, 1, 2, for both auto and late-dwell click switches;
  - it advances at the right rate with the pointer on the stage, while wheel-scrolling, and off-screen;
  - a hidden tab pauses;
  - reduced motion.

**10c** (`globals.css`): this resolves the 9a ⚠ note below.
- `glass`, `glass-sm` and `surface-sheet` now declare `-webkit-backdrop-filter` first and `backdrop-filter` last, so both are emitted in dev and in `out/`.
- Chrome computes the theme blur: 26px in glass, 28px in darkglass, and 18px on the hero smoked-glass chips in every state. Before the fix it was `none` on 49 of 49 `.glass` elements on Home.
- Glass OFF tokens stay `none`.

**Verified:**
- `pnpm check` passed.
- `check-showcase.mjs` passed 15/15.
- Hero Phase 3 shots in 4 themes at 1440×900 (`#hero@2650`, `@2880`) and 390×844 (`@1397`).
- Showcase shots in 4 themes.
- Glass and darkglass shots of the hero, Apps grid, Benefits and FAQ: the frost is visible and the navbar is smoked.

**✅ Phase 9: stacking-sheet rise + housekeeping (2026-12-14).** Branch `landing-trucking-redesign`, on top of `cd9de0d`. Each commit can be reverted alone with `git revert <hash>`. The plan is archived at `C:\Users\Andrija\.claude\plans\buzzing-whistling-quiche.md` (overwritten from Phase 8).

| Piece | Commit | Message |
|---|---|---|
| 9a · Stacking sheets: AppsGrid → UseCases, HomeFaq → FinalCta → Footer (replaces the 8b curtain) | `c6fd07b` | `feat(home): sticky stacking-sheet rise for UseCases and FinalCta` |
| 9b · CLAUDE.md CTA rule + dev tools no longer time out on `/` | `968a84f` | `chore(docs): sync CLAUDE.md CTA rule and fix shots.mjs timeout` |

**9a · `<StackingSheet under={…} surface="band|canvas" intoFooter?>`** (`components/motion/stacking-sheet.tsx`, wired in `app/page.tsx`):
- **Pin.** `under` scrolls naturally to its own bottom, then pins.
  - A `ResizeObserver` writes `--pin-h`; the sticky top is `min(0px, 100vh − --pin-h)`.
  - A tall section (AppsGrid 1347px, FAQ 942px at 1440×900) locks with its bottom on the viewport bottom. A short one pins at top 0.
  - The FAQ accordion re-fires the observer. Opening an item mid-rise keeps the FAQ bottom-anchored (it grows upward), and Chrome's scroll anchoring keeps FinalCta in place.
  - Sticky only applies once `data-pinned` is set, after the first measurement, so SSR and no-JS get plain flow.
- **Sheet.** `children` rises over it: `z-20`, `rounded-t-[2.5rem]`, `border-t border-line`, an upward `shadow-strong` shadow, and a −2.5rem overlap so the corners always show the section behind.
- **Recede.** `useScroll(sheet, ["start end","start start"])` → `c`. The `under` content scales 1 → 0.96 about the centre of its visible part, and a `bg-sheet` scrim goes 0 → 0.65.
  - The fade is a scrim, **not `opacity` on `under`**. Opacity < 1 would make it a backdrop root and switch off the blur of the glass cards inside.
- **No peeking, no gap.** Sticky is bounded by the wrapper, whose bottom is the sheet's bottom. So the FAQ can never show below FinalCta, and the Footer is flush (verified at every step and at the page end).
- **Glass/darkglass.** New token `--sheet-bg`: canvas in light/dark, `rgba(240,231,218,.94)` in glass, `rgba(11,12,15,.96)` in darkglass, and opaque under `prefers-reduced-transparency`.
  - The sheets use `glass:sheet-frost`: that fill plus `--glass-blur`. Nothing ghosts through.
  - The Footer continues FinalCta's surface on Home only: `html:has([data-sheet-footer]) #site-footer`.
- **Off on phones and under reduced motion.** It runs on md+ and motion-safe only. Phones and reduced motion get normal flow, static values (scale 1, scrim 0), and the sheet chrome stays.
- UseCases hands its band surface to the sheet.
- FinalCta lost the 8b curtain (`--curtain`, `LAYER`/`CONTENT`/`SEAM`). Its mark still draws on `["start end","end end"]` as it rises, and keeps the 8b reduced-motion fix.
- **Verified:**
  - `pnpm check` passed.
  - A Playwright geometry probe at 1440 and 390, with `--reduce`, 3 FAQ items open, and an item opened mid-rise: all assertions pass.
  - Shots in all 4 themes at 1440×900 (both overlaps at about 30% and 65%, plus FinalCta → Footer) and 390×844, plus `--reduce`.
  - The hover check (26 buttons) and `check-showcase.mjs` (10/10) both pass.

**⚠ Found in 9a. ✅ Resolved in Phase 10 (`1c4d9d2`), owner approved:** Tailwind's CSS optimizer collapses `backdrop-filter` + `-webkit-backdrop-filter` with `var()` values into **only the last one**. Chrome ignores the prefixed one, so **every existing `glass`, `glass-sm` and `surface-sheet` surface renders without blur in Chrome** (computed `backdrop-filter: none`).
- New code declares `-webkit-backdrop-filter` first, then `backdrop-filter`, and both are emitted (checked in the prod build).
- Fixing the three old utilities the same way turns blur on site-wide in Chrome. The owner approved it, and Phase 10c did it.

**9b:**
- `CLAUDE.MD` design rule 3 now records the stationary-CTA decision. (Git tracks the file as `CLAUDE.MD` with an uppercase extension, so stage it by that name.)
- `scripts/dev/ready.mjs` → `gotoReady()` waits for `load`, fonts and eager images, capped at 8s. It's used by `shots.mjs` and `check-showcase.mjs` instead of `networkidle`.

**✅ Phase 8: two focused UI/motion updates (2026-12-14).** Each is its own commit (branch `landing-trucking-redesign`, on top of `3d2cb30`), so each can be reverted alone with `git revert <hash>`. The plan is archived at `C:\Users\Andrija\.claude\plans\buzzing-whistling-quiche.md`.

| Piece | Commit | Message |
|---|---|---|
| 8a · Get Started Free never moves on hover | `15b3a3d` | `style(ui): remove hover movement on Get Started Free buttons` |
| 8b · FAQ → FinalCta curtain reveal (Sections 9 → 10) | `62bd00b` | `feat(home): add upward curtain-reveal scroll transition for FinalCta` |

**8a · Stationary CTAs:**
- Every "Get Started Free" button was unwrapped from `<Magnetic>`:
  - navbar, Home hero and FinalCta;
  - `PageHero`, `CtaBanner`, `/platform`, `/security-integrations`, `/why-avanti-hub`;
  - the `/get-started` submit, hidden `/pricing` and `/playground`.
- Unchanged: the gradient, sheen sweep, `hover:brightness-106` / `shadow-brand`, arrow-through and the `active:scale-[0.97]` click press, which the owner chose to keep.
- `<Magnetic>` and `springs.magnetic` remain only on the /contact **Send Message** submit.
- Verified with a Playwright hover check: 26 primary buttons on 7 routes keep a 0.00px box on hover, and the arrow and sheen still animate.

**8b · Curtain reveal** (`final-cta.tsx` only; `home-faq.tsx` untouched). **Superseded in Phase 9:** the owner found it read as squished, so it was replaced by the stacking sheet. Its reduced-motion mark fix is kept.
- One `useScroll` progress `p` (`["start end", "end end"]`) writes `--curtain = 1 − p` on the section, using the same imperative pattern as the hero. CSS maps it:
  - The inner layer lags the page: `translate3d(0, --curtain × −55%)` on md+ and `−40%` on mobile. The section's `overflow-hidden` clips it at the FAQ seam, so it **never shows through the translucent glass `bg-band`**. The layer's bottom stays at or below the viewport bottom, so no gap opens.
  - The content scales 0.95 → 1. This is kept off the layer, because the backdrop's `mask-edges` box would otherwise cut the ring strokes at the sides.
  - The seam gets a `bg-line` hairline plus a `from-shadow-strong` cast shadow, with opacity `--curtain`, so it fades out as the section lands.
- The mark's draw, fill and rings run on the same `p`, so the outline finishes as the curtain settles.
- Every rule reads `var(--curtain,0)`, so SSR, no-JS and reduced motion get the settled, static layout (the server HTML has no inline `--curtain`).
- The section's layout box is unchanged, so the Footer hand-off is identical.
- **Fixed in passing:** under reduced motion, the mark outline was invisible (a stale SSR `stroke-dasharray: 0 1`) and the rings stayed at `scale(0.92)`.
  - Cause: `style={reduce ? undefined : …}` dropped the motion value without clearing what hydration had set.
  - Fix: static end values (`drawn = useMotionValue(1)`, `scale: 1`). csstype types CSS `pathLength` as a string, so use a constant MotionValue, not a number.
- Verified:
  - `pnpm check` passed.
  - A probe at p = 0…1.2 (1440 and 390) checked: seam = FAQ bottom, layer bottom ≥ viewport bottom, identity transforms once settled, and `--curtain` unset under `--reduce`.
  - Shots in all 4 themes at 1440×900 (p ≈ 0.15 / 0.45 / 0.7 / settled plus Footer) and 390×844, plus `--reduce`.

**✅ Phase 7: three focused Home/layout fixes (2026-12-14).** Each is its own commit (branch `landing-trucking-redesign`, on top of `0706d7c`), so each can be reverted alone with `git revert <hash>`. The plan is archived at the same plan file as Phase 6 (overwritten).

| Piece | Commit | Message |
|---|---|---|
| 7a · Benefits (Section 4) → typographic, no art | `8ab5062` | `refactor(home): typographic Benefits section without diagrams` |
| 7b · Showcase (Section 5) auto-advance never stalls | `536f7d7` | `fix(home): prevent Showcase tab progress loader from stalling` |
| 7c · No gap / seam above the Footer | `d750bd0` | `fix(layout): remove unwanted top gap above Footer` |

**7a · Benefits** (`benefits.tsx`, `benefits.items[].stat` in `content/home.ts`):
- The 4 diagram cards became editorial stat cards on the same contrast sheet. Each card has:
  - a two-tone DM Sans stat (`text-headline-xl`): `0 timers` / `1 click` / `1 map` / `~10 min`, with the value in `text-fg`, the unit in `text-fg-muted`, and an sr-only `label`;
  - a 20px bespoke stroke icon (`TimerOffIcon` / `ClickIcon` / `ManagerIcon` / `StopwatchIcon`) in a 40px hairline ring;
  - a hairline that a `bg-brand` line sweeps across on hover;
  - the title and one line of copy.
- Hover: the card lifts (`motion-safe`), gets `shadow-elevated` and a stronger border, and the icon tints `brand-ink`.
- No index numbers or eyebrows (Home rule).
- `art/benefit-art.tsx` was deleted, along with the `iso.ts` helpers only it used (`arc`, `elbow`).

**7b · Showcase root causes** (reproduced, then fixed; `showcase.tsx`):
1. `onFocus` paused on every focusin. A mouse click focuses the tab button, and the browser re-fires focus on it when the window or browser tab regains focus. With the pointer outside, nothing cleared the hold, so the tabs froze indefinitely.
2. Advancing hung off the CSS `animationend` of a bar inside a `max-lg:hidden` (`display:none`) track. Below 1024px it never ran, and crossing lg mid-cycle dropped it.
3. Re-clicking the active tab didn't restart the bar.

Now one JS timer on the motion frameloop drives the same bar (`scaleX` motion value):
- It runs only when lg+ && no reduced motion && in view && not hovered && no **keyboard** focus (`:focus-visible`).
- `pointerdown` clears keyboard mode, so a click never pauses it.
- Any tab click restarts the 6s dwell.
- Auto-advance is intentionally lg+ only (that's where the bar is visible; the mobile description is `aria-live`).
- **Superseded in Phase 10 (10b).** It is now one rAF loop writing to a `barRef`, with no hover or off-screen pause.

Regression check: `BASE=… node scripts/dev/check-showcase.mjs` (10 scenarios). All 10 pass. Against the old code, the window-refocus freeze (scenario 4) fails.

**7c · Footer gap** (`footer.tsx`, `final-cta.tsx`):
- The footer's `mt-16` stacked 64px on top of every closing section's padding.
- FinalCta's 56rem glow was cut by `overflow-hidden` into a hard line right above the footer.
- Fix: the margin is gone. FinalCta goes from `py-32 md:py-48` to `py-28 md:py-40` (still symmetric), and its backdrop fades at the top and bottom (`mask-edges`).
- CTA → footer hairline: 256 → 160px on desktop and 192 → 112px on mobile.
- Inner pages keep 96–128px (64–96px on mobile) of their own padding above the hairline (`/platform`, `/contact`, `/solutions` and `/privacy` checked).

**✅ Phase 6: Home iteration, Sections 1 and 8 only (2026-12-14).** Sections 2–7, 9 and 10 and every inner route are untouched. The plan is archived at `C:\Users\Andrija\.claude\plans\pasted-content-id-3366-nastavi-od-floofy-micali.md`. Each piece is its own commit, so either one can be reverted on its own (hashes are under "Phase 6 commits" below).

**Phase 6 commits** (branch `landing-trucking-redesign`, on top of the v1 checkpoint `07b7090`). Undo one piece with `git revert <hash>`; the two are independent apart from `content/home.ts`, where each touches only its own export.

| Piece | Commit | Message |
|---|---|---|
| 6a · Video scroll-story hero | `3490dee` | `feat(home): xpate-style masked video scroll hero` |
| 6b · 7-quote testimonials carousel | `ca091d7` | `feat(home): expandable 7-quote testimonials carousel` |
| 6c · Hero pacing fix (exponential A zoom, 420vh / 280svh, retimed phases) | `fa5b41d` | `fix(home): exponential hero mask zoom and smoother Phase 1 pacing` |

**6c** fixes the first wheel notch (about 100px), which used to blow the A across the viewport and half-fade the headline. It only touches `hero.tsx` (see the 6a story below for the new timings).
- Verified at 1440×900: at 120px the A is about 1.45× with the copy intact, at 300px about 2.5×, at 550px about 5×, and at 900px it has cleared into the reel. Mobile at 390 grows just as gradually.
- rAF p95 is 16.9ms. Thresholds were re-checked: words, reel playback, inert CTAs, and the navbar flip at the end.

**6a · Hero → Xpate-style masked video scroll story** (`src/components/home/hero/hero.tsx`):
- **Media:** `public/images/media/` (`hero`, `b-street`, `b-trails`, `b-city`, `b-towers`, each `.mp4` + `.jpg` poster, about 700 KB in total). The paths live in `hero.media` in `src/content/home.ts`. (The brief said `public/media/`; the files were actually delivered to `public/images/media/` and are used from there.)
- **Story:** the section is 420vh on desktop and 280svh on mobile, with a sticky `h-lvh` stage (retimed in 6c, see above). Progress p runs 0 → 1, and the timeline lives in the `T` constant:
  1. **Phase 1.** The Avanti "A" (a data-URI SVG mask built from `MARK_UPPER` / `MARK_LOWER`, with no fill, so it carries no color literal) masks `hero.mp4`. On top sit the H1 "Keep your fleet *moving.*" (accent in `text-brand-ink`), the subline, `Get Started Free` and `Book a demo`, and a scroll cue. The copy holds at full opacity over p 0–.04, then fades and scales from 1 to 1.08 over p .04–.20.
  2. **Phase 2.** The A zooms **exponentially** over p 0–.34. The handler's `maskSize()` writes `--ms = base · ratio^t`, where base is 520px (300px on mobile) and ratio = 7·max(vw, vh)/base, clamped to 16–20. That gives about 1.5× at t .15, about 3× at t .4, and the mark races past the viewport near t .8–1. There's no CSS transition on the mask.
     - The dark cover lifts over p .20–.32 and the masked clip fades over p .26–.35, revealing the reel. Phase 2 copy fades in over p .32–.38.
     - The swapping word goes *Connect / Control / Protect / Track* + "your trucking office.", spread evenly over p .34–.84 (`T.words` → `WORD_AT` .465 / .59 / .715). The same index drives the clip crossfade and the right-side dots.
     - A glass pill reads "One hub. One login."
  3. **Phase 3.** Over p .84–1, `clip-path` insets the frame into a rounded sheet aligned with the container gutter, with a slight desaturation. Since Phase 10 there is no edge hairline or ring. The real canvas or ambient backdrop shows around it, then Section 2 follows.
- **Performance:** one `useMotionValueEvent` writes every style straight to refs, so there are no React renders per frame. State changes only when a threshold is crossed (word, video playback, navbar tone). Only the visible clip plays; everything pauses off-screen. There is no `autoPlay` attribute: playback starts after hydration, and posters show before that.
  - Measured: rAF p50 16.7ms and p95 17.0ms during a wheel-scroll through the story at 1440px.
- **Reduced motion:** a single static viewport (`motion-safe:` gates the story heights) with the poster in the A, the CTAs and the pill. No scroll handler runs.
- **Navbar over the dark stage:** a new `[data-surface="hero"]` scope in `theme.css` covers all four palettes (smoked glass, light ink, accent ink and the light logo tile in Light).
  - The same blocks also match `[data-theme]:has([data-nav-over="true"]) [data-nav-bar]:not([data-menu-open="true"])`, so the bar reads light-on-dark over the hero from first paint (the attribute is in the server HTML).
  - It flips back once the Phase 3 inset clears the bar. With the mobile menu open, the bar keeps the theme look.
  - `navbar.tsx` only gained the `data-nav-bar` and `data-menu-open` attributes. Inner routes can never match.
- **Removed:** `hero/hub-scene.tsx` (only the old hero imported it), the `home-hero-hub` MediaSlot entry, the hero-only `drive` keyframes and the hero `proof`, `sceneCaption` and `signedIn` copy. `sso-hub.tsx` keeps its own diagram, which is now unique on the page.
- **Verified:**
  - `pnpm check` passed (16 static entries).
  - Shots in 4 themes at 1440×900 and 390×844, at p ≈ 0, .12, .30, .62 and .95, plus the hand-off into Section 2.
  - `--reduce` and `--first-paint` runs (✓ in all 4 themes).
  - A Playwright story test: navbar ink is light over the hero and reverts at p ≈ .93; word, dots and clip stay in sync; one clip plays at a time; CTAs are `inert` after Phase 1; clean console.
  - The mobile-menu tone, and a `/platform` regression check.

**6b · Testimonials → 7-quote scroll-snap carousel** (`src/components/home/testimonials.tsx`):
- **Content:** `testimonials` in `src/content/home.ts` now has 7 **sample** quotes, one per desk: IT Admin, Dispatch Manager, Safety Manager, Fleet Owner, Night Dispatch Lead, Accounting Manager and Maintenance Coordinator. They mention verified capabilities only. The muted line now reads "Every desk, one login." The sample note stays. Add or remove quotes in `items`; the dots and labels follow automatically.
- **Layout:** a split heading with ←/→ round buttons, disabled at the ends. Below it, a native scroll-snap track:
  - lg shows `(100%−2gap)/3.25` per card, i.e. 3 cards plus a subtle peek;
  - md shows `/2.2`, i.e. 2 cards plus a peek;
  - phones show 84%, i.e. 1 card plus a peek.
  - `mask-edges` fades the peek. A left fade appears only at the end stop.
  - Dots = reachable snap stops (5, 6 and 7 at 1440, 900 and 390px).
  - **No autoplay.**
- **Input:** buttons, dots, and ←/→/Home/End on the focused track. Native touch swipe. Trackpad horizontal gestures bypass Lenis via `data-lenis-prevent-horizontal` (Lenis classifies each gesture, so vertical wheel over the track still scrolls the page, smoothed). Scrolling is smooth, and instant under reduced motion.
- **Gotchas:**
  - Stops are measured with `getBoundingClientRect`, **not** `offsetLeft`: during the `Stagger` entrance each `<li>` has a transform and becomes the card's offsetParent, so `offsetLeft` reads 0.
  - Slides need `min-w-0`, or a long caption widens the flex basis.
  - New `@utility scrollbar-none` in `globals.css`.
- **Verified:**
  - `pnpm check` passed.
  - Shots in 4 themes at 1440 plus 900 and 390, and `--reduce`.
  - A Playwright test at 3 widths: arrows ±1 stop and disabled at the ends; End/Home/←/→ on the track; dot click; dot counts 5/6/7; clean console.
  - The Lenis bypass is confirmed: horizontal wheel events are not prevented, and a phased 320px gesture snaps to the next card.
  - (Headless synthetic *touch* gestures don't scroll anything, not even the page, so do one real-phone swipe check before launch.)

**✅ Phase 5: Home (`/`) trucking redesign, done (2026-12-14).**

New positioning: the SSO, access, work-visibility and security platform for US trucking offices (Dispatch, Night Dispatch, Safety, Maintenance, Accounting and IT on ELD, TMS and load-board tools). **Only `/` changed.** Inner routes are untouched until the separate redesign meeting.

- **Design source:** `_design-ref/designer-bb.html` (structure) and `designer-xpate.html` (hero/SSO story). These are *directional storyboards only*: never copy their layout, corner ticks, square tags or cubes. The approved plan is archived at `C:\Users\Andrija\.claude\plans\pasted-content-id-3366-nastavi-od-floofy-micali.md`.
- **Copy:** all Home copy lives in `src/content/home.ts`. It comes from the owner's brief and the refs, **not** from `AVANTI_HUB_SPEC.md`. `finalCta` there is kept verbatim because `/platform` and `_pricing` still import it.
- **Section order:** `src/app/page.tsx`, with trucking metadata. Files are in `src/components/home/`:

  | # | Section | File | Surface |
  |---|---|---|---|
  | 1 | Hero, "the hub in orbit" | `hero/hero.tsx`, `hero/hub-scene.tsx` | canvas |
  | 2 | Problem (3 cards) | `problem.tsx`, `art/problem-art.tsx` | canvas |
  | 3 | One platform / SSO hub (5 USPs drive the diagram) | `sso-hub.tsx`, `art/hub-diagram.tsx` | band |
  | 4 | Benefits (2×2, typographic stat cards since Phase 7) | `benefits.tsx` | contrast sheet |
  | 5 | Product glimpse: **the only screenshots** | `showcase.tsx` | stage sheet |
  | 6 | Apps grid (Google Workspace + 17 logos + your own apps); pins under Use cases since Phase 9 | `apps-grid.tsx` | canvas |
  | 7 | Use cases (4 roles) + "Coming soon" ecosystem; a stacking sheet since Phase 9 | `use-cases.tsx`, `art/ecosystem-art.tsx` | band (owned by the sheet) |
  | 8 | Testimonials (**sample**, with a visible note) | `testimonials.tsx` | canvas |
  | 9 | FAQ (reuses `pricing/faq-accordion.tsx`); pins under the Final CTA since Phase 9 | `home-faq.tsx` | band |
  | 10 | Final CTA, a stacking sheet that runs into the Footer since Phase 9 (the mark strokes in as it rises) | `final-cta.tsx` | canvas (owned by the sheet) |

  Shared by the sections: `home-heading.tsx`, the two-tone headline (`title` in fg, `muted` continuation in fg-muted, DM Sans 500, no eyebrows or serif) and `in-view.tsx` (`InView` / `useInViewAttr`).
- **Deleted:** the old Home components (Convergence, One Employee, Department switcher, Industries, Pillars bento, etc.); recover them from git if needed. `components/previews/*` are now unused but kept.
- **Verified:**
  - `pnpm check` passed: 14 static routes.
  - Screenshots in 4 themes at 1440×900 and 390×844, plus `--reduce` and `--first-paint` (✓ in all 4).
  - Playwright interaction test: USP rows light the diagram and swap the caption; tabs work with arrows, Home and End; tabs auto-advance every 6s and pause on focus/hover; FAQ toggles; the theme and glass toggles cycle all 4 states; no console errors.
  - Regression shots of `/platform` and `/security-integrations` are unchanged.

**Open items from Phase 5 (owner):**
- **Testimonials are placeholders** (7 since Phase 6). Replace `testimonials.items` in `src/content/home.ts` with real quotes, then remove the "sample" note.
- **Low-resolution logos**, to replace with hi-res PNG or SVG in `public/images/brands/`: `gusto.com.png`, `omnitracs.com.png`, `ringcentral.com.png`, `salesforce.com.png` (32px), `slack.com.png` (35px), `fleetio.com.png` (50px).
- The showcase JPGs are dark-mode captures, so they sit on a dark "stage" sheet in every theme. Light captures are optional.
- The SSO diagram is code-built. A designer render can replace it by setting `src` for `home-sso-hub` in `src/config/media-slots.ts`. (The Phase 5 hero diagram was replaced by the Phase 6 video story.)

**✅ Post-Phase-4 fixes (owner request), done:**
- **Dark (Glass OFF) accent is now blue**, the same as Dark glass (app v7.8): brand, tint, ink, glow, gradient button (`#8db1ff → #5e8bef`), accent border, focus ring and mesh glows in the `[data-theme="dark"]` block of `theme.css`. Logo tile stays white in Dark; D1 shift pill stays orange (as in the app).
- **Follow-nav (`/platform`, `/solutions`) works mid-scroll.** Causes found and fixed:
  1. The fixed navbar `<header>` kept its transparent box (z-50) while the bar was tucked away, right where `.follow-nav` slides in, so clicks while scrolling down hit the header. The header is now `pointer-events-none`; the bar and the mobile menu are `pointer-events-auto`.
  2. Lenis lets any wheel event retarget a programmatic scroll, so the next wheel notch or trackpad-momentum event cancelled the jump halfway. `src/lib/scroll-jump.ts` swallows that wheel gesture during the jump and until it pauses (Lenis `virtualScroll` option in `smooth-scroll.tsx`).
  3. Lenis' `anchors` click handler (on window) started a second, competing scroll. SubNav now stops propagation.
  4. The landing ignored `scroll-mt-36`: it was 240px from the top, below the spy line on short screens. Jumps now land on the section's `scroll-margin-top` (144px), like a native hash jump.
  5. The pill flickered through every section during a jump. It now holds the clicked item until landing, and the navbar holds its tucked state during a jump, so the bar doesn't move under the cursor.
- Verified with a Playwright click-while-wheeling test: desktop, 390px touch and reduced motion, on both pages. Navbar, theme toggle and mobile menu clicks re-checked. `pnpm check` passed.
- **Home Industries marquee:** a hovered card's top was cut off, because each row clipped with `overflow-hidden` + `fade-x` exactly at the card edges. Now both rows share one clip/fade wrapper with `py-8`, offset by margins so the spacing is unchanged. Rows no longer clip on their own. Pattern for any clipped row with hover lift: pad the clip region, don't clip at the card edge.
- **Legal pages `/privacy` + `/terms` built** from the owner's text: verbatim, "Managemant Hub" → "Avanti Hub", typographic quotes.
  - Copy: `src/content/legal.ts`, including `legalContact`, shared by both pages.
  - Layout: `components/legal/legal-document.tsx`. One `glass` document sheet: header with title and date, sticky TOC (desktop), numbered sections, contact panel, serif closing line, and an "Also read" link to the other document.
  - TOC: `components/legal/legal-toc.tsx`. When it is taller than its space it scrolls on its own: the wheel scrolls the list (`data-lenis-prevent`, only while overflowing), and the list keeps the active item in view.
  - Spy and jump logic is now the shared hook `src/hooks/use-section-nav.ts`, used by `SubNav` and the TOC. The TOC passes `maxSpyLine: 220`, because its sections are short.
  - `noindex` removed; both pages are in `publicPages`, so they're in the sitemap. `RouteStub` deleted (no remaining uses).
  - Verified: 4 themes plus 390px; Playwright TOC test at 1366×657, 1440×900 and 1920×1080; SubNav regression on /platform and /solutions; `pnpm check` passed.

**✅ Phase 4 (app-alignment pass) is complete.** The site now follows the product prototype `avanti-hub-glass-v79b.html`:
- 4 appearance states: a Light/Dark switch plus an independent Glass switch.
- DM Sans and the real Avanti logo.
- The app's chart language and shift pills.
- US mock data.

Checks passed:
- `pnpm check`: typecheck, lint, colors (123 files) and static export (15 routes).
- Screenshots in all 4 themes at 1440×900 and 390×844, plus a `--reduce` run.
- `--first-paint` run: correct attributes and palette before JS loads, in all 4 states.

The plan is archived at `C:\Users\Andrija\.claude\plans\pasted-content-id-5987-nastavi-od-curried-pie.md`.

**Deliberate deviations from the prototype (approved):**
- The accent stays orange `#EF6327` in Light and Glass. Dark and Dark Glass are blue: Dark followed the app's v7.8 patch at the owner's request on 2026-12-03. The prototype also made Light blue; that one is still a deliberate deviation.
- `fg-muted` is tuned per mode to ≥4.5:1 contrast. The app's faintest ink is below WCAG AA.
- Marketing copy in `src/content/*` still says "public holidays", because copy stays verbatim from the spec. The mocks say "Company holiday" (US wording).

**Repair note:** `node_modules` was found half-empty at the start of Phase 4, and pnpm 11 refused to reinstall without a TTY. The fix was `pnpm install --frozen-lockfile --config.confirm-modules-purge=false`. Run checks *without* `-s` and read the exit code, because a silent failed deps check looks like a pass.

**Phases 1–3 build is complete.** All 8 spec routes are built, plus `/privacy`, `/terms` and 404.
- `pnpm check` passed: typecheck, lint, colors (118 files) and the static export (15 routes).
- Smoke test of `out/`: every route returns 200 and an unknown path returns 404.

**Last session also did:**
- Mobile (390px) and dark pass on all Phase 3 pages. Fixes:
  - adoption heatmap slot: base aspect is now 3/5;
  - narrow shift board: secondary blocks hidden;
  - narrow Report Center: trend hidden; wide: reach rows spread out;
  - IT preview: shows the RBAC matrix on mobile.
- `.follow-nav` added to the reduced-motion block.

**Open items for the owner (not blocking):**
- Prices in `src/config/pricing.ts` are placeholders (8 / 16, annual −20%).
- Forms are mock. Plug a real request into `useMockForm.handleSubmit` in `src/components/forms/use-mock-form.ts`.
- Set `NEXT_PUBLIC_SITE_URL` for production (canonical URLs, sitemap).
- Real screenshots go in `public/images/slots/<id>.png`. Then set `src` for that id in `src/config/media-slots.ts`.
- The empty root `index.html` could not be deleted (locked). It is safe to delete manually.
- No git commits have been made.

**If asked to continue:** typical follow-ups are copy or price edits, swapping real screenshots into MediaSlots, wiring forms to a backend (outside the current static scope; confirm with the user first), or deploying `out/`.

---

## Status

- [x] **Phase 6**: Home iteration. 6a: masked video scroll-story hero. 6b: 7-quote testimonials carousel.
- [x] **Phase 1**: scaffold, theme, MediaSlot, icons, Navbar, Footer, routes
- [x] **Phase 2**: Home (`/`), all 9 sections. `pnpm check` passed (typecheck, lint, colors, static build).
- [x] **Phase 3**: remaining pages. `pnpm check` passed.
  - [x] **Shared blocks:**
    - `sections/page-hero.tsx`
    - `sections/sub-nav.tsx` (sticky scroll-spy, `.follow-nav`)
    - `sections/feature-module.tsx`
    - `sections/cta-banner.tsx`
  - [x] **`/platform`:** 6 modules + onboarding stepper. Desktop reviewed. Demos:
    - `demos/org-chart/org-workspace.tsx`
    - `demos/sso-beam/sso-beam.tsx` (Signature #4, variants `flow` | `architecture`)
    - `demos/adoption/adoption-matrix.tsx`
    - `demos/workforce/shift-board.tsx`
    - `demos/audit/audit-feed.tsx`
    - `demos/reports/report-center.tsx`
    - `platform/onboarding-stepper.tsx`
  - [x] **`/solutions`:** desktop reviewed.
    - 4 deep-dives in `solutions/department-deep-dive.tsx`, reusing the department previews
    - `solutions/industry-explorer.tsx` (13 sectors, filterable)
    - CtaBanner
  - [x] **`/why-avanti-hub`:** desktop reviewed.
    - `why/systems-collapse.tsx` + `why/collapse-mock.tsx` (Signature #5, pinned 300vh)
    - `why/why-sections.tsx`: positioning cards, matrix + disclaimer, checklist + CTA
  - [x] **`/security-integrations`:** desktop reviewed.
    - content in `src/content/security.ts`
    - `security/security-visuals.tsx`: PillarVisual, ProtocolPreview, IntegrationsOrbit
    - hero uses SsoBeam `architecture`; AuditFeed
  - [x] **`/pricing`:** desktop + mobile + dark reviewed. **Currently hidden:** code moved to `src/app/_pricing/` (private folder, not routed) and unlinked from nav, footer, sitemap and CTAs. Re-enable steps are in that page's header comment.
    - `src/config/pricing.ts` holds all numbers (placeholders: starter 8, growth 16, annual −20%)
    - `src/content/pricing.ts`
    - `pricing/pricing-plans.tsx`, `pricing/savings-strip.tsx`, `pricing/faq-accordion.tsx`
  - [x] **`/get-started` (formerly `/start-trial`) + `/contact`:** split layout, client validation, animated mock success, no backend.
    - content: `src/content/forms.ts`
    - components: `forms/form-split-layout.tsx`, `forms/layout-slots.ts`, `forms/fields.tsx`, `forms/use-mock-form.ts`, `forms/get-started-form.tsx`, `forms/contact-experience.tsx`
    - the mock submit lives in `useMockForm.handleSubmit`; swap it for a real request there
  - [x] Mobile (390px) + dark-mode pass on `/platform`, `/solutions`, `/why-avanti-hub`, `/security-integrations`
  - [x] Final `pnpm check` + static smoke test + final report to the user
- [x] **Phase 4: app-alignment pass.** The source is the product prototype `avanti-hub-glass-v79b.html` (repo root). Read only its CSS token blocks; the file is 1.4 MB.
  - [x] 4.1 Theme foundation:
    - 4 palettes in `theme.css` (`light`, `dark`, plus `[data-glass="on"]` combos for glass and darkglass)
    - `data-glass` attribute and the `avanti-glass` key in the script/provider
    - `glass:` variant, GlassToggle, AmbientBackdrop
    - DM Sans, AvantiLogo
  - [x] 4.2 Surfaces: gradient primary button, MediaSlot sheen, glass-safe hairline grids
  - [x] 4.3 Demo/chart polish: ShiftPill, TickMeter, `bg-hatch`, dashed planned outlines. Files:
    - hero dashboard, shift board, workforce preview
    - department previews (Ops Gantt: hatched early clock-in, dashed plan, solid worked, V)
    - Report Center (neutral columns, dashed targets, brand lead/hover, tick reach)
    - reports preview (dashed target line, `data-track` donut)
    - adoption bars, apps preview (dashed access, hatched low adoption)
    - pipeline and single-record mocks (D1 pill)
    - breaking-point planner sketch
  - [x] 4.4 US names + locale:
    - the cast and `company` live in `mock/demo-data.ts`
    - 12h clock via `lib/time.ts`
    - Juneteenth (Jun 19) and Labor Day (Sep 7)
    - "Vacation" and "Company holiday"
    - `<html lang="en-US">`
  - [x] 4.5 `shots.mjs` gets the 4 themes, `--theme all` and `--first-paint`. `pnpm check` passed. Screenshots taken in 4 themes × desktop/390. Docs updated.
- [x] **Phase 5: Home (`/`) trucking redesign.** Replaces the Phase 2 Home; see "WHERE I STOPPED" for files and checks.
  - [x] Tokens and surfaces: `--bg-band`, `--illo-*`, `--logo-tile`, and the `[data-surface="contrast"|"stage"]` scopes
  - [x] The "Plates & Orbits" art system (`components/home/art/`)
  - [x] 10 sections, the MediaSlot `frame="bare"` and the slot registry
  - [x] `pnpm check`, 4 themes × 1440/390, reduce, first paint, interaction test, inner-page regression
  - [ ] Owner: real testimonials, hi-res logos (see open items)

---

## Files to read before continuing

Read only the row for the step you are on, plus the "Always" row.

| Step | Read these first |
|---|---|
| **Always** | `BUILD_PROGRESS.md`, `CLAUDE.md`, `src/styles/theme.css` (token names: `bg-page`, `bg-elevated`, `glass`, `text-fg`/`fg-2`/`fg-muted`, `border-line`, `bg-brand`, `bg-brand-tint`, `shadow-glow`, `shadow-brand`, `shadow-elevated`), `src/lib/motion.ts` (springs and easings) |
| Mobile + dark pass | The page file `src/app/<route>/page.tsx` and the components it imports. **Platform:** `src/components/demos/*`, `src/components/platform/onboarding-stepper.tsx`, `src/components/sections/feature-module.tsx`. **Solutions:** `src/components/solutions/*`, `src/components/previews/department-previews.tsx`. **Why:** `src/components/why/*`. **Security:** `src/components/security/security-visuals.tsx`, `src/components/demos/sso-beam/sso-beam.tsx`. Use the screenshot tool below with `--w 390 --h 844` and `--theme dark`. |
| Forms (if revisiting) | `src/components/forms/*`, `src/content/forms.ts` |
| Final `pnpm check` | `package.json` scripts, `scripts/check-colors.mjs` (color guard), `next.config.ts` (static export) |

---

## Conventions to keep

- **Copy:** verbatim from `AVANTI_HUB_SPEC.md`, stored in `src/content/<page>.ts`. **Exception: Home.** Its copy comes from the Dec 2026 trucking brief and lives in `src/content/home.ts`.
- **Showcases:** every one is wrapped in `<MediaSlot>`, registered in `src/config/media-slots.ts` (all Phase 3 slot ids are already registered), with a comment giving the screenshot path.
  - A fixed `aspectRatio` + a mockup that reflows with width = overflow at some widths, empty space at others. For dense dashboards wrap the fallback in `<ScaledCanvas sizes>` (`src/components/media/scaled-canvas.tsx`) with `aspectRatio={canvasAspect(sizes)}`: one fixed artboard per breakpoint, scaled like a screenshot (used by the hero). For list-like previews whose height is constant, use a phone height instead (`max-sm:aspect-auto max-sm:h-…`), never `min-h` + aspect-ratio inside grid/flex (it widens the column).
- **Colors:** only from theme tokens; `pnpm check:colors` enforces this. For a highlighted glow use `shadow-glow`. `shadow-brand-glow` only sets a shadow *color*, so it does nothing on its own.
- **Server vs client:** server components import named client components, never index objects exported from client modules.
- **Brand guardrails:**
  - only verified capabilities;
  - no third-party logos or compliance badges. **Exception:** the Home apps grid shows only the owner-supplied logos in `public/images/brands/`, as example apps that "connect through SSO" (never "partners"), with the trademark disclaimer. This is recorded in CLAUDE.md.
  - activity tracking framed as automatic visibility, never surveillance;
  - no unverified absolute claims about competitors.
- **Primary CTA everywhere:** "Get Started Free", linking to `/get-started`. Never say "trial"; frame it as creating a free workspace.
  - **It never moves on hover** (owner decision, Phase 8): no `<Magnetic>`, no hover translate or scale. The hover feedback is the sheen, brightness/glow and arrow only. CLAUDE.MD records this too (since Phase 9).

### Appearance system (Phase 4)

**Attributes on `<html>`:**
- `data-theme="light|dark"`, storage key `avanti-theme`.
- `data-glass="on|off"`, storage key `avanti-glass`.
- **First visit default is flat Dark, Glass OFF** since Phase 11 (`DEFAULT_THEME` / `DEFAULT_GLASS` in `src/lib/theme.ts`).
  - It ignores the OS light/dark preference.
  - `<html>` is rendered with these defaults, so no-JS visitors get them too.
  - Once the user flips either switch, the stored choice wins.
  - History, all at the owner's request:
    - the original default was Glass OFF plus the OS theme;
    - after Phase 4 it became darkglass;
    - since Phase 11 it is flat Dark.
- Both are set by the inline script in `theme/theme-script.tsx` (zero flash), and read and written through `useTheme()`:
  - `theme`, `glass`
  - `toggleTheme(origin?)`, `toggleGlass(origin?)`

**Palettes in `src/styles/theme.css`:**

| State | Selector |
|---|---|
| light | `:root,[data-theme="light"]` |
| dark | `[data-theme="dark"]` |
| glass | `[data-theme="light"][data-glass="on"]` |
| darkglass | `[data-theme="dark"][data-glass="on"]` |

- Every new token must go into all 4 blocks **and** the `@theme inline` map.

**Variants:**
- `dark:` (theme).
- `glass:` (Glass ON, either theme). Use it for glass-only layout changes, e.g. the hairline grids that become separate frosted tiles.

**Surfaces:**
- `glass` / `glass-sm` utilities read `--glass-blur`, which is `none` when Glass is OFF.
- **No bands in Glass** (Phase 11). `--bg-band` is transparent in glass and darkglass, because a flat translucent full-width surface over the room draws a hard seam at both edges. In Glass, separate sections with frosted cards or rounded sheets, never full-width translucent fills.
- ⚠ Any hand-written blur with a `var()` value must declare `-webkit-backdrop-filter` **first** and `backdrop-filter` **last**. The CSS optimizer keeps only the last of the pair, and Chrome ignores the prefixed one (Phase 10c).
- `sheen` adds the cursor highlight. Use the `usePointerVars()` hook.
- `bg-canvas` is painted on `<html>`, not `<body>`, so the fixed `AmbientBackdrop` (z −1) shows through.
- Primary buttons use `bg-linear-to-b from-btn-from to-btn-to shadow-brand`.
- For small accent text on tints, use `text-brand-ink`, not `text-brand`.

**Chart language (mirrors the app):**
- solid `bg-data-in` = actual / worked
- `bg-hatch` = outside shift or overtime
- `border-dashed border-data-plan` = planned or target
- brand = today, now or hovered
- track = `bg-data-track` / `stroke-data-track`
- primitives in `mock/mock-ui.tsx`:
  - `ShiftPill` (D1 day · D2 late · N night · V vacation · O off)
  - `shiftFillClass()`
  - `TickMeter` (segmented gauge)

**Sticky follow-nav and jumps:**
- For section navigation, use the `useSectionNav(ids, { maxSpyLine? })` hook from `src/hooks/use-section-nav.ts`; it's behind `SubNav` and the legal TOC. Don't write a new spy.
- Jumps land on the target's `scroll-margin-top`, so give every tracked section `scroll-mt-36`. Don't pass an offset.
- Any new programmatic "jump" that must survive a wheel gesture in progress calls `startScrollJump()` / `endScrollJump()` from `lib/scroll-jump.ts`.
- Fixed overlays above the page (like the navbar `<header>`) must be `pointer-events-none` shells with `pointer-events-auto` content. A transparent box still catches clicks.

### Home system (Phase 5)

**One-screenshot rule:** Home shows real app UI in exactly one place, the Showcase. Everywhere else it uses geometric illustrations. Don't add mockups or a second screenshot section.

**Benefits is deliberately art-free (Phase 7):** it's the calm typographic breather between the illustrated sections. Don't add diagrams or Plates & Orbits art back. The stats live in `benefits.items[].stat` (`value`, `unit`, optional `prefix`, sr `label`).

**Showcase timer (Phase 10):** one `requestAnimationFrame` loop. Progress lives in a ref and is written as `scaleX` onto the currently mounted bar through `barRef`.
- Never bind the bars to a shared MotionValue, and never use a CSS `animationend`.
- It pauses only for **keyboard** focus inside the tablist (`:focus-visible`), a hidden browser tab, or reduced motion. It does **not** pause for hover or off-screen. It only runs on lg+.
- Any tab click restarts at 0.
- After any change, re-run `scripts/dev/check-showcase.mjs`.

**Stacking sheets (Phase 9):** reuse `<StackingSheet>` for any further "next section rises over the last" moment. Don't hand-roll sticky.
- Never wrap it (or anything above it) in `overflow: hidden/auto`, which breaks sticky. Use `overflow-clip`.
- Never fade a pinned section with `opacity`. Use the scrim (backdrop-root reason in 9a).
- A rising sheet in the glass themes needs `glass:sheet-frost`. A translucent sheet ghosts the pinned section.
- In Glass, a sheet that does not run into the Footer also rounds, outlines and shadows its bottom, and its scrim stops 2.5rem short (Phase 11). Keep those two together.
- Retune it in `stacking-sheet.tsx` (scale and scrim ranges, the breakpoint) and with `--sheet-bg` in `theme.css`.

**Surface scopes** (`theme.css` §5b): put `data-surface="contrast"` or `data-surface="stage"` plus the `surface-sheet` utility on a large rounded sheet. The scope redefines the raw tokens for its subtree.
- contrast: a light sheet in every theme.
- stage: a dark sheet in every theme, so dark screenshots dissolve into it.
- ⚠ The `--color-*` aliases resolve once on `:root`, so a hand-written CSS value inside a scope must read the **raw** token (`var(--bg-glass)`, `var(--illo-glow)`), not `var(--color-glass)`. Tailwind utilities are fine, because `@theme inline` emits raw tokens. The `glass`, `surface-sheet` and `bg-dots` utilities were switched to raw tokens for this reason; the values are identical outside scopes.

**"Plates & Orbits" art** (`components/home/art/`):
- `iso.ts`: 30° isometric math.
  - `scene(ox, oy)` returns `p`, `m` and `at` (screen → plane).
  - `plate` is a rounded extruded pane whose side silhouette is one path, so glass themes get no alpha seams.
  - Also: `orbit`, `polar`, `line`, `lerp`, `pct` (`arc` and `elbow` were removed with the benefit art in Phase 7).
- `primitives.tsx`: `Plate`, `AppPlate`, `Printed`, `Orbit`, `Link`, `Pulse`, `Glow`, `Glyph`, `GlyphIcon` (`redraw` on hover) and `AvantiMark`. Colors come only from the `--illo-*` and brand tokens.
- `art-frame.tsx`: `ArtFrame` (an SVG plus HTML overlays in the same coordinates) and `ArtPill`.
- Storytelling: the problem scenes never use the brand color; the solution scenes do.
- Entrances are CSS: `anim-draw`, `anim-pop`, `anim-fade`, `anim-lift`, plus the one-shot `anim-draw-erase`, `anim-out` and `anim-slide`. They wait for the in-view gate (`InView` sets `data-inview`) and show their end state under reduced motion.

**Hero story (Phase 6):** `hero/hero.tsx` + the `[data-surface="hero"]` scope in `theme.css`.
- To retime the story, edit the `T` timeline at the top of the file. `WORD_AT` is derived from `T.words`, and the zoom curve is `maskSize()`. Copy and media paths live in `hero` in `content/home.ts`.
- ⚠ Keep the mask zoom exponential. A linear or ease-out size makes the A explode across the viewport on the first wheel notch.
- Any new element over the dark stage should read tokens (`text-fg`, `glass`…), never fixed colors, so it stays right in all four states.
- ⚠ The tall story heights are `motion-safe:` on purpose. A `motion-reduce:` reset loses to `md:` breakpoint utilities in the generated CSS order.

**Logo:** `icons/avanti-logo.tsx`. `variant="tile"` uses the `--lg-t*` / `--lg-m*` tokens; `variant="mark"`, `tone="current"`. The Phase-1 emblem was removed.

**Mock data (US):**
- Always import people from `mock/demo-data.ts`. Helpers:
  - `shortName()` → "Marcus V."
  - `initialLast()` → "M. Vance"
  - `firstName()`
  - `workEmail()` → `h.patel@northstarfreight.com`
- Company and site names: `company` (Northstar Freight, Chicago HQ, CT); sites Joliet DC, Dallas Hub, Fleet · Midwest.
- Times always go through `lib/time.ts`: `clock12`, `clock12s`, `hour12`, `hourTick`, `hourRange`. These are deterministic, with no `Intl`.
- Initials must stay unique, because they are used as React keys.

## Verification tooling

- **Dev server:** `pnpm exec next dev --port 3124` (run it in the background). If Next reports "Another next dev server is already running" (for example the owner's own on :3000), don't kill it; point the tools at it with `BASE=http://localhost:3000`.
- **Screenshots:** `node scripts/dev/shots.mjs <path> <prefix> "<selector>@<offsetPx>" ... [--theme light|dark|glass|darkglass|all] [--w 390 --h 844] [--wait ms] [--reduce] [--first-paint]`.
  - `--theme all` loops the 4 states and names files `<prefix>-<theme>-…`.
  - `--first-paint` blocks the JS bundles to capture the pre-hydration paint, and prints the `<html>` attributes (✓/✖).
  - MediaSlots can be targeted with `"[data-media-slot=<id>]@<offset>"`.
  - Output goes to `.shots/` (git-ignored). Console errors are printed at the end.
  - Pages load through `gotoReady()` (`scripts/dev/ready.mjs`: `load`, then fonts and eager images, capped at 8s). Never use `networkidle`: `/` streams large videos and never goes idle.
  - It uses `playwright-core` (a devDependency) plus local Chrome.
- **Showcase auto-advance regression:** `BASE=http://localhost:3000 node scripts/dev/check-showcase.mjs`. It runs 15 Playwright scenarios and exits 1 on any failure. It takes about 3.5 minutes. The scenarios:
  - idle soak;
  - click, and re-click;
  - window refocus;
  - rapid hover;
  - a newly mounted bar growing >0.1 then >0.8 across consecutive auto and click switches;
  - pointer on the stage, wheel-scroll and off-screen keep advancing;
  - keyboard focus and a hidden tab pause;
  - resize, phone, reduced motion.
- **Typecheck only:** `pnpm -s typecheck`. **Full check:** `pnpm check`.
- **Windows:**
  - In Git Bash, run `export MSYS_NO_PATHCONV=1` first for the `node scripts/dev/*` tools. Don't run `pnpm` in that same shell, because it breaks the pnpm shim path.
  - **Never run `python`**: the Microsoft Store stub hangs.
  - pnpm uses symlinks, so resolve packages via `realpathSync` if needed.
