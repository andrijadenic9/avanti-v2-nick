/* ==========================================================================
   Get Started & Contact copy: from AVANTI_HUB_SPEC.md (Part 2, Page 7).
   /get-started is framed as creating a free workspace — never a "trial".
   Labels in `success` and `errors` are UI micro-copy for the
   frontend-only mock flow (there is no backend submission).
   ========================================================================== */

export const getStartedPage = {
  eyebrow: "Get Started Free",
  title: "Create your free workspace *in under 10 minutes.*",
  bullets: [
    {
      key: "sync",
      title: "Sync in seconds",
      text: "Import users and groups directly from Google Workspace.",
    },
    {
      key: "setup",
      title: "Zero heavy IT setup",
      text: "Intuitive dashboard built for everyday managers and admins.",
    },
    {
      key: "visibility",
      title: "Full visibility immediately",
      text: "Use Org Chart, SSO + 2FA, Shifts, Leave, and Report Center in one place.",
    },
  ],
  form: {
    title: "Create your workspace",
    fields: {
      name: "Full Name",
      email: "Work Email",
      company: "Company Name",
      size: "Organization Size",
      focus: "Primary Focus",
    },
    sizes: ["1–25", "26–100", "101–500", "500+"],
    focuses: ["SSO & Access", "Org & Workforce Management", "Full Platform Consolidation"],
    submit: "Get Started Free",
    microcopy: "Get started immediately. No complex technical setup required.",
  },
  success: {
    eyebrow: "Request received",
    title: "Your workspace is on its way.",
    next: "What happens next",
    reset: "Start over",
  },
} as const;

export type WorkspaceFocus = (typeof getStartedPage.form.focuses)[number];

export const contactPage = {
  eyebrow: "Contact",
  title: "Let's simplify how your *organization runs.*",
  description:
    "Have questions about connecting custom or internal applications via OAuth 2.0 or SAML, rolling out across multiple locations, or migrating from disconnected tools? Our team is here to help.",
  helpLead: "How can we help?",
  helpCards: [
    {
      key: "integrations",
      title: "Technical & Custom App Integrations",
      detail: "OAuth 2.0 / OIDC / SAML",
      inquiry: "Custom / Internal App Integration",
    },
    {
      key: "enterprise",
      title: "Multi-Site & Enterprise Rollouts",
      detail: "Departments, teams & locations",
      inquiry: "Enterprise Plan",
    },
    {
      key: "general",
      title: "General Product Questions",
      detail: "Walkthroughs & support",
      inquiry: "Product Walkthrough",
    },
  ],
  form: {
    title: "Send us a message",
    fields: {
      name: "Full Name",
      email: "Work Email",
      company: "Company Name",
      inquiry: "Inquiry Type",
      message: "Message",
    },
    inquiries: ["Custom / Internal App Integration", "Enterprise Plan", "Product Walkthrough", "Support"],
    submit: "Send Message",
  },
  success: {
    eyebrow: "Message sent",
    title: "Thanks, we'll be in touch.",
    reset: "Send another message",
  },
} as const;

export type Inquiry = (typeof contactPage.form.inquiries)[number];

/** Validation micro-copy shared by both forms. */
export const formErrors = {
  required: (label: string) => `${label} is required.`,
  choose: (label: string) => `Please choose an option for ${label}.`,
  email: "Enter a valid work email, like name@company.com.",
  short: (label: string, min: number) => `${label} needs at least ${min} characters.`,
} as const;
