# Avanti Hub: build progress

> The resume point for any new session. Update it after every finished piece
> of work. The log of the previous (glass / scroll-story) design is in git
> history: `git log -- BUILD_PROGRESS.md` on `landing-trucking-redesign`.

**Last updated:** 2026-12-18 · Branch `simple` · ✅ "Simple & Clean" redesign
finished, plus the org map hero, app logo tiles and the explainer video (10
commits, `pnpm check` passing).

---

## ▶ How to resume

Paste this into a new session:

```
Continue the Avanti Hub site from BUILD_PROGRESS.md.
Read first: BUILD_PROGRESS.md, then CLAUDE.MD (project rules), then MEDIA_SLOTS.md
if the task touches images or video. Then pick the first open item below,
verify it (pnpm check + screenshots in Light and Dark), and update this file.
```

The short form works too: **"Nastavi od BUILD_PROGRESS.md"**.

---

## ⏸ Where things stand

A ground-up redesign in the spirit of apple.com:

- **Themes.** Light is the default and Dark is a toggle. Glass is gone.
- **Type and color.** Inter, with two neutral palettes and one blue accent.
- **Motion.** Only a calm fade-in. Lenis and motion were removed.
- **CTA.** One `Get Started` pill.
- **Product.** The copy is reframed around SSO and access for US trucking offices.

| # | Commit | What it does |
|---|---|---|
| 1 | `f33be64` | `feat(design): Apple-clean design system and site shell`: tokens, Inter, two themes, navbar, mobile menu, footer and logo. It also deletes all legacy pages and components, removes `lenis` and `motion`, and restyles the legal and 404 pages. |
| 2 | `93d166d` | `feat(home): five-section Home with media and video slots`: Hero, explainer video, 4 problem cards, connected apps and IdP, and the closing CTA "Keep it simple." It adds `MediaSlot`, `VideoSlot`, the slot registry and 4 minimal visuals. |
| 3 | `99af1c3` | `feat(pages): /features, /get-started and legal pages in the new style`: 4 alternating feature sections, the get-started form with a mock success state, and mobile menu focus fixes. Prettier formatting is folded in here. |
| 4 | `6e71741` | `docs: media slot guide, CLAUDE.md and build progress for the simple redesign`: `MEDIA_SLOTS.md`, a rewritten `CLAUDE.MD`, this file, and `scripts/dev/shots.mjs` updated for the two themes. |
| 5 | `f6edf93` | `fix(visuals): contain-fit slot visuals in 16:10 frames`. Visuals size off `min(3cqw, 4cqh)`, so the tall shift card no longer touches the edges of the Features slots. Home's 4:3 slots are unchanged. |
| 6 | `d7e7e8e` | `feat(apps): app registry and logo + name tiles`. `src/config/apps.ts` wires a logo path and a monogram for all 10 apps. `<AppIcon />` shows the logo on a light plate (both themes) once the file exists, or the monogram until then. The tiles are now plate + name with equal widths. |
| 7 | `69e4006` | `feat(home): org map hero visual with calm connector pulses`. The `home-hero` slot falls back to a simplified Avanti Hub org map: Midwest Freight, Operations → Dispatch / Safety / Accounting, people online, each team's app plates. `main`'s beam pulse is redone in CSS only and is off under reduced motion. It has three container tiers (phone / tablet / desktop). |
| 8 | `4370e52` | `docs: app logos, hero visual and build progress`. The logo file names go in `MEDIA_SLOTS.md`, the hero motion exception in `CLAUDE.MD`, and this file is updated. |
| 9 | `6972897` | `feat(home): explainer video and poster`. The owner's clip (`public/videos/avanti-hub-explainer.mp4`, 10.7s, 1080p, no audio) is wired into the `home-explainer` slot. Its poster is the clip's frame at 6.0s. Play swaps in the native `<video controls>`. |
| 10 | (this commit) | `feat(media): explainer video plays when scrolled into view`. A new `autoplay` slot flag. The explainer plays muted and once at 50% visibility, pauses fully out of view, and has a corner pause / play / replay button. A visitor's pause sticks. Under reduced motion it waits for a click. The exception is recorded in `CLAUDE.MD` rule 3. |

**Routes:** `/` · `/features` · `/get-started` · `/privacy` · `/terms` · 404.
The old `/platform`, `/solutions`, `/why-avanti-hub`, `/security-integrations`,
`/contact`, `/pricing` and `/playground` are deleted. They remain in git
history on `main` and `landing-trucking-redesign`.

## Open items (owner input needed)

- [ ] **Screenshots.** All 9 image slots are still placeholders or built-in
      visuals. The Home hero shows the org map visual until `src` is set. Drop
      in the files as described in `MEDIA_SLOTS.md` (two steps per slot). The
      explainer video and its poster are in place.
- [ ] **Browser icons.** `src/app/apple-icon.png` (180 × 180) and
      `src/app/favicon.ico` still show the old blue-gradient mark. Export new
      ones from the flat logo: a dark #1d1d1f tile with a white mark, matching
      `src/app/icon.svg`.
- [ ] **App logos.** 6 apps still show a monogram: AI ELD, Synergy,
      DrivePoser, Google Workspace, monday.com and Total IFTA. The paths are
      already wired, so just save each file in `public/images/brands/` under the
      name listed in `MEDIA_SLOTS.md` → App logos. Slack and RingCentral
      have logos, but small ones (35 px and 32 px): replace them with ≥ 128 px.
- [ ] **Microsoft 365 / Entra ID.** When it ships, add it to
      `src/config/apps.ts` and to the office apps in `src/content/home.ts`,
      take it out of "Coming next", and drop the note in
      `src/content/features.ts`.
- [ ] **Legal text.** `src/content/legal.ts` kept its existing wording. Have it
      reviewed before launch.

## Where things live

| What | File |
|---|---|
| Colors (Light + Dark) | `src/styles/theme.css` |
| Type scale, containers, reveal CSS | `src/styles/globals.css` |
| Theme default and storage key (`avanti-hub-theme`) | `src/lib/theme.ts` |
| Nav, footer links, CTA label, Sign in URL | `src/config/site.ts` |
| Image and video slots | `src/config/media-slots.ts` + `MEDIA_SLOTS.md` |
| Connected apps (names, logo paths, monograms) | `src/config/apps.ts` |
| Home hero org map visual and its motion | `src/components/visuals/org-map-visual.tsx`, `src/styles/globals.css` §3 |
| Home copy | `src/content/home.ts` |
| Features copy | `src/content/features.ts` |
| Get Started form copy and errors | `src/content/forms.ts` |
| Legal text | `src/content/legal.ts` |
| Home sections | `src/components/home/` |
| Feature section, closing CTA | `src/components/features/`, `src/components/sections/` |
| Slot visuals | `src/components/visuals/` |
| Shell | `src/components/layout/`, `src/components/theme/`, `src/components/ui/` |

## Verification tooling

- `pnpm check` runs typecheck, lint, the color guard and the static build, in
  that order. Run it before every report.
- `pnpm check:colors` fails on any color literal outside `src/styles/theme.css`
  (and `src/app/icon.svg`).
- `node scripts/dev/shots.mjs <path> <prefix> --full --theme all [--w 390 --h 844]`
  takes full-page Light and Dark screenshots into `.shots/`. It needs
  `pnpm dev` running on port 3000 and local Chrome.
  - `--first-paint --theme none` proves a first visit paints Light with no flash.
  - `--reduce` emulates reduced motion.
  - The hero pulse loops, so a plain screenshot may land between pulses. To
    check it mid-flight, pause the page's animations and seek them
    (`document.getAnimations()`, `currentTime` ≈ 2900 ms) before the shot.
  - In Git Bash, run `export MSYS_NO_PATHCONV=1` first.
