/* ==========================================================================
   CONNECTED APPS REGISTRY: every app shown on the site, with its logo.
   --------------------------------------------------------------------------
   Every `logo` path is already wired. To show a logo, save the file in
   /public at exactly that path (full guide: MEDIA_SLOTS.md → App logos).
   Until the file exists, the app shows its monogram on the same plate.
   Nothing else needs to change: the Home tiles and the hero visual read
   from here.

   Guardrails (CLAUDE.md): show only these apps; logos come only from the
   owner-supplied files in public/images/brands/; never list ProLogs.
   Upcoming apps (Microsoft 365 / Entra ID, Samsara, Asana) are text only.
   ========================================================================== */

export type App = {
  /** Display name, exactly as written on the site. */
  readonly name: string;
  /** Where the logo file goes (relative to /public). */
  readonly logo: `/images/brands/${string}`;
  /** One or two letters, shown until the logo file exists. */
  readonly monogram: string;
};

const registry = {
  /* Trucking and ELD */
  aiEld: { name: "AI ELD", logo: "/images/brands/ai-eld.png", monogram: "AI" },
  synergy: { name: "Synergy", logo: "/images/brands/synergy.png", monogram: "Sy" },
  driveposer: { name: "DrivePoser", logo: "/images/brands/driveposer.png", monogram: "DP" },

  /* Office and business */
  googleWorkspace: {
    name: "Google Workspace",
    logo: "/images/brands/google-workspace.png",
    monogram: "G",
  },
  slack: { name: "Slack", logo: "/images/brands/slack.com.png", monogram: "S" },
  hubspot: { name: "HubSpot", logo: "/images/brands/hubspot.com.png", monogram: "H" },
  ringcentral: { name: "RingCentral", logo: "/images/brands/ringcentral.com.png", monogram: "R" },
  monday: { name: "monday.com", logo: "/images/brands/monday.com.png", monogram: "m" },
  docusign: { name: "DocuSign", logo: "/images/brands/t-docusign.com.png", monogram: "D" },
  totalIfta: { name: "Total IFTA", logo: "/images/brands/total-ifta.png", monogram: "TI" },
} as const satisfies Record<string, App>;

export type AppId = keyof typeof registry;

export const apps: Readonly<Record<AppId, App>> = registry;
