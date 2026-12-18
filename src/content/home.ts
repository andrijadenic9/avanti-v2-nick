/* ==========================================================================
   Home page copy (/). "Simple & Clean" redesign, Dec 2026.
   Edit freely: every string on the Home page lives here.

   Guardrails: brand is "Avanti Hub"; no pricing, no "free", no "trial";
   only verified capabilities (SSO, SAML 2.0, OIDC / OAuth 2.0, SCIM 2.0,
   2FA, trusted devices, login alerts, audit log, Google Workspace IdP and
   user provisioning; Microsoft 365 / Entra is "coming next"); team
   visibility is framed as clarity, never surveillance. Never list ProLogs.
   ========================================================================== */

import type { Route } from "next";
import type { AppId } from "@/config/apps";
import type { ImageSlotId } from "@/config/media-slots";

export const hero = {
  title: "The control you have on the road. Now in your office.",
  description:
    "One place to see who works in dispatch, safety and accounting, which apps they use and what they can access. Grant or revoke access everywhere in one click.",
  videoLink: { label: "Watch the video", href: "#video" },
} as const;

export const explainer = {
  title: "See how Avanti Hub works.",
  description:
    "A short walkthrough of the everyday problems Avanti Hub solves for a trucking office, from shared passwords to people who left but still have access.",
} as const;

export type ProblemVisual = "sign-in" | "deactivate" | "access" | "team";

export const problems = {
  title: "Four problems every trucking office knows.",
  description: "And how Avanti Hub solves each one.",
  items: [
    {
      key: "passwords",
      problem: "Too many passwords.",
      solution: "One sign-in for every app, protected by 2FA, trusted devices and login alerts.",
      link: { href: "/features#sso", srLabel: "about single sign-on" },
      slot: "home-problem-passwords",
      visual: "sign-in",
    },
    {
      key: "offboarding",
      problem: "Former employees keep access.",
      solution:
        "Deactivate someone in Avanti Hub and their access is cut across every connected app, automatically.",
      link: { href: "/features#access", srLabel: "about access control" },
      slot: "home-problem-offboarding",
      visual: "deactivate",
    },
    {
      key: "visibility",
      problem: "Nobody knows who has access to what.",
      solution:
        "One clear view of users, teams, groups, roles and apps, backed by a full audit log of every change.",
      link: { href: "/features#security", srLabel: "about the audit log" },
      slot: "home-problem-visibility",
      visual: "access",
    },
    {
      key: "team",
      problem: "Managing the office team.",
      solution:
        "An org map with departments, shifts and time off, plus a clear view of who is on duty and who is running late.",
      link: { href: "/features#team", srLabel: "about team management" },
      slot: "home-problem-team",
      visual: "team",
    },
  ],
} as const satisfies {
  items: readonly {
    key: string;
    problem: string;
    solution: string;
    link: { href: Route; srLabel: string };
    slot: ImageSlotId;
    visual: ProblemVisual;
  }[];
} & Record<string, unknown>;

/* App tiles show a logo and the app's name. Names, logo paths and monograms
   live in src/config/apps.ts; here each group only lists app ids, in order.
   To add a logo, save the file at its path (see MEDIA_SLOTS.md → App logos). */
export const connectedApps = {
  title: "Works with the apps you already use.",
  // U+2060 after the hyphen keeps "sign-in" whole; U+00A0 keeps each product name on one line.
  description:
    "Avanti Hub becomes the sign-\u2060in for your whole office: Google\u00a0Workspace today, with Microsoft\u00a0365 and Entra\u00a0ID coming next.",
  points: [
    {
      key: "idp",
      title: "Your Google sign-in, through Avanti.",
      text: "Avanti Hub acts as the identity provider for Google Workspace. Sign-ins land on Avanti Login, and so does every app that uses “Sign in with Google”.",
    },
    {
      key: "off",
      title: "Off in Avanti. Off everywhere.",
      text: "Turn off an account in Avanti Hub and that person is locked out of Google Workspace immediately, along with every other connected app.",
    },
    {
      key: "provisioning",
      title: "Bring your people in.",
      text: "User provisioning imports your people from Google Workspace, then lets you create, deactivate and delete accounts from Avanti Hub.",
    },
  ],
  groups: [
    {
      key: "trucking",
      title: "Trucking and ELD apps",
      apps: ["aiEld", "synergy", "driveposer"],
    },
    {
      key: "office",
      title: "Office and business apps",
      apps: [
        "googleWorkspace",
        "slack",
        "hubspot",
        "ringcentral",
        "monday",
        "docusign",
        "totalIfta",
      ],
    },
  ],
  comingNext: "Coming next: Microsoft 365 and Entra ID, Samsara and Asana.",
  standards: "Built on SAML 2.0, OpenID Connect, OAuth 2.0 and SCIM 2.0.",
  trademark: "Product names are trademarks of their respective owners.",
} as const satisfies {
  groups: readonly { key: string; title: string; apps: readonly AppId[] }[];
} & Record<string, unknown>;

/** Shared closing block (Home and /features). */
export const closingCta = {
  title: "Keep it simple.",
  description: "One place for your people, their apps and their access.",
} as const;
