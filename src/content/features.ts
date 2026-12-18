/* ==========================================================================
   Features page copy (/features). Same guardrails as src/content/home.ts:
   verified capabilities only, no pricing / "free" / "trial", team
   visibility framed as clarity (never surveillance), never ProLogs.
   ========================================================================== */

import type { ImageSlotId } from "@/config/media-slots";
import type { VisualKey } from "@/components/visuals";

export const featuresHero = {
  title: "Everything your office needs. Nothing it doesn’t.",
  description: "Sign-in, access, people and security, managed in one place.",
} as const;

export type FeaturePoint = {
  readonly text: string;
  /** Quiet note after the text, e.g. "Coming next". */
  readonly note?: string;
};

export type FeatureSection = {
  /** Anchor (also used by the Navbar "Security" link and Home "Learn more ›"). */
  readonly id: "sso" | "access" | "team" | "security";
  /** Short label for the in-page links under the hero. */
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly points: readonly FeaturePoint[];
  readonly slot: ImageSlotId;
  readonly visual: VisualKey;
};

export const featureSections = [
  {
    id: "sso",
    label: "Single sign-on",
    // U+2060 (word joiner) after the hyphen: the heading never breaks as "sign- / in".
    title: "One sign-\u2060in. Every app.",
    description:
      "Avanti Hub is the identity provider for your office. People sign in once, with a second step, and every connected app opens from there.",
    points: [
      { text: "SAML 2.0 and OpenID Connect / OAuth 2.0 for your web apps" },
      { text: "SCIM 2.0 automated user provisioning" },
      { text: "Google Workspace signs in through Avanti Hub as its identity provider" },
      {
        text: "Import people from Google Workspace, then create, deactivate and delete them in Avanti Hub",
      },
      { text: "Microsoft 365 and Entra ID", note: "Coming next" },
    ],
    slot: "features-sso",
    visual: "sign-in",
  },
  {
    id: "access",
    label: "Access control",
    title: "Access on. Access off. In one click.",
    description:
      "Give each person exactly the apps their job needs, and take everything back the moment they leave.",
    points: [
      { text: "Roles and groups for every team and desk" },
      { text: "App assignments per person, team or group" },
      { text: "Deactivate once and access is cut across every connected app" },
      { text: "Offboarding that leaves no forgotten accounts behind" },
    ],
    slot: "features-access",
    visual: "deactivate",
  },
  {
    id: "team",
    label: "Team management",
    title: "Your office team, at a glance.",
    description:
      "Dispatch, safety and accounting on one clear org map, with shifts and time off in the same place.",
    points: [
      { text: "Org map of departments, teams and managers" },
      { text: "Departments for every desk in the office" },
      { text: "Shifts for day, evening and night" },
      { text: "Time off, planned alongside the schedule" },
      { text: "A clear view of who is on duty and who is running late" },
    ],
    slot: "features-team",
    visual: "team",
  },
  {
    id: "security",
    label: "Security",
    title: "Security you can see.",
    description: "Every sign-in is protected, and every change is on record.",
    points: [
      { text: "Two-factor authentication (2FA) on every sign-in" },
      { text: "Trusted devices" },
      { text: "Login alerts for new or unusual sign-ins" },
      { text: "A full audit log of every change" },
    ],
    slot: "features-security",
    visual: "audit",
  },
] as const satisfies readonly FeatureSection[];

/* How setup works: three plain steps, in order (an <ol>, no visible numbers). */
export const setupSteps = {
  title: "How setup works.",
  description: "Three steps from scattered logins to one place.",
  steps: [
    {
      key: "connect",
      title: "Connect Google Workspace.",
      text: "Link your Google Workspace to Avanti Hub and import the team you already have.",
    },
    {
      key: "assign",
      title: "Assign apps.",
      text: "Give each department, team or role the apps its work needs, and change them whenever the work does.",
    },
    {
      key: "manage",
      title: "Run it from one place.",
      text: "Manage sign-ins, shifts and offboarding in Avanti Hub. When someone leaves, one click turns their access off everywhere.",
    },
  ],
} as const;

/* Common questions. Answers stay inside the verified scope: Microsoft 365 /
   Entra ID is "coming next", no rollout time guarantees, team visibility is
   clarity (never surveillance). */
export const faq = {
  title: "Common questions.",
  items: [
    {
      key: "non-sso-apps",
      question: "What about apps that don’t support SAML or SSO directly?",
      answer:
        "Many apps offer “Sign in with Google” even without SAML. Because Avanti Hub is the identity provider for your Google Workspace, those sign-ins go through Avanti Login too. Microsoft 365 and Entra ID are coming next.",
    },
    {
      key: "deactivate",
      question: "Does deactivating someone delete their emails or files?",
      answer:
        "No. Deactivating someone locks them out of Google Workspace and your connected apps right away, while their emails, files and company records stay where they are. Nothing is deleted unless you choose to delete the account.",
    },
    {
      key: "audience",
      question: "Is Avanti Hub for drivers or for the office team?",
      answer:
        "The office team: dispatch, safety, accounting and operations. It brings the control you have on the road into the office, with a clear view of who is on duty, which apps each person uses and what they can access.",
    },
    {
      key: "rollout",
      question: "Will switching sign-in disrupt our team during a shift?",
      answer:
        "It shouldn’t. You import your team first, then roll Avanti Hub out one department at a time, so each switch can be planned around your shifts.",
    },
  ],
} as const;
