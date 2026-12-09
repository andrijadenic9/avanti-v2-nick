/* ==========================================================================
   Pricing page copy — verbatim from AVANTI_HUB_SPEC.md (Part 2, Page 6).
   Numbers live in src/config/pricing.ts.
   ========================================================================== */

import type { Route } from "next";

export const pricingHero = {
  eyebrow: "Pricing",
  title: "One transparent platform instead of *five separate subscriptions.*",
  description:
    "Create your free workspace in under 10 minutes. Scale smoothly as your teams, departments, and connected applications grow.",
} as const;

export const plans = [
  {
    key: "starter",
    name: "Starter",
    tagline: "For growing teams replacing spreadsheets and fragmented logins.",
    includesLead: "Includes:",
    features: [
      "Centralized User Management & Profiles",
      "Interactive Org Chart & Departments View",
      "Single Sign-On (SSO) & 2FA",
      "Google Workspace User Sync",
      "Leave & Request Management (Approval Workflows)",
      "Basic Activity Log & History",
    ],
  },
  {
    key: "growth",
    name: "Growth",
    badge: "Most Popular",
    tagline: "For multi-team organizations unifying access, operations, and insights.",
    includesLead: "Includes everything in Starter, plus:",
    features: [
      "Drag & Drop Org Restructuring & Tree-Structured Subteams",
      "Granular Role & Access Management (RBAC)",
      "OAuth 2.0, OpenID Connect & SAML Integrations",
      "Real-Time Shift Tracking & Remaining Work Time",
      "Automatic Activity Monitoring & Security Alerts",
      "Application Adoption / Reach Reports & Weekly Performance Reports",
      "Centralized Report Center",
    ],
  },
  {
    key: "enterprise",
    name: "Enterprise",
    tagline: "For large and multi-site organizations with custom application ecosystems.",
    includesLead: "Includes everything in Growth, plus:",
    features: [
      "Unlimited Departments, Teams & Multi-Site Hierarchy",
      "Custom & Internal Application Integration Assistance (OAuth 2.0 / SAML)",
      "Dedicated Onboarding & Organization Migration Support",
      "Tailored Security & Audit Reporting Workflows",
    ],
    secondary: { label: "Contact Sales", href: "/contact" as Route },
  },
] as const;

export type PlanKey = (typeof plans)[number]["key"];

export const consolidation = {
  eyebrow: "Consolidation Value",
  title: "Stop paying for *overlapping software.*",
  tools: ["IAM / SSO Tool", "HR & Leave Tool", "Shift Scheduler", "Activity Tracker", "Reporting Tool"],
  result: "Replaced by 1 Avanti Hub subscription.",
} as const;

export const faq = {
  eyebrow: "FAQ",
  title: "Pricing *FAQ*",
  items: [
    {
      q: "How long does it take to set up Avanti Hub?",
      a: "Initial organization setup—including connecting Google Workspace, importing users, structuring teams, and configuring access—takes under 10 minutes and requires no advanced technical expertise.",
    },
    {
      q: "Can we connect our internal or custom-built applications?",
      a: "Yes. Avanti Hub is not limited to off-the-shelf third-party apps. You can connect internal and custom web applications via OAuth 2.0, OpenID Connect, and SAML.",
    },
    {
      q: "Does Avanti Hub require employees to manually start and stop timers?",
      a: "No. Activity monitoring works automatically in the background to power your Report Center, performance insights, and audit trail without adding manual timesheet work.",
    },
    {
      q: "Can we restructure teams as our company grows?",
      a: "Yes. You can build tree-structured teams and subteams and reorganize employees between departments or managers anytime using drag-and-drop directly on the Org Chart.",
    },
    {
      q: "Can we switch plans or add users later?",
      a: "Yes. Your workspace scales automatically as you onboard new employees, departments, or locations.",
    },
  ],
} as const;
