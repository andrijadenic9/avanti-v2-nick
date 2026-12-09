/* ==========================================================================
   Home page copy — verbatim from AVANTI_HUB_SPEC.md (Part 2, Page 1).
   `*asterisks*` mark editorial accent words in headlines.
   ========================================================================== */

import type { Route } from "next";

export const hero = {
  badge: "Enterprise Workforce & Access Platform",
  title: "One Platform. *Total Control.*",
  description:
    "Avanti Hub gives growing organizations one secure operational center to manage every employee, every team, every application, and every login—without the complexity of disconnected software.",
  secondaryCta: { label: "Explore the Platform", href: "/platform" as Route },
  trust: [
    "Setup in under 10 minutes",
    "Google Workspace auto-sync",
    "OAuth 2.0, OIDC & SAML ready",
  ],
} as const;

export const breakingPoint = {
  eyebrow: "The Problem",
  title: "Every growing business reaches the same *breaking point.*",
  ticker: [
    "More employees.",
    "More departments.",
    "More locations.",
    "More applications.",
    "More managers.",
    "More spreadsheets.",
    "More emails.",
    "More passwords.",
    "More approvals.",
    "More confusion.",
  ],
  lead: "As businesses grow, complexity grows even faster. Everyone ends up working from a different picture:",
  realities: [
    { team: "HR", text: "manages employees in one system.", tool: "HR system" },
    { team: "Operations", text: "coordinates teams and shifts in another.", tool: "Shift planner" },
    {
      team: "Managers",
      text: "rely on scattered spreadsheets and email threads.",
      tool: "Spreadsheets",
    },
    {
      team: "IT",
      text: "controls application access somewhere else entirely.",
      tool: "Access console",
    },
    {
      team: "Executives",
      text: "have no complete picture of what is happening across the organization.",
      tool: "No single view",
    },
  ],
  closing: {
    lead: "The result every single day:",
    pains: [
      "lost productivity",
      "slow onboarding",
      "missed approvals",
      "administrative overload",
      "disconnected teams",
      "unnecessary security risks",
    ],
  },
} as const;

export const complexity = {
  eyebrow: "The Cost of Fragmentation",
  title: "Companies don't need more software. *They need fewer systems.*",
  statements: [
    { lead: "Every unnecessary click", rest: "costs time." },
    { lead: "Every manual process", rest: "costs money." },
    { lead: "Every forgotten account", rest: "creates risk." },
    { lead: "Every disconnected system", rest: "creates confusion." },
  ],
  /** One paragraph in the spec, set in two weights. */
  support: {
    lead: "The same employee appears in five different tools. The same information is entered over and over.",
    rest: "Avanti Hub replaces fragmented administration with one connected environment where every department works from a single source of truth.",
  },
} as const;

export const pillars = {
  eyebrow: "The Avanti Hub Model",
  title: "Everything connected around your *real organization.*",
  description:
    "Most platforms solve a single isolated problem. Avanti Hub connects all six operational layers into one intuitive experience.",
  items: [
    {
      key: "people",
      title: "People & Living Org Chart",
      text: "Interactive company hierarchy with live availability (online, offline, idle, absent), department views, and drag-and-drop team restructuring.",
    },
    {
      key: "access",
      title: "Access, SSO & 2FA",
      text: "One secure login for all connected tools. Granular role-based permissions powered by OAuth 2.0, OpenID Connect, SAML, and two-factor authentication.",
    },
    {
      key: "apps",
      title: "Applications & Adoption",
      text: "Manage external and internal custom apps from one place—and see not just who has access, but who actually uses each tool.",
    },
    {
      key: "workforce",
      title: "Workforce, Shifts & Leave",
      text: "Track current shifts and remaining work time alongside public holidays and streamlined leave request-approval workflows.",
    },
    {
      key: "activity",
      title: "Automatic Activity & Audit Trail",
      text: "Zero manual timers. Work happens, activity is captured automatically, and timestamped logs give IT and HR a complete audit history.",
    },
    {
      key: "reports",
      title: "Central Report Center",
      text: "Weekly performance scores, application reach, and real-time operational analytics unified in one executive dashboard.",
    },
  ],
} as const;

export const oneEmployee = {
  eyebrow: "One Employee. One Record.",
  title: "Why use five systems to manage *one employee?*",
  description:
    "From the day they join until the day they leave, every change follows the employee automatically. No duplicated work. No forgotten updates.",
  steps: [
    "Employee Profile",
    "Department",
    "Team & Subteam",
    "Direct Manager",
    "Role & Permissions",
    "SSO Applications",
    "Current Shift",
    "Leave Requests",
    "Automatic Activity",
    "Weekly Performance",
    "Executive Reports",
  ],
  tryIt:
    "Try it: Drag an employee card to a new department to see hierarchy and app access stay aligned.",
} as const;

export const departments = {
  eyebrow: "Built for Alignment",
  title: "Not another business application. *The operational center of your company.*",
  tabs: [
    {
      key: "hr",
      label: "Human Resources",
      tagline: "Turn HR records into operational clarity.",
      text: "Manage employee profiles, Google Workspace sync, departments, reporting lines, public holidays, leave approvals, and the full employee lifecycle in one place.",
      points: [
        "Employee profiles",
        "Google Workspace sync",
        "Departments & reporting lines",
        "Public holidays",
        "Leave approvals",
        "Full employee lifecycle",
      ],
    },
    {
      key: "operations",
      label: "Operations",
      tagline: "Coordinate moving teams in real time.",
      text: "Monitor workforce availability, organize teams and subteams, track active shifts and remaining work time, and eliminate spreadsheet bottlenecks.",
      points: [
        "Workforce availability",
        "Teams & subteams",
        "Active shifts",
        "Remaining work time",
        "No spreadsheet bottlenecks",
      ],
    },
    {
      key: "it",
      label: "IT & Administration",
      tagline: "Enterprise access without enterprise complexity.",
      text: "Enable Single Sign-On and 2FA, enforce granular role-based access, connect external and custom internal apps (OAuth 2.0, OIDC, SAML), and receive real-time security alerts.",
      points: [
        "Single Sign-On & 2FA",
        "Role-based access",
        "External & internal apps",
        "OAuth 2.0 · OIDC · SAML",
        "Real-time security alerts",
      ],
    },
    {
      key: "management",
      label: "Management",
      tagline: "Visibility creates better decisions.",
      text: "Instantly see who is working, who is absent, who holds sensitive access, how teams use company software, and what requires approval today.",
      points: [
        "Who is working",
        "Who is absent",
        "Sensitive access holders",
        "Software usage by team",
        "Approvals due today",
      ],
    },
  ],
} as const;

export type DepartmentKey = (typeof departments.tabs)[number]["key"];

export const industries = {
  eyebrow: "Industries",
  title: "Designed for businesses where coordination and visibility are *mission-critical.*",
  sectors: [
    "Enterprise Companies",
    "Multi-Site Organizations",
    "Logistics & Transportation",
    "Fleet Management",
    "Warehousing & Distribution",
    "Manufacturing",
    "Construction",
    "Healthcare",
    "Retail",
    "Financial Services",
    "Government",
    "Education",
    "Hospitality",
  ],
  support:
    "If your organization manages people, teams, shifts, and applications across multiple departments or locations, Avanti Hub simplifies the entire operation.",
} as const;

export const impact = {
  eyebrow: "Business Impact",
  title: "Every hour saved on administration is an hour invested back into *growth.*",
  outcomes: [
    {
      key: "onboarding",
      text: "Faster employee onboarding",
      stat: "<10 min",
      note: "initial workspace setup",
    },
    { key: "workload", text: "Reduced administrative workload" },
    { key: "collaboration", text: "Better cross-department collaboration" },
    { key: "compliance", text: "Improved compliance readiness & audit visibility" },
    { key: "visibility", text: "Greater visibility across daily operations" },
    { key: "security", text: "More consistent security policies", note: "SSO + 2FA" },
    { key: "productivity", text: "Higher team productivity without manual time-tracking" },
    { key: "decisions", text: "Faster, data-backed management decisions" },
  ],
} as const;

export const finalCta = {
  title: "Growth shouldn't create chaos. *It should create opportunity.*",
  description:
    "Launch your organization in under 10 minutes. Connect your workspace, structure your teams, and unify access from day one.",
  secondaryCta: { label: "Talk to Our Team", href: "/contact" as Route },
} as const;
