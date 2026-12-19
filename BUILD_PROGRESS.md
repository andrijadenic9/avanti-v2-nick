# Avanti Hub: build progress

> The resume point for any new session. Update it after every finished piece
> of work. The log of the previous (glass / scroll-story) design is in git
> history: `git log -- BUILD_PROGRESS.md` on `landing-trucking-redesign`.

**Last updated:** 2026-12-19 · Branch `simple` · ✅ "Simple & Clean" redesign
finished, plus the org map hero, app logo tiles, the explainer video and a
polish pass: Microsoft 365 in the Home apps lead, setup steps and FAQ on
/features, a contact email line on /get-started, and flat browser icons.
Latest: Home's four problems are apple.com-style promo tiles. Each has
centered copy and an image at the bottom. The images are the owner's
**temporary** files from `public/images/simple/`, two of them watermarked
(see Open items). The /features visuals stay on /features. The video frame
is a dark cinema screen. (27 commits, `pnpm check` passing.)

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
| 10 | `a8302cc` | `feat(media): explainer video plays when scrolled into view`. A new `autoplay` slot flag. The explainer plays muted and once at 50% visibility, pauses fully out of view, and has a corner pause / play / replay button. A visitor's pause sticks. Under reduced motion it waits for a click. The exception is recorded in `CLAUDE.MD` rule 3. |
| 11 | `5da139a` | `chore(media): add temporary explainer video preview` (owner): moves the `.gitkeep` up to `public/images/`. |
| 12 | `68422c9` | `feat(home): Microsoft 365 / Entra ID next to Google in the apps lead`. The "Works with the apps you already use." lead now reads "…Google Workspace today, with Microsoft 365 and Entra ID coming next." The full "Coming next" footnote stays. |
| 13 | `f78b6fb` | `feat(features): how setup works and common questions`. Two blocks before the closing CTA share one surface band (`#setup` + `#faq`), so /features still alternates canvas / surface all the way to the footer. The setup steps are an `<ol>` in the Home points style, with no numbers or icons. The FAQ is 4 native `<details>`, zero JS: the plus becomes a minus (opacity only) and the answer fades in (`globals.css` §4, off under reduced motion). |
| 14 | `61b0daf` | `feat(get-started): quiet email line under the form`. "Have a question first? Email us at info@avantihub.com." The address is now one constant, `contactEmail` in `src/config/site.ts`, and the legal pages' contact card reads from it too. |
| 15 | `be9802f` | `chore(icons): flat tile favicon and apple icon`. `favicon.ico` (16/32/48, PNG-in-ICO) and `apple-icon.png` (180, full-bleed, opaque) are generated from `src/app/icon.svg` by the new `scripts/dev/icons.mjs`. The blue-gradient mark is gone. |
| 16 | `4b39d92` | `fix(home): keep product names whole in the apps lead`. A word joiner in "sign-in" and no-break spaces in the product names. |
| 17 | `c9f52bc` | `docs: build progress for the polish pass`. |
| 18 | `bf8c6d1` | `docs: FAQ disclosure fade as a rule 3 motion exception`. |
| 19 | `2a14ff2` | `feat(home): compact problem cards with line icons`. Home's "Four problems" section no longer repeats the /features visuals. Each `bg-surface` card is icon, problem, answer and `Learn more ›` (`p-8 md:p-10`, equal height per row, link pinned to the bottom). The icons are thin accent line drawings (1.6 stroke, `src/components/home/problem-icon.tsx`): a key, a person with a minus, a shield with a check and a small org chart. The 4 `home-problem-*` slots are gone and `ImageSlot.ratio` is 16:10 only. Home is about 610 px shorter on desktop and 720 px on phones. |
| 20 | `638f77f` | `refactor(visuals): audit log visual only, drop the unused access table`. The users × apps table was only drawn on Home. `AccessVisual` becomes `AuditVisual` (`audit-visual.tsx`), so each visual maps to exactly one /features section: sign-in, deactivate, team, audit. |
| 21 | `f0d3632` | `feat(media): dark cinema frame for the video slot`. New `--cinema*` tokens (`theme.css` §3c): a charcoal `#1d1d1f` screen in Light, and true black with a white/14% hairline in Dark. There's a white round play button, the corner control is the inverse, and the click-to-play letterbox is dark too. The poster, autoplay-in-view and native-controls behavior are unchanged. `VideoSlot`'s unused `tone` prop is removed. |
| 22 | `d81ebde` | `docs: build progress for the Home refinements`. It also adds two rule 5 lines to `CLAUDE.MD`: visuals only on /features, and the cinema video frame. |
| 23 | `c2f901b` | `feat(media): per-slot fit and an edge-to-edge slot frame`. `ImageSlot.fit` is either `cover` (the default when omitted, so the hero and /features don't change) or `contain` (`object-contain object-bottom`). `MediaSlot` gets `frame="bleed"`: no radius and no color of its own, plus a `bg-scrim` tint while the placeholder shows. A bare placeholder no longer gets an sr-only caption. |
| 24 | `984b4e6` | `feat(home): apple-style promo tiles for the four problems`. The problem, answer and `Learn more ›` are centered on top, and a 16:10 `home-problem-*` slot runs edge to edge at the bottom (`mt-auto`). The tiles in a row share one height and their images line up. Measured tiles: 558 × 573 / 607 px at 1440 (the grid is 1200 px tall) and 350 × 447–475 px at 390 (1931 px stacked). The four slots are back (1600 × 1000, `fit: "contain"`) with no /features fallback. `problem-icon.tsx` is deleted. `MEDIA_SLOTS.md` gets a "Home problem tiles" guide. |
| 25 | `da02741` | `docs: CLAUDE.md and build progress for the problem tiles`. Rule 5 now describes the problem tiles. |
| 26 | `fd77b2b` | `feat(home): temporary images for the four problem tiles`. The owner's 4 files from `public/images/simple/` are mapped: phone + shield → passwords, no-entry sign → offboarding, network → visibility, tablet photo (`fit: "cover"`) → team. The alt texts describe the real images. Two of the files are watermarked (see Open items). |
| 27 | (this commit) | `docs: build progress for the temporary tile images`. |

**Routes:** `/` · `/features` · `/get-started` · `/privacy` · `/terms` · 404.
The old `/platform`, `/solutions`, `/why-avanti-hub`, `/security-integrations`,
`/contact`, `/pricing` and `/playground` are deleted. They remain in git
history on `main` and `landing-trucking-redesign`.

## Open items (owner input needed)

- [ ] **Home problem tile images: replace before launch.** The 4 tiles
      show temporary files from `public/images/simple/`:
      - ⚠ `to-many-passwords.png` and `access.png` carry **Pngtree stock
        watermarks** (clearly visible on the dark tile). Get licensed,
        unwatermarked files.
      - Tile 1's checkerboard is part of the image, so it shows as a light
        square. It needs a real transparent PNG at ≥ 1600 px.
      - `no-access.png` (4.7 MB) and `access.png` (3.3 MB) need shrinking
        to about 600 KB.

      Final files go at the slot paths (1600 × 1000); then delete
      `public/images/simple/`. See `MEDIA_SLOTS.md` → Home problem tiles →
      Status.
- [ ] **Screenshots.** The other 5 image slots have no file yet:
      - The Home hero shows the org map visual.
      - The 4 Features sections show their built-in visuals.

      Drop in the files as described in `MEDIA_SLOTS.md` (two steps per
      slot). The explainer video and its poster are in place.
- [ ] **App logos.** 6 apps still show a monogram: AI ELD, Synergy,
      DrivePoser, Google Workspace, monday.com and Total IFTA. The paths are
      already wired, so just save each file in `public/images/brands/` under the
      name listed in `MEDIA_SLOTS.md` → App logos. Slack and RingCentral
      have logos, but small ones (35 px and 32 px): replace them with ≥ 128 px.
- [ ] **Microsoft 365 / Entra ID.** When it ships, add it to
      `src/config/apps.ts` and to the office apps in `src/content/home.ts`,
      and take it out of "Coming next". Then update every line that calls it
      "coming next": the Home apps lead (`connectedApps.description`), the
      `#sso` note in `src/content/features.ts` and FAQ #1 (`faq` in the same
      file).
- [ ] **Legal text.** `src/content/legal.ts` kept its existing wording. Have it
      reviewed before launch.

## Where things live

| What | File |
|---|---|
| Colors (Light + Dark), incl. the video frame's `--cinema*` (§3c) | `src/styles/theme.css` |
| Type scale, containers, reveal CSS | `src/styles/globals.css` |
| Theme default and storage key (`avanti-hub-theme`) | `src/lib/theme.ts` |
| Nav, footer links, CTA label, Sign in URL, contact email (`contactEmail`) | `src/config/site.ts` |
| Browser icons | `src/app/icon.svg` (source) → `favicon.ico` + `apple-icon.png` via `scripts/dev/icons.mjs` |
| Image and video slots, incl. each slot's `fit` | `src/config/media-slots.ts` + `MEDIA_SLOTS.md` |
| Connected apps (names, logo paths, monograms) | `src/config/apps.ts` |
| Home hero org map visual and its motion | `src/components/visuals/org-map-visual.tsx`, `src/styles/globals.css` §3 |
| Home copy | `src/content/home.ts` |
| Features copy, incl. setup steps and FAQ | `src/content/features.ts` |
| Get Started form copy and errors | `src/content/forms.ts` |
| Legal text | `src/content/legal.ts` |
| Home sections, incl. the problem promo tiles (`problems.tsx`) | `src/components/home/` |
| Feature section, closing CTA | `src/components/features/`, `src/components/sections/` |
| Slot visuals (one per /features section, plus the hero org map) | `src/components/visuals/` |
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
- `node scripts/dev/icons.mjs` regenerates `src/app/favicon.ico` and
  `src/app/apple-icon.png` from `src/app/icon.svg` (local Chrome, no dev
  server). Run it whenever the logo tile changes.
