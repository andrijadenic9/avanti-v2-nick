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

Until `src` is set, the play button is shown but disabled.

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
| `home-problem-passwords` | Home · card 1, "Too many passwords." | 4:3 | 1600 × 1200 | `/images/slots/home-problem-passwords.png` | sign-in visual |
| `home-problem-offboarding` | Home · card 2, "Former employees keep access." | 4:3 | 1600 × 1200 | `/images/slots/home-problem-offboarding.png` | deactivated-user visual |
| `home-problem-visibility` | Home · card 3, "Nobody knows who has access to what." | 4:3 | 1600 × 1200 | `/images/slots/home-problem-visibility.png` | access table visual |
| `home-problem-team` | Home · card 4, "Managing the office team." | 4:3 | 1600 × 1200 | `/images/slots/home-problem-team.png` | shift list visual |
| `features-sso` | Features · "One sign-in. Every app." | 16:10 | 2000 × 1250 | `/images/slots/features-sso.png` | sign-in visual |
| `features-access` | Features · "Access on. Access off. In one click." | 16:10 | 2000 × 1250 | `/images/slots/features-access.png` | deactivated-user visual |
| `features-team` | Features · "Your office team, at a glance." | 16:10 | 2000 × 1250 | `/images/slots/features-team.png` | shift list visual |
| `features-security` | Features · "Security you can see." | 16:10 | 2000 × 1250 | `/images/slots/features-security.png` | audit log visual |

The export sizes are about 2× the largest size each slot reaches on screen, so
images stay sharp on Retina displays.

## File format

| Kind | Format | Notes |
|---|---|---|
| UI screenshots | **PNG** | Crisp text and lines. Use the exact ratio in the table; the frame crops anything else (`object-cover`). |
| Photos or the video poster | **JPG** (quality 80–85) | Smaller files for photographic content. |
| Video | **MP4, H.264**, AAC audio | 1920 × 1080, ideally under 20 MB. Add WebVTT captions if the video has speech. |

Keep each image under about 600 KB. The site is a static export with image
optimization turned off, so the file you save is the file visitors download.

## Light and dark mode

The site opens in Light. Visitors can switch to Dark with the toggle in the
navbar. **One image serves both themes**, so choose captures that look good on
white and on black:

- Capture the app in its **light** appearance. That matches the default site
  theme, and a light UI still reads well on the dark site.
- Fill the frame edge to edge. Avoid transparent PNGs: dark text on a
  transparent background disappears in Dark mode.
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
- `<VideoSlot id … />` ([`src/components/media/video-slot.tsx`](src/components/media/video-slot.tsx))
  has two modes. With `autoplay` it renders a muted `<video>` that an
  IntersectionObserver plays at 50% visibility, plus a corner pause / play /
  replay button. Without it, it renders the poster with a play button, then
  swaps in a native `<video controls>` on click.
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
