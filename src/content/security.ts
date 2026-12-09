/* ==========================================================================
   Security & Integrations page copy — verbatim from AVANTI_HUB_SPEC.md
   (Part 2, Page 5). Only verified capabilities; no compliance badges.
   ========================================================================== */

import type { Route } from "next";

export const securityHero = {
  eyebrow: "Security & Integrations",
  title: "Centralized security. *Seamless connectivity.*",
  description:
    "Protect every company application with industry-standard authentication, real-time monitoring, and a complete audit trail—without slowing your teams down.",
} as const;

export const securityPillars = [
  {
    key: "sso",
    title: "Single Sign-On (SSO)",
    text: "Eliminate password sprawl by giving every employee one secure entry point to all permitted company applications.",
  },
  {
    key: "2fa",
    title: "Two-Factor Authentication (2FA)",
    text: "Enforce verified second-factor authentication across user logins to safeguard company accounts.",
  },
  {
    key: "rbac",
    title: "Granular Role & Access Management",
    text: "Map permissions directly to real departments, teams, subteams, and responsibilities—preventing over-privileged access.",
  },
  {
    key: "alerts",
    title: "Real-Time Security Monitoring & Alerts",
    text: "Receive immediate alerts for login attempts, role or permission changes, and potentially suspicious user activity.",
  },
] as const;

export type SecurityPillarKey = (typeof securityPillars)[number]["key"];

export const protocols = {
  eyebrow: "Open Protocol Standards",
  title: "Built on proven *authentication standards.*",
  cards: [
    {
      key: "oauth",
      name: "OAuth 2.0",
      text: "Secure delegated authorization for modern web applications and connected services.",
    },
    {
      key: "oidc",
      name: "OpenID Connect (OIDC)",
      text: "Identity layer built on OAuth 2.0 for fast, reliable single sign-on across cloud and custom web apps.",
    },
    {
      key: "saml",
      name: "SAML",
      text: "Proven enterprise federation standard for connecting third-party, internal, and custom-built organizational systems.",
    },
  ],
} as const;

export type ProtocolKey = (typeof protocols.cards)[number]["key"];

export const integrations = {
  eyebrow: "Integrations Ecosystem",
  title: "Connect the tools your organization *already runs on.*",
  pillars: [
    {
      key: "workspace",
      title: "Google Workspace Native Sync",
      text: "Automatically import and synchronize users and groups—eliminating manual directory maintenance and duplicated records.",
    },
    {
      key: "external",
      title: "Broad External Web Applications",
      text: "Centralize access, permissions, and usage adoption analytics across the third-party web applications your teams rely on daily.",
    },
    {
      key: "custom",
      title: "Internal & Custom Applications",
      text: "Never get locked into pre-built catalogs. Connect proprietary, self-hosted, and custom-developed company applications using OAuth 2.0, OIDC, or SAML.",
    },
  ],
} as const;

export const auditTrail = {
  eyebrow: "Complete Audit Trail & Accountability",
  title: "Every login. Every role change. *Timestamped and traceable.*",
  text: "Avanti Hub maintains a detailed, timestamped Activity Log & History across your organization—giving IT, HR, and administrators a reliable audit trail to review access history, permission updates, and operational changes whenever needed.",
  secondary: { label: "Ask About Custom App Integrations", href: "/contact" as Route },
} as const;
