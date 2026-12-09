# Avanti Hub — Build Progress Checkpoint

> Resume point for any new session. Updated after every finished page, so work
> survives token or context exhaustion.

**Last updated:** 2026-12-03 · ✅ Phases 1–4 complete, plus the post-Phase-4 fixes (Dark accent blue, follow-nav) (`pnpm check` passed)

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

- **Copy:** verbatim from `AVANTI_HUB_SPEC.md`, stored in `src/content/<page>.ts`.
- **Showcases:** every one is wrapped in `<MediaSlot>`, registered in `src/config/media-slots.ts` (all Phase 3 slot ids are already registered), with a comment giving the screenshot path.
  - A fixed `aspectRatio` + a mockup that reflows with width = overflow at some widths, empty space at others. For dense dashboards wrap the fallback in `<ScaledCanvas sizes>` (`src/components/media/scaled-canvas.tsx`) with `aspectRatio={canvasAspect(sizes)}`: one fixed artboard per breakpoint, scaled like a screenshot (used by the hero). For list-like previews whose height is constant, use a phone height instead (`max-sm:aspect-auto max-sm:h-…`), never `min-h` + aspect-ratio inside grid/flex (it widens the column).
- **Colors:** only from theme tokens; `pnpm check:colors` enforces this. For a highlighted glow use `shadow-glow`. `shadow-brand-glow` only sets a shadow *color*, so it does nothing on its own.
- **Server vs client:** server components import named client components, never index objects exported from client modules.
- **Brand guardrails:**
  - only verified capabilities;
  - no third-party logos or compliance badges;
  - activity tracking framed as automatic visibility, never surveillance;
  - no unverified absolute claims about competitors.
- **Primary CTA everywhere:** "Get Started Free", linking to `/get-started`. Never say "trial"; frame it as creating a free workspace.

### Appearance system (Phase 4)

**Attributes on `<html>`:**
- `data-theme="light|dark"`, storage key `avanti-theme`.
- `data-glass="on|off"`, storage key `avanti-glass`.
- **First visit default is Dark + Glass ON (darkglass)** (`DEFAULT_THEME` / `DEFAULT_GLASS` in `src/lib/theme.ts`).
  - It ignores the OS light/dark preference.
  - `<html>` is rendered with these defaults, so no-JS visitors get them too.
  - Once the user flips either switch, the stored choice wins.
  - This changed after Phase 4 at the owner's request; the original default was Glass OFF plus the OS theme.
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

- **Dev server:** `pnpm exec next dev --port 3124` (run it in the background).
- **Screenshots:** `node scripts/dev/shots.mjs <path> <prefix> "<selector>@<offsetPx>" ... [--theme light|dark|glass|darkglass|all] [--w 390 --h 844] [--wait ms] [--reduce] [--first-paint]`.
  - `--theme all` loops the 4 states and names files `<prefix>-<theme>-…`.
  - `--first-paint` blocks the JS bundles to capture the pre-hydration paint, and prints the `<html>` attributes (✓/✖).
  - MediaSlots can be targeted with `"[data-media-slot=<id>]@<offset>"`.
  - Output goes to `.shots/` (git-ignored). Console errors are printed at the end.
  - It uses `playwright-core` (a devDependency) plus local Chrome.
- **Typecheck only:** `pnpm -s typecheck`. **Full check:** `pnpm check`.
- **Windows:**
  - In Git Bash, run `export MSYS_NO_PATHCONV=1` first.
  - **Never run `python`**: the Microsoft Store stub hangs.
  - pnpm uses symlinks, so resolve packages via `realpathSync` if needed.
