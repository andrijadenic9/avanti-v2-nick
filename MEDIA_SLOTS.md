# Media slots: where your screenshots and video go

Every product image on the site sits in a fixed frame called a **slot**. A slot
keeps its shape whether or not a real file is in it, so the layout never moves
when you add one.

Until you add a file, a slot shows one of two things. Neither one shows file
names, paths or sizes on screen.

- **A minimal built-in visual.** This is a small, static mock of the product UI.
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

Until `src` is set, the play button is shown but disabled. The video never
plays on page load. It starts only when a visitor clicks play.

---

## Every slot

| Slot id | Page · place | Ratio | Export size (px) | File path (in `public/`) | Until replaced |
|---|---|---|---|---|---|
| `home-hero` | Home · hero, below the headline | 16:10 | 2400 × 1500 | `/images/slots/home-hero.png` | placeholder |
| `home-explainer` (video) | Home · "See how Avanti Hub works." | 16:9 | 1920 × 1080 | `/videos/avanti-hub-explainer.mp4` | placeholder + disabled play |
| `home-explainer` (poster) | same, before play | 16:9 | 1920 × 1080 | `/images/slots/home-explainer-poster.jpg` | none |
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

The app tiles show names only. To add a logo to a tile:

1. Save the logo in `public/images/brands/`. Use a square PNG or SVG, at least
   56 × 56 px, on a transparent background, and one that reads on white and on
   black.
2. In [`src/content/home.ts`](src/content/home.ts), under
   `connectedApps.groups`, set `logo` on that app:

   ```ts
   { name: "Slack", logo: "/images/brands/slack.com.png" },
   ```

The tile then shows the logo above the name. Keep the trademark line under the
tiles, and only list apps that really connect today. Upcoming ones go in the
"Coming next" line.

## For developers

- `<MediaSlot id … />` ([`src/components/media/media-slot.tsx`](src/components/media/media-slot.tsx))
  renders, in order, the `src` screenshot, then the `fallback` visual, then the
  placeholder. The aspect ratio is reserved up front.
- `<VideoSlot id … />` ([`src/components/media/video-slot.tsx`](src/components/media/video-slot.tsx))
  renders the poster with a play button, then swaps in a native
  `<video controls>` on click.
- The built-in visuals are in [`src/components/visuals/`](src/components/visuals/).
  They are static, sized in `em` off the slot (3% of its width, capped at 4% of
  its height, like `object-fit: contain`), and use theme tokens only.
- The slot id is kept as a `data-media-slot` attribute, so DevTools can find
  any slot. It is never rendered as text.
- To add a new slot, add an entry to `images` (or `videos`) in
  `src/config/media-slots.ts`, add a row here, then use
  `<MediaSlot id="your-id" />`. TypeScript rejects unknown ids.
