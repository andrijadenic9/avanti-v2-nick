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

  /* --- Home (/) --------------------------------------------------------- */
  "home-hero-dashboard": {
    path: "/images/slots/home-hero-dashboard.png",
    description:
      "Hero — unified dashboard: live org status, SSO app launcher, shift status, activity pulse. The Convergence fragments dock into it.",
  },
  "home-single-record": {
    path: "/images/slots/home-single-record.png",
    description: "Complexity — one employee duplicated across five tools collapsing into one record.",
  },
  "home-pillar-people": {
    path: "/images/slots/home-pillar-people.png",
    description: "Pillars bento — live org chart with availability states.",
  },
  "home-pillar-access": {
    path: "/images/slots/home-pillar-access.png",
    description: "Pillars bento — SSO sign-in with 2FA verification.",
  },
  "home-pillar-apps": {
    path: "/images/slots/home-pillar-apps.png",
    description: "Pillars bento — app access vs. actual adoption.",
  },
  "home-pillar-workforce": {
    path: "/images/slots/home-pillar-workforce.png",
    description: "Pillars bento — current shift, remaining time, leave approval.",
  },
  "home-pillar-activity": {
    path: "/images/slots/home-pillar-activity.png",
    description: "Pillars bento — automatically captured, timestamped activity log.",
  },
  "home-pillar-reports": {
    path: "/images/slots/home-pillar-reports.png",
    description: "Pillars bento — weekly performance and application reach.",
  },
  "home-one-employee-pipeline": {
    path: "/images/slots/home-one-employee-pipeline.png",
    description:
      "One Employee — pinned scroll pipeline from profile to executive reports (screenshot disables pinning).",
  },
  "home-drag-drop-org": {
    path: "/images/slots/home-drag-drop-org.png",
    description: "One Employee — interactive drag & drop org chart (Sales → IT Operations).",
  },
  "home-dept-hr": {
    path: "/images/slots/home-dept-hr.png",
    description: "Department switcher — HR: profiles, Workspace sync, lifecycle, leave.",
  },
  "home-dept-operations": {
    path: "/images/slots/home-dept-operations.png",
    description: "Department switcher — Operations: availability board and active shifts.",
  },
  "home-dept-it": {
    path: "/images/slots/home-dept-it.png",
    description: "Department switcher — IT: SSO/2FA policies, role-based access, security alerts.",
  },
  "home-dept-management": {
    path: "/images/slots/home-dept-management.png",
    description: "Department switcher — Management: who's working, absences, approvals today.",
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
