import type { Route } from "next";

/* ==========================================================================
   Site-wide configuration: brand, navigation, footer and page registry.
   ========================================================================== */

export const siteConfig = {
  name: "Avanti Hub",
  tagline: "One place for your trucking office",
  description:
    "Avanti Hub is one central place to manage the people in your trucking company: who works for you, which apps they can access and what they do. Grant or revoke access everywhere in one click.",
  copyright: "© 2026 Avanti Hub. All rights reserved.",
  /** Set NEXT_PUBLIC_SITE_URL in production for canonical URLs, OG tags and the sitemap. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export type NavLink = {
  readonly label: string;
  readonly href: Route;
};

/** The one company email: /get-started's contact line and the legal pages' contact card. */
export const contactEmail = "info@avantihub.com";

/** The one primary action on every page (Navbar, Hero, closing CTA). */
export const primaryCta = { label: "Get Started", href: "/get-started" } as const satisfies NavLink;

/**
 * The Avanti Hub web app, for existing users (quiet "Sign in" text link).
 * Points to staging for now: set NEXT_PUBLIC_APP_URL at build time to switch
 * to the production domain without touching code.
 */
export const appLink = {
  label: "Sign in",
  href: process.env.NEXT_PUBLIC_APP_URL ?? "https://app-staging.managementhub.us/",
} as const;

/** Navbar center links. `match` = the pathname that marks a link as current. */
export const mainNav = [
  { label: "Overview", href: "/", match: "/" },
  { label: "Features", href: "/features", match: "/features" },
  { label: "Security", href: "/features#security", match: null },
] as const satisfies readonly (NavLink & { match: string | null })[];

/** Footer link row (Sign in is added separately: it leaves the site). */
export const footerLinks = [
  { label: "Overview", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Get Started", href: "/get-started" },
] as const satisfies readonly NavLink[];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const satisfies readonly NavLink[];

/** Every public, indexable page (drives the sitemap). */
export const publicPages = [
  { href: "/", priority: 1 },
  { href: "/features", priority: 0.9 },
  { href: "/get-started", priority: 0.8 },
  { href: "/privacy", priority: 0.3 },
  { href: "/terms", priority: 0.3 },
] as const satisfies readonly { href: Route; priority: number }[];
