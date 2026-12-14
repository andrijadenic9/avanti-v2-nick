/* ==========================================================================
   MEDIA SLOT REGISTRY
   --------------------------------------------------------------------------
   Every <MediaSlot id="…" /> on the site is registered here. By default each
   slot renders its rich, code-built interactive mockup (`fallbackComponent`).

   To swap a mockup for a real product screenshot:
     1. Save the image at  public<path>   e.g. public/images/slots/home-hero-dashboard.png
     2. Set `src` to the same value as `path`.
   That's it — the slot switches to the screenshot with glass framing,
   a reveal animation and subtle scroll parallax.

   (A per-instance `imageSrc` prop on <MediaSlot/> overrides this registry.)
   ========================================================================== */

export type MediaSlotEntry = {
  /** Recommended location for the real screenshot (relative to /public). */
  readonly path: `/images/slots/${string}`;
  /** Set this once the screenshot exists. Omit to render the code-built mockup. */
  readonly src?: string;
  /** Where the slot appears and what it shows. */
  readonly description: string;
};

const slots = {
  /* --- Playground (dev-only) ------------------------------------------- */
  "playground-mockup": {
    path: "/images/slots/playground-mockup.png",
    description: "Playground — demonstrates the code-built fallback mode.",
  },
  "playground-screenshot": {
    path: "/images/slots/playground-screenshot.png",
    src: "/images/slots/playground-screenshot.png",
    description: "Playground — demonstrates the screenshot mode.",
  },

  /* --- Home (/) ---------------------------------------------------------
     The Home page shows illustrations everywhere except ONE product-glimpse
     section (the five showcase slots), which already uses real screenshots. */
  "home-hero-hub": {
    path: "/images/slots/home-hero-hub.png",
    description:
      "Hero — 'hub in orbit' illustration: the Avanti Hub core plate stack with trucking apps on orbit rings (code-built, parallax).",
  },
  "home-sso-hub": {
    path: "/images/slots/home-sso-hub.png",
    description:
      "One platform section — tool nodes (ELD, TMS, load boards, Google Workspace…) converging into one Avanti Hub sign-in.",
  },
  "home-showcase-shifts": {
    path: "/images/slots/home-showcase-shifts.png",
    src: "/images/showcase/s-shifts.jpg",
    description: "Product glimpse — Shifts (dark mode, sample data).",
  },
  "home-showcase-map": {
    path: "/images/slots/home-showcase-map.png",
    src: "/images/showcase/s-map.jpg",
    description: "Product glimpse — Map chart (dark mode, sample data).",
  },
  "home-showcase-apps": {
    path: "/images/slots/home-showcase-apps.png",
    src: "/images/showcase/s-apps.jpg",
    description: "Product glimpse — Apps report (dark mode, sample data).",
  },
  "home-showcase-team": {
    path: "/images/slots/home-showcase-team.png",
    src: "/images/showcase/s-team.jpg",
    description: "Product glimpse — Team report (dark mode, sample data).",
  },
  "home-showcase-overview": {
    path: "/images/slots/home-showcase-overview.png",
    src: "/images/showcase/s-overview.jpg",
    description: "Product glimpse — Overview (dark mode, sample data).",
  },

  /* --- Platform (/platform) -------------------------------------------- */
  "platform-org-chart": {
    path: "/images/slots/platform-org-chart.png",
    description: "Module 1 — drag & drop org chart with a Departments view toggle.",
  },
  "platform-sso-flow": {
    path: "/images/slots/platform-sso-flow.png",
    description: "Module 2 — animated SSO + 2FA authentication and token beam flow.",
  },
  "platform-app-adoption": {
    path: "/images/slots/platform-app-adoption.png",
    description: "Module 3 — assigned seats vs. active adoption heatmap across teams.",
  },
  "platform-workforce-shifts": {
    path: "/images/slots/platform-workforce-shifts.png",
    description: "Module 4 — live shift progress bars and one-click leave approvals.",
  },
  "platform-activity-audit": {
    path: "/images/slots/platform-activity-audit.png",
    description: "Module 5 — live timestamped event feed with a security alert toast.",
  },
  "platform-report-center": {
    path: "/images/slots/platform-report-center.png",
    description: "Module 6 — executive Report Center with animated counters.",
  },

  /* --- Solutions (/solutions) ------------------------------------------ */
  "solutions-hr": {
    path: "/images/slots/solutions-hr.png",
    description: "For HR — employee profile, lifecycle, reporting lines and holidays.",
  },
  "solutions-operations": {
    path: "/images/slots/solutions-operations.png",
    description: "For Operations — live availability board and active shifts.",
  },
  "solutions-it": {
    path: "/images/slots/solutions-it.png",
    description: "For IT — SSO/2FA policies, role-based access and security alerts.",
  },
  "solutions-executives": {
    path: "/images/slots/solutions-executives.png",
    description: "For Executives — KPIs, absences, approvals and software usage.",
  },

  /* --- Why Avanti Hub (/why-avanti-hub) -------------------------------- */
  "why-fragmentation-collapse": {
    path: "/images/slots/why-fragmentation-collapse.png",
    description:
      "Fragmentation Trap — five noisy tools compress into one Avanti Hub interface on scroll (screenshot disables pinning).",
  },

  /* --- Security & Integrations (/security-integrations) ----------------- */
  "security-architecture-beam": {
    path: "/images/slots/security-architecture-beam.png",
    description: "Hero — Google Workspace → Avanti Hub (SSO + 2FA + RBAC + Audit) → apps.",
  },
  "security-integrations-hub": {
    path: "/images/slots/security-integrations-hub.png",
    description: "Integrations — Google Workspace, external web apps and custom apps around the hub.",
  },
  "security-audit-trail": {
    path: "/images/slots/security-audit-trail.png",
    description: "Audit trail — searchable, timestamped activity log & history.",
  },
} satisfies Record<string, MediaSlotEntry>;

export type MediaSlotId = keyof typeof slots;

export const mediaSlots: Readonly<Record<MediaSlotId, MediaSlotEntry>> = slots;
