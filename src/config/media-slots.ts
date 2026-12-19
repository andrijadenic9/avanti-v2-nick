/* ==========================================================================
   MEDIA SLOT REGISTRY: every image and video placeholder on the site.
   --------------------------------------------------------------------------
   To drop in your own screenshot or video (full guide: MEDIA_SLOTS.md):
     1. Save the file in /public at the slot's `path`
        e.g. public/images/slots/home-hero.png
     2. Set `src` to that same path (videos: also set `poster`).
   Until then a slot shows its clean minimal visual or a calm placeholder.
   Nothing technical (ids, paths, sizes) is ever rendered on screen.
   ========================================================================== */

export type ImageSlot = {
  /** Where to save the real file (relative to /public). */
  readonly path: `/images/slots/${string}`;
  /** Set once the file exists. Omit to show the visual / placeholder. */
  readonly src?: string;
  /** CSS aspect ratio of the frame. Export your image at exactly this ratio. */
  readonly ratio: "16 / 10";
  /**
   * How the file fills the frame. Omit for `cover`.
   *   cover   → fills edge to edge and crops any overflow (screenshots, photos).
   *   contain → shows the whole file, standing on the bottom edge (transparent
   *             cutouts, e.g. a device, that sit straight on the card).
   * At the exact export ratio an opaque image looks the same either way.
   */
  readonly fit?: "cover" | "contain";
  /** Recommended export size in pixels (2× the largest on-screen size). */
  readonly size: string;
  /** Alt text for the screenshot; read to screen readers for the visual too. */
  readonly alt: string;
  /** Where the slot appears. */
  readonly where: string;
};

export type VideoSlot = {
  /** Where to save the MP4 (relative to /public). */
  readonly path: `/videos/${string}`;
  /** Set once the video exists. Omit to show the placeholder frame. */
  readonly src?: string;
  /** Where to save the poster frame (shown before play). */
  readonly posterPath: `/images/slots/${string}`;
  /** Set once the poster exists. */
  readonly poster?: string;
  /** Optional WebVTT captions file, e.g. "/videos/avanti-hub-explainer.en.vtt". */
  readonly captions?: string;
  /**
   * Play muted, once, as soon as half the frame is in view, with a small
   * pause / replay button. For clips without speech. Under reduced motion the
   * visitor clicks play instead. Omit for click-to-play with native controls.
   */
  readonly autoplay?: boolean;
  readonly ratio: "16 / 9";
  readonly size: string;
  /** Accessible name of the video. */
  readonly title: string;
  readonly where: string;
};

const images = {
  /* --- Home (/) --------------------------------------------------------- */
  "home-hero": {
    path: "/images/slots/home-hero.png",
    ratio: "16 / 10",
    size: "2400 × 1500",
    alt: "The Avanti Hub org map: Operations above Dispatch, Safety and Accounting, showing who is online and the apps each team signs in to.",
    where: "Home · Hero, below the headline",
  },
  /* The Home problem cards carry an icon, not a slot: their product visuals
     are the four Features slots below. */

  /* --- Features (/features) --------------------------------------------- */
  "features-sso": {
    path: "/images/slots/features-sso.png",
    ratio: "16 / 10",
    size: "2000 × 1250",
    alt: "Avanti Login: one sign-in with two-factor verification for every connected app.",
    where: "Features · Single sign-on & identity provider",
  },
  "features-access": {
    path: "/images/slots/features-access.png",
    ratio: "16 / 10",
    size: "2000 × 1250",
    alt: "Deactivating a user in Avanti Hub removes their access from every connected app.",
    where: "Features · One-click access control & offboarding",
  },
  "features-team": {
    path: "/images/slots/features-team.png",
    ratio: "16 / 10",
    size: "2000 × 1250",
    alt: "Departments and today's shift, showing who is on duty and who is late.",
    where: "Features · Team & office management",
  },
  "features-security": {
    path: "/images/slots/features-security.png",
    ratio: "16 / 10",
    size: "2000 × 1250",
    alt: "The audit log: sign-ins, login alerts, verification and access changes with times.",
    where: "Features · Security & visibility",
  },
} as const satisfies Record<string, ImageSlot>;

const videos = {
  "home-explainer": {
    path: "/videos/avanti-hub-explainer.mp4",
    src: "/videos/avanti-hub-explainer.mp4",
    posterPath: "/images/slots/home-explainer-poster.jpg",
    poster: "/images/slots/home-explainer-poster.jpg",
    autoplay: true,
    ratio: "16 / 9",
    size: "1920 × 1080 (H.264 MP4)",
    title: "Avanti Hub walkthrough video",
    where: "Home · Explainer video section",
  },
} as const satisfies Record<string, VideoSlot>;

export type ImageSlotId = keyof typeof images;
export type VideoSlotId = keyof typeof videos;

export const imageSlots: Readonly<Record<ImageSlotId, ImageSlot>> = images;
export const videoSlots: Readonly<Record<VideoSlotId, VideoSlot>> = videos;
