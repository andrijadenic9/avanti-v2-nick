import type { Route } from "next";

/* ==========================================================================
   Site-wide configuration — brand, navigation, footer & page registry.
   ========================================================================== */

export const siteConfig = {
  name: "Avanti Hub",
  tagline: "One Platform. Total Control.",
  description:
    "Avanti Hub gives growing organizations one secure operational center to manage every employee, every team, every application, and every login—without the complexity of disconnected software.",
  footerBlurb:
    "Unifying people, teams, SSO access, workforce operations, and automatic intelligence.",
  copyright: "© 2026 Avanti Hub. All rights reserved.",
  /** Set NEXT_PUBLIC_SITE_URL in production for canonical URLs, OG tags and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export type NavLink = {
  readonly label: string;
  readonly href: Route;
};

/** Primary CTA — every page drives toward this action. */
export const primaryCta = { label: "Get Started Free", href: "/get-started" } as const satisfies NavLink;
/**
 * The Avanti Hub web app, for existing users (Navbar + mobile menu "Sign In").
 * Points to staging for now: set NEXT_PUBLIC_APP_URL at build time to switch
 * to the production domain without touching code.
 */
export const appLink = {
  label: "Sign In",
  href: process.env.NEXT_PUBLIC_APP_URL ?? "https://app-staging.managementhub.us/",
} as const;

/** Section anchors shared by the footer and the Phase 2/3 page sections. */
export const anchors = {
  platform: {
    orgChart: "org-chart",
    access: "access",
    applications: "applications",
    workforce: "workforce",
    activity: "activity",
    reports: "reports",
  },
  solutions: {
    hr: "hr",
    operations: "operations",
    it: "it",
    executives: "executives",
    industries: "industries",
  },
} as const;

export const mainNav = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Why Avanti Hub", href: "/why-avanti-hub" },
  { label: "Security", href: "/security-integrations" },
  // Pricing is hidden for now — the page code lives in src/app/_pricing (not routed).
] as const satisfies readonly NavLink[];

export type FooterColumn = {
  readonly title: string;
  readonly links: readonly NavLink[];
};

export const footerColumns = [
  {
    title: "Platform",
    links: [
      { label: "Org Chart & Teams", href: `/platform#${anchors.platform.orgChart}` },
      { label: "SSO & Access Control", href: `/platform#${anchors.platform.access}` },
      { label: "App Management & Adoption", href: `/platform#${anchors.platform.applications}` },
      { label: "Workforce & Shifts", href: `/platform#${anchors.platform.workforce}` },
      { label: "Activity & Report Center", href: `/platform#${anchors.platform.activity}` },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For HR", href: `/solutions#${anchors.solutions.hr}` },
      { label: "For Operations", href: `/solutions#${anchors.solutions.operations}` },
      { label: "For IT & Administration", href: `/solutions#${anchors.solutions.it}` },
      { label: "For Executives", href: `/solutions#${anchors.solutions.executives}` },
      { label: "Industries", href: `/solutions#${anchors.solutions.industries}` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Why Avanti Hub", href: "/why-avanti-hub" },
      { label: "Security & Integrations", href: "/security-integrations" },
      { label: "Get Started Free", href: "/get-started" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
] as const satisfies readonly FooterColumn[];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const satisfies readonly NavLink[];

/** Every public, indexable page (drives the sitemap). */
export const publicPages = [
  { href: "/", priority: 1 },
  { href: "/platform", priority: 0.9 },
  { href: "/solutions", priority: 0.8 },
  { href: "/why-avanti-hub", priority: 0.8 },
  { href: "/security-integrations", priority: 0.8 },
  { href: "/get-started", priority: 0.9 },
  { href: "/contact", priority: 0.6 },
  { href: "/privacy", priority: 0.3 },
  { href: "/terms", priority: 0.3 },
] as const satisfies readonly { href: Route; priority: number }[];
