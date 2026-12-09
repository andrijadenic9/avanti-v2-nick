/* ==========================================================================
   Solutions page copy — verbatim from AVANTI_HUB_SPEC.md (Part 2, Page 3).
   `*asterisks*` mark editorial accent words in headlines.
   ========================================================================== */

import type { Route } from "next";
import { anchors } from "@/config/site";

export const solutionsHero = {
  eyebrow: "Solutions",
  title: "Built for every department. *Ready for every moving industry.*",
  description:
    "Whether you are aligning HR, Operations, IT, and leadership—or coordinating teams across multiple locations—Avanti Hub brings everyone onto the same page.",
} as const;

export const departmentSolutions = [
  {
    id: anchors.solutions.hr,
    key: "hr",
    label: "For Human Resources",
    nav: "HR",
    tagline: "Make employee management *effortless from day one.*",
    pain: "No more scattered employee records, manual onboarding checklists, or email-based vacation approvals.",
    helps: [
      "Unified employee profiles",
      "Google Workspace import",
      "Visual Org Chart & Departments View",
      "Public holidays",
      "Structured leave approval workflows",
      "Complete lifecycle tracking",
    ],
  },
  {
    id: anchors.solutions.operations,
    key: "operations",
    label: "For Operations",
    nav: "Operations",
    tagline: "Real-time visibility across *every team and shift.*",
    pain: "Flying blind on who is currently working, who is absent, or how shifts are covered across sites.",
    helps: [
      "Live availability statuses (online/offline/idle/absent)",
      "Current shift & remaining work-time tracking",
      "Multi-team coordination",
      "Instant drag-and-drop team updates",
    ],
  },
  {
    id: anchors.solutions.it,
    key: "it",
    label: "For IT & Administration",
    nav: "IT & Admin",
    tagline: "Centralized access control *without the complexity.*",
    pain: "Managing disconnected user directories, repetitive password resets, forgotten offboarded accounts, and complex app setups.",
    helps: [
      "Single Sign-On (SSO)",
      "2FA",
      "Granular role-based access",
      "OAuth 2.0 / OIDC / SAML support for external and custom internal apps",
      "Real-time security alerts",
      "Full audit history",
    ],
  },
  {
    id: anchors.solutions.executives,
    key: "management",
    label: "For Executive Management",
    nav: "Executives",
    tagline: "One dashboard. *Complete organizational clarity.*",
    pain: "Waiting days for disconnected reports from different department heads.",
    helps: [
      "Centralized Report Center",
      "Weekly performance scores",
      "Application adoption analytics to optimize software spend",
      "Real-time organizational visibility",
    ],
  },
] as const;

export const industryShowcase = {
  id: anchors.solutions.industries,
  eyebrow: "Solutions by Industry",
  title: "Powering organizations with *real-world operational complexity.*",
  groups: [
    {
      key: "enterprise",
      title: "Enterprise & Multi-Site Organizations",
      short: "Enterprise & multi-site",
      sectors: ["Enterprise Companies", "Multi-Site Organizations"],
      text: "Unify distributed departments, subteams, and regional offices under one permission model and living org chart.",
    },
    {
      key: "logistics",
      title: "Logistics, Transportation, Fleet Management & Warehousing/Distribution",
      short: "Logistics & fleet",
      sectors: [
        "Logistics & Transportation",
        "Fleet Management",
        "Warehousing & Distribution",
      ],
      text: "Keep shift-based operations, managers, and dispatch applications synchronized with live availability and fast access control.",
    },
    {
      key: "industrial",
      title: "Manufacturing & Construction",
      short: "Manufacturing & construction",
      sectors: ["Manufacturing", "Construction"],
      text: "Coordinate multi-team hierarchies, shift schedules, leave approvals, and internal operational tools without heavy IT overhead.",
    },
    {
      key: "services",
      title: "Healthcare, Retail, Financial Services, Government, Education & Hospitality",
      short: "Services & public sector",
      sectors: [
        "Healthcare",
        "Retail",
        "Financial Services",
        "Government",
        "Education",
        "Hospitality",
      ],
      text: "Enforce consistent SSO + 2FA security, maintain timestamped audit trails, and track software adoption across large, dynamic workforces.",
    },
  ],
} as const;

export type IndustryGroupKey = (typeof industryShowcase.groups)[number]["key"];

export const solutionsCta = {
  title: "See how Avanti Hub *fits your organization.*",
  secondary: { label: "Talk to Our Team", href: "/contact" as Route },
} as const;
