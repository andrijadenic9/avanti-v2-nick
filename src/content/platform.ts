/* ==========================================================================
   Platform page copy — verbatim from AVANTI_HUB_SPEC.md (Part 2, Page 2).
   `*asterisks*` mark editorial accent words in headlines.
   ========================================================================== */

import { anchors } from "@/config/site";

export const platformHero = {
  eyebrow: "The Avanti Hub Platform",
  title: "One connected workspace for *people, access, and operations.*",
  description:
    "Designed so administration never requires advanced technical expertise—giving growing teams enterprise control without enterprise overhead.",
} as const;

export const modules = {
  org: {
    id: anchors.platform.orgChart,
    nav: "Org Chart",
    eyebrow: "Living Organization",
    title: "Your organizational structure becomes your *management structure.*",
    description:
      "Stop treating your org chart as a static diagram. In Avanti Hub, your hierarchy actively powers permissions, team ownership, and reporting.",
    capabilities: [
      {
        title: "Interactive Org Chart",
        text: "Visual reporting lines with real-time employee status (online, offline, idle, absent).",
      },
      {
        title: "Departments View",
        text: "Clean department cards (e.g., Sales, IT, Operations) highlighting each team leader at the top with full team visibility.",
      },
      {
        title: "Drag & Drop Reorganization",
        text: "Move employees between managers or departments directly on the chart—zero manual database editing.",
      },
      {
        title: "Tree-Structured Teams & Multi-Team Hierarchy",
        text: "Model real-world departments, teams, and subteams across multiple organizational levels.",
      },
      {
        title: "Centralized User Management",
        text: "Streamlined onboarding, profiles (name, email, timezone, photo, company domain, direct manager), and automatic user import via Google Workspace.",
      },
    ],
  },
  access: {
    id: anchors.platform.access,
    nav: "SSO & Access",
    eyebrow: "Single Sign-On, 2FA & Role-Based Access",
    title: "Security that protects every login *without slowing anyone down.*",
    description:
      "Give employees one seamless gateway to every tool they need—and give administrators instant, centralized control over every permission.",
    capabilities: [
      {
        title: "Single Sign-On (SSO)",
        text: "Sign in once to access all authorized external and internal applications without repeated logins.",
      },
      {
        title: "Two-Factor Authentication (2FA)",
        text: "Enforce an additional layer of account protection across every login flow.",
      },
      {
        title: "Granular Role & Access Management (RBAC)",
        text: "Assign application access precisely by organizational role, department, team, or individual responsibility.",
      },
      {
        title: "Open Standards Built In",
        text: "Full support for OAuth 2.0, OpenID Connect (OIDC), and SAML for third-party, internal, and custom web applications.",
      },
      {
        title: "Google Workspace Sync",
        text: "Automatically synchronize users and groups to eliminate duplicate data entry.",
      },
    ],
  },
  apps: {
    id: anchors.platform.applications,
    nav: "Applications",
    eyebrow: "Application Management & Adoption Intelligence",
    title: "Don't just manage application access. *Understand application adoption.*",
    description:
      "Most companies know which software licenses they pay for—few know which tools teams actually use. Avanti Hub connects access control directly to real usage intelligence.",
    capabilities: [
      {
        title: "Centralized Application Management",
        text: "Connect external SaaS tools and internal/custom company applications, mapped directly to roles and teams.",
      },
      {
        title: "Application Adoption & Reach Reports",
        text: "See real usage analytics per application, employee, and department.",
      },
      {
        title: "Smarter Software Decisions",
        text: "Identify heavily adopted tools, underused software, team adoption gaps, training needs, and software rationalization opportunities.",
      },
    ],
  },
  workforce: {
    id: anchors.platform.workforce,
    nav: "Workforce",
    eyebrow: "Workforce Operations: Shifts, Leave & Availability",
    title: "Where HR records become *daily operational clarity.*",
    description:
      "Eliminate email chains for vacation approvals and disconnected spreadsheets for shift coordination.",
    capabilities: [
      {
        title: "Leave & Request Management",
        text: "Built-in visibility into public holidays, simple employee leave submission, and structured request-approval workflows with clear status tracking (Approved / Pending).",
      },
      {
        title: "Real-Time Shift Tracking",
        text: "Instant visibility into every employee's active shift and remaining working time.",
      },
      {
        title: "Time + Context",
        text: "View working time alongside team, manager, shift, applications, and activity—answering “How is this team actually operating?” rather than just “How many hours were logged?”",
      },
    ],
  },
  activity: {
    id: anchors.platform.activity,
    nav: "Activity",
    eyebrow: "Automatic Activity & Audit History",
    title: "Your teams work. Avanti Hub captures the activity. *Reports happen automatically.*",
    description:
      "Traditional time trackers add administrative busywork: start timer, stop timer, edit timesheet, submit, review. Avanti Hub turns visibility into a silent background process.",
    capabilities: [
      {
        title: "Real-Time Activity Monitoring",
        text: "Capture relevant operational and access events automatically without interrupting daily work.",
      },
      {
        title: "Timestamped Activity Log & History",
        text: "Complete, searchable audit trail of logins, permission changes, and key actions for IT, HR, and leadership.",
      },
      {
        title: "Security Monitoring & Real-Time Alerts",
        text: "Instant notifications for login attempts, user role modifications, and potentially suspicious account activity.",
      },
    ],
  },
  reports: {
    id: anchors.platform.reports,
    nav: "Reports",
    eyebrow: "Centralized Report Center & Performance",
    title: "You cannot improve *what you cannot see.*",
    description:
      "Stop chasing reports across HR, IT, and department leads. Every operational metric converges inside one centralized Report Center.",
    capabilities: [
      {
        title: "Weekly Performance Reports",
        text: "Structured weekly performance scores per employee grounded in activity and relevant operational indicators.",
      },
      {
        title: "Unified Report Center",
        text: "Combined view of team performance, user activity, application reach, and organizational trends in one dashboard.",
      },
    ],
  },
} as const;

export const onboarding = {
  eyebrow: "Fast Deployment",
  title: "From zero to fully operational *in under 10 minutes.*",
  steps: [
    {
      title: "Create Your Organization",
      text: "Set up your company domain and unified admin dashboard.",
    },
    {
      title: "Sync Your People",
      text: "Import users and groups automatically from Google Workspace or add them directly.",
    },
    {
      title: "Map Your Structure",
      text: "Organize departments, teams, subteams, and managers via drag-and-drop.",
    },
    {
      title: "Connect Apps & Go Live",
      text: "Link external or custom apps via OAuth 2.0, OIDC, or SAML, enable 2FA, and invite your team.",
    },
  ],
} as const;
