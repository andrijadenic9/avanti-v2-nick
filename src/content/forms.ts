/* ==========================================================================
   /get-started copy. The form is frontend-only (no backend submission):
   it validates in the browser and shows a mock success state.
   No pricing, no "free", no "trial", no setup-time promises.
   ========================================================================== */

export const getStartedPage = {
  title: "Get started with Avanti Hub.",
  description: "Tell us about your company and we’ll set up your workspace.",
  form: {
    label: "Get started",
    fields: {
      name: "Full name",
      email: "Work email",
      company: "Company name",
      size: "Company size",
    },
    sizes: ["1–25", "26–100", "101–500", "500+"],
    submit: "Get Started",
    submitting: "Sending…",
    /** Rendered with links to the Terms and Privacy pages. */
    consent: { before: "By continuing, you agree to the", and: "and", after: "." },
  },
  /** Quiet line under the form card; the address is `contactEmail` in src/config/site.ts. */
  contact: { before: "Have a question first? Email us at", after: "." },
  success: {
    /** `{name}` = first name. */
    title: "Thanks, {name}.",
    /** `{email}` = the address entered. */
    text: "We’ll be in touch at {email} to set up your workspace.",
    back: "Back to home",
  },
} as const;

/** Validation micro-copy. */
export const formErrors = {
  required: (label: string) => `Enter your ${label.toLowerCase()}.`,
  choose: (label: string) => `Choose your ${label.toLowerCase()}.`,
  email: "Enter a valid work email, like name@company.com.",
  short: (label: string, min: number) => `${label} needs at least ${min} characters.`,
} as const;
