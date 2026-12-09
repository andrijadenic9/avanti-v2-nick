/* ==========================================================================
   Legal pages: /privacy and /terms
   --------------------------------------------------------------------------
   Copy supplied by the site owner, verbatim, except that the legacy brand
   name is replaced by "Avanti Hub" and quotes/apostrophes are typographic.
   Section numbers are rendered from the order below.
   ========================================================================== */

/** A run of text, or an inline link inside a paragraph. */
export type LegalInline = string | { readonly text: string; readonly href: string };
/** Plain text, or a sequence of runs when a paragraph contains a link. */
export type LegalText = string | readonly LegalInline[];
/** List item: plain text, or a bold lead-in term followed by its description. */
export type LegalListItem = LegalText | { readonly term: string; readonly text: string };

export type LegalBlock =
  | { readonly kind: "p"; readonly text: LegalText }
  | { readonly kind: "list"; readonly items: readonly LegalListItem[] };

export type LegalSection = {
  /** Anchor id (table of contents, deep links). */
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly LegalBlock[];
  /** Render the shared contact card after the blocks. */
  readonly contactCard?: boolean;
};

export type LegalDocument = {
  readonly eyebrow: string;
  /** H1; supports `*accent*` words. */
  readonly title: string;
  readonly dateLabel: string;
  readonly date: string;
  /** Machine-readable date for <time>. */
  readonly dateTime: string;
  readonly intro?: string;
  readonly sections: readonly LegalSection[];
  readonly closing: string;
};

const p = (text: LegalText): LegalBlock => ({ kind: "p", text });
const list = (...items: LegalListItem[]): LegalBlock => ({ kind: "list", items });

const googleUserDataPolicy = {
  text: "Google’s OAuth API Services User Data Policy",
  href: "https://developers.google.com/terms/api-services-user-data-policy",
} as const;

/** Shared by both documents' "Contact Us" sections. */
export const legalContact = {
  email: "info@avantihub.com",
  address: "Avanti Hub, 30 N GOULD ST NUM 30694, SHERIDAN, WY 82801, USA",
} as const;

export const privacyPolicy: LegalDocument = {
  eyebrow: "Legal",
  title: "Privacy *Policy*",
  dateLabel: "Effective date",
  date: "June 9, 2025",
  dateTime: "2025-06-09",
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      blocks: [
        p(
          "Avanti Hub (“we,” “us,” or “our”) provides a Single Sign-On (SSO) platform integrated with services like Google Workspace. This Privacy Policy explains how we collect, use, share, and protect your personal data when you use our services.",
        ),
      ],
    },
    {
      id: "scope",
      title: "Scope of This Policy",
      blocks: [
        p("This policy applies to information we collect through:"),
        list(
          "Your use of our SSO platform and website",
          "Your account registration and activity",
          "Google Workspace integration features, including user import and management",
          "Communications and support interactions",
        ),
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      blocks: [
        list(
          { term: "Account Information", text: "Name, email address, organization, password" },
          { term: "Usage Data", text: "IP address, device information, activity logs" },
          {
            term: "Google Workspace Data",
            text: "Information retrieved or managed via APIs, including user account creation or deletion",
          },
          {
            term: "Support & Marketing Data",
            text: "Information you provide when contacting support or subscribing to communications",
          },
        ),
      ],
    },
    {
      id: "how-we-use-your-information",
      title: "How We Use Your Information",
      blocks: [
        list(
          "To authenticate users and manage access",
          "To import, create, and manage users within your Google Workspace domain",
          "To provide and improve our services",
          "To ensure platform security and prevent fraud",
          "To respond to inquiries and provide customer support",
          "To comply with legal obligations",
        ),
      ],
    },
    {
      id: "sharing-your-information",
      title: "Sharing Your Information",
      blocks: [
        p("We may share your information with:"),
        list(
          { term: "Service Providers", text: "for hosting, analytics, and support services" },
          { term: "Legal Authorities", text: "when required to comply with laws or court orders" },
          { term: "Corporate Transactions", text: "in the case of a merger or acquisition" },
        ),
        p("We do not sell your personal information."),
      ],
    },
    {
      id: "google-workspace-integration",
      title: "Google Workspace Integration",
      blocks: [
        p([
          "Avanti Hub complies with ",
          googleUserDataPolicy,
          ", including the Limited Use requirements. We access your Google Workspace data only to enable SSO features and user management, such as importing users or creating and deleting accounts. This data is not shared with or sold to third parties.",
        ]),
      ],
    },
    {
      id: "security",
      title: "Security",
      blocks: [
        p(
          "We implement industry-standard security measures, including encryption and access control, to protect your data. While we strive to protect your information, no system is 100% secure.",
        ),
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      blocks: [
        p(
          "We retain your personal information for as long as your account is active or as needed to provide services, comply with legal obligations, resolve disputes, and enforce agreements.",
        ),
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights (CCPA and similar laws)",
      blocks: [
        p("If you are a California resident, you have the right to:"),
        list(
          "Know what personal data we collect",
          "Request deletion of your data",
          "Request access or a copy of your data",
          "Opt-out of data sale (we do not sell data)",
          "Be free from discrimination when exercising your privacy rights",
        ),
      ],
    },
    {
      id: "consent-management",
      title: "Consent Management",
      blocks: [
        p(
          "By using our services and registering an account, you consent to the collection and use of your data as described in this policy. You may withdraw your consent at any time by contacting us.",
        ),
      ],
    },
    {
      id: "childrens-privacy",
      title: "Children’s Privacy",
      blocks: [
        p(
          "Our services are not directed to individuals under the age of 16. We do not knowingly collect personal data from children under 16.",
        ),
      ],
    },
    {
      id: "changes-to-this-policy",
      title: "Changes to This Privacy Policy",
      blocks: [
        p(
          "We may update this policy from time to time. If we make significant changes, we will notify you via email or by posting an announcement on our website.",
        ),
      ],
    },
    {
      id: "contact-us",
      title: "Contact Us",
      blocks: [
        p("If you have questions or wish to exercise your privacy rights, please contact us at:"),
      ],
      contactCard: true,
    },
  ],
  closing: "Thank you for trusting Avanti Hub with your information.",
};

export const termsOfService: LegalDocument = {
  eyebrow: "Legal",
  title: "Terms of *Service*",
  dateLabel: "Last updated",
  date: "June 9, 2025",
  dateTime: "2025-06-09",
  intro:
    "Welcome to Avanti Hub! These Terms of Service (“Terms”) govern your use of our website, applications, and services (collectively, the “Services”). By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, do not use our Services.",
  sections: [
    {
      id: "definitions",
      title: "Definitions",
      blocks: [
        p(
          "“Service” means the website, APIs, and software applications provided by Avanti Hub. “User” or “you” refers to the individual or entity accessing or using the Service.",
        ),
      ],
    },
    {
      id: "overview-of-services",
      title: "Overview of Services",
      blocks: [
        p(
          "Avanti Hub provides a secure Single Sign-On (SSO) solution to streamline identity access across third-party platforms, with current integration capabilities including Google Workspace.",
        ),
      ],
    },
    {
      id: "eligibility",
      title: "Eligibility and Account Responsibilities",
      blocks: [
        p(
          "To use our Services, you must be at least 18 years of age. You agree to provide accurate and complete information when creating an account and to keep that information up to date. You are solely responsible for maintaining the confidentiality of your credentials and all activities under your account.",
        ),
      ],
    },
    {
      id: "license",
      title: "License and Intellectual Property",
      blocks: [
        p(
          "We grant you a limited, non-exclusive, non-transferable license to access and use the Services in accordance with these Terms. All content, trademarks, service marks, and intellectual property remain the exclusive property of Avanti Hub or its licensors.",
        ),
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable Use",
      blocks: [
        p("You agree not to:"),
        list(
          "Violate any applicable laws or regulations.",
          "Attempt to gain unauthorized access to other systems or networks.",
          "Distribute viruses, malware, or other harmful software.",
          "Misuse or interfere with the operation of the Services.",
        ),
      ],
    },
    {
      id: "google-workspace",
      title: "Integration with Google Workspace",
      blocks: [
        p([
          "Avanti Hub integrates with Google Workspace to provide enhanced identity and user management features. Specifically, the Services allow for importing users from Google Workspace and managing those users, including the ability to create and delete accounts. We comply with ",
          googleUserDataPolicy,
          ", including the Limited Use requirements. Our use of Google Workspace data is strictly limited to enabling these features and is never sold to third parties.",
        ]),
      ],
    },
    {
      id: "modification-of-terms",
      title: "Modification of Terms",
      blocks: [
        p(
          "We reserve the right to modify these Terms at any time. Updates will be posted on this page with the revised date. Continued use of the Services after changes constitutes acceptance of the new Terms.",
        ),
      ],
    },
    {
      id: "termination",
      title: "Termination",
      blocks: [
        p(
          "We may suspend or terminate your access to the Services if you violate these Terms or if your use could cause harm to us, other users, or third parties.",
        ),
      ],
    },
    {
      id: "disclaimers",
      title: "Disclaimers",
      blocks: [
        p(
          "The Services are provided “as is” and “as available” without warranty of any kind. We do not guarantee that the Services will be uninterrupted, secure, or error-free.",
        ),
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      blocks: [
        p(
          "To the maximum extent permitted by law, Avanti Hub shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues.",
        ),
      ],
    },
    {
      id: "indemnification",
      title: "Indemnification",
      blocks: [
        p(
          "You agree to indemnify and hold harmless Avanti Hub and its affiliates, officers, agents, and employees from any claim, demand, or damage arising out of your use of the Services or violation of these Terms.",
        ),
      ],
    },
    {
      id: "assignment",
      title: "Assignment",
      blocks: [
        p(
          "You may not assign or transfer your rights or obligations under these Terms without prior written consent from Avanti Hub. We may freely assign these Terms without restriction.",
        ),
      ],
    },
    {
      id: "notices",
      title: "Notices",
      blocks: [
        p(
          "We may provide you with legal notices via email or by posting on our website. You may contact us at the address listed below for all legal matters.",
        ),
      ],
    },
    {
      id: "feedback",
      title: "Feedback",
      blocks: [
        p(
          "If you submit feedback or suggestions regarding the Services, you agree that we may use such feedback without obligation or compensation to you.",
        ),
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law and Jurisdiction",
      blocks: [
        p(
          "These Terms shall be governed by the laws of the State of Wyoming, United States, without regard to its conflict of law rules. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Sheridan County, Wyoming.",
        ),
      ],
    },
    {
      id: "contact-us",
      title: "Contact Us",
      blocks: [p("If you have any questions about these Terms, please contact us at:")],
      contactCard: true,
    },
  ],
  closing: "Thank you for using Avanti Hub!",
};
