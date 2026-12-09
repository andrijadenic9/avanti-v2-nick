/* ==========================================================================
   Why Avanti Hub page copy — verbatim from AVANTI_HUB_SPEC.md (Part 2, Page 4).
   Competitor names appear as plain text only (no logos), exactly as the spec
   words them; comparisons stay about focus, unification and simplicity.
   ========================================================================== */

export const whyHero = {
  eyebrow: "Why Avanti Hub",
  title: "Don't buy more tools. *Eliminate complexity.*",
  description:
    "Others manage isolated identities, static HR records, or manual timers. Avanti Hub connects the entire organization around your people.",
} as const;

export const fragmentation = {
  eyebrow: "The Fragmentation Trap",
  title: "Replace five disconnected workflows with *one source of truth.*",
  oldModel: {
    label: "The Old Model (5+ Silos)",
    tools: [
      { name: "HR System", role: "employee records" },
      { name: "IAM Tool", role: "logins" },
      { name: "Time/Shift Tracker", role: "hours & schedules" },
      { name: "Email/Spreadsheets", role: "leave approvals" },
      { name: "BI Tool", role: "reports" },
    ],
  },
  newModel: {
    label: "The Avanti Hub Model",
    items: [
      "One Employee Profile",
      "One Organizational Structure",
      "One Permission Model",
      "One Reporting Dashboard",
      "One Source of Truth",
    ],
  },
} as const;

export const positioning = {
  eyebrow: "Positioning",
  title: "Identity is only *part of the picture.*",
  description:
    "Traditional platforms are built around narrow silos. Avanti Hub is optimized for how managers actually run an organization every day.",
  cards: [
    {
      key: "iam",
      versus: "vs. Traditional IAM (e.g., Okta)",
      them: "Okta secures identities.",
      us: "Avanti Hub connects the entire organization around them—pairing SSO and access with teams, shifts, activity, and reporting.",
    },
    {
      key: "suites",
      versus: "vs. Ecosystem Identity Suites (e.g., Microsoft Entra)",
      them: "Entra manages identity and access.",
      us: "Avanti Hub brings identity, people, and everyday organizational management together in one simpler platform.",
    },
    {
      key: "it",
      versus: "vs. IT-First Device Suites (e.g., JumpCloud)",
      them: "JumpCloud unifies IT infrastructure.",
      us: "Avanti Hub starts with people, teams, applications, workforce operations, and reporting.",
    },
    {
      key: "hr",
      versus: "vs. HR-Only Platforms",
      them: "HR systems store employee records.",
      us: "Avanti Hub connects employees directly to their applications, permissions, daily activity, and performance.",
    },
    {
      key: "time",
      versus: "vs. Traditional Time Trackers",
      them: "Time tracking tells you how long.",
      us: "Avanti Hub connects time with teams, shifts, apps, and activity so you understand how work actually happens.",
    },
  ],
} as const;

export type PositioningKey = (typeof positioning.cards)[number]["key"];

export const matrix = {
  eyebrow: "Positioning Matrix",
  title: "Optimized for *unification and simplicity.*",
  columns: [
    "Avanti Hub",
    "Traditional IAM (Okta / Entra)",
    "IT Suites (JumpCloud)",
    "HR / Time Tools",
  ],
  rows: [
    {
      area: "Living Org Chart & Drag-and-Drop",
      values: ["Core", "Limited focus", "Limited focus", "Common (Static)"],
    },
    { area: "SSO, 2FA & Role-Based Access", values: ["Included", "Core", "Core", "Limited"] },
    {
      area: "Google Workspace & Custom Apps",
      values: ["Included", "Included", "Included", "Partial / Limited"],
    },
    {
      area: "Leave Workflows & Shift Tracking",
      values: ["Included", "Separate tool needed", "Separate tool needed", "Core"],
    },
    {
      area: "Automatic Activity & App Adoption",
      values: ["Core", "Security / Partial", "IT-focused / Partial", "Separate / Limited"],
    },
    {
      area: "Unified People + Access + Workforce",
      values: ["Core Proposition", "Limited focus", "Limited focus", "Partial"],
    },
    {
      area: "Simple Everyday Org Management",
      values: ["Core Proposition", "Not primary", "Not primary", "Partial"],
    },
  ],
  disclaimer:
    "This overview illustrates platform focus and optimization—showing how Avanti Hub unites everyday organizational, workforce, and access workflows that typically require multiple separate tools.",
} as const;

export const optimized = {
  eyebrow: "Better Optimized",
  title: "Enterprise control *without enterprise complexity.*",
  points: [
    "Fewer systems to pay for, integrate, and maintain",
    "Less employee training and zero manual timesheet friction",
    "Faster onboarding and instant org-chart restructuring",
    "Connected HR, Operations, and IT working on live data",
    "Clear software adoption insights to cut wasted licenses",
    "Automatic activity intelligence ready for leadership decisions",
  ],
} as const;
