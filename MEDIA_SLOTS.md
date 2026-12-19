# Media slots: where your screenshots and video go

Every product image on the site sits in a fixed frame called a **slot**. A slot
keeps its shape whether or not a real file is in it, so the layout never moves
when you add one.

Until you add a file, a slot shows one of two things. Neither one shows file
names, paths or sizes on screen.

- **A minimal built-in visual.** This is a small mock of the product UI. The
  Home hero's is a simplified org map with a calm, looping light pulse; the
  others are static.
- **A calm placeholder.** This is an empty frame with a small picture icon.
  The four Home problem tiles use it: a soft tinted area at the bottom of
  each card.

Everything about a slot lives in one file:
[`src/config/media-slots.ts`](src/config/media-slots.ts). Page code never needs
to change.

---

## Add a screenshot (two steps)

1. **Save the file** in `public/` at the slot's path from the table below. For
   example, the Home hero goes at `public/images/slots/home-hero.png`.
2. **Set `src`** on that slot in `src/config/media-slots.ts`:

   ```ts
   "home-hero": {
     path: "/images/slots/home-hero.png",
     src: "/images/slots/home-hero.png", // ← add this line
     ratio: "16 / 10",
     …
   },
   ```

Save, and the page shows your image in place of the visual or placeholder. To
go back, delete the `src` line.

## Add the explainer video

1. Save the MP4 at `public/videos/avanti-hub-explainer.mp4`. Save its poster
   frame at `public/images/slots/home-explainer-poster.jpg`.
2. In `src/config/media-slots.ts`, under `home-explainer`, set:

   ```ts
   src: "/videos/avanti-hub-explainer.mp4",
   poster: "/images/slots/home-explainer-poster.jpg",
   captions: "/videos/avanti-hub-explainer.en.vtt", // optional, WebVTT
   ```

The video frame is a dark screen in both themes: deep charcoal in Light,
black with a thin hairline in Dark. Until `src` is set, it shows a white
round play button (disabled) and nothing else. Once a poster is set, the
poster covers the whole frame.

**How it plays.** The slot has `autoplay: true`, so the video plays muted,
once, as soon as half of it scrolls into view. A small round button in the
corner pauses it, plays it again, or replays it from the start after it ends.
It pauses when scrolled fully out of view and resumes when it comes back,
unless the visitor paused it. It never loops. With reduced motion turned on in
the visitor's system, it waits for a click on the big play button. For a video
with speech, delete `autoplay`: the slot then goes back to click to play with
the browser's own controls (sound, seeking, captions).

**Status:** both files are in place and wired. The video is a 10.7s, 1920 ×
1080 H.264 clip with no audio track, so it needs no captions. The poster is its
frame at 6.0s. To swap the clip, replace the MP4 file and export a new poster
from it at the same path.

---

## Every slot

| Slot id | Page · place | Ratio | Export size (px) | File path (in `public/`) | Until replaced |
|---|---|---|---|---|---|
| `home-hero` | Home · hero, below the headline | 16:10 | 2400 × 1500 | `/images/slots/home-hero.png` | org map visual |
| `home-explainer` (video) | Home · "See how Avanti Hub works." | 16:9 | 1920 × 1080 | `/videos/avanti-hub-explainer.mp4` | ✓ in place |
| `home-explainer` (poster) | same, before play | 16:9 | 1920 × 1080 | `/images/slots/home-explainer-poster.jpg` | ✓ in place (video frame at 6.0s) |
| `home-problem-passwords` | Home · tile 1, "Too many passwords." | 16:10 | 1600 × 1000 | `/images/slots/home-problem-passwords.png` | ⚠ temporary: `/images/simple/to-many-passwords.png` |
| `home-problem-offboarding` | Home · tile 2, "Former employees keep access." | 16:10 | 1600 × 1000 | `/images/slots/home-problem-offboarding.png` | temporary: `/images/simple/no-access.png` |
| `home-problem-visibility` | Home · tile 3, "Nobody knows who has access to what." | 16:10 | 1600 × 1000 | `/images/slots/home-problem-visibility.png` | ⚠ temporary: `/images/simple/access.png` |
| `home-problem-team` | Home · tile 4, "Managing the office team." | 16:10 | 1600 × 1000 | `/images/slots/home-problem-team.png` | temporary: `/images/simple/managing.jpg` (`fit: "cover"`) |
| `features-sso` | Features · "One sign-in. Every app." | 16:10 | 2000 × 1250 | `/images/slots/features-sso.png` | sign-in visual |
| `features-access` | Features · "Access on. Access off. In one click." | 16:10 | 2000 × 1250 | `/images/slots/features-access.png` | deactivated-user visual |
| `features-team` | Features · "Your office team, at a glance." | 16:10 | 2000 × 1250 | `/images/slots/features-team.png` | shift list visual |
| `features-security` | Features · "Security you can see." | 16:10 | 2000 × 1250 | `/images/slots/features-security.png` | audit log visual |

The export sizes are about 2× the largest size each slot reaches on screen, so
images stay sharp on Retina displays.

## Home problem tiles

The four tiles in "Four problems every trucking office knows." follow the
apple.com promo layout. Each has centered text and a `Learn more ›` link at
the top, and the tile's image at the bottom, running edge to edge. The card
rounds the bottom corners, so don't round them in the file. Until you set
`src`, the image area is a soft tint with a small picture icon. It never
borrows a /features visual: those stay on /features.

Each slot has a **`fit`** line, and it decides how your file sits in the
tile:

- **`fit: "contain"` (the default for these four).** Use this for a
  **transparent PNG cutout**, such as a laptop or phone showing Avanti Hub.
  The whole file is shown, standing on the tile's bottom edge. With no
  background of its own, it sits straight on the card, so it looks right on
  the light tile (`#f5f5f7`) and on the dark one (`#1d1d1f`). Export it at
  1600 × 1000. Let the subject touch or nearly touch the bottom edge, and
  keep about 10% clear at the top and sides. Don't bake in a background
  color.
- **`fit: "cover"`.** Use this for a **full-bleed photo** (JPG). The photo
  fills the whole area and crops anything outside 16:10. Its top edge meets
  the card in a straight line, so keep important detail away from the very
  top.

To switch one tile, change `fit: "contain"` to `fit: "cover"` on its slot in
`src/config/media-slots.ts`. That one line is all it takes. At the exact
16:10 ratio, an opaque photo looks the same in either mode.

**Status (Dec 2026): temporary images, replace before launch.** All four
tiles show owner-supplied images from `public/images/simple/`. Tile 4's
photo uses `fit: "cover"`.

- ⚠ `to-many-passwords.png` (tile 1) and `access.png` (tile 3) carry Pngtree
  stock watermarks, which show clearly on the dark tile. They need licensed,
  unwatermarked files.
- ⚠ Tile 1's checkerboard is part of the image rather than real
  transparency, so it shows as a light square in both themes. It is also
  only 640 × 640.
- `no-access.png` (4.7 MB) and `access.png` (3.3 MB) are well over the
  ~600 KB budget. Everything in `public/` ships in the static export.

To replace one: save the final file at the slot's `path`, point `src` there,
update `alt`, and delete the temporary file.

## File format

| Kind | Format | Notes |
|---|---|---|
| UI screenshots | **PNG** | Crisp text and lines. Use the exact ratio in the table; the frame crops anything else (`object-cover`). |
| Photos or the video poster | **JPG** (quality 80–85) | Smaller files for photographic content. |
| Product cutouts (Home tiles only) | **PNG with transparency** | The subject itself must be opaque, for example a device with its screen showing. |
| Video | **MP4, H.264**, AAC audio | 1920 × 1080, ideally under 20 MB. Add WebVTT captions if the video has speech. |

Keep each image under about 600 KB. The site is a static export with image
optimization turned off, so the file you save is the file visitors download.

## Light and dark mode

The site opens in Light. Visitors can switch to Dark with the toggle in the
navbar. **One image serves both themes**, so choose captures that look good on
white and on black:

- Capture the app in its **light** appearance. That matches the default site
  theme, and a light UI still reads well on the dark site.
- Fill the frame edge to edge with UI screenshots. Avoid transparent PNGs
  for them: dark text on a transparent background disappears in Dark mode.
  The exception is the Home problem tiles, where a transparent cutout is the
  best choice (see above), as long as the subject itself is opaque.
- Don't add your own rounded corners, drop shadows or device frames. The slot
  already rounds the corners.
- Use realistic but invented names and data, never real employee details.

## Alt text

Each slot has an `alt` sentence in `media-slots.ts`, and screen readers read it
for both the built-in visual and your image. If your screenshot shows something
different from the current sentence, update `alt` to match.

---

## App logos (Home · "Works with the apps you already use.")

Every app tile shows a small rounded plate and the app's name. The same plates
appear on the Home hero's org map. Each app's logo path is **already wired** in
[`src/config/apps.ts`](src/config/apps.ts):

- If the file is in `public/images/brands/`, the plate shows the logo.
- If not, the plate shows a quiet monogram (for example `AI`), so nothing
  looks broken in the meantime.

To add a logo, **save the file under the exact name below**. That is the only
step: refresh the page (`pnpm dev`) or rebuild, and the logo appears in every
tile and in the hero.

| App | File (in `public/images/brands/`) | Today |
|---|---|---|
| AI ELD | `ai-eld.png` | missing → monogram `AI` |
| Synergy | `synergy.png` | missing → monogram `Sy` |
| DrivePoser | `driveposer.png` | missing → monogram `DP` |
| Google Workspace | `google-workspace.png` | missing → monogram `G` |
| Slack | `slack.com.png` | ✓ in place, but only 35 × 34 px: replace with ≥ 128 px for full sharpness |
| HubSpot | `hubspot.com.png` | ✓ 128 × 128 |
| RingCentral | `ringcentral.com.png` | ✓ in place, but only 32 × 32 px: replace with ≥ 128 px |
| monday.com | `monday.com.png` | missing → monogram `m` |
| DocuSign | `t-docusign.com.png` | ✓ 152 × 152 |
| Total IFTA | `total-ifta.png` | missing → monogram `TI` |

**Format:**

- A square **PNG**, at least **128 × 128 px**. It is shown at up to 32 px, and
  128 px keeps it sharp on every screen.
- Use the app's icon or mark, not its full wordmark. Leave a little margin
  inside the square.
- Use a transparent or white background. The plate is light in both themes, so
  a dark mark on a transparent background reads in Light and in Dark.
- Keep it under about 30 KB.
- For an SVG, save `<name>.svg` and change the extension of that app's
  `logo` in `src/config/apps.ts`.

Only these 10 apps are listed. Microsoft 365 / Entra ID, Samsara and Asana stay
in the text-only "Coming next" line until they connect. Keep the trademark line
under the tiles, and never add ProLogs. The other files in
`public/images/brands/` are not used.

## For developers

- `<MediaSlot id … />` ([`src/components/media/media-slot.tsx`](src/components/media/media-slot.tsx))
  renders, in order, the `src` screenshot, then the `fallback` visual, then the
  placeholder. The aspect ratio is reserved up front.
  - A slot's `fit` sets the image's `object-fit`: `cover` when omitted, or
    `contain`, which renders as `object-contain object-bottom`.
  - `frame="bleed"` (the Home problem tiles) drops the rounded panel. The
    slot runs edge to edge inside a card that clips its corners and has no
    color of its own, apart from a `bg-scrim` tint while the placeholder
    shows.
  - A bare placeholder is decorative and gets no sr-only caption. The `alt`
    is read once an image or a fallback visual is there.
- `<VideoSlot id … />` ([`src/components/media/video-slot.tsx`](src/components/media/video-slot.tsx))
  has two modes. With `autoplay` it renders a muted `<video>` that an
  IntersectionObserver plays at 50% visibility, plus a corner pause / play /
  replay button. Without it, it renders the poster with a play button, then
  swaps in a native `<video controls>` on click. Its frame, play button and
  corner control use the `--cinema*` tokens (`src/styles/theme.css` §3c),
  so the player looks the same in Light and Dark.
- The built-in visuals are in [`src/components/visuals/`](src/components/visuals/).
  They use theme tokens only and are sized in `em` off the slot (3% of its
  width, capped at 4% of its height, like `object-fit: contain`).
- The Home hero's `OrgMapVisual` fills its 16:10 frame instead. It uses three
  container-width tiers: phone, tablet, and desktop with the rail. Its motion
  is CSS only (`globals.css` §3: `.org-draw`, `.org-beam`, `.live-dot`), runs
  without JavaScript, and is off under reduced motion.
- App plates come from `<AppIcon />` ([`src/components/ui/app-icon.tsx`](src/components/ui/app-icon.tsx)).
  It is a server component that checks whether the logo file exists at build
  time (and on each request in `pnpm dev`), so a missing logo never causes a
  404.
- The slot id is kept as a `data-media-slot` attribute, so DevTools can find
  any slot. It is never rendered as text.
- To add a new slot, add an entry to `images` (or `videos`) in
  `src/config/media-slots.ts`, add a row here, then use
  `<MediaSlot id="your-id" />`. TypeScript rejects unknown ids.
