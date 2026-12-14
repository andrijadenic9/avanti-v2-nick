/* ==========================================================================
   Home page copy — trucking-office pivot (Dec 2026).
   Source: the lead designer's direction (_design-ref/*, used as storyboards
   only) + the owner's brief. Not from AVANTI_HUB_SPEC.md.

   Guardrails: brand is always "Avanti Hub"; only verified capabilities (SSO,
   2FA, OAuth 2.0, OIDC, SAML, Google Workspace sync, external + internal
   apps); activity = automatic visibility, never surveillance; never "trial".

   Headlines are two-tone: `title` renders in the primary ink, the optional
   `muted` continuation in the muted ink (same typeface, no serif accents).
   ========================================================================== */

import type { Route } from "next";

const bookDemo = { label: "Book a demo", href: "/contact" as Route } as const;

/* Hero = a scroll story (components/home/hero/hero.tsx): the Avanti "A" masks
   the hero video, expands into a full-bleed reel with one swapping word per
   clip, then insets into a rounded sheet. Media lives in public/images/media. */
export const hero = {
  /** H1 — `accent` renders in the brand accent ink. */
  title: "Keep your fleet",
  accent: "moving.",
  description:
    "One secure login for every app your trucking office runs on. Dispatch, safety, maintenance and accounting, with 2FA and login alerts built in.",
  secondaryCta: bookDemo,
  scrollCue: "Scroll",
  story: {
    /** One word per reel clip, in order. */
    words: ["Connect", "Control", "Protect", "Track"],
    tail: "your trucking office.",
    pill: "One hub. One login.",
    /** Read once by screen readers in place of the swapping visual. */
    srText: "Connect, control, protect and track your trucking office. One hub, one login.",
  },
  media: {
    hero: { video: "/images/media/hero.mp4", poster: "/images/media/hero.jpg" },
    reel: [
      { video: "/images/media/b-street.mp4", poster: "/images/media/b-street.jpg" },
      { video: "/images/media/b-trails.mp4", poster: "/images/media/b-trails.jpg" },
      { video: "/images/media/b-city.mp4", poster: "/images/media/b-city.jpg" },
      { video: "/images/media/b-towers.mp4", poster: "/images/media/b-towers.jpg" },
    ],
  },
} as const;

/** Tools that appear around the hub (hero scene + One-platform diagram). */
export const tools = [
  { key: "eld", label: "ELD" },
  { key: "tms", label: "Dispatch / TMS" },
  { key: "loads", label: "Load boards" },
  { key: "google", label: "Google Workspace" },
  { key: "acct", label: "Accounting" },
  { key: "chat", label: "Messaging" },
  { key: "docs", label: "Documents" },
  { key: "mail", label: "Email & calendar" },
] as const;

export type ToolKey = (typeof tools)[number]["key"];

export const problem = {
  title: "Your office runs on a dozen apps.",
  muted: "And nobody sees the whole picture.",
  cards: [
    {
      key: "silos",
      title: "No view of the work",
      text: "Dispatch, safety and accounting each live in their own apps. Nobody can say who worked, for how long, or in which tool.",
    },
    {
      key: "access",
      title: "Access nobody is watching",
      text: "When a dispatcher leaves, their logins stay open in apps nobody remembers. Nobody knows who still has access.",
    },
    {
      key: "security",
      title: "Security left to chance",
      text: "Shared passwords, no second step and no alerts. One leaked login can open the whole office.",
    },
  ],
} as const;

export type ProblemKey = (typeof problem.cards)[number]["key"];

export const ssoHub = {
  title: "One platform.",
  muted: "One sign-in for every app your office runs on.",
  description:
    "Avanti Hub sits between your people and your tools. Everyone signs in once, and you see every login, every app and every shift in one place.",
  core: "Avanti Hub",
  usps: [
    {
      key: "visibility",
      title: "Work & activity visibility",
      text: "See who's online, on shift and in which app, captured automatically. No manual timers for your team.",
      highlight: ["eld", "tms", "loads"],
      caption: "Who's on shift, live",
      link: { label: "Activity & reports", href: "/platform#activity" as Route },
    },
    {
      key: "orgmap",
      title: "Live org map & reports",
      text: "Every department and person on one live map, with shift, team, user and app reports in one place.",
      highlight: ["acct", "docs", "tms"],
      caption: "Dispatch · Safety · Accounting · IT",
      link: { label: "Org map", href: "/platform#org-chart" as Route },
    },
    {
      key: "roles",
      title: "Role-based access",
      text: "Admin, Manager and User roles. Everyone gets exactly the apps their job needs, and nothing more.",
      highlight: ["tms", "loads", "acct"],
      caption: "Roles: Admin · Manager · User",
      link: { label: "Access control", href: "/platform#access" as Route },
    },
    {
      key: "security",
      title: "SSO, 2FA & login alerts",
      text: "One login protected by a second step, with alerts for unusual sign-ins and a record of every login.",
      highlight: ["eld", "tms", "loads", "google", "acct", "chat", "docs", "mail"],
      caption: "2FA verified · Alert on new device",
      link: { label: "Security", href: "/security-integrations" as Route },
    },
    {
      key: "workspace",
      title: "Google Workspace sync",
      text: "Connect Google Workspace and your people sync in automatically. Nobody gets typed in twice.",
      highlight: ["google", "mail"],
      caption: "Synced from Google Workspace",
      link: { label: "Integrations", href: "/security-integrations" as Route },
    },
  ],
} as const satisfies {
  usps: readonly ({ highlight: readonly ToolKey[] } & Record<string, unknown>)[];
} & Record<string, unknown>;

export const benefits = {
  title: "What you actually get back.",
  description:
    "Control over work, access and security, and an office that runs the same way every day.",
  cta: bookDemo,
  items: [
    {
      key: "hours",
      // Typographic anchor: value in ink, unit muted; `label` is the screen-reader reading.
      stat: { value: "0", unit: "timers", label: "No manual timers" },
      title: "Every hour accounted for",
      text: "Know who worked, when and in which app, without asking around the office.",
    },
    {
      key: "offboard",
      stat: { value: "1", unit: "click", label: "One click" },
      title: "Access off in one click",
      text: "When someone leaves, every app closes for them at once. No forgotten accounts.",
    },
    {
      key: "lines",
      stat: { value: "1", unit: "map", label: "One org map" },
      title: "Clear lines of responsibility",
      text: "Teams, managers and roles are mapped out, so everyone knows who owns what.",
    },
    {
      key: "setup",
      stat: { prefix: "~", value: "10", unit: "min", label: "About 10 minutes" },
      title: "Set up in about 10 minutes",
      text: "Create your organization, sync Google Workspace and connect your apps. No technical skills needed.",
    },
  ],
} as const;

export type BenefitKey = (typeof benefits.items)[number]["key"];

/* The ONLY screenshot section on Home. Images: public/images/showcase/s-*.jpg,
   registered as MediaSlots `home-showcase-*` in src/config/media-slots.ts. */
export const showcase = {
  title: "See it at work.",
  muted: "Real Avanti Hub screens, shown with sample data.",
  note: "Dark mode · Sample data",
  tabs: [
    {
      key: "shifts",
      slot: "home-showcase-shifts",
      label: "Shifts",
      text: "Day, evening and night shifts, with who's on, offline or idle right now.",
      alt: "Avanti Hub Shifts screen: live day-shift progress and the people on shift, with sample data.",
    },
    {
      key: "map",
      slot: "home-showcase-map",
      label: "Map chart",
      text: "Every department and person on one live org map, with who's on shift right now.",
      alt: "Avanti Hub Map chart: departments and people as a live org map, with sample data.",
    },
    {
      key: "apps",
      slot: "home-showcase-apps",
      label: "Apps report",
      text: "Which apps your team really uses, and who has access but never opens them.",
      alt: "Avanti Hub Apps report: time used per app and trends, with sample data.",
    },
    {
      key: "team",
      slot: "home-showcase-team",
      label: "Team report",
      text: "Planned against actual hours for every day of the month, shift by shift.",
      alt: "Avanti Hub Team report: planned versus worked hours per day, with sample data.",
    },
    {
      key: "overview",
      slot: "home-showcase-overview",
      label: "Overview",
      text: "Who's online, on shift and in which app, the moment you sign in.",
      alt: "Avanti Hub Overview: online users, the current shift and activity by department, with sample data.",
    },
  ],
} as const;

/* Owner-supplied logos (public/images/brands). Shown as examples only — see
   `disclaimer`. Several sources are tiny (32–50px): replace with hi-res/SVG. */
export const apps = {
  title: "Bring the apps you already use.",
  muted: "One sign-in in front of all of them.",
  description:
    "Google Workspace syncs your people automatically. External web apps and your own internal tools connect through SAML, OAuth 2.0 or OpenID Connect.",
  featured: {
    title: "Google Workspace",
    text: "Your people sync in automatically, so nobody is typed in twice.",
    protocols: ["OAuth 2.0", "OpenID Connect", "SAML"],
  },
  own: {
    title: "Your own apps",
    text: "Internal tools and custom web apps connect the same way.",
  },
  logos: [
    { name: "Motive", src: "/images/brands/gomotive.com.png" },
    { name: "Samsara", src: "/images/brands/samsara.com-hi.png" },
    { name: "Geotab", src: "/images/brands/geotab-256.png" },
    { name: "Omnitracs", src: "/images/brands/omnitracs.com.png" },
    { name: "DAT", src: "/images/brands/dat.com.png" },
    { name: "Fleetio", src: "/images/brands/fleetio.com.png" },
    { name: "Lytx", src: "/images/brands/lytx.com.png" },
    { name: "QuickBooks", src: "/images/brands/quickbooks.intuit.com.png" },
    { name: "Gusto", src: "/images/brands/gusto.com.png" },
    { name: "Slack", src: "/images/brands/slack.com.png" },
    { name: "Microsoft 365", src: "/images/brands/microsoft.com.png" },
    { name: "DocuSign", src: "/images/brands/t-docusign.com.png" },
    { name: "J.J. Keller", src: "/images/brands/jjkeller.com.png" },
    { name: "MacroPoint", src: "/images/brands/macropoint.com.png" },
    { name: "RingCentral", src: "/images/brands/ringcentral.com.png" },
    { name: "HubSpot", src: "/images/brands/hubspot.com.png" },
    { name: "Salesforce", src: "/images/brands/salesforce.com.png" },
  ],
  disclaimer:
    "Logos show examples of web apps trucking offices commonly use. Single sign-on depends on each app supporting SAML, OAuth 2.0 or OpenID Connect. All product names and logos are trademarks of their respective owners; their use does not imply endorsement or partnership.",
} as const;

export const useCases = {
  title: "Built for every desk in the office.",
  muted: "From night dispatch to the back office.",
  roles: [
    {
      key: "dispatch",
      title: "Dispatch & Ops",
      text: "One sign-in for every dispatch tool, with day, evening and night shifts planned per team.",
      tags: ["SSO", "Shifts", "Teams"],
    },
    {
      key: "safety",
      title: "Safety & Compliance",
      text: "Each person gets only the apps their role needs, protected by 2FA and a full activity record.",
      tags: ["Roles", "2FA", "Activity record"],
    },
    {
      key: "owners",
      title: "Fleet Owners",
      text: "See the whole company in one place: who's online, who's on shift and which apps are in use.",
      tags: ["Overview", "Org map", "Reports"],
    },
    {
      key: "office",
      title: "Back Office",
      text: "Add people, sync Google Workspace and hand out app access in minutes.",
      tags: ["Users", "Google Workspace", "Apps"],
    },
  ],
  ecosystem: {
    title: "A growing ecosystem",
    text: "Avanti Hub is growing beyond sign-in. Here's what's coming next.",
    badge: "Coming soon",
    items: [
      {
        key: "insights",
        title: "Trucking Ops Insights",
        text: "Field notes on running a calmer, more secure trucking office.",
      },
      {
        key: "tips",
        title: "Tips & Tricks",
        text: "Short guides for setting up teams, roles and shifts the right way.",
      },
      {
        key: "hub",
        title: "Service Hub & Community",
        text: "Find trusted trucking services and swap playbooks with other fleet offices.",
      },
    ],
  },
} as const;

export type RoleKey = (typeof useCases.roles)[number]["key"];
export type EcosystemKey = (typeof useCases.ecosystem.items)[number]["key"];

/* PLACEHOLDER: sample quotes from sample people (owner decision: shown with a
   visible "sample" note). Replace with real customer quotes before launch. */
export const testimonials = {
  title: "What fleet offices say.",
  muted: "Every desk, one login.",
  note: "Sample quotes. Replace with real customer quotes before launch.",
  /** Carousel labels (screen readers + controls). */
  label: "Sample quotes from trucking office teams",
  prev: "Previous quote",
  next: "Next quote",
  items: [
    {
      quote:
        "Our dispatchers used to juggle six passwords. Now they sign in once and every app they need is already there.",
      name: "Maria Lopez",
      role: "IT Admin",
      org: "Regional carrier, Texas",
    },
    {
      quote:
        "I open the org map in the morning and know who's on shift before the first call comes in.",
      name: "Jake Miller",
      role: "Dispatch Manager",
      org: "Freight brokerage, Illinois",
    },
    {
      quote:
        "New people get the right apps on day one. When someone leaves, their access is gone in one click.",
      name: "Aisha Khan",
      role: "Safety Manager",
      org: "Fleet operator, Ohio",
    },
    {
      quote:
        "I finally see the whole office in one place: who's on shift, which apps we actually use, and who still has access.",
      name: "Daniel Brooks",
      role: "Fleet Owner",
      org: "40-truck fleet, Georgia",
    },
    {
      quote:
        "Night shift signs in once and gets to work. If a login shows up from a new device at 2 a.m., we get an alert right away.",
      name: "Tanya Reed",
      role: "Night Dispatch Lead",
      org: "Refrigerated carrier, Tennessee",
    },
    {
      quote:
        "I can see planned against worked hours for every team, without chasing anyone for timesheets at the end of the month.",
      name: "Kevin Nguyen",
      role: "Accounting Manager",
      org: "Logistics company, Arizona",
    },
    {
      quote:
        "The shop gets exactly the maintenance tools it needs and nothing else. One password, and 2FA keeps it locked down.",
      name: "Luis Ramirez",
      role: "Maintenance Coordinator",
      org: "Flatbed carrier, Indiana",
    },
  ],
} as const satisfies {
  items: readonly { quote: string; name: string; role: string; org: string }[];
} & Record<string, unknown>;

export const faq = {
  title: "Questions, answered.",
  description: "Still wondering about something?",
  contact: { label: "Talk to our team", href: "/contact" as Route },
  items: [
    {
      q: "Does Avanti Hub work with our ELD, TMS and load boards?",
      a: "Avanti Hub connects external web apps through SAML, OAuth 2.0 and OpenID Connect, plus your internal or custom tools. If a trucking app supports one of these standards, your team can reach it through one Avanti Hub sign-in.",
    },
    {
      q: "How long does setup take?",
      a: "About 10 minutes for the basics: create your organization, connect Google Workspace and add your first apps. No technical skills needed.",
    },
    {
      q: "What happens when a dispatcher leaves?",
      a: "Turn off their access once in Avanti Hub and every connected app closes for them at the same time. No accounts left open in tools nobody remembers.",
    },
    {
      q: "How does Avanti Hub keep logins secure?",
      a: "Everyone signs in once with single sign-on and a second step (2FA). Unusual sign-ins trigger alerts, and every login is recorded in the activity trail.",
    },
    {
      q: "We use Google Workspace. Do we have to add everyone by hand?",
      a: "No. Connect Google Workspace and your people sync in automatically, so nobody has to be typed in twice.",
    },
    {
      q: "What does it cost to get started?",
      a: "Creating your workspace is free and takes about 10 minutes. Talk to our team when you're ready to roll Avanti Hub out across the whole office.",
    },
  ],
} as const;

export const homeCta = {
  title: "One login for the whole office.",
  muted: "Take total control.",
  description: "Create your free workspace in under 10 minutes.",
  secondaryCta: bookDemo,
} as const;

/* Shared with /platform and the hidden /pricing page (src/app/_pricing) —
   keep verbatim until the inner pages are redesigned. */
export const finalCta = {
  title: "Growth shouldn't create chaos. *It should create opportunity.*",
  description:
    "Launch your organization in under 10 minutes. Connect your workspace, structure your teams, and unify access from day one.",
  secondaryCta: { label: "Talk to Our Team", href: "/contact" as Route },
} as const;
